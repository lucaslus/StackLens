const historyPrefix = 'history:';
const historyWrites = new Map();

function cleanPageUrl(value) {
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) return '';
    url.username = '';
    url.password = '';
    url.search = '';
    url.hash = '';
    return url.href;
  } catch {
    return '';
  }
}

function trackingIdentifiers({ scripts, scriptSrc }, resources) {
  const ids = new Map();
  const formats = [
    ['GTM', /\bGTM-[A-Z0-9]{4,14}\b/gi],
    ['Google Ads', /\bAW-\d{5,18}\b/gi],
    ['AdSense', /\b(?:ca-)?pub-\d{16}\b/gi]
  ];
  const add = (provider, value) => {
    if (ids.size < 30) ids.set(provider + ':' + value, { provider, value });
  };
  for (const { version, id } of resources) {
    if (version === 'GA4' && id) add('GA4', id);
  }
  const googleScripts = scriptSrc.filter((value) => {
    try {
      const host = new URL(value).hostname;
      return /(?:^|\.)(?:googletagmanager\.com|google-analytics\.com|googlesyndication\.com)$/.test(host);
    } catch {
      return false;
    }
  });
  const tags = scripts + '\n' + googleScripts.join('\n');
  for (const [provider, pattern] of formats) {
    for (const [value] of tags.matchAll(pattern)) add(provider, provider === 'AdSense' ? value.toLowerCase().replace(/^ca-/, '') : value.toUpperCase());
  }
  for (const [, value] of scripts.matchAll(/\bfbq\(\s*['"]init['"]\s*,\s*['"](\d{8,24})['"]/g)) add('Meta Pixel', value);
  return [...ids.values()];
}

async function editHistory(url, edit) {
  const key = historyPrefix + cleanPageUrl(url);
  const update = (historyWrites.get(key) || Promise.resolve()).catch(() => {}).then(async () => {
    const { [key]: saved } = await chrome.storage.local.get(key);
    const next = edit(saved);
    if (next === null) await chrome.storage.local.remove(key);
    else if (next && next !== saved) await chrome.storage.local.set({ [key]: next });
    return next || { enabled: false, timeline: [] };
  });
  historyWrites.set(key, update);
  try {
    return await update;
  } finally {
    if (historyWrites.get(key) === update) historyWrites.delete(key);
  }
}

function saveObservation(data) {
  const technologies = data.technologies.filter(({ confidence }) => confidence === 100)
    .map(({ name, version }) => ({ name, version }))
    .sort((a, b) => a.name.localeCompare(b.name)).slice(0, 300);
  return editHistory(data.url, (entry) => {
    if (!entry?.enabled) return entry;
    const now = Date.now();
    const previous = entry.timeline.at(-1);
    const changed = !previous || JSON.stringify(previous.technologies) !== JSON.stringify(technologies);
    const identifiers = data.identifiers;
    const timeline = changed ? [...entry.timeline, { at: now, technologies }].slice(-30) : entry.timeline;
    return { ...entry, firstSeen: entry.firstSeen || now, lastSeen: now, identifiers, timeline };
  });
}

async function relatedDomains(url, identifiers) {
  if (!identifiers.length) return [];
  const hostname = new URL(url).hostname;
  const current = new Set(identifiers.map(({ provider, value }) => provider + ':' + value));
  const saved = await chrome.storage.local.get(null);
  const matches = new Map();
  for (const [key, entry] of Object.entries(saved)) {
    if (!key.startsWith(historyPrefix) || !entry.identifiers?.length) continue;
    const tracked = new URL(key.slice(historyPrefix.length));
    if (tracked.hostname === hostname) continue;
    for (const id of entry.identifiers) {
      if (!current.has(id.provider + ':' + id.value)) continue;
      const match = { hostname: tracked.hostname, url: tracked.origin, ...id };
      matches.set(match.hostname + ':' + match.provider + ':' + match.value, match);
    }
  }
  return [...matches.values()].slice(0, 30);
}
