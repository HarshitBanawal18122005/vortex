import { h, icon, formatDate, debounce, toast } from './common.js';
import { allIdeas, onIdeasChange, updateIdea, removeIdea } from '../ideas.js';
import { ideaCss } from '../funnel.js';
import { sound } from '../sound.js';
import * as links from '../links.js';
import { registerEditor } from '../nav.js';
import { createConnections, attachMentions } from './connect.js';

/*
 * Idea space: every idea floats as a glowing card (DOM, for crisp text and
 * accessibility). Pinned ideas first, live search, tap to edit.
 */
export function createIdeasScreen({ onBack, onMap }) {
  const search = h('input', {
    class: 'search-input', type: 'search', placeholder: 'Search ideas', 'aria-label': 'Search ideas',
    autocomplete: 'off', enterkeyhint: 'search',
  });
  const count = h('span', { class: 'count' });
  const mapBtn = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Brain map', title: 'Brain map (M)' }, icon('graph'));
  const back = h('button', { class: 'icon-btn', 'aria-label': 'Back to the vortex', title: 'Back (Esc)' }, icon('back'));
  const grid = h('div', { class: 'cards' });
  const scroll = h('main', { class: 'space-scroll' }, grid);
  const el = h('section', { id: 'ideas', class: 'screen ideas-screen', hidden: true, 'aria-label': 'Idea space' },
    h('header', { class: 'topbar' },
      back,
      h('label', { class: 'search' }, icon('search'), search),
      count, mapBtn),
    scroll);
  mapBtn.addEventListener('click', () => onMap());

  back.addEventListener('click', () => onBack());
  search.addEventListener('input', () => render());

  // the editor sheet lives on <body>: it also opens over the brain map
  const editor = createIdeaEditor();
  document.body.append(editor.el);

  function card(idea, i) {
    const color = ideaCss(idea.orbitT);
    const conns = links.countOf(links.ideaKey(idea.id));
    const c = h('button', {
      class: `card${idea.pinned ? ' pinned' : ''}`,
      style: {
        '--c': color, '--glow': ideaCss(idea.orbitT, 0.28),
        '--d': `${(i % 24) * 35}ms`,
        '--fd': `${5 + (i * 1.7) % 4}s`, '--fo': `${-(i * 0.73) % 5}s`,
      },
      'aria-label': `${idea.title}${idea.pinned ? ', pinned' : ''}`,
    },
    h('span', { class: 'card-head' },
      h('span', { class: 'dot' }),
      h('span', { class: 'card-date', text: formatDate(idea.createdAt, { month: 'short', day: 'numeric' }) }),
      conns ? h('span', { class: 'card-conns', title: `${conns} connection${conns === 1 ? '' : 's'}` }, icon('graph'), h('span', { text: String(conns) })) : null,
      idea.pinned ? h('span', { class: 'pin-flag', title: 'Pinned' }, icon('pin')) : null),
    h('span', { class: 'card-title', text: idea.title || 'Untitled' }),
    idea.notes ? h('span', { class: 'card-notes', text: idea.notes }) : null);
    c.addEventListener('click', () => { sound.tap(); editor.open(idea); });
    return c;
  }

  function render() {
    const q = search.value.trim().toLowerCase();
    const all = allIdeas();
    const shown = all
      .filter((i) => !q || i.title.toLowerCase().includes(q) || i.notes.toLowerCase().includes(q))
      .sort((a, b) => b.createdAt - a.createdAt);
    const pinned = shown.filter((i) => i.pinned);
    const rest = shown.filter((i) => !i.pinned);
    count.textContent = q ? `${shown.length} of ${all.length}` : `${all.length} idea${all.length === 1 ? '' : 's'}`;

    grid.replaceChildren();
    let k = 0;
    if (!all.length) {
      grid.append(h('div', { class: 'empty' },
        h('p', { class: 'empty-title', text: 'No ideas yet' }),
        h('p', { text: 'Go back and drop one into the vortex.' })));
      return;
    }
    if (!shown.length) {
      grid.append(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Nothing matches' }), h('p', { text: `No idea contains “${search.value.trim()}”.` })));
      return;
    }
    if (pinned.length) {
      grid.append(h('h2', { class: 'section-label', text: 'Pinned' }));
      grid.append(h('div', { class: 'card-grid' }, pinned.map((i) => card(i, k++))));
    }
    if (rest.length) {
      if (pinned.length) grid.append(h('h2', { class: 'section-label', text: 'All ideas' }));
      grid.append(h('div', { class: 'card-grid' }, rest.map((i) => card(i, k++))));
    }
  }

  onIdeasChange(() => { if (!el.hidden) render(); });
  links.onChange(() => { if (!el.hidden && !el.classList.contains('leaving')) render(); });

  return {
    el,
    show() {
      render();
      el.hidden = false;
      scroll.scrollTop = 0;
      el.classList.remove('leaving');
      requestAnimationFrame(() => el.classList.add('show'));
    },
    hide() {
      editor.close();
      el.classList.add('leaving');
      el.classList.remove('show');
      setTimeout(() => { el.hidden = true; el.classList.remove('leaving'); }, 450);
    },
    get editing() { return editor.isOpen; },
    closeEditor() { editor.close(); },
  };
}

function createIdeaEditor() {
  let idea = null;
  const title = h('textarea', { class: 'ed-title', rows: 1, placeholder: 'Idea title', 'aria-label': 'Title', maxlength: 200 });
  const notes = h('textarea', { class: 'ed-notes', placeholder: 'Add notes…', 'aria-label': 'Notes' });
  const meta = h('p', { class: 'ed-meta' });
  const conns = createConnections({ getKey: () => (idea ? links.ideaKey(idea.id) : null), kind: 'idea' });
  const pin = h('button', { class: 'btn ghost toggle', type: 'button', 'aria-pressed': 'false' }, icon('pin'), h('span', { text: 'Pin' }));
  const del = h('button', { class: 'btn ghost danger-text', type: 'button' }, icon('trash'), h('span', { text: 'Delete' }));
  const done = h('button', { class: 'btn primary', type: 'button', text: 'Done' });
  const close = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close' }, icon('close'));
  const panel = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Edit idea' },
    h('div', { class: 'sheet-head' }, meta, close),
    title, notes, conns.el,
    h('div', { class: 'sheet-actions' }, pin, del, h('span', { class: 'spacer' }), done));
  const el = h('div', { class: 'sheet-wrap', hidden: true }, panel);

  const save = debounce(async () => {
    if (!idea) return;
    await updateIdea(idea, { title: title.value.trim() || 'Untitled', notes: notes.value });
  }, 350);

  const fit = () => { title.style.height = 'auto'; title.style.height = `${title.scrollHeight}px`; };
  title.addEventListener('input', () => { fit(); save(); });
  title.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); notes.focus(); } });
  notes.addEventListener('input', save);
  attachMentions(notes, {
    getKey: () => (idea ? links.ideaKey(idea.id) : null),
    allowLearnings: () => false,     // idea notes are plain text: never put a learning's title in them
  });
  pin.addEventListener('click', async () => {
    await updateIdea(idea, { pinned: !idea.pinned });
    pin.setAttribute('aria-pressed', String(idea.pinned));
    pin.querySelector('span').textContent = idea.pinned ? 'Pinned' : 'Pin';
    sound.tap();
  });
  let confirmTimer;
  del.addEventListener('click', async () => {
    if (!del.classList.contains('confirm')) {
      del.classList.add('confirm');
      del.querySelector('span').textContent = 'Tap again to delete';
      confirmTimer = setTimeout(resetDel, 3000);
      return;
    }
    const id = idea.id;
    save.cancel?.();
    idea = null;
    api.close();
    await removeIdea(id);
    await links.forgetIdea(id);
    toast('Idea deleted');
  });
  const resetDel = () => { clearTimeout(confirmTimer); del.classList.remove('confirm'); del.querySelector('span').textContent = 'Delete'; };
  done.addEventListener('click', () => api.close());
  close.addEventListener('click', () => api.close());
  el.addEventListener('pointerdown', (e) => { if (e.target === el) api.close(); });
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); api.close(); } });

  const api = {
    el,
    isOpen: false,
    open(i) {
      idea = i;
      resetDel();
      title.value = i.title;
      notes.value = i.notes || '';
      meta.textContent = `Created ${formatDate(i.createdAt)}${i.updatedAt - i.createdAt > 60000 ? ` · edited ${formatDate(i.updatedAt)}` : ''}`;
      pin.setAttribute('aria-pressed', String(!!i.pinned));
      pin.querySelector('span').textContent = i.pinned ? 'Pinned' : 'Pin';
      panel.style.setProperty('--c', ideaCss(i.orbitT));
      panel.style.setProperty('--glow', ideaCss(i.orbitT, 0.25));
      el.hidden = false;
      api.isOpen = true;
      conns.show();
      requestAnimationFrame(() => { el.classList.add('show'); fit(); });
      if (!matchMedia('(pointer: coarse)').matches) setTimeout(() => title.focus({ preventScroll: true }), 60);
    },
    close() {
      if (!api.isOpen) return;
      if (idea) save.flush();
      conns.hide();
      api.isOpen = false;
      el.classList.remove('show');
      setTimeout(() => { if (!api.isOpen) el.hidden = true; }, 250);
    },
  };
  registerEditor('i', api, (id) => {
    const i = allIdeas().find((x) => x.id === id);
    if (!i) return false;
    api.open(i);
    return true;
  });
  return api;
}
