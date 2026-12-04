function collectPublicPage(root = document, pageUrl = location.href) {
  const page = new URL(pageUrl);
  const source = new URL(page.origin + page.pathname).href;
  const rows = [];
  const candidates = new Map();
  const seen = new Set();
  const clean = (value) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, 550) : '';

  function webLink(value) {
    try {
      const url = new URL(value, page);
      if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) return url;
    } catch {
      // Skip malformed URLs.
    }
    return null;
  }

  function add(group, field, value, href = '') {
    value = clean(value);
    const key = field + '\n' + value.toLowerCase();
    if (!value || seen.has(key) || rows.length >= 100) return;
    seen.add(key);
    rows.push({ group, field, value, href, source });
  }

  function addEmail(value) {
    const email = clean(value).replace(/^mailto:/i, '').split('?')[0];
    if (/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email)) {
      add('contact', 'email', email, 'mailto:' + email);
    }
  }

  function addPhone(value, field = 'phone') {
    const phone = clean(value).replace(/^tel:/i, '');
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 19) return;
    const href = field === 'whatsapp' ? 'https://wa.me/' + digits : 'tel:' + (phone.startsWith('+') ? '+' : '') + digits;
    add('contact', field, phone, href);
  }

  const socialProfiles = {
    'linkedin.com': ['LinkedIn', /^\/(?:company|school|in|showcase)\/[^/]+/i],
    'x.com': ['X', /^\/(?!share|intent|search|home|i\/)[\w]{1,30}\/?$/i],
    'twitter.com': ['X', /^\/(?!share|intent|search|home|i\/)[\w]{1,30}\/?$/i],
    'facebook.com': ['Facebook', /^\/(?!shar|dialog|login|plugins|watch|reel|photo|help)[^/]+(?:\/[^/]+)?\/?$/i],
    'instagram.com': ['Instagram', /^\/(?!p\/|reels?\/|stories\/|explore\/)[\w.]+\/?$/i],
    'github.com': ['GitHub', /^\/(?!topics|marketplace|explore|features|login|sponsors)[\w-]+\/?$/i],
    'youtube.com': ['YouTube', /^\/(?:@[^/]+|(?:channel|c|user)\/[^/]+)\/?$/i],
    'tiktok.com': ['TikTok', /^\/@[^/]+\/?$/i],
    'pinterest.com': ['Pinterest', /^\/(?!pin\/|search\/)[\w-]+\/?$/i],
    'weibo.com': ['微博', /^\/(?:u\/)?[\w-]+\/?$/i],
    'bilibili.com': ['哔哩哔哩', /^\/\d+\/?$/]
  };

  function addSocial(value) {
    const url = webLink(value);
    if (!url) return;
    const domain = url.hostname.replace(/^(www|m|space)\./, '');
    if (domain === 'wa.me') return addPhone(url.pathname.slice(1), 'whatsapp');
    if (domain === 'api.whatsapp.com') return addPhone(url.searchParams.get('phone'), 'whatsapp');
    const entry = Object.hasOwn(socialProfiles, domain) && socialProfiles[domain];
    if (!entry || !entry[1].test(url.pathname)) return;
    const href = 'https://' + url.hostname + url.pathname.replace(/\/$/, '');
    add('social', entry[0], href, href);
  }

  const meta = (name) => root.querySelector('meta[name="' + name + '"],meta[property="' + name + '"]')?.content;
  const canonical = webLink(root.querySelector('link[rel="canonical"]')?.getAttribute('href') || source);
  add('metadata', 'title', root.title);
  add('metadata', 'description', meta('description') || meta('og:description'));
  if (canonical) {
    canonical.hash = '';
    add('metadata', 'canonical', canonical.href, canonical.href);
  }
  add('metadata', 'siteName', meta('og:site_name'));
  add('metadata', 'generator', meta('generator'));
  add('metadata', 'copyright', meta('copyright'));
  add('metadata', 'author', meta('author'));
  add('locale', 'language', root.documentElement.lang || meta('og:locale'));
  for (const alternate of Array.from(root.querySelectorAll('link[rel="alternate"][hreflang]')).slice(0, 25)) {
    if (alternate.hreflang !== 'x-default') add('locale', 'languages', alternate.hreflang);
  }
  for (const keyword of (meta('keywords') || '').split(/[,，]/).slice(0, 20)) add('metadata', 'keyword', keyword);

  function label(value) {
    if (typeof value === 'string') return value;
    if (typeof value?.name === 'string') return value.name;
    return '';
  }

  function addAddress(address) {
    if (Array.isArray(address)) return address.slice(0, 6).forEach(addAddress);
    if (typeof address === 'string') return add('company', 'address', address);
    if (!address) return;
    add('company', 'address', [
      address.streetAddress, address.addressLocality, address.addressRegion,
      address.postalCode, label(address.addressCountry)
    ].map(clean).filter(Boolean).join(', '));
  }

  const companyTypes = /organization$|business$|corporation$|store$|^restaurant$|^hotel$|^bankorcreditunion$|^governmentoffice$|^professionalservice$/i;
  let visited = 0;
  function visit(value, depth = 0) {
    if (!value || typeof value !== 'object' || depth > 10 || ++visited > 850) return;
    if (Array.isArray(value)) {
      for (const child of value.slice(0, 100)) visit(child, depth + 1);
      return;
    }
    const types = [value['@type']].flat().filter((type) => typeof type === 'string')
      .map((type) => type.split(/[\/#]/).pop());
    for (const type of types) add('metadata', 'schema', type);
    const isCompany = types.some((type) => companyTypes.test(type));
    if (isCompany) {
      add('company', 'companyName', value.legalName || value.name);
      add('company', 'about', value.description);
      add('company', 'industry', label(value.industry));
      add('company', 'companyType', types.filter((type) => companyTypes.test(type)).join(', '));
      add('company', 'founded', value.foundingDate);
      const size = value.numberOfEmployees;
      const count = size && typeof size === 'object'
        ? size.value ?? [size.minValue, size.maxValue].filter((part) => part != null).join('–')
        : size;
      if (typeof count === 'number' || typeof count === 'string') add('company', 'companySize', String(count));
      addAddress(value.address);
      for (const employee of [value.employee, value.employees].flat(2).slice(0, 30)) {
        if (label(employee)) add('company', 'employee', [label(employee), label(employee.jobTitle)].filter(Boolean).join(' · '));
      }
      for (const founder of [value.founder].flat().slice(0, 10)) add('company', 'founder', label(founder));
    }
    if (isCompany || types.includes('ContactPoint')) {
      for (const email of [value.email].flat()) addEmail(email);
      for (const phone of [value.telephone].flat()) addPhone(phone);
      for (const social of [value.sameAs].flat().slice(0, 20)) {
        if (typeof social === 'string') addSocial(social);
      }
    }
    for (const child of Object.values(value).slice(0, 70)) visit(child, depth + 1);
  }

  for (const script of Array.from(root.querySelectorAll('script[type="application/ld+json"]')).slice(0, 35)) {
    const data = script.textContent.trim();
    if (data.length > 280_000) continue;
    try {
      visit(JSON.parse(data));
    } catch {
      // Ignore invalid JSON-LD on the page.
    }
  }

  const linkTypes = /^(?:mailto|tel):/i;
  const contextLinks = /(?:contact|about|company|imprint|impressum|team|leadership|support|kontakt|a-propos|nous-contacter|nosotros|联系|关于|公司简介|团队)/i;
  const blockedPaths = /(?:^|\/)(?:logout|signout|sign-out|delete|remove|unsubscribe|checkout|cart|oauth|admin)(?:\/|$)/i;
  for (const anchor of Array.from(root.querySelectorAll('a[href]')).slice(0, 1500)) {
    const target = anchor.getAttribute('href').trim();
    if (linkTypes.test(target)) {
      if (/^mailto:/i.test(target)) {
        let recipients = target.slice(7).split('?')[0];
        try { recipients = decodeURIComponent(recipients); } catch {}
        recipients.split(/[,;]/).slice(0, 10).forEach(addEmail);
      } else {
        addPhone(target);
      }
      continue;
    }
    if (!target || /^[#?]/.test(target)) continue;
    const url = webLink(target);
    if (!url) continue;
    addSocial(url.href);
    if (url.origin !== page.origin || url.search || blockedPaths.test(url.pathname)) continue;
    const linkLabel = (anchor.textContent || '').trim().slice(0, 100);
    let path = url.pathname;
    try { path = decodeURIComponent(path); } catch {}
    if (url.pathname !== '/' && !contextLinks.test(path) && !contextLinks.test(linkLabel)) continue;
    if (/\.(?:pdf|zip|png|jpg|svg|mp4|exe|dmg)$/i.test(path)) continue;
    url.hash = '';
    const rank = /contact|联系|kontakt/i.test(path + linkLabel) ? 0 : url.pathname === '/' ? 2 : 1;
    if (url.href !== source) candidates.set(url.href, Math.min(candidates.get(url.href) ?? rank, rank));
  }

  if (page.pathname !== '/') candidates.set(page.origin + '/', 2);
  for (const address of Array.from(root.querySelectorAll('address')).slice(0, 5)) addAddress(address.textContent);

  const contactRegions = root.querySelectorAll('address,footer,[role="contentinfo"],[itemprop="email"],[itemprop="telephone"]');
  const regionText = Array.from(contactRegions).slice(0, 15).map((node) => node.textContent.slice(0, 6000)).join(' ');
  for (const email of (regionText.match(/[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi) || []).slice(0, 20)) addEmail(email);
  for (const number of (regionText.match(/(?:\+\d|\(\d)\d?[\d ().-]{5,22}\d/g) || []).slice(0, 10)) addPhone(number);
  for (const node of Array.from(root.querySelectorAll('[itemprop="telephone"]')).slice(0, 10)) addPhone(node.content || node.textContent);

  return {
    url: page.href,
    source,
    rows,
    links: [...candidates].sort((a, b) => a[1] - b[1]).slice(0, 8).map(([url]) => url)
  };
}
