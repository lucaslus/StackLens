const googleAnalytics = 'Google Analytics';
const iconfontCdn = 'Alibaba Cloud CDN (Iconfont)';
const volcengineCdn = 'Volcengine CDN';
const resourceHosts = [
  'googletagmanager.com', 'google-analytics.com', 'analytics.google.com',
  'stats.g.doubleclick.net', 'at.alicdn.com'
];
const pendingResources = new Map();
const resourcesKey = (tabId) => 'resources:' + tabId;

function matchResource(url, type) {
  const { hostname, pathname, searchParams } = new URL(url);
  const source = hostname + pathname;
  const id = searchParams.get('id') || '';
  const target = searchParams.get('tid') || searchParams.get('measurement_id') || '';
  const ga4Id = /^G-[A-Z0-9]{6,20}$/i;
  const legacyId = /^UA-\d+-\d+$/i;
  const gaHost = /(?:^|\.)google-analytics\.com$/.test(hostname);

  if (hostname === 'at.alicdn.com' && /^\/t\/(?:c\/)?font_[\w.-]+\.(?:js|css|svg|eot|otf|ttf|woff2?)$/i.test(pathname)) {
    return { name: iconfontCdn, source };
  }
  if (type === 'script' && /(?:^|\.)googletagmanager\.com$/.test(hostname) && pathname === '/gtag/js') {
    if (ga4Id.test(id)) return { name: googleAnalytics, version: 'GA4', source, id: id.toUpperCase() };
    if (legacyId.test(id)) return { name: googleAnalytics, version: 'UA', source };
  }
  if (type === 'script' && gaHost && /^\/(?:ga|urchin|analytics)\.js$/.test(pathname)) {
    return { name: googleAnalytics, version: 'UA', source };
  }
  if (gaHost || hostname === 'analytics.google.com' || hostname === 'stats.g.doubleclick.net') {
    if (/^\/(?:g|mp)\/collect\/?$/.test(pathname)) {
      return { name: googleAnalytics, version: 'GA4', source, id: ga4Id.test(target) ? target.toUpperCase() : '' };
    }
    if (/^\/(?:(?:j|r)\/)?collect\/?$/.test(pathname) && (gaHost || legacyId.test(target))) {
      return { name: googleAnalytics, version: 'UA', source };
    }
  }
  return null;
}

chrome.webRequest.onCompleted.addListener(({ tabId, documentId, url, type, method, statusCode, documentLifecycle }) => {
  if (tabId < 0 || !documentId || documentLifecycle !== 'active' || method === 'OPTIONS'
    || !((statusCode >= 200 && statusCode < 300) || statusCode === 304)) return;
  const match = matchResource(url, type);
  if (!match) return;

  const key = resourcesKey(tabId);
  const update = (pendingResources.get(tabId) || Promise.resolve()).then(async () => {
    const [tab, { disabledHosts = [] }, { [key]: previous = [] }] = await Promise.all([
      chrome.tabs.get(tabId).catch(() => null),
      chrome.storage.local.get('disabledHosts'),
      chrome.storage.session.get(key)
    ]);
    if (!/^https?:\/\//i.test(tab?.url || '') || disabledHosts.includes(new URL(tab.url).hostname)) return;
    const entries = previous.filter((entry) => entry.documentId !== documentId
      || entry.source !== match.source || entry.id !== match.id || entry.version !== match.version);
    entries.push({ documentId, ...match });
    await chrome.storage.session.set({ [key]: entries.slice(-120) });
  }).catch(console.warn);
  pendingResources.set(tabId, update);
  update.finally(() => {
    if (pendingResources.get(tabId) === update) pendingResources.delete(tabId);
  });
}, {
  urls: resourceHosts.map((host) => '*://*.' + host + '/*'),
  types: ['script', 'image', 'stylesheet', 'font', 'xmlhttprequest', 'ping', 'other']
});

// Chrome can serve a resource from memory without emitting webRequest events.
function collectResourceTiming(hosts) {
  const resources = [];
  for (const entry of performance.getEntriesByType('resource')) {
    if (!((entry.responseStatus >= 200 && entry.responseStatus < 300) || entry.responseStatus === 304)) continue;
    const url = new URL(entry.name);
    if (hosts.some((host) => url.hostname === host || url.hostname.endsWith('.' + host))) {
      resources.push({ url: entry.name, type: entry.initiatorType });
    }
  }
  return resources.slice(-120);
}

async function readResourceSignals(tabId, mainDocumentId) {
  const frames = await chrome.scripting.executeScript({
    target: { tabId, allFrames: true }, func: collectResourceTiming, args: [resourceHosts]
  }).catch(() => []);
  if (frames.some((frame) => frame.frameId === 0 && frame.documentId !== mainDocumentId)) {
    throw new Error('Page changed during scan');
  }
  const documents = new Set([mainDocumentId, ...frames.map((frame) => frame.documentId)]);
  await pendingResources.get(tabId);
  const key = resourcesKey(tabId);
  const { [key]: entries = [] } = await chrome.storage.session.get(key);
  return [
    ...entries.filter((entry) => documents.has(entry.documentId)),
    ...frames.flatMap((frame) => (frame.result || []).map(({ url, type }) => matchResource(url, type)).filter(Boolean))
  ];
}
