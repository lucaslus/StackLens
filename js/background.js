importScripts('../vendor/wappalyzer.js', 'signals.js', 'site.js', 'history.js', 'resource-signals.js');

const pages = { urls: ['http://*/*', 'https://*/*'], types: ['main_frame'] };
const scans = new Map();
const pendingHeaders = new Map();
const redirectChains = new Map();
const headersKey = (tabId) => 'headers:' + tabId;
const tabUrl = (value) => new URL(value).href.split('#')[0];
const supported = (value) => /^https?:\/\//i.test(value || '');

async function loadCatalog() {
  const read = (file) => fetch(chrome.runtime.getURL('vendor/' + file)).then((response) => response.json());
  const letters = [...'_abcdefghijklmnopqrstuvwxyz'];
  const [categories, ...fingerprints] = await Promise.all([
    read('categories.json'),
    ...letters.map((letter) => read('technologies/' + letter + '.json'))
  ]);
  Wappalyzer.setCategories(categories);
  const definitions = Object.assign({}, ...fingerprints);

  // Attribute Analytics to the current document's observed requests.
  const ga = definitions[googleAnalytics];
  definitions[googleAnalytics] = { cats: ga.cats, description: ga.description, icon: ga.icon, website: ga.website };
  const ecommerce = definitions['Google Analytics Enhanced eCommerce'];
  ecommerce.implies = ecommerce.implies.filter((name) => name !== googleAnalytics);

  const alibaba = definitions['Alibaba Cloud CDN'];
  alibaba.dom = "img[src*='.alicdn.com/']:not([src*='at.alicdn.com/t/font_']):not([src*='at.alicdn.com/t/c/font_'])";
  alibaba.scriptSrc = '^https?://(?!at\\.alicdn\\.com(?::\\d+)?/t/(?:c/)?font_)[^/?#]+\\.alicdn\\.com(?::\\d+)?/';
  definitions[iconfontCdn] = {
    cats: alibaba.cats, icon: alibaba.icon, website: 'https://www.iconfont.cn/',
    description: 'An Iconfont asset was served by Alibaba Cloud CDN.'
  };
  definitions[volcengineCdn] = {
    cats: alibaba.cats,
    website: 'https://www.volcengine.com/product/dcdn',
    description: 'The main document was served by Volcengine Dynamic Content Delivery Network.',
    headers: { server: '^volc-dcdn(?:[\\s/]|$)' }
  };
  Wappalyzer.setTechnologies(definitions);

  const technologies = new Set([
    ...Wappalyzer.technologies,
    ...Wappalyzer.requires.flatMap((entry) => entry.technologies),
    ...Wappalyzer.categoryRequires.flatMap((entry) => entry.technologies)
  ]);
  const selectors = Object.create(null);
  const propertiesBySelector = Object.create(null);
  const globals = new Set();
  const headers = new Set(['strict-transport-security', 'content-security-policy', 'x-content-type-options']);
  for (const technology of technologies) {
    Object.keys(technology.js).forEach((path) => globals.add(path));
    Object.keys(technology.headers).forEach((name) => headers.add(name));
    for (const [selector, rules] of Object.entries(technology.dom)) {
      for (const rule of rules) {
        if (rule.exists || rule.text || rule.attributes) {
          const spec = selectors[selector] ??= { exists: false, text: false, attributes: [] };
          spec.exists ||= Boolean(rule.exists);
          spec.text ||= Boolean(rule.text);
          for (const name of Object.keys(rule.attributes || {})) {
            if (!spec.attributes.includes(name)) spec.attributes.push(name);
          }
        }
        if (rule.properties) {
          const properties = propertiesBySelector[selector] ??= new Set();
          Object.keys(rule.properties).forEach((name) => properties.add(name));
        }
      }
    }
  }
  const propertySelectors = Object.entries(propertiesBySelector)
    .map(([selector, properties]) => [selector, [...properties]]);
  return { selectors, propertySelectors, globals: [...globals], headers };
}

let catalogPromise;
function catalog() {
  catalogPromise ??= loadCatalog();
  return catalogPromise;
}

chrome.webRequest.onBeforeRedirect.addListener(({ requestId, tabId, url, redirectUrl, statusCode }) => {
  if (tabId < 0) return;
  const from = cleanPageUrl(url);
  const to = cleanPageUrl(redirectUrl);
  if (!from || !to) return;
  const chain = redirectChains.get(requestId) || [];
  if (chain.length < 16) chain.push({ from, to, status: statusCode });
  redirectChains.set(requestId, chain);
}, pages);

chrome.webRequest.onErrorOccurred.addListener(({ requestId }) => redirectChains.delete(requestId), pages);

chrome.webRequest.onResponseStarted.addListener((request) => {
  const { tabId, url, responseHeaders, statusCode } = request;
  if (tabId < 0 || statusCode < 200 || (statusCode >= 300 && statusCode < 400 && statusCode !== 304)) return;
  const redirects = redirectChains.get(request.requestId) || [];
  redirectChains.delete(request.requestId);
  const update = (pendingHeaders.get(tabId) || Promise.resolve()).then(async () => {
    const { disabledHosts = [] } = await chrome.storage.local.get('disabledHosts');
    if (disabledHosts.includes(new URL(url).hostname)) {
      await chrome.storage.session.remove(headersKey(tabId));
      return;
    }
    const { headers } = await catalog();
    const observed = Object.create(null);
    for (const { name, value } of responseHeaders || []) {
      const key = name.toLowerCase();
      if (!headers.has(key) || !value || /cookie|auth|token/i.test(key)) continue;
      // Presence is enough for these security checks. A CSP may contain nonces.
      const evidence = key === 'content-security-policy' ? 'present' : value.slice(0, 1024);
      (observed[key] ??= []).push(evidence);
    }
    await chrome.storage.session.set({ [headersKey(tabId)]: { url: tabUrl(url), values: observed, redirects } });
  }).catch(console.warn);
  pendingHeaders.set(tabId, update);
  update.finally(() => {
    if (pendingHeaders.get(tabId) === update) pendingHeaders.delete(tabId);
  });
}, pages, ['responseHeaders']);

async function getHeaders(tabId, url) {
  await pendingHeaders.get(tabId);
  const key = headersKey(tabId);
  const { [key]: entry } = await chrome.storage.session.get(key);
  return entry?.url === tabUrl(url) ? entry : { values: {}, redirects: [] };
}

function getMatches(technologies, { dom, xhr, ...signals }, { globals = {}, domProperties = {} }) {
  const detections = Wappalyzer.analyze(signals, technologies);
  const analyze = Wappalyzer.analyzeManyToMany;
  for (const technology of technologies) {
    detections.push(...analyze(technology, 'js', globals));
    if (technology.xhr.length) {
      for (const hostname of xhr) detections.push(...Wappalyzer.analyzeOneToOne(technology, 'xhr', hostname));
    }
    for (const [selector, rules] of Object.entries(technology.dom)) {
      const match = dom[selector];
      const properties = domProperties[selector];
      if (!match && !properties) continue;
      for (const rule of rules) {
        // One selector can have different rule shapes. Match each shape independently.
        const selected = { ...technology, dom: { [selector]: [rule] } };
        for (const field of ['exists', 'text']) {
          if (rule[field] && match) detections.push(...analyze(selected, 'dom.' + field, { [selector]: match[field] }));
        }
        for (const [field, values] of [['attributes', match?.attributes], ['properties', properties]]) {
          if (!values) continue;
          for (const key of Object.keys(rule[field] || {})) {
            if (values[key]) {
              // Property keys may include dots, so select the compiled pattern directly.
              const pattern = rule[field][key];
              const signal = { ...technology, dom: { [selector]: [{ field: pattern }] } };
              detections.push(...analyze(signal, 'dom.field', { [selector]: values[key] }));
            }
          }
        }
      }
    }
  }
  return detections;
}

function resolveTechnologies(signals, pageSignals, resources) {
  const seen = new Set(Wappalyzer.technologies);
  const hits = [
    ...getMatches(Wappalyzer.technologies, signals, pageSignals),
    ...resources.map(({ name, version }) => ({
      technology: Wappalyzer.getTechnology(name), pattern: { confidence: 100 }, version
    }))
  ];
  let resolved = Wappalyzer.resolve(hits);
  while (resolved.length) {
    const names = new Set(resolved.map(({ name }) => name));
    const categories = new Set(resolved.flatMap((tech) => tech.categories.map(({ id }) => id)));
    const eligible = new Set([
      ...Wappalyzer.requires.filter(({ name }) => names.has(name)).flatMap((entry) => entry.technologies),
      ...Wappalyzer.categoryRequires.filter(({ categoryId }) => categories.has(categoryId)).flatMap((entry) => entry.technologies)
    ]);
    const next = [...eligible].filter((tech) => !seen.has(tech));
    if (!next.length) break;
    next.forEach((tech) => seen.add(tech));
    hits.push(...getMatches(next, signals, pageSignals));
    resolved = Wappalyzer.resolve(hits);
  }
  return resolved.map((tech) => {
    const sources = [...new Set(resources.filter(({ name }) => name === tech.name).map(({ source }) => source))];
    if (tech.name === volcengineCdn) sources.push('Server: volc-dcdn');
    if (sources.length) return { ...tech, sources, thirdParty: tech.name === iconfontCdn };
    return tech;
  });
}

async function profile(tab) {
  const { id, url } = tab;
  const hostname = new URL(url).hostname;
  const { disabledHosts = [] } = await chrome.storage.local.get('disabledHosts');
  if (disabledHosts.includes(hostname)) return { url, hostname, disabled: true, technologies: [] };

  const { selectors, propertySelectors, globals } = await catalog();
  const [frame] = await chrome.scripting.executeScript({
    target: { tabId: id }, func: collectSignals, args: [selectors]
  });
  if (!frame?.result || tabUrl(frame.result.url) !== tabUrl(url)) throw new Error('Page changed during scan');
  const [main] = await chrome.scripting.executeScript({
    target: { tabId: id, documentIds: [frame.documentId] },
    world: 'MAIN', func: collectPageSignals, args: [globals, propertySelectors]
  });
  const [{ values: headers, redirects = [] }, resources] = await Promise.all([
    getHeaders(id, url),
    readResourceSignals(id, frame.documentId)
  ]);
  const technologies = resolveTechnologies({ ...frame.result, headers }, main?.result || {}, resources);
  const evidence = {
    https: new URL(url).protocol === 'https:',
    hsts: Boolean(headers['strict-transport-security']),
    csp: Boolean(headers['content-security-policy']),
    nosniff: Boolean(headers['x-content-type-options']?.some((value) => /^nosniff$/i.test(value.trim())))
  };
  return {
    url, hostname, technologies, evidence, redirects,
    identifiers: trackingIdentifiers(frame.result, resources), documentId: frame.documentId
  };
}

function scan(tab) {
  const { id, url } = tab;
  if (!supported(url)) return Promise.resolve({ unsupported: true, technologies: [] });
  const key = tabUrl(url);
  const current = scans.get(id);
  if (current?.key === key) return current.result;

  const result = profile(tab).then(async (data) => {
    const active = await chrome.tabs.get(id);
    if (!supported(active.url) || tabUrl(active.url) !== key || scans.get(id)?.result !== result) return data;
    const { disabledHosts = [] } = await chrome.storage.local.get('disabledHosts');
    const disabled = disabledHosts.includes(data.hostname);
    const count = disabled ? 0 : data.technologies.filter((item) => item.confidence === 100).length;
    await chrome.action.setBadgeText({ tabId: id, text: count ? String(count) : '' });
    if (!disabled && !data.disabled) {
      data.history = await saveObservation(data).catch(() => ({ enabled: true, timeline: [], error: true }));
    }
    return data;
  }).finally(() => {
    if (scans.get(id)?.result === result) scans.delete(id);
  });
  scans.set(id, { key, result });
  return result;
}

chrome.action.setBadgeBackgroundColor({ color: '#6b39bd' });

chrome.tabs.onUpdated.addListener((tabId, changes, tab) => {
  if (changes.status === 'loading') {
    scans.delete(tabId);
    chrome.action.setBadgeText({ tabId, text: '' }).catch(() => {});
  }
  if (changes.status === 'complete' && supported(tab.url)) scan(tab).catch(() => {});
});

chrome.tabs.onRemoved.addListener((tabId) => {
  scans.delete(tabId);
  Promise.all([pendingHeaders.get(tabId), pendingResources.get(tabId)])
    .then(() => chrome.storage.session.remove([headersKey(tabId), resourcesKey(tabId)])).catch(() => {});
});

const popupUrl = chrome.runtime.getURL('popup.html');
chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (sender.id !== chrome.runtime.id || sender.url !== popupUrl) return false;
  if (!['scan', 'site', 'toggle', 'track', 'clearHistory'].includes(message?.action) || !Number.isInteger(message.tabId)) return false;

  (async () => {
    const tab = await chrome.tabs.get(message.tabId);
    if (!supported(tab.url)) return { unsupported: true, technologies: [] };
    const { hostname } = new URL(tab.url);
    if (message.action === 'toggle') {
      const { disabledHosts = [] } = await chrome.storage.local.get('disabledHosts');
      const next = new Set(disabledHosts);
      if (message.enabled) next.delete(hostname);
      else next.add(hostname);
      await chrome.storage.local.set({ disabledHosts: [...next] });
      scans.delete(tab.id);
      if (!message.enabled) await chrome.action.setBadgeText({ tabId: tab.id, text: '' });
      return scan(tab);
    }
    if (message.action === 'track' || message.action === 'clearHistory') {
      if (cleanPageUrl(tab.url) !== message.page) throw new Error('Page changed during scan');
      await editHistory(tab.url, (entry) => message.action === 'clearHistory' ? null : {
        ...(entry || { timeline: [] }), enabled: Boolean(message.enabled)
      });
      return scan(tab);
    }
    if (message.action === 'site') {
      const { disabledHosts = [] } = await chrome.storage.local.get('disabledHosts');
      if (disabledHosts.includes(hostname)) return { disabled: true };
      const target = { tabId: tab.id };
      if (message.documentId) target.documentIds = [message.documentId];
      const [frame] = await chrome.scripting.executeScript({ target, func: collectPublicPage });
      if (!frame?.result || tabUrl(frame.result.url) !== tabUrl(tab.url)) throw new Error('Page changed during scan');
      const identifiers = Array.isArray(message.identifiers) ? message.identifiers.slice(0, 30) : [];
      return { ...frame.result, related: await relatedDomains(tab.url, identifiers) };
    }
    return scan(tab);
  })().then((data) => respond({ data }), (error) => respond({ error: error.message }));
  return true;
});
