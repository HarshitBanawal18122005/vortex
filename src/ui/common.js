// Small DOM helpers shared by the screens. All user text goes through
// textContent (never innerHTML) unless it has been through the markdown sanitizer.

export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'html') el.innerHTML = v;      // only for trusted / sanitized strings
    else if (k === 'style' && typeof v === 'object') {
      for (const [sk, sv] of Object.entries(v)) {
        if (sk.startsWith('--')) el.style.setProperty(sk, sv); else el.style[sk] = sv;
      }
    }
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export const $ = (sel, root = document) => root.querySelector(sel);

export function icon(name) {
  const paths = {
    back: 'M15 5l-7 7 7 7',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16-4.35-4.35',
    pin: 'M9 4h6l-1 6 3 3H7l3-3-1-6zM12 13v7',
    trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
    lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z',
    plus: 'M12 5v14M5 12h14',
    close: 'M6 6l12 12M18 6 6 18',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
    timeline: 'M6 3v18M6 7h3M6 12h3M6 17h3M12 7h8M12 12h6M12 17h7',
    link: 'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1',
    sound: 'M5 9v6h4l5 4V5L9 9H5zM17 9a4 4 0 0 1 0 6',
    mute: 'M5 9v6h4l5 4V5L9 9H5zM17 9l4 6M21 9l-4 6',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
    upload: 'M12 20V9M7 14l5-5 5 5M5 4h14',
    key: 'M14 10a4 4 0 1 0-4 4l1 0 2 2h2v2h2v2h3v-3l-6-6z',
    graph: 'M4 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M10 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 7h8M7 8.8l4 7.4M17 8.8l-4 7.4',
    cards: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    pen: 'M4 20l1-4L16.5 4.5l3 3L8 19l-4 1zM14 7l3 3',
  };
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'ico');
  if (name === 'more') svg.style.strokeWidth = '3.4';
  const p = document.createElementNS(ns, 'path');
  p.setAttribute('d', paths[name] || '');
  svg.append(p);
  return svg;
}

let toastTimer;
export function toast(message, kind = '') {
  let el = $('#toast');
  if (!el) { el = h('div', { id: 'toast', role: 'status', 'aria-live': 'polite' }); document.body.append(el); }
  el.textContent = message;
  el.className = `toast show ${kind}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = 'toast'; }, 2600);
}

/**
 * Promise-based modal dialog (replaces prompt/confirm, which sandboxes block).
 * fields: [{ name, label, type, placeholder, autocomplete }]
 * Resolves with { name: value } or null when cancelled.
 */
export function dialog({ title, message, fields = [], confirm = 'OK', danger = false, validate }) {
  return new Promise((resolve) => {
    const prevFocus = document.activeElement;
    const inputs = fields.map((f) => h('input', {
      class: 'field', name: f.name, type: f.type || 'text', placeholder: f.placeholder || '',
      autocomplete: f.autocomplete || 'off', 'aria-label': f.label || f.placeholder,
      maxlength: f.maxlength, value: f.value,
    }));
    const chipRows = fields.map((f, i) => (f.suggestions ? h('div', { class: 'dialog-chips' }, f.suggestions.map((sg) =>
      h('button', { class: 'chip', type: 'button', text: sg, onclick: () => { inputs[i].value = sg; inputs[i].focus(); } }))) : null));
    const error = h('p', { class: 'dialog-error', role: 'alert' });
    const ok = h('button', { class: `btn ${danger ? 'danger' : 'primary'}`, type: 'submit', text: confirm });
    const cancel = h('button', { class: 'btn ghost', type: 'button', text: 'Cancel' });
    const form = h('form', { class: 'dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
      h('h2', { text: title }),
      message ? h('p', { class: 'dialog-msg', text: message }) : null,
      ...fields.map((f, i) => h('label', { class: 'dialog-field' }, f.label ? h('span', { text: f.label }) : null, inputs[i], chipRows[i])),
      error,
      h('div', { class: 'dialog-actions' }, cancel, ok));
    const wrap = h('div', { class: 'dialog-wrap' }, form);
    const close = (value) => {
      wrap.classList.remove('show');
      setTimeout(() => wrap.remove(), 200);
      document.removeEventListener('keydown', onKey, true);
      prevFocus?.focus?.();
      resolve(value);
    };
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(null); } };
    cancel.addEventListener('click', () => close(null));
    wrap.addEventListener('pointerdown', (e) => { if (e.target === wrap) close(null); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const values = Object.fromEntries(inputs.map((i) => [i.name, i.value]));
      if (validate) {
        const msg = await validate(values);
        if (msg) { error.textContent = msg; return; }
      }
      close(values);
    });
    document.addEventListener('keydown', onKey, true);
    document.body.append(wrap);
    requestAnimationFrame(() => { wrap.classList.add('show'); const f = inputs[0] || ok; f.focus(); f.select?.(); });
  });
}

export function formatDate(ts, opts = { month: 'short', day: 'numeric', year: 'numeric' }) {
  return new Date(ts).toLocaleDateString(undefined, opts);
}

/** Parses a YYYY-MM-DD date as a LOCAL date (not UTC). */
export function parseLocalDate(s) {
  const [y, m, d] = (s || '').split('-').map(Number);
  return y ? new Date(y, (m || 1) - 1, d || 1) : new Date();
}

export function debounce(fn, ms) {
  let t;
  const d = (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
  d.flush = (...a) => { clearTimeout(t); fn(...a); };
  d.cancel = () => clearTimeout(t);
  return d;
}
