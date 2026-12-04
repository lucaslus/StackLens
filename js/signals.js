// Both collectors are injected as standalone functions by chrome.scripting.
function collectSignals(selectors) {
  const meta = Object.create(null);
  for (const tag of document.querySelectorAll('meta[name], meta[property], meta[http-equiv]')) {
    const key = (tag.name || tag.getAttribute('property') || tag.httpEquiv).toLowerCase();
    if (key) (meta[key] ??= []).push(tag.content.slice(0, 4096));
  }

  const cookies = Object.create(null);
  try {
    for (const entry of document.cookie.split(';')) {
      const separator = entry.indexOf('=');
      if (separator < 0) continue;
      const name = entry.slice(0, separator).trim().toLowerCase();
      cookies[name] = [entry.slice(separator + 1, separator + 513)];
    }
  } catch {
    // Some sandboxed documents cannot read cookies.
  }

  const dom = Object.create(null);
  for (const [selector, rule] of Object.entries(selectors)) {
    try {
      const nodes = document.querySelectorAll(selector);
      if (!nodes.length) continue;
      const values = { exists: rule.exists ? [''] : [], text: [], attributes: {} };
      for (const node of Array.from(nodes).slice(0, 8)) {
        if (rule.text) values.text.push(node.textContent.trim().slice(0, 512));
        for (const attribute of rule.attributes) {
          if (node.hasAttribute(attribute)) {
            (values.attributes[attribute] ??= []).push(node.getAttribute(attribute).slice(0, 1024));
          }
        }
      }
      dom[selector] = values;
    } catch {
      // A catalog selector may be unsupported in this document.
    }
  }

  const scriptSrc = [];
  let scripts = '';
  for (const script of document.scripts) {
    if (script.src && scriptSrc.length < 300) scriptSrc.push(script.src.slice(0, 2048));
    if (!script.src && scripts.length < 80_000) scripts += script.textContent.slice(0, 12_000) + '\n';
  }
  const xhr = new Set();
  for (const entry of performance.getEntriesByType('resource').slice(-400)) {
    if (entry.initiatorType === 'script' && scriptSrc.length < 350) scriptSrc.push(entry.name.slice(0, 2048));
    if (!['fetch', 'xmlhttprequest', 'beacon'].includes(entry.initiatorType)) continue;
    try {
      const hostname = new URL(entry.name).hostname;
      if (hostname) xhr.add(hostname);
    } catch {
      // Resource timing may include non-HTTP URLs.
    }
  }

  let css = '';
  for (const sheet of document.styleSheets) {
    if (css.length >= 48_000) break;
    try {
      for (const rule of sheet.cssRules) {
        css += rule.cssText.slice(0, 2048) + '\n';
        if (css.length >= 48_000) break;
      }
    } catch {
      // Cross-origin stylesheets can be opaque.
    }
  }

  const html = document.documentElement.outerHTML;
  const text = document.body?.innerText || '';
  return {
    url: location.href,
    html: html.length <= 180_000 ? html : html.slice(0, 120_000) + '\n' + html.slice(-60_000),
    text: text.slice(0, 80_000),
    css, cookies, meta, dom, scripts,
    scriptSrc: [...new Set(scriptSrc)],
    xhr: [...xhr]
  };
}

function collectPageSignals(paths, propertySelectors) {
  const globals = Object.create(null);
  for (const path of paths) {
    try {
      let value = window;
      for (const segment of path.split('.')) {
        if (value == null || ['__proto__', 'constructor'].includes(segment)) {
          value = undefined;
          break;
        }
        value = value[segment];
      }
      if (['string', 'number', 'boolean'].includes(typeof value)) {
        globals[path] = [String(value).slice(0, 512)];
      } else if (value !== undefined && value !== null) {
        globals[path] = ['true'];
      }
    } catch {
      // Getters owned by the site can throw.
    }
  }

  // Frameworks can attach properties to page-world element wrappers.
  const domProperties = Object.create(null);
  for (const [selector, properties] of propertySelectors) {
    try {
      const observed = Object.create(null);
      for (const node of document.querySelectorAll(selector)) {
        for (const property of properties) {
          if (observed[property]?.size >= 8) continue;
          const value = Object.getOwnPropertyDescriptor(node, property)?.value;
          if (value == null) continue;
          const scalar = ['string', 'number', 'boolean'].includes(typeof value)
            ? String(value).slice(0, 1024)
            : 'true';
          (observed[property] ??= new Set()).add(scalar);
        }
      }
      if (Object.keys(observed).length) {
        domProperties[selector] = Object.fromEntries(
          Object.entries(observed).map(([property, values]) => [property, [...values]])
        );
      }
    } catch {
      // A catalog selector may be unsupported in this document.
    }
  }
  return { globals, domProperties };
}
