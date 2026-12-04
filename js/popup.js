const copy = {
  en: {
    technology: 'Technologies', site: 'Site profile', history: 'History', export: 'Export CSV', settings: 'Settings',
    theme: 'Switch theme', disable: 'Pause detection on this domain', enable: 'Enable detection on this domain',
    uncertain: 'Show detections below 100% confidence', crawl: 'Read the site’s public contact and about pages',
    loading: 'Detecting technologies…', siteLoading: 'Reading website details…', readingPages: 'Reading linked public pages…',
    unsupported: 'Open an HTTP or HTTPS page to scan it.', disabled: 'Detection is paused for this domain.',
    failed: 'This page could not be scanned. Try opening it in a regular website tab, then rescan.',
    noTech: 'No technologies detected.', noSite: 'No public website details found.',
    checkDNS: 'Check DNS', dnsNote: 'Sends domain names to Cloudflare DNS only when clicked.',
    checkingDNS: 'Checking DNS…', dnsFailed: 'DNS lookup failed', dnsEmpty: 'No matching record found',
    dnsNullMX: 'Domain advertises that it accepts no mail', dnsNoMX: 'No explicit MX record',
    present: 'Present', found: 'Observed', source: 'Source', inferred: 'From website metadata',
    refresh: 'Rescan', pin: 'Pin category', unpin: 'Unpin category', thirdParty: 'Third-party resource',
    track: 'Track this page', stopTracking: 'Stop tracking', clearHistory: 'Clear history',
    clearConfirm: 'Clear the saved history for this page?',
    historyNote: 'History starts when you track this page and updates when Chrome scans it.',
    historyPaused: 'Tracking is paused. Saved scans are available below.',
    historyFailed: 'Could not save a local observation.',
    first: 'First scan', last: 'Latest scan', baseline: 'Baseline', detected: 'Detected',
    added: 'Newly detected', missing: 'No longer detected', updated: 'Version changed',
    otherDomain: 'Also seen on', redirect: 'HTTP redirect',
    spend: ['Very low', 'Low', 'Medium', 'High', 'Very high'],
    groups: { company: 'Company information', contact: 'Contact details', social: 'Social media', metadata: 'Metadata', locale: 'Locale', signals: 'Signals', security: 'Security', redirects: 'Observed redirect chain', trackers: 'Public tracking identifiers', dns: 'DNS and mail domains' },
    fields: {
      companyName: 'Company name', inferredName: 'Likely name', about: 'About', industry: 'Industry', companyType: 'Organization type',
      founded: 'Founded', companySize: 'Employees', address: 'Address', employee: 'Team members', founder: 'Founders',
      email: 'Public email', phone: 'Phone', whatsapp: 'WhatsApp', title: 'Page title', description: 'Description',
      canonical: 'Canonical URL', siteName: 'Site name', generator: 'Generator', copyright: 'Copyright', author: 'Author',
      keyword: 'Keywords', schema: 'Schema.org types', language: 'Page language', languages: 'Alternate languages',
      technologySpend: 'Estimated technology spend', protocol: 'Protocol', hsts: 'HSTS', csp: 'Content Security Policy',
      nosniff: 'X-Content-Type-Options', mx: 'Mail exchange (MX)', spf: 'SPF', dmarc: 'DMARC'
    }
  },
  zh: {
    technology: '技术栈', site: '网站资料', history: '历史', export: '导出 CSV', settings: '设置',
    theme: '切换主题', disable: '暂停此域名的检测', enable: '启用此域名的检测',
    uncertain: '显示置信度低于 100% 的技术', crawl: '读取网站公开的联系与关于页面',
    loading: '正在检测技术栈…', siteLoading: '正在读取网站资料…', readingPages: '正在读取公开的站内页面…',
    unsupported: '打开 HTTP 或 HTTPS 网页后即可检测。', disabled: '已暂停此域名的检测。',
    failed: '无法检测此页面。请打开普通网页后重试。',
    noTech: '未检测到技术。', noSite: '未找到公开的网站资料。',
    checkDNS: '检查 DNS', dnsNote: '点击后仅向 Cloudflare DNS 发送域名。',
    checkingDNS: '正在检查 DNS…', dnsFailed: 'DNS 查询失败', dnsEmpty: '未查到相应记录',
    dnsNullMX: '域名明确声明不接收邮件', dnsNoMX: '未发现显式 MX 记录',
    present: '存在', found: '已观察到', source: '来源', inferred: '根据网站元数据推断',
    refresh: '重新检测', pin: '置顶分类', unpin: '取消置顶', thirdParty: '第三方资源',
    track: '记录此页面', stopTracking: '停止记录', clearHistory: '清除历史',
    clearConfirm: '清除这个页面已保存的历史记录？',
    historyNote: '开启后从本次开始记录，Chrome 每次扫描此页面时更新。',
    historyPaused: '已停止记录，仍可查看之前的扫描结果。',
    historyFailed: '无法保存本次本地扫描结果。',
    first: '首次扫描', last: '最近扫描', baseline: '初始快照', detected: '检出',
    added: '新增检出', missing: '本次未检出', updated: '版本变化',
    otherDomain: '也在这些域名观察到', redirect: 'HTTP 跳转',
    spend: ['很低', '低', '中等', '高', '很高'],
    groups: { company: '公司信息', contact: '联系方式', social: '社交媒体', metadata: '页面元数据', locale: '语言', signals: '估算信号', security: '安全信息', redirects: '本次导航的跳转链', trackers: '公开追踪标识', dns: 'DNS 与邮件域名' },
    fields: {
      companyName: '公司名称', inferredName: '推断名称', about: '简介', industry: '行业', companyType: '组织类型',
      founded: '成立时间', companySize: '员工人数', address: '地址', employee: '团队成员', founder: '创始人',
      email: '公开邮箱', phone: '电话', whatsapp: 'WhatsApp', title: '页面标题', description: '描述',
      canonical: '规范网址', siteName: '站点名称', generator: '生成器', copyright: '版权信息', author: '作者',
      keyword: '关键词', schema: 'Schema.org 类型', language: '页面语言', languages: '其他语言',
      technologySpend: '估算技术支出', protocol: '协议', hsts: 'HSTS', csp: '内容安全策略',
      nosniff: 'X-Content-Type-Options', mx: '邮件交换记录（MX）', spf: 'SPF', dmarc: 'DMARC'
    }
  }
};

const language = chrome.i18n.getUILanguage().startsWith('zh') ? 'zh' : 'en';
const t = copy[language];
const get = (id) => document.getElementById(id);
const elements = {
  techTab: get('tech-tab'), siteTab: get('site-tab'), tech: get('technology'), site: get('site'),
  historyTab: get('history-tab'), history: get('history'), timeline: get('timeline'),
  historyStatus: get('history-status'), track: get('track'), clearHistory: get('clear-history'),
  techStatus: get('tech-status'), siteStatus: get('site-status'), detections: get('detections'),
  details: get('details'), dnsActions: get('dns-actions'), dns: get('check-dns'), export: get('export'),
  content: get('content'), footer: get('footer'), hostname: get('hostname'), refresh: get('refresh'), toggle: get('site-switch'),
  settings: get('settings'), settingsToggle: get('settings-toggle'), theme: get('theme-toggle'),
  uncertain: get('uncertain'), crawl: get('crawl')
};
const tabs = [
  ['technology', elements.techTab, elements.tech],
  ['site', elements.siteTab, elements.site],
  ['history', elements.historyTab, elements.history]
];
const options = { theme: '', showUncertain: true, crawlPublicPages: true, pinnedCategory: null };
let tabId;
let active = 'technology';
let scanData;
let siteRows = [];
let dnsRows = [];
let siteTask;
let siteLoading = false;
let generation = 0;

function buttonLabel(button, label) {
  button.title = label;
  button.setAttribute('aria-label', label);
}

function setStatus(element, message = '', compact = false) {
  element.textContent = message;
  element.hidden = !message;
  element.classList.toggle('compact', compact);
}

function node(tag, className = '', value = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = value;
  return element;
}

function link(url, label, className = '', protocols = ['https:', 'http:']) {
  if (!url) return node('span', className, label);
  try {
    if (!protocols.includes(new URL(url).protocol)) return node('span', className, label);
  } catch {
    return node('span', className, label);
  }
  const anchor = node('a', className, label);
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

async function send(action, properties = {}) {
  const result = await chrome.runtime.sendMessage({ action, tabId, ...properties });
  if (!result || result.error) throw new Error(result?.error || 'No response from scanner');
  return result.data;
}

function applyTheme() {
  const theme = options.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
}

function visibleTechnologies() {
  return (scanData?.technologies || []).filter(({ confidence }) => options.showUncertain || confidence === 100);
}

function updateExport() {
  const hasDetails = active === 'site' && (siteRows.length || dnsRows.length);
  const hasHistory = active === 'history' && scanData?.history?.timeline.length;
  elements.export.disabled = (active === 'site' && siteLoading)
    || (!visibleTechnologies().length && !hasDetails && !hasHistory);
}

function paintTechnologies(focusedCategory) {
  const technologies = visibleTechnologies();
  elements.detections.replaceChildren();
  elements.detections.hidden = !technologies.length;
  if (!technologies.length) {
    setStatus(elements.techStatus, scanData?.disabled ? t.disabled : scanData?.unsupported ? t.unsupported : t.noTech);
    updateExport();
    return;
  }
  setStatus(elements.techStatus);
  const groups = new Map();
  for (const technology of technologies) {
    for (const category of technology.categories) {
      if (!groups.has(category.id)) groups.set(category.id, { ...category, technologies: [] });
      groups.get(category.id).technologies.push(technology);
    }
  }
  const sorted = [...groups.values()].sort((a, b) =>
    Number(b.id === options.pinnedCategory) - Number(a.id === options.pinnedCategory)
    || b.priority - a.priority || a.name.localeCompare(b.name));
  let pinToFocus;
  for (const category of sorted) {
    const section = node('section', 'category');
    const header = node('div', 'category-header');
    const heading = node('h2', 'category-heading', category.name);
    const pinned = options.pinnedCategory === category.id;
    const pin = node('button', 'pin', pinned ? '★' : '☆');
    pin.type = 'button';
    buttonLabel(pin, (pinned ? t.unpin : t.pin) + ' · ' + category.name);
    pin.setAttribute('aria-pressed', String(pinned));
    if (category.id === focusedCategory) pinToFocus = pin;
    pin.addEventListener('click', async () => {
      options.pinnedCategory = pinned ? null : category.id;
      await chrome.storage.local.set({ pinnedCategory: options.pinnedCategory });
      paintTechnologies(document.activeElement === pin ? category.id : undefined);
    });
    header.append(heading, pin);
    const list = node('ul', 'technology-list');
    section.append(header, list);

    for (const tech of category.technologies.sort((a, b) => a.name.localeCompare(b.name))) {
      const row = link(tech.website, '', 'technology');
      row.title = [tech.description, ...(tech.sources || [])].filter(Boolean).join('\n');
      const icon = node('span', 'technology-icon');
      const image = node('img');
      image.alt = '';
      image.src = 'vendor/icons/' + encodeURIComponent(tech.icon || 'default.svg');
      image.addEventListener('error', () => { image.src = 'vendor/icons/default.svg'; }, { once: true });
      icon.append(image);
      const label = node('span', 'technology-label', tech.name);
      if (tech.thirdParty) label.append(node('span', 'resource-scope', t.thirdParty));
      row.append(icon, label);
      if (tech.version || tech.confidence < 100) {
        const meta = node('span', 'technology-meta');
        if (tech.version) meta.append(node('span', 'version', tech.version));
        if (tech.confidence < 100) meta.append(node('span', 'confidence', tech.confidence + '%'));
        row.append(meta);
      }
      const item = node('li');
      item.append(row);
      list.append(item);
    }
    elements.detections.append(section);
  }
  pinToFocus?.focus();
  updateExport();
}

function technologySpend(technologies) {
  const prices = { low: 1, mid: 3, high: 8, poa: 5 };
  const points = technologies.reduce((sum, tech) =>
    sum + Math.max(0, ...tech.pricing.map((price) => prices[price] || 0)), 0);
  return t.spend[points >= 24 ? 4 : points >= 8 ? 3 : points >= 3 ? 2 : points ? 1 : 0];
}

function consolidate(pages) {
  const rows = pages.flatMap((page, index) => page.rows.filter((row) =>
    index === 0 || !['metadata', 'locale'].includes(row.group)));
  if (!rows.some((row) => row.field === 'companyName')) {
    const siteName = rows.find((row) => row.field === 'siteName');
    if (siteName) rows.push({ ...siteName, group: 'company', field: 'inferredName' });
  }
  const { technologies, evidence, redirects, identifiers } = scanData;
  const derived = (group, field, value) => ({ group, field, value, source: pages[0].source });
  if (technologies.length) {
    rows.push(derived('signals', 'technologySpend', technologySpend(technologies.filter((tech) => tech.confidence === 100))));
  }
  rows.push(derived('security', 'protocol', evidence.https ? 'HTTPS' : 'HTTP'));
  for (const field of ['hsts', 'csp', 'nosniff']) {
    if (evidence[field]) rows.push(derived('security', field, t.found));
  }
  for (const step of redirects) {
    rows.push({ group: 'redirects', field: 'redirect', value: step.status + ' · ' + step.from + ' → ' + step.to,
      href: step.to, source: step.from });
  }
  for (const { provider, value } of identifiers) rows.push(derived('trackers', provider, value));
  for (const match of pages[0].related || []) {
    rows.push({ group: 'trackers', field: 'otherDomain', value: match.hostname + ' · ' + match.provider + ' ' + match.value,
      href: match.url, source: match.url });
  }
  const unique = new Map();
  for (const row of rows) {
    const key = row.field + '\n' + row.value.toLowerCase();
    if (!unique.has(key)) unique.set(key, row);
  }
  return [...unique.values()];
}

function paintSite() {
  const rows = [...siteRows, ...dnsRows];
  elements.details.replaceChildren();
  for (const [group, title] of Object.entries(t.groups)) {
    const fields = new Map();
    for (const row of rows.filter((item) => item.group === group)) {
      if (!fields.has(row.field)) fields.set(row.field, []);
      fields.get(row.field).push(row);
    }
    if (!fields.size) continue;
    const panel = node('section', 'panel');
    const list = node('dl');
    panel.append(node('h2', '', title), list);
    for (const [field, values] of fields) {
      const detail = node('div', 'detail-row');
      const content = node('dd');
      for (const row of values) {
        const item = node('div', 'detail-value');
        item.append(link(row.href, row.value, '', ['http:', 'https:', 'mailto:', 'tel:']));
        if (row.source) item.append(link(row.source, t.source, 'source'));
        content.append(item);
      }
      detail.append(node('dt', '', t.fields[field] || t[field] || field), content);
      list.append(detail);
    }
    elements.details.append(panel);
  }
  elements.dnsActions.hidden = !rows.length || !isPublicDomain(scanData.hostname);
  updateExport();
}

async function readPublicPage(url, origin) {
  if (new URL(url).origin !== origin) return null;
  const response = await fetch(url, {
    credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(4500)
  });
  if (!response.ok || !/text\/html|application\/xhtml\+xml/i.test(response.headers.get('content-type') || '')) return null;
  const reader = response.body?.getReader();
  if (!reader) return null;
  const type = response.headers.get('content-type') || '';
  const charset = /charset\s*=\s*["']?([a-z0-9_-]+)/i.exec(type)?.[1];
  let decoder;
  try {
    decoder = new TextDecoder(charset || 'utf-8');
  } catch {
    decoder = new TextDecoder();
  }
  let size = 0;
  let html = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 1_100_000) return null;
      html += decoder.decode(value, { stream: true });
    }
    html += decoder.decode();
  } finally {
    await reader.cancel().catch(() => {});
  }
  // Parse into a detached template so images, frames, and other subresources cannot load.
  const detached = document.implementation.createHTMLDocument('');
  const template = detached.createElement('template');
  template.innerHTML = html;
  const scope = {
    title: template.content.querySelector('title')?.textContent || '',
    documentElement: { lang: '' },
    querySelector: (selector) => template.content.querySelector(selector),
    querySelectorAll: (selector) => template.content.querySelectorAll(selector)
  };
  return collectPublicPage(scope, url);
}

function loadSite() {
  if (siteTask) return siteTask;
  if (!scanData || scanData.disabled || scanData.unsupported) return;
  const version = generation;
  siteLoading = true;
  updateExport();
  siteTask = (async () => {
    setStatus(elements.siteStatus, t.siteLoading);
    const page = await send('site', { documentId: scanData.documentId, identifiers: scanData.identifiers });
    if (version !== generation) return;
    if (!page?.rows) throw new Error('No document');
    siteRows = consolidate([page]);
    paintSite();

    if (options.crawlPublicPages && page.links.length) {
      setStatus(elements.siteStatus, t.readingPages, true);
      const origin = new URL(page.url).origin;
      const outcomes = await Promise.allSettled(page.links.slice(0, 4).map((url) => readPublicPage(url, origin)));
      if (version !== generation) return;
      const pages = outcomes.filter((result) => result.status === 'fulfilled' && result.value)
        .map((result) => result.value);
      siteRows = consolidate([page, ...pages]);
      paintSite();
    }
    setStatus(elements.siteStatus, siteRows.length ? '' : t.noSite);
  })().catch(() => {
    if (version !== generation) return;
    setStatus(elements.siteStatus, t.failed);
    siteTask = null;
  }).finally(() => {
    if (version === generation) {
      siteLoading = false;
      updateExport();
    }
  });
  return siteTask;
}

function isPublicDomain(value) {
  return /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]+)$/i.test(value)
    && !/\.(?:local|localhost|lan|test|invalid|example|internal|onion|corp|home)$/i.test(value);
}

const DNS_ENDPOINT = 'https://cloudflare-dns.com/dns-query';

async function dnsRecord(domain, type, accept) {
  const url = new URL(DNS_ENDPOINT);
  url.search = new URLSearchParams({ name: domain, type });
  try {
    const response = await fetch(url, {
      headers: { accept: 'application/dns-json' }, credentials: 'omit', redirect: 'error',
      signal: AbortSignal.timeout(6000)
    });
    if (!response.ok) throw new Error('DNS endpoint failed');
    const data = await response.json();
    if (![0, 3].includes(data.Status) || data.TC) throw new Error('DNS query failed');
    const matches = (data.Answer || []).filter((answer) => answer.type === (type === 'MX' ? 15 : 16))
      .map(({ data }) => data.replace(/"\s+"/g, '').replace(/^"|"$/g, '')).filter(accept);
    if (type === 'MX') {
      if (matches.length === 1 && /^0\s+\.$/.test(matches[0])) return t.dnsNullMX;
      if (!matches.length) return t.dnsNoMX;
    }
    return matches.slice(0, 5).join(' · ') || t.dnsEmpty;
  } catch {
    return t.dnsFailed;
  }
}

async function checkDNS() {
  const version = generation;
  elements.dns.disabled = true;
  elements.dns.textContent = t.checkingDNS;
  try {
    const host = scanData.hostname.replace(/^www\./, '');
    const domains = new Set([host]);
    for (const { field, value } of siteRows) {
      if (field === 'email') {
        const domain = value.split('@').pop().toLowerCase();
        if (isPublicDomain(domain) && domains.size < 5) domains.add(domain);
      }
    }
    const check = async (field, domain, type, accept) => ({
      group: 'dns', field, value: domain + ' · ' + await dnsRecord(domain, type, accept), source: DNS_ENDPOINT
    });
    const results = await Promise.all([
      ...[...domains].map((domain) => check('mx', domain, 'MX', () => true)),
      check('spf', host, 'TXT', (value) => /^v=spf1(?:\s|$)/i.test(value)),
      check('dmarc', '_dmarc.' + host, 'TXT', (value) => /^v=dmarc1(?:;|\s|$)/i.test(value))
    ]);
    if (version === generation) {
      dnsRows = results;
      paintSite();
    }
  } finally {
    if (version === generation) {
      elements.dns.disabled = false;
      elements.dns.textContent = t.checkDNS;
    }
  }
}

const formatDate = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'medium' });
const versionText = ({ name, version }) => name + (version ? ' ' + version : '');

function paintHistory() {
  const history = scanData?.history;
  const timeline = history?.timeline || [];
  elements.track.disabled = !history || Boolean(history.error);
  elements.track.textContent = history?.enabled ? t.stopTracking : t.track;
  elements.clearHistory.hidden = !timeline.length;
  const message = history?.error ? t.historyFailed : history?.lastSeen
    ? [!history.enabled && t.historyPaused, t.first + ' ' + formatDate.format(history.firstSeen),
      t.last + ' ' + formatDate.format(history.lastSeen)].filter(Boolean).join(' · ')
    : t.historyNote;
  setStatus(elements.historyStatus, message);
  elements.timeline.replaceChildren();

  for (let index = timeline.length - 1; index >= 0; index--) {
    const current = timeline[index];
    const previous = timeline[index - 1];
    const panel = node('section', 'panel snapshot');
    const heading = node('h2', '', formatDate.format(current.at));
    panel.append(heading);
    if (!previous) {
      const baseline = current.technologies.map(versionText).join(' · ');
      panel.append(node('p', 'baseline', t.baseline + ' · ' + current.technologies.length + ' ' + t.detected.toLowerCase()));
      if (baseline) panel.append(node('p', 'baseline-names', baseline));
    } else {
      const before = new Map(previous.technologies.map((technology) => [technology.name, technology]));
      const after = new Map(current.technologies.map((technology) => [technology.name, technology]));
      const added = current.technologies.filter((technology) => !before.has(technology.name)).map(versionText);
      const missing = previous.technologies.filter((technology) => !after.has(technology.name)).map(versionText);
      const updated = current.technologies.filter((technology) =>
        before.has(technology.name) && before.get(technology.name).version !== technology.version)
        .map((technology) => versionText(before.get(technology.name)) + ' → ' + (technology.version || '—'));
      for (const [label, changes] of [[t.added, added], [t.missing, missing], [t.updated, updated]]) {
        if (changes.length) panel.append(node('p', 'change', label + ' · ' + changes.join(' · ')));
      }
    }
    elements.timeline.append(panel);
  }
  updateExport();
}

function historyAction(action, properties = {}) {
  const url = new URL(scanData.url);
  url.search = '';
  url.hash = '';
  url.username = '';
  url.password = '';
  return refresh(action, { page: url.href, ...properties });
}

function csvCell(value = '') {
  let cell = String(value);
  if (/^[\s\u0000-\u001f]*[=+@-]|^[\t\r\n]/.test(cell)) cell = "'" + cell;
  return '"' + cell.replaceAll('"', '""') + '"';
}

function exportCsv() {
  const rows = [['Type', 'Group', 'Name', 'Value', 'Version', 'Confidence', 'URL', 'Source']];
  const source = new URL(scanData.url);
  source.search = '';
  source.hash = '';
  source.username = '';
  source.password = '';
  for (const tech of visibleTechnologies()) {
    rows.push(['Technology', tech.categories.map(({ name }) => name).join('; '), tech.name,
      [tech.thirdParty ? t.thirdParty : '', ...(tech.sources || [])].filter(Boolean).join(' · '),
      tech.version, tech.confidence + '%', tech.website || '', source.href]);
  }
  if (active === 'site') {
    for (const row of [...siteRows, ...dnsRows]) {
      rows.push(['Site profile', t.groups[row.group], t.fields[row.field] || t[row.field] || row.field,
        row.value, '', '', row.href || '', row.source || '']);
    }
  }
  if (active === 'history') {
    for (const snapshot of scanData.history?.timeline || []) {
      if (!snapshot.technologies.length) {
        rows.push(['History', new Date(snapshot.at).toISOString(), '', t.noTech, '', '', '', source.href]);
      }
      for (const tech of snapshot.technologies) {
        rows.push(['History', new Date(snapshot.at).toISOString(), tech.name, '', tech.version, '100%', '', source.href]);
      }
    }
  }
  const csv = '\uFEFF' + rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'stacklens-' + scanData.hostname.replace(/[^a-z0-9.-]/gi, '_') + '.csv';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 15_000);
}

function selectTab(next, focus = false) {
  const changed = active !== next;
  active = next;
  for (const [name, tab, panel] of tabs) {
    const selected = active === name;
    panel.hidden = !selected;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focus) tab.focus();
  }
  if (active === 'site') loadSite();
  if (active === 'history') paintHistory();
  if (changed) elements.content.scrollTop = 0;
  updateExport();
}

async function refresh(action = 'scan', properties = {}) {
  const version = ++generation;
  scanData = null;
  siteTask = null;
  siteLoading = false;
  siteRows = [];
  dnsRows = [];
  elements.detections.hidden = true;
  elements.details.replaceChildren();
  elements.dnsActions.hidden = true;
  elements.dns.disabled = false;
  elements.dns.textContent = t.checkDNS;
  elements.toggle.disabled = true;
  elements.track.disabled = true;
  elements.clearHistory.hidden = true;
  elements.timeline.replaceChildren();
  setStatus(elements.historyStatus, t.loading);
  elements.refresh.disabled = true;
  setStatus(elements.techStatus, t.loading);
  setStatus(elements.siteStatus, t.siteLoading);
  updateExport();
  try {
    const data = await send(action, properties);
    if (version !== generation) return;
    scanData = data;
    elements.footer.hidden = !data.hostname;
    elements.hostname.title = elements.hostname.textContent = data.hostname || '';
    elements.toggle.disabled = !data.hostname;
    elements.toggle.setAttribute('aria-pressed', String(!data.disabled));
    buttonLabel(elements.toggle, data.disabled ? t.enable : t.disable);
    elements.siteTab.disabled = Boolean(data.unsupported || data.disabled);
    paintTechnologies();
    elements.historyTab.disabled = elements.siteTab.disabled;
    if (elements.siteTab.disabled) selectTab('technology');
    if (active === 'history') paintHistory();
    if (active === 'site') loadSite();
  } catch {
    if (version !== generation) return;
    setStatus(elements.techStatus, t.failed);
    setStatus(elements.siteStatus, t.failed);
    setStatus(elements.historyStatus, t.failed);
    elements.footer.hidden = false;
  } finally {
    if (version === generation) elements.refresh.disabled = false;
  }
}

async function init() {
  document.documentElement.lang = language;
  for (const element of document.querySelectorAll('[data-text]')) element.textContent = t[element.dataset.text];
  buttonLabel(elements.settingsToggle, t.settings);
  buttonLabel(elements.theme, t.theme);
  buttonLabel(elements.toggle, t.disable);
  Object.assign(options, await chrome.storage.local.get(Object.keys(options)));
  applyTheme();
  elements.uncertain.checked = options.showUncertain;
  elements.crawl.checked = options.crawlPublicPages;

  elements.settingsToggle.addEventListener('click', () => {
    elements.settings.hidden = !elements.settings.hidden;
    elements.settingsToggle.setAttribute('aria-expanded', String(!elements.settings.hidden));
  });
  elements.theme.addEventListener('click', async () => {
    options.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    await chrome.storage.local.set({ theme: options.theme });
  });
  elements.uncertain.addEventListener('change', async () => {
    options.showUncertain = elements.uncertain.checked;
    if (scanData) paintTechnologies();
    await chrome.storage.local.set({ showUncertain: options.showUncertain });
  });
  elements.crawl.addEventListener('change', async () => {
    options.crawlPublicPages = elements.crawl.checked;
    await chrome.storage.local.set({ crawlPublicPages: options.crawlPublicPages });
    if (active === 'site') refresh();
  });
  for (const [name, tab] of tabs) tab.addEventListener('click', () => selectTab(name));
  elements.techTab.parentElement.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const enabled = tabs.filter(([, tab]) => !tab.disabled).map(([name]) => name);
    const index = enabled.indexOf(active);
    const step = event.key === 'ArrowLeft' ? -1 : 1;
    const next = event.key === 'Home' ? enabled[0] : event.key === 'End' ? enabled.at(-1)
      : enabled[(index + step + enabled.length) % enabled.length];
    selectTab(next, true);
  });
  elements.track.addEventListener('click', () => historyAction('track', { enabled: !scanData.history.enabled }));
  elements.clearHistory.addEventListener('click', () => {
    if (confirm(t.clearConfirm)) historyAction('clearHistory');
  });
  elements.export.addEventListener('click', exportCsv);
  elements.dns.addEventListener('click', checkDNS);
  elements.refresh.addEventListener('click', () => refresh());
  elements.toggle.addEventListener('click', () => refresh('toggle', { enabled: Boolean(scanData?.disabled) }));

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  tabId = tab?.id;
  if (!tabId) {
    setStatus(elements.techStatus, t.unsupported);
    return;
  }
  await refresh();
}

init().catch(() => setStatus(elements.techStatus, t.failed));
