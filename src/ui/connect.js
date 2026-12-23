import { h, icon, dialog, toast } from './common.js';
import * as links from '../links.js';
import * as vault from '../vault/store.js';
import { openEntry } from '../nav.js';
import { sound } from '../sound.js';

/*
 * Linking UI shared by the idea and learning editors:
 *   createConnections()  the "Connected to" section at the bottom of a card
 *   openConnectPicker()  search / select entries to link, with an optional label
 *   attachMentions()     typing [[ in notes opens an autocomplete that links inline
 */

const KIND_LABEL = { idea: 'Idea', learning: 'Learning' };
const norm = (s) => (s || '').toLowerCase();

function candidates(selfKey, { learnings = true } = {}) {
  return links.allEntries()
    .filter((e) => e.key !== selfKey && (learnings || e.kind === 'idea'))
    .sort((a, b) => (b.item.updatedAt || 0) - (a.item.updatedAt || 0));
}

function rank(list, query, limit) {
  const q = norm(query.trim());
  if (!q) return list.slice(0, limit);
  const starts = [], has = [];
  for (const e of list) {
    const t = norm(e.title);
    if (t.startsWith(q)) starts.push(e);
    else if (t.includes(q) || (e.kind === 'idea' ? norm(e.item.notes) : norm(e.item.notes) + ' ' + (e.item.tags || []).join(' ')).includes(q)) has.push(e);
    if (starts.length >= limit) break;
  }
  return starts.concat(has).slice(0, limit);
}

export async function editLabel(link) {
  const r = await dialog({
    title: 'Connection label',
    message: 'Optional. Describes how these two relate.',
    fields: [{ name: 'label', placeholder: 'e.g. inspired by', value: link.label || '', maxlength: 40, suggestions: links.LABELS }],
    confirm: 'Save',
  });
  if (r) await links.setLabel(link, r.label);
}

// ---------------------------------------------------------------- Connected to
/**
 * @param getKey        () => node key of the entry being edited
 * @param ensureSaved   async () => void; called before a link is created
 * @param kind          'idea' | 'learning' (for the locked-vault hint)
 */
export function createConnections({ getKey, ensureSaved, kind }) {
  const count = h('span', { class: 'conn-n' });
  const add = h('button', { class: 'btn ghost small', type: 'button' }, icon('plus'), h('span', { text: 'Connect' }));
  const list = h('ul', { class: 'conn-list' });
  const empty = h('p', { class: 'conn-note', text: 'No connections yet. Use Connect, or type [[ in the notes.' });
  const locked = h('p', { class: 'conn-note', hidden: true },
    icon('lock'), h('span', { text: ' Connections to learnings are hidden while the vault is locked.' }));
  const el = h('section', { class: 'conn', 'aria-label': 'Connections' },
    h('div', { class: 'conn-head' }, h('span', { class: 'conn-title', text: 'Connected to' }), count, h('span', { class: 'spacer' }), add),
    list, empty, locked);
  let active = false;
  let hasVault = false;

  add.addEventListener('click', async () => {
    await ensureSaved?.();
    openConnectPicker(getKey());
  });

  function row({ link, other, entry, outgoing }) {
    const go = h('button', { class: 'conn-go', type: 'button', title: `Open “${entry.title}”` },
      h('span', { class: `conn-dot ${entry.kind}` }),
      h('span', { class: 'conn-name', text: entry.title }),
      h('span', { class: 'conn-kind', text: KIND_LABEL[entry.kind] }));
    go.addEventListener('click', () => { sound.tap(); openEntry(other); });
    const label = h('button', {
      class: `conn-label${link.label ? '' : ' blank'}`, type: 'button',
      title: link.label ? 'Edit label' : 'Add a label',
      text: link.label ? `${outgoing ? '' : '← '}${link.label}` : '+ label',
    });
    label.addEventListener('click', () => editLabel(link));
    const rm = h('button', { class: 'icon-btn small conn-rm', type: 'button', 'aria-label': `Remove connection to ${entry.title}`, title: 'Remove connection' }, icon('close'));
    rm.addEventListener('click', async () => {
      await links.disconnect(link);
      toast('Connection removed');
    });
    return h('li', { class: 'conn-row' }, go, label, rm);
  }

  function render() {
    if (!active) return;
    const key = getKey();
    const items = key ? links.linksOf(key).filter((x) => x.entry) : [];
    count.textContent = items.length ? String(items.length) : '';
    list.replaceChildren(...items.map(row));
    empty.hidden = items.length > 0;
    locked.hidden = !(kind === 'idea' && hasVault && !vault.isUnlocked());
  }

  links.onChange(render);

  return {
    el,
    async show() {
      active = true;
      render();
      hasVault = await vault.hasVault().catch(() => false);
      render();
    },
    hide() { active = false; list.replaceChildren(); },
  };
}

// ---------------------------------------------------------------- picker
let pickerOpen = null;
export const isPickerOpen = () => !!pickerOpen;
export function closePicker() { pickerOpen?.(); }

export function openConnectPicker(selfKey) {
  if (pickerOpen) return;
  const self = links.entryOf(selfKey);
  if (!self) return;
  let label = '';
  const search = h('input', { class: 'search-input', type: 'search', placeholder: 'Search ideas and learnings', 'aria-label': 'Search entries to connect', autocomplete: 'off', enterkeyhint: 'search' });
  const custom = h('input', { class: 'label-input', type: 'text', placeholder: 'custom', 'aria-label': 'Custom label', maxlength: 40, autocomplete: 'off' });
  const chips = [h('button', { class: 'chip active', type: 'button', text: 'none', dataset: { v: '' } }),
    ...links.LABELS.map((l) => h('button', { class: 'chip', type: 'button', text: l, dataset: { v: l } }))];
  const list = h('ul', { class: 'pick-list', role: 'listbox', 'aria-label': 'Entries' });
  const note = h('p', { class: 'conn-note', hidden: true }, icon('lock'), h('span', { text: ' Unlock the Learning Vault to connect learnings too.' }));
  const done = h('button', { class: 'btn primary', type: 'button', text: 'Done' });
  const close = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close' }, icon('close'));
  const panel = h('div', { class: 'picker', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Connect' },
    h('div', { class: 'picker-head' },
      h('div', {},
        h('h2', { text: 'Connect' }),
        h('p', { class: 'ed-meta', text: `Link “${self.title}” to other entries. Links work both ways.` })),
      close),
    h('label', { class: 'search' }, icon('search'), search),
    h('div', { class: 'pick-labels', role: 'group', 'aria-label': 'Label for new connections' },
      h('span', { class: 'ed-label', text: 'Label' }), ...chips, custom),
    list, note,
    h('div', { class: 'sheet-actions' }, h('span', { class: 'spacer' }), done));
  const wrap = h('div', { class: 'picker-wrap' }, panel);

  const setLabel = (v, fromCustom = false) => {
    label = v;
    chips.forEach((c) => c.classList.toggle('active', !fromCustom && c.dataset.v === v));
    if (!fromCustom) custom.value = '';
  };
  chips.forEach((c) => c.addEventListener('click', () => setLabel(c.dataset.v)));
  custom.addEventListener('input', () => setLabel(custom.value.trim(), true));

  function render() {
    const all = candidates(selfKey, { learnings: true });
    const items = rank(all, search.value, 80);
    list.replaceChildren(...items.map((e) => {
      const link = links.findLink(selfKey, e.key);
      const b = h('button', { class: `pick${link ? ' on' : ''}`, type: 'button', role: 'option', 'aria-selected': String(!!link) },
        h('span', { class: `conn-dot ${e.kind}` }),
        h('span', { class: 'pick-text' },
          h('span', { class: 'conn-name', text: e.title }),
          h('span', { class: 'conn-kind', text: link?.label ? `${KIND_LABEL[e.kind]} · ${link.label}` : KIND_LABEL[e.kind] })),
        h('span', { class: 'pick-check' }, icon('check')));
      b.addEventListener('click', async () => {
        try {
          if (link) await links.disconnect(link);
          else { await links.connect(selfKey, e.key, label); sound.tap(); }
        } catch (err) { toast(err.message, 'error'); }
      });
      return h('li', {}, b);
    }));
    if (!items.length) list.append(h('li', { class: 'pick-empty', text: all.length ? 'Nothing matches.' : 'Nothing to connect yet.' }));
    note.hidden = vault.isUnlocked();
    if (!note.hidden) vault.hasVault().then((v) => { note.hidden = !v || vault.isUnlocked(); });
  }

  const off = links.onChange(render);
  search.addEventListener('input', render);
  const prevFocus = document.activeElement;
  const finish = () => {
    if (!pickerOpen) return;
    pickerOpen = null;
    off();
    document.removeEventListener('keydown', onKey, true);
    wrap.classList.remove('show');
    setTimeout(() => wrap.remove(), 220);
    prevFocus?.focus?.({ preventScroll: true });
  };
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); finish(); } };
  done.addEventListener('click', finish);
  close.addEventListener('click', finish);
  wrap.addEventListener('pointerdown', (e) => { if (e.target === wrap) finish(); });
  document.addEventListener('keydown', onKey, true);
  pickerOpen = finish;
  render();
  document.body.append(wrap);
  requestAnimationFrame(() => { wrap.classList.add('show'); if (!matchMedia('(pointer: coarse)').matches) search.focus(); });
}

// ---------------------------------------------------------------- [[ autocomplete
let mirror = null;
function caretPoint(ta, pos) {
  const cs = getComputedStyle(ta);
  if (!mirror) {
    mirror = h('div', { 'aria-hidden': 'true' });
    Object.assign(mirror.style, { position: 'fixed', top: '0', left: '-9999px', visibility: 'hidden', whiteSpace: 'pre-wrap', overflowWrap: 'break-word', wordWrap: 'break-word' });
    document.body.append(mirror);
  }
  for (const p of ['boxSizing', 'width', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth', 'borderStyle', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'lineHeight', 'letterSpacing', 'wordSpacing', 'textTransform', 'textIndent', 'tabSize']) mirror.style[p] = cs[p];
  mirror.textContent = ta.value.slice(0, pos);
  const mark = h('span', { text: '​' });
  mirror.append(mark);
  const r = ta.getBoundingClientRect();
  const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4;
  const x = r.left + mark.offsetLeft - ta.scrollLeft;
  const y = r.top + mark.offsetTop - ta.scrollTop;
  return { x, top: y, bottom: y + lh, inside: y + lh > r.top && y < r.bottom };
}

/**
 * Typing [[ in `ta` suggests entries; picking one inserts [[Title]] and links it.
 * @param allowLearnings  () => boolean. Idea notes are stored in plain text, so
 *                        they only autocomplete ideas: a learning's title must
 *                        never leak out of the vault. Learnings are linked from
 *                        an idea with Connect instead (that link is encrypted).
 */
export function attachMentions(ta, { getKey, ensureSaved, allowLearnings }) {
  const list = h('ul', { class: 'mention-list', role: 'listbox', 'aria-label': 'Link an entry' });
  const hint = h('p', { class: 'mention-hint' });
  const pop = h('div', { class: 'mention', hidden: true }, list, hint);
  document.body.append(pop);
  let items = [];
  let sel = 0;
  let start = -1;

  const hide = () => { if (!pop.hidden) { pop.hidden = true; start = -1; ta.setAttribute('aria-expanded', 'false'); } };
  ta.setAttribute('aria-autocomplete', 'list');
  ta.setAttribute('aria-expanded', 'false');

  function query() {
    const caret = ta.selectionStart;
    if (caret !== ta.selectionEnd) return null;
    const m = ta.value.slice(Math.max(0, caret - 80), caret).match(/\[\[([^[\]\n]{0,60})$/);
    return m ? { q: m[1], from: caret - m[0].length, caret } : null;
  }

  function update() {
    const m = query();
    if (!m) { hide(); return; }
    const learn = allowLearnings();
    items = rank(candidates(getKey(), { learnings: learn }), m.q, 7);
    start = m.from;
    sel = Math.min(sel, Math.max(0, items.length - 1));
    list.replaceChildren(...items.map((e, i) => {
      const li = h('li', { class: `mention-item${i === sel ? ' sel' : ''}`, role: 'option', 'aria-selected': String(i === sel) },
        h('span', { class: `conn-dot ${e.kind}` }), h('span', { class: 'conn-name', text: e.title }), h('span', { class: 'conn-kind', text: KIND_LABEL[e.kind] }));
      li.addEventListener('pointerdown', (ev) => { ev.preventDefault(); pick(i); });
      return li;
    }));
    if (!items.length) list.append(h('li', { class: 'mention-empty', text: m.q ? `No entry matches “${m.q}”` : 'Nothing to link yet' }));
    hint.textContent = learn ? '↑↓ to choose · Enter to link' : 'Ideas only here: link learnings with Connect, which keeps them encrypted.';
    pop.hidden = false;
    ta.setAttribute('aria-expanded', 'true');
    place(m.from);
  }

  function place(pos) {
    const p = caretPoint(ta, pos);
    if (!p.inside) { hide(); return; }
    const vh = window.visualViewport?.height || innerHeight;
    const w = Math.min(340, innerWidth - 16);
    pop.style.width = `${w}px`;
    const left = Math.max(8, Math.min(innerWidth - w - 8, p.x - 12));
    const ph = pop.offsetHeight;
    const top = p.bottom + 6 + ph > vh - 8 ? Math.max(8, p.top - ph - 6) : p.bottom + 6;
    pop.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
  }

  async function pick(i) {
    const e = items[i];
    if (!e || start < 0) return;
    const caret = ta.selectionStart;
    const title = e.title.replace(/\]\]/g, '] ]').replace(/\n/g, ' ');
    const after = ta.value.slice(caret);
    const insert = `[[${title}]]${after.startsWith(' ') ? '' : ' '}`;
    ta.value = ta.value.slice(0, start) + insert + after;
    const pos = start + insert.length;
    ta.setSelectionRange(pos, pos);
    hide();
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    try {
      await ensureSaved?.();
      await links.connect(getKey(), e.key, '');
      sound.tap();
    } catch (err) { toast(err.message, 'error'); }
  }

  ta.addEventListener('input', update);
  ta.addEventListener('click', update);
  ta.addEventListener('keyup', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') update(); });
  ta.addEventListener('blur', () => setTimeout(hide, 120));
  ta.addEventListener('scroll', () => { if (!pop.hidden && start >= 0) place(start); });
  ta.addEventListener('keydown', (e) => {
    if (pop.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!items.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length;
      list.querySelectorAll('.mention-item').forEach((li, i) => { li.classList.toggle('sel', i === sel); li.setAttribute('aria-selected', String(i === sel)); });
    } else if ((e.key === 'Enter' || e.key === 'Tab') && items.length) {
      e.preventDefault();
      pick(sel);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      hide();
    }
  });
  return { hide };
}
