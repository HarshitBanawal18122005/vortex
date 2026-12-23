import { h, icon, toast, dialog, debounce, formatDate, parseLocalDate } from '../ui/common.js';
import { renderMarkdown, markdownToText } from './markdown.js';
import * as store from './store.js';
import { cryptoAvailable } from './crypto.js';
import { isPersistent } from '../db.js';
import { sound } from '../sound.js';
import * as links from '../links.js';
import { registerEditor, openEntry } from '../nav.js';
import { createConnections, attachMentions } from '../ui/connect.js';

const IDLE_MS = 5 * 60 * 1000;
const MIN_PASS = 6;

/*
 * Learning Vault screen: passcode lock (ring-unlock animation), encrypted
 * entries with markdown notes, tags, links, search, tag filter, list and
 * weekly timeline views, encrypted .vault backup export / import.
 */
export function createVaultScreen({ onBack, onMap }) {
  let view = 'list';
  try { view = localStorage.getItem('iv-vault-view') || 'list'; } catch { /* ignore */ }
  let tagFilter = null;
  let lastActivity = Date.now();

  // ---------------- lock screen ----------------
  const rings = ringsSvg();
  const lockTitle = h('h1', { class: 'lock-title' });
  const lockMsg = h('p', { class: 'lock-msg' });
  const pass = h('input', { class: 'field pass', type: 'password', 'aria-label': 'Passcode', placeholder: 'Passcode', autocomplete: 'current-password', enterkeyhint: 'go' });
  const pass2 = h('input', { class: 'field pass', type: 'password', 'aria-label': 'Confirm passcode', placeholder: 'Confirm passcode', autocomplete: 'new-password', enterkeyhint: 'go', hidden: true });
  const lockErr = h('p', { class: 'lock-err', role: 'alert' });
  const unlockBtn = h('button', { class: 'btn primary wide', type: 'submit' });
  const forgot = h('button', { class: 'link-btn', type: 'button', text: 'Forgot passcode?' });
  const lockForm = h('form', { class: 'lock-form', autocomplete: 'on' }, lockTitle, lockMsg, pass, pass2, lockErr, unlockBtn, forgot);
  const lockBack = h('button', { class: 'icon-btn lock-back', type: 'button', 'aria-label': 'Back to the vortex' }, icon('back'));
  const lockEl = h('div', { class: 'lock' }, lockBack, h('div', { class: 'lock-inner' }, rings, lockForm));
  let creating = false;

  lockBack.addEventListener('click', () => onBack());

  async function setupLock() {
    lockErr.textContent = '';
    rings.classList.remove('error', 'working', 'open');
    if (!cryptoAvailable()) {
      lockTitle.textContent = 'Secure context required';
      lockMsg.textContent = 'The Learning Vault needs Web Crypto, which browsers only allow over HTTPS or on localhost.';
      pass.hidden = pass2.hidden = unlockBtn.hidden = forgot.hidden = true;
      return;
    }
    creating = !(await store.hasVault());
    pass.value = pass2.value = '';
    pass.hidden = unlockBtn.hidden = false;
    pass2.hidden = !creating;
    forgot.hidden = creating;
    pass.autocomplete = creating ? 'new-password' : 'current-password';
    lockTitle.textContent = creating ? 'Create your vault' : 'Learning Vault';
    lockMsg.textContent = creating
      ? `Choose a passcode (at least ${MIN_PASS} characters). It encrypts everything on this device and can't be recovered.`
      : 'Enter your passcode to unlock.';
    if (!isPersistent()) lockMsg.textContent += ' Storage is unavailable here, so entries last only until you close this page.';
    unlockBtn.textContent = creating ? 'Create vault' : 'Unlock';
  }

  lockForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (rings.classList.contains('working')) return;
    lockErr.textContent = '';
    const p = pass.value;
    if (creating) {
      if (p.length < MIN_PASS) return fail(`Use at least ${MIN_PASS} characters.`);
      if (p !== pass2.value) return fail('Passcodes don’t match.');
    } else if (!p) return fail('Enter your passcode.');
    rings.classList.add('working');
    unlockBtn.disabled = true;
    try {
      if (creating) await store.create(p);
      else await store.unlock(p);
      pass.value = pass2.value = '';
      sound.unlock();
      rings.classList.remove('working');
      rings.classList.add('open');
      lastActivity = Date.now();
      setTimeout(() => showContent(), 650);
    } catch (err) {
      rings.classList.remove('working');
      fail(err.code === 'WRONG_PASSCODE' ? 'Wrong passcode.' : err.message);
      pass.select();
    } finally {
      unlockBtn.disabled = false;
    }
  });

  function fail(msg) {
    lockErr.textContent = msg;
    sound.error();
    rings.classList.remove('error');
    void rings.offsetWidth;
    rings.classList.add('error');
  }

  forgot.addEventListener('click', async () => {
    const r = await dialog({
      title: 'Erase vault?',
      message: 'Your passcode can’t be recovered: it is never stored. Erasing deletes every vault entry on this device permanently, so you can start over. Type ERASE to confirm.',
      fields: [{ name: 'confirm', placeholder: 'ERASE' }],
      confirm: 'Erase vault', danger: true,
      validate: (v) => (v.confirm.trim() === 'ERASE' ? '' : 'Type ERASE to confirm.'),
    });
    if (!r) return;
    await store.reset();
    toast('Vault erased');
    setupLock();
  });

  // ---------------- main content ----------------
  const search = h('input', { class: 'search-input', type: 'search', placeholder: 'Search the vault', 'aria-label': 'Search vault', autocomplete: 'off', enterkeyhint: 'search' });
  const back = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back to the vortex', title: 'Back' }, icon('back'));
  const mapBtn = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Brain map', title: 'Brain map (M)' }, icon('graph'));
  const lockBtn = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Lock vault', title: 'Lock' }, icon('lock'));
  const menuBtn = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'More', 'aria-haspopup': 'menu', 'aria-expanded': 'false' }, icon('more'));
  const fileInput = h('input', { type: 'file', accept: '.vault,application/json', hidden: true });
  const menu = h('div', { class: 'menu', role: 'menu', hidden: true },
    menuItem('download', 'Export encrypted backup', exportBackup),
    menuItem('upload', 'Import backup…', () => fileInput.click()),
    menuItem('key', 'Change passcode…', changePasscode),
    menuItem('lock', 'Lock now', () => lockNow()));
  const viewList = h('button', { class: 'seg', type: 'button', 'aria-pressed': 'true' }, icon('list'), h('span', { text: 'List' }));
  const viewTime = h('button', { class: 'seg', type: 'button', 'aria-pressed': 'false' }, icon('timeline'), h('span', { text: 'Timeline' }));
  const newBtn = h('button', { class: 'btn primary', type: 'button' }, icon('plus'), h('span', { text: 'New entry' }));
  const tagsRow = h('div', { class: 'tag-row', role: 'toolbar', 'aria-label': 'Filter by tag' });
  const body = h('div', { class: 'vault-body' });
  const scroll = h('main', { class: 'space-scroll vault-scroll' },
    h('div', { class: 'vault-wrap' },
      h('div', { class: 'vault-tools' },
        h('div', { class: 'segmented', role: 'group', 'aria-label': 'View' }, viewList, viewTime),
        h('span', { class: 'spacer' }),
        newBtn),
      tagsRow,
      body));
  const contentEl = h('div', { class: 'vault-content', hidden: true },
    h('header', { class: 'topbar' },
      back,
      h('label', { class: 'search' }, icon('search'), search),
      mapBtn, lockBtn,
      h('div', { class: 'menu-anchor' }, menuBtn, menu)),
    scroll, fileInput);

  // the editor sheet lives on <body>: it also opens over the brain map
  const editor = createEntryEditor();
  document.body.append(editor.el);
  const el = h('section', { id: 'vault', class: 'screen vault-screen', hidden: true, 'aria-label': 'Learning Vault' }, lockEl, contentEl);

  function menuItem(ic, label, fn) {
    const b = h('button', { class: 'menu-item', role: 'menuitem', type: 'button' }, icon(ic), h('span', { text: label }));
    b.addEventListener('click', () => { closeMenu(); fn(); });
    return b;
  }
  const closeMenu = () => { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
    menuBtn.setAttribute('aria-expanded', String(!menu.hidden));
  });
  document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !menu.contains(e.target) && e.target !== menuBtn) closeMenu(); });

  back.addEventListener('click', () => onBack());
  mapBtn.addEventListener('click', () => onMap());
  lockBtn.addEventListener('click', () => lockNow());
  search.addEventListener('input', () => render());
  viewList.addEventListener('click', () => setView('list'));
  viewTime.addEventListener('click', () => setView('timeline'));
  newBtn.addEventListener('click', () => editor.open(store.newEntry(), true));
  fileInput.addEventListener('change', importBackup);

  function setView(v) {
    view = v;
    try { localStorage.setItem('iv-vault-view', v); } catch { /* ignore */ }
    render();
  }

  function filtered() {
    const q = search.value.trim().toLowerCase();
    return store.list().filter((e) => {
      if (tagFilter && !e.tags.includes(tagFilter)) return false;
      if (!q) return true;
      return [e.title, e.notes, e.tags.join(' '), e.links.join(' ')].some((s) => (s || '').toLowerCase().includes(q));
    }).sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.updatedAt - a.updatedAt);
  }

  function renderTags() {
    const counts = new Map();
    store.list().forEach((e) => e.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
    if (tagFilter && !counts.has(tagFilter)) tagFilter = null;
    tagsRow.replaceChildren();
    if (!counts.size) { tagsRow.hidden = true; return; }
    tagsRow.hidden = false;
    const chip = (label, value, n) => {
      const active = tagFilter === value;
      const b = h('button', { class: `chip${active ? ' active' : ''}`, type: 'button', 'aria-pressed': String(active) },
        h('span', { text: label }), n !== undefined ? h('span', { class: 'chip-n', text: String(n) }) : null);
      b.addEventListener('click', () => { tagFilter = active ? null : value; render(); });
      return b;
    };
    tagsRow.append(chip('All', null));
    [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .forEach(([t, n]) => tagsRow.append(chip(`#${t}`, t, n)));
  }

  function entryRow(e) {
    const conns = links.countOf(links.learnKey(e.id));
    const row = h('button', { class: 'entry', type: 'button' },
      h('span', { class: 'entry-top' },
        h('span', { class: 'entry-title', text: e.title || 'Untitled' }),
        h('span', { class: 'entry-date', text: formatDate(parseLocalDate(e.date)) })),
      e.notes ? h('span', { class: 'entry-notes', text: markdownToText(e.notes) }) : null,
      (e.tags.length || e.links.length || conns) ? h('span', { class: 'entry-meta' },
        ...e.tags.map((t) => h('span', { class: 'tag', text: `#${t}` })),
        e.links.length ? h('span', { class: 'entry-links', title: 'Web links' }, icon('link'), h('span', { text: String(e.links.length) })) : null,
        conns ? h('span', { class: 'entry-links', title: 'Connections' }, icon('graph'), h('span', { text: String(conns) })) : null) : null);
    row.addEventListener('click', () => editor.open(e, false));
    return row;
  }

  function weekStart(d) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const day = (x.getDay() + 6) % 7;          // Monday = 0
    x.setDate(x.getDate() - day);
    return x;
  }

  function weekLabel(start) {
    const end = new Date(start); end.setDate(end.getDate() + 6);
    const now = weekStart(new Date());
    const diff = Math.round((now - start) / (7 * 864e5));
    const range = `${formatDate(start, { month: 'short', day: 'numeric' })} – ${formatDate(end, { month: start.getMonth() === end.getMonth() ? undefined : 'short', day: 'numeric' })}${start.getFullYear() !== new Date().getFullYear() ? `, ${start.getFullYear()}` : ''}`;
    return { range, rel: diff === 0 ? 'This week' : diff === 1 ? 'Last week' : '' };
  }

  function render() {
    viewList.setAttribute('aria-pressed', String(view === 'list'));
    viewTime.setAttribute('aria-pressed', String(view === 'timeline'));
    renderTags();
    const items = filtered();
    body.replaceChildren();
    if (!store.list().length) {
      body.append(h('div', { class: 'empty' },
        h('p', { class: 'empty-title', text: 'Your vault is empty' }),
        h('p', { text: 'Capture what you learn: notes in Markdown, tags and links, all encrypted on this device.' })));
      return;
    }
    if (!items.length) {
      body.append(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'No matching entries' })));
      return;
    }
    if (view === 'list') {
      body.append(h('div', { class: 'entry-list' }, items.map(entryRow)));
      return;
    }
    // weekly timeline
    const groups = new Map();
    for (const e of items) {
      const ws = weekStart(parseLocalDate(e.date));
      const k = ws.getTime();
      if (!groups.has(k)) groups.set(k, { start: ws, items: [] });
      groups.get(k).items.push(e);
    }
    const tl = h('div', { class: 'timeline' });
    [...groups.values()].sort((a, b) => b.start - a.start).forEach((g) => {
      const { range, rel } = weekLabel(g.start);
      tl.append(h('section', { class: 'week' },
        h('h2', { class: 'week-head' },
          h('span', { class: 'week-range', text: range }),
          rel ? h('span', { class: 'week-rel', text: rel }) : null,
          h('span', { class: 'week-n', text: `${g.items.length} ${g.items.length === 1 ? 'entry' : 'entries'}` })),
        h('ol', { class: 'week-items' }, g.items.map((e) => {
          const d = parseLocalDate(e.date);
          return h('li', { class: 'tl-item' },
            h('span', { class: 'tl-day' },
              h('span', { class: 'tl-dow', text: d.toLocaleDateString(undefined, { weekday: 'short' }) }),
              h('span', { class: 'tl-num', text: String(d.getDate()) })),
            h('span', { class: 'tl-dot', 'aria-hidden': 'true' }),
            entryRow(e));
        }))));
    });
    body.append(tl);
  }

  store.onChange(() => { if (store.isUnlocked() && !contentEl.hidden) render(); });
  links.onChange(() => { if (store.isUnlocked() && !contentEl.hidden && !el.hidden) render(); });

  function showContent() {
    lockEl.classList.add('gone');
    contentEl.hidden = false;
    render();
    requestAnimationFrame(() => contentEl.classList.add('show'));
  }

  function showLock() {
    editor.close(true);
    closeMenu();
    contentEl.classList.remove('show');
    contentEl.hidden = true;
    lockEl.classList.remove('gone');
    body.replaceChildren();              // drop decrypted DOM
    tagsRow.replaceChildren();
    search.value = '';
    tagFilter = null;
    setupLock();
  }

  function lockNow(reason) {
    editor.flush();
    store.lock();
    showLock();
    if (reason) toast(reason);
  }

  // ---------------- auto-lock after 5 min idle ----------------
  // Any activity in the app counts (learnings also open over the Ideas space
  // and the brain map); 5 minutes without any input locks the vault.
  const touch = () => { lastActivity = Date.now(); };
  ['pointerdown', 'keydown', 'input', 'wheel', 'touchstart', 'scroll'].forEach((ev) => document.addEventListener(ev, touch, { passive: true, capture: true }));
  const checkIdle = () => {
    if (store.isUnlocked() && Date.now() - lastActivity > IDLE_MS) lockNow('Vault locked after 5 minutes of inactivity');
  };
  setInterval(checkIdle, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkIdle(); });

  // ---------------- backup ----------------
  async function exportBackup() {
    try {
      const snap = await store.encryptedSnapshot();
      const blob = new Blob([JSON.stringify(snap)], { type: 'application/json' });
      const d = new Date();
      const name = `learning-vault-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.vault`;
      const a = h('a', { href: URL.createObjectURL(blob), download: name });
      document.body.append(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast(`Exported ${snap.entries.length} encrypted ${snap.entries.length === 1 ? 'entry' : 'entries'}`);
    } catch (e) {
      console.error(e);
      toast('Export failed', 'error');
    }
  }

  async function importBackup() {
    const file = fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    let backup;
    try { backup = store.parseBackup(await file.text()); } catch (e) { toast(e.message, 'error'); return; }
    let result;
    const ok = await dialog({
      title: 'Import backup',
      message: `“${file.name}” holds ${backup.entries.length} encrypted ${backup.entries.length === 1 ? 'entry' : 'entries'}. Enter the passcode that was used when it was exported.`,
      fields: [{ name: 'pass', type: 'password', placeholder: 'Backup passcode', autocomplete: 'off' }],
      confirm: 'Decrypt & import',
      validate: async (v) => {
        try { result = await store.importBackup(backup, v.pass); return ''; } catch (e) {
          return e.code === 'WRONG_PASSCODE' ? 'Wrong passcode for this backup.' : e.message;
        }
      },
    });
    if (ok && result) toast(`Imported ${result.added} new, ${result.updated} updated${result.skipped ? `, ${result.skipped} unchanged` : ''}${result.links ? `, ${result.links} connections` : ''}`);
  }

  async function changePasscode() {
    const r = await dialog({
      title: 'Change passcode',
      message: 'Every entry is re-encrypted with a key from the new passcode. Backups exported earlier keep their old passcode.',
      fields: [
        { name: 'current', type: 'password', placeholder: 'Current passcode', autocomplete: 'current-password' },
        { name: 'next', type: 'password', placeholder: 'New passcode', autocomplete: 'new-password' },
        { name: 'confirm', type: 'password', placeholder: 'Confirm new passcode', autocomplete: 'new-password' },
      ],
      confirm: 'Change passcode',
      validate: async (v) => {
        if (v.next.length < MIN_PASS) return `Use at least ${MIN_PASS} characters.`;
        if (v.next !== v.confirm) return 'New passcodes don’t match.';
        try { await store.changePasscode(v.current, v.next); return ''; } catch (e) {
          return e.code === 'WRONG_PASSCODE' ? 'Current passcode is wrong.' : e.message;
        }
      },
    });
    if (r) toast('Passcode changed');
  }

  return {
    el,
    show() {
      el.hidden = false;
      lastActivity = Date.now();
      if (store.isUnlocked()) { lockEl.classList.add('gone'); showContent(); } else showLock();
      requestAnimationFrame(() => el.classList.add('show'));
      setTimeout(() => { if (!store.isUnlocked() && !pass.hidden) pass.focus({ preventScroll: true }); }, 500);
    },
    hide() {
      editor.close();
      closeMenu();
      el.classList.remove('show');
      el.classList.add('leaving');
      setTimeout(() => { el.hidden = true; el.classList.remove('leaving'); }, 450);
    },
    get editing() { return editor.isOpen || !menu.hidden; },
    closeEditor() { if (!menu.hidden) closeMenu(); else editor.close(); },
  };
}

function ringsSvg() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 200 200');
  svg.setAttribute('class', 'rings');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `
    <defs>
      <linearGradient id="rg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff6a1a"/></linearGradient>
      <linearGradient id="rg2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a1a"/><stop offset="1" stop-color="#ff3d2e"/></linearGradient>
      <filter id="rglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g filter="url(#rglow)" fill="none" stroke-linecap="round">
      <circle class="ring r1" cx="100" cy="100" r="88" stroke="url(#rg1)" stroke-width="2.5" stroke-dasharray="120 18 40 18 160 20"/>
      <circle class="ring r2" cx="100" cy="100" r="70" stroke="url(#rg2)" stroke-width="3" stroke-dasharray="70 14 30 14 90 12 50 14"/>
      <circle class="ring r3" cx="100" cy="100" r="52" stroke="url(#rg1)" stroke-width="2" stroke-dasharray="40 10 80 10 30 10 60 12"/>
      <g class="keyhole"><circle cx="100" cy="94" r="9" fill="url(#rg1)" stroke="none"/><path d="M94 100 L106 100 L103 116 L97 116 Z" fill="url(#rg1)" stroke="none"/></g>
    </g>`;
  return svg;
}

function createEntryEditor() {
  let entry = null;
  let isNew = false;
  let dirty = false;

  const title = h('textarea', { class: 'ed-title', rows: 1, placeholder: 'Title', 'aria-label': 'Title', maxlength: 300 });
  const date = h('input', { class: 'field date', type: 'date', 'aria-label': 'Date' });
  const tagList = h('span', { class: 'tag-edit-list' });
  const tagInput = h('input', { class: 'tag-input', type: 'text', placeholder: 'Add tag', 'aria-label': 'Add tag', autocomplete: 'off', enterkeyhint: 'done' });
  const tagBox = h('div', { class: 'tag-edit' }, tagList, tagInput);
  const linkList = h('ul', { class: 'link-list' });
  const linkInput = h('input', { class: 'field', type: 'url', placeholder: 'https://…', 'aria-label': 'Add link', inputmode: 'url', autocomplete: 'off', enterkeyhint: 'done' });
  const linkAdd = h('button', { class: 'btn ghost', type: 'button', text: 'Add' });
  const tabWrite = h('button', { class: 'seg', type: 'button', 'aria-pressed': 'true', text: 'Write' });
  const tabPreview = h('button', { class: 'seg', type: 'button', 'aria-pressed': 'false', text: 'Preview' });
  const notes = h('textarea', { class: 'ed-notes md', placeholder: 'Notes in Markdown: **bold**, _italic_, - lists, `code`, [links](https://…)', 'aria-label': 'Notes (Markdown)' });
  const preview = h('div', { class: 'md-preview', hidden: true });
  const del = h('button', { class: 'btn ghost danger-text', type: 'button' }, icon('trash'), h('span', { text: 'Delete' }));
  const done = h('button', { class: 'btn primary', type: 'button', text: 'Done' });
  const close = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close' }, icon('close'));
  const status = h('span', { class: 'ed-meta' });
  const conns = createConnections({ getKey: () => (entry ? links.learnKey(entry.id) : null), ensureSaved, kind: 'learning' });

  const panel = h('div', { class: 'sheet vault-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Vault entry' },
    h('div', { class: 'sheet-head' }, status, close),
    title,
    h('div', { class: 'ed-row' }, h('label', { class: 'ed-label', text: 'Date' }), date),
    h('div', { class: 'ed-row' }, h('label', { class: 'ed-label', text: 'Tags' }), tagBox),
    h('div', { class: 'ed-row top' }, h('label', { class: 'ed-label', text: 'Links' }),
      h('div', { class: 'links' }, linkList, h('div', { class: 'link-add' }, linkInput, linkAdd))),
    h('div', { class: 'ed-notes-head' }, h('div', { class: 'segmented small', role: 'group', 'aria-label': 'Notes mode' }, tabWrite, tabPreview)),
    notes, preview, conns.el,
    h('div', { class: 'sheet-actions' }, del, h('span', { class: 'spacer' }), done));
  const el = h('div', { class: 'sheet-wrap', hidden: true }, panel);

  const persist = debounce(async () => {
    if (!entry || !dirty) return;
    dirty = false;
    try {
      await store.save(entry);
      if (isNew) { isNew = false; del.querySelector('span').textContent = 'Delete'; }
      status.textContent = 'Saved · encrypted';
    } catch (e) {
      status.textContent = 'Not saved';
      console.error(e);
    }
  }, 500);

  const change = () => { dirty = true; status.textContent = 'Saving…'; persist(); };

  // A link needs both ends to exist: a brand-new entry is saved first.
  async function ensureSaved() {
    if (!entry || (!isNew && !dirty)) return;
    persist.cancel();
    dirty = false;
    await store.save(entry);
    if (isNew) { isNew = false; del.querySelector('span').textContent = 'Delete'; }
    status.textContent = 'Saved · encrypted';
  }
  const fit = () => { title.style.height = 'auto'; title.style.height = `${title.scrollHeight}px`; };

  title.addEventListener('input', () => { entry.title = title.value.trim(); fit(); change(); });
  title.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); notes.focus(); } });
  date.addEventListener('change', () => { if (date.value) { entry.date = date.value; change(); } });
  notes.addEventListener('input', () => { entry.notes = notes.value; change(); });
  // vault notes are encrypted, so [[ may link (and name) ideas and learnings
  attachMentions(notes, { getKey: () => (entry ? links.learnKey(entry.id) : null), ensureSaved, allowLearnings: () => true });
  preview.addEventListener('click', (e) => {
    const w = e.target.closest('.wikilink');
    if (!w || !entry) return;
    const want = (w.dataset.title || '').trim().toLowerCase();
    const mine = links.linksOf(links.learnKey(entry.id)).find((x) => x.entry && x.entry.title.toLowerCase() === want);
    const any = mine ? null : links.allEntries().find((x) => x.title.toLowerCase() === want);
    if (mine || any) openEntry(mine ? mine.other : any.key);
    else toast(`No entry called “${w.dataset.title}”`);
  });

  function renderTags() {
    tagList.replaceChildren(...entry.tags.map((t) => {
      const x = h('button', { class: 'tag removable', type: 'button', 'aria-label': `Remove tag ${t}` }, h('span', { text: `#${t}` }), icon('close'));
      x.addEventListener('click', () => { entry.tags = entry.tags.filter((y) => y !== t); renderTags(); change(); });
      return x;
    }));
  }
  function addTag(raw) {
    const t = raw.trim().replace(/^#/, '').replace(/\s+/g, '-').toLowerCase().slice(0, 40);
    if (t && !entry.tags.includes(t)) { entry.tags = [...entry.tags, t]; renderTags(); change(); }
  }
  tagInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(tagInput.value); tagInput.value = ''; }
    else if (e.key === 'Backspace' && !tagInput.value && entry.tags.length) { entry.tags = entry.tags.slice(0, -1); renderTags(); change(); }
  });
  tagInput.addEventListener('input', () => {
    if (tagInput.value.includes(',')) { tagInput.value.split(',').slice(0, -1).forEach(addTag); tagInput.value = tagInput.value.split(',').pop(); }
  });
  tagInput.addEventListener('blur', () => { if (tagInput.value.trim()) { addTag(tagInput.value); tagInput.value = ''; } });
  tagBox.addEventListener('click', (e) => { if (e.target === tagBox) tagInput.focus(); });

  function renderLinks() {
    linkList.replaceChildren(...entry.links.map((url) => {
      const rm = h('button', { class: 'icon-btn small', type: 'button', 'aria-label': `Remove link ${url}` }, icon('close'));
      rm.addEventListener('click', () => { entry.links = entry.links.filter((u) => u !== url); renderLinks(); change(); });
      let label = url;
      try { const u = new URL(url); label = u.hostname.replace(/^www\./, '') + (u.pathname.length > 1 ? u.pathname : ''); } catch { /* keep */ }
      return h('li', {}, icon('link'), h('a', { href: url, target: '_blank', rel: 'noopener noreferrer', text: label, title: url }), rm);
    }));
  }
  function addLink() {
    let v = linkInput.value.trim();
    if (!v) return;
    if (!/^https?:\/\//i.test(v)) v = `https://${v}`;
    try { const u = new URL(v); if (!/^https?:$/.test(u.protocol)) throw 0; } catch { toast('That doesn’t look like a web link', 'error'); return; }
    if (!entry.links.includes(v)) { entry.links = [...entry.links, v]; renderLinks(); change(); }
    linkInput.value = '';
  }
  linkAdd.addEventListener('click', addLink);
  linkInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addLink(); } });

  function setTab(p) {
    tabWrite.setAttribute('aria-pressed', String(!p));
    tabPreview.setAttribute('aria-pressed', String(p));
    notes.hidden = p;
    preview.hidden = !p;
    if (p) {
      preview.innerHTML = renderMarkdown(notes.value) || '<p class="muted">Nothing to preview yet.</p>';
    }
  }
  tabWrite.addEventListener('click', () => setTab(false));
  tabPreview.addEventListener('click', () => setTab(true));

  let confirmTimer;
  const resetDel = () => { clearTimeout(confirmTimer); del.classList.remove('confirm'); del.querySelector('span').textContent = 'Delete'; };
  del.addEventListener('click', async () => {
    if (isNew) { entry = null; api.close(true); return; }
    if (!del.classList.contains('confirm')) {
      del.classList.add('confirm');
      del.querySelector('span').textContent = 'Tap again to delete';
      confirmTimer = setTimeout(resetDel, 3000);
      return;
    }
    const id = entry.id;
    entry = null;
    api.close(true);
    await store.remove(id);
    toast('Entry deleted');
  });
  done.addEventListener('click', () => api.close());
  close.addEventListener('click', () => api.close());
  el.addEventListener('pointerdown', (e) => { if (e.target === el) api.close(); });
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); api.close(); } });

  const api = {
    el,
    isOpen: false,
    open(e, fresh) {
      entry = structuredClone(e);
      isNew = fresh;
      dirty = false;
      resetDel();
      title.value = entry.title;
      date.value = entry.date;
      notes.value = entry.notes;
      tagInput.value = linkInput.value = '';
      renderTags();
      renderLinks();
      setTab(!fresh && !!entry.notes);
      status.textContent = fresh ? 'New entry' : `Edited ${formatDate(entry.updatedAt)}`;
      del.querySelector('span').textContent = fresh ? 'Discard' : 'Delete';
      el.hidden = false;
      api.isOpen = true;
      conns.show();
      requestAnimationFrame(() => { el.classList.add('show'); fit(); });
      if (fresh) setTimeout(() => title.focus({ preventScroll: true }), 60);
    },
    flush() { if (entry && dirty) persist.flush(); },
    close(discard = false) {
      if (!api.isOpen) return;
      if (!discard && entry) {
        if (tagInput.value.trim()) { addTag(tagInput.value); tagInput.value = ''; }
        const empty = !entry.title && !entry.notes && !entry.tags.length && !entry.links.length;
        if (!(isNew && empty) && dirty) persist.flush();
      }
      entry = null;
      conns.hide();
      api.isOpen = false;
      el.classList.remove('show');
      setTimeout(() => { if (!api.isOpen) el.hidden = true; }, 250);
    },
  };
  registerEditor('v', api, (id) => {
    const e = store.isUnlocked() && store.getEntry(id);
    if (!e) return false;
    api.open(e, false);
    return true;
  });
  return api;
}
