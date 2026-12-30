import { h, icon, formatDate, debounce, toast } from './common.js';
import {
  LANGS, GAPS, allWords, onWordsChange, addWord, updateWord, removeWord, findWord,
  today, todaysWords, waiting, isLearned, answer,
} from '../words.js';
import { lookUp } from '../dictionary.js';
import { registerEditor } from '../nav.js';
import { sound } from '../sound.js';

const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
const isCyrillic = (s) => /[\u0400-\u04ff]/.test(s);

// ============================================================ saying a word aloud
const canSpeak = 'speechSynthesis' in window;
const VOICES = { en: 'en-US', ru: 'ru-RU' };
if (canSpeak) speechSynthesis.getVoices();      // starts loading the list, which some browsers fill in late

function speak(word) {
  if (!canSpeak) { toast('This browser can’t speak words'); return; }
  const voices = speechSynthesis.getVoices();
  const voice = voices.find((v) => v.lang.replace('_', '-') === VOICES[word.lang]) || voices.find((v) => v.lang.slice(0, 2) === word.lang);
  if (voices.length && !voice) { toast(`This device has no ${LANGS[word.lang]} voice`); return; }
  const u = new SpeechSynthesisUtterance(word.word);
  u.lang = VOICES[word.lang];
  if (voice) u.voice = voice;
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

/** Five dots: how many of the growing gaps the word has survived. */
const progress = (w) => h('span', { class: 'steps', role: 'img', 'aria-label': isLearned(w) ? 'Learned' : `Step ${w.step} of ${GAPS.length}` },
  GAPS.map((_, i) => h('i', { class: i < w.step ? 'on' : '' })));

/**
 * Vocabulary Vault: search and filter the saved words, flip a card to see its
 * meaning, add words with the meaning filled in, and practise the ones due today.
 */
export function createWordsScreen({ onBack }) {
  const search = h('input', {
    class: 'search-input', type: 'search', placeholder: 'Search words', 'aria-label': 'Search words',
    autocomplete: 'off', autocapitalize: 'none', enterkeyhint: 'search',
  });
  const count = h('span', { class: 'count' });
  const back = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back to the vortex', title: 'Back (Esc)' }, icon('back'));
  const add = h('button', { class: 'btn primary', type: 'button' }, icon('plus'), h('span', { text: 'Add word' }));
  const practise = h('button', { class: 'btn ghost', type: 'button' });
  const note = h('p', { class: 'words-note' });
  const filters = h('div', { class: 'tag-row', role: 'group', 'aria-label': 'Show' });
  const grid = h('div');
  const scroll = h('main', { class: 'space-scroll' },
    h('div', { class: 'words-head' }, h('div', { class: 'words-actions' }, add, practise, note), filters), grid);
  const el = h('section', { id: 'words', class: 'screen words-screen', hidden: true, 'aria-label': 'Vocabulary Vault' },
    h('header', { class: 'topbar' }, back, h('label', { class: 'search' }, icon('search'), search), count), scroll);

  const sheet = createWordSheet();
  const stage = createCardStage({ onEdit: (w) => sheet.open(w) });
  document.body.append(stage.el, sheet.el);        // the sheet opens above the card

  const FILTERS = [
    ['all', 'All', () => true],
    ['en', LANGS.en, (w) => w.lang === 'en'],
    ['ru', LANGS.ru, (w) => w.lang === 'ru'],
    ['learning', 'Still learning', (w) => !isLearned(w)],
  ];
  let filter = 'all';

  back.addEventListener('click', () => onBack());
  search.addEventListener('input', () => render());
  add.addEventListener('click', () => sheet.open());
  practise.addEventListener('click', () => { sound.tap(); stage.practise(todaysWords()); });

  function card(w, i) {
    const c = h('button', {
      class: 'card word-card', type: 'button', lang: w.lang,
      style: { '--d': `${(i % 24) * 35}ms`, '--fd': `${5 + (i * 1.7) % 4}s`, '--fo': `${-(i * 0.73) % 5}s` },
    },
    h('span', { class: 'card-head', lang: 'en' }, h('span', { class: 'dot' }), h('span', { text: [LANGS[w.lang], w.pos].filter(Boolean).join(' · ') }), progress(w)),
    h('span', { class: 'card-title', text: w.word }),
    w.meaning ? h('span', { class: 'card-notes', lang: 'en', text: w.meaning }) : null);
    c.addEventListener('click', () => { sound.tap(); stage.view(w); });
    return c;
  }

  function render() {
    const all = allWords();
    const q = search.value.trim().toLowerCase();
    const test = FILTERS.find((f) => f[0] === filter)[2];
    const shown = all.filter((w) => test(w) && (!q || [w.word, w.say, w.meaning, w.example, w.mine].some((s) => (s || '').toLowerCase().includes(q))));
    count.textContent = shown.length === all.length ? plural(all.length, 'word') : `${shown.length} of ${all.length}`;

    const due = todaysWords().length;
    practise.hidden = !all.length;
    practise.disabled = !due;
    practise.textContent = due ? `Practise ${plural(due, 'word')}` : 'Done for today';
    note.textContent = all.length && !due ? nextTime() : '';
    note.hidden = !note.textContent;

    filters.hidden = !all.length;
    filters.replaceChildren(...FILTERS.map(([key, label, fits]) => h('button', {
      class: `chip${filter === key ? ' active' : ''}`, type: 'button', 'aria-pressed': String(filter === key),
      onclick: () => { filter = key; render(); },
    }, label, h('span', { class: 'chip-n', text: String(all.filter(fits).length) }))));

    if (!all.length) {
      grid.replaceChildren(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'No words yet' }),
        h('p', { text: 'Add an English or Russian word. Its meaning fills in when you’re online.' })));
    } else if (!shown.length) {
      grid.replaceChildren(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Nothing matches' }),
        h('p', { text: q ? `No word here contains “${search.value.trim()}”.` : 'No words in this group yet.' })));
    } else {
      grid.replaceChildren(h('div', { class: 'card-grid' }, shown.map(card)));
    }
  }

  onWordsChange(() => { if (!el.hidden && !el.classList.contains('leaving')) render(); });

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
      sheet.close();
      stage.close();
      el.classList.add('leaving');
      el.classList.remove('show');
      setTimeout(() => { el.hidden = true; el.classList.remove('leaving'); }, 450);
    },
  };
}

/** When the next practice is: more words wait for tomorrow's ten, or the soonest due date. */
function nextTime() {
  if (waiting().length) return `${plural(waiting().length, 'more word')} tomorrow.`;
  const days = Math.min(...allWords().map((w) => w.due)) - today();
  return days <= 1 ? 'Next practice is tomorrow.' : `Next practice is in ${days} days.`;
}

// ============================================================ the flip card
/** One big card: to look at a word, or to practise a list of them. */
function createCardStage({ onEdit }) {
  let queue = [], word = null, practising = false, total = 0, knew = 0, forgotten = new Set(), busy = false;

  const status = h('p', { class: 'ed-meta', 'aria-live': 'polite' });
  const close = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close' }, icon('close'));
  const front = h('div', { class: 'face front' });
  const reverse = h('div', { class: 'face reverse' });
  const flip = h('div', { class: 'flip', role: 'button', tabindex: 0 }, h('div', { class: 'flip-in' }, front, reverse));
  const actions = h('div', { class: 'stage-actions' });
  const panel = h('div', { class: 'stage', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Word card' },
    h('div', { class: 'sheet-head' }, status, close), flip, actions);
  const el = h('div', { class: 'sheet-wrap words-wrap stage-wrap', hidden: true }, panel);

  const turned = () => flip.classList.contains('on');
  const button = (label, onclick, cls = 'ghost', name) => h('button', { class: `btn ${cls}`, type: 'button', onclick }, name ? icon(name) : null, h('span', { text: label }));

  function turn(on = !turned()) {
    flip.classList.toggle('on', on);
    front.inert = on;
    reverse.inert = !on;
    flip.setAttribute('aria-label', on ? `${word.word}: ${word.meaning || 'no meaning yet'}. Turn back` : `${word.word}. Show the meaning`);
    buttons();
  }

  function buttons() {
    const listen = button('Listen', () => speak(word), 'ghost', 'sound');
    if (!practising) actions.replaceChildren(listen, button('Edit', () => onEdit(word), 'ghost', 'pen'), h('span', { class: 'spacer' }), button(turned() ? 'Show word' : 'Show meaning', () => turn(), 'primary'));
    else if (!turned()) actions.replaceChildren(listen, h('span', { class: 'spacer' }), button('Show meaning', () => turn(), 'primary'));
    else actions.replaceChildren(listen, h('span', { class: 'spacer' }), button('Forgot', () => reply(false)), button('Knew it', () => reply(true), 'primary'));
  }

  /** Puts a word on the card, front side up. */
  function deal(w) {
    word = w;
    const fill = () => {
      front.replaceChildren(
        h('p', { class: 'face-kind', text: [LANGS[w.lang], w.pos].filter(Boolean).join(' · ') }),
        h('p', { class: 'face-word', lang: w.lang, text: w.word }),
        w.say ? h('p', { class: 'face-say', text: w.say }) : null);
      const part = (label, text, lang) => (text ? h('div', {}, h('p', { class: 'face-label', text: label }), h('p', { lang, text })) : null);
      reverse.replaceChildren(
        h('p', { class: 'face-meaning', text: w.meaning || 'No meaning yet. Tap Edit to add one.' }),
        ...[part('Example', w.example, w.lang), part('My sentence', w.mine, w.lang)].filter(Boolean));
      reverse.scrollTop = 0;
      status.textContent = practising
        ? (forgotten.has(w.id) ? 'Once more' : `${total - queue.filter((x) => !forgotten.has(x.id)).length + 1} of ${total}`)
        : `Added ${formatDate(w.createdAt)}`;
    };
    // no turning animation here: the next meaning would show on the way back
    flip.classList.add('swap');
    fill();
    turn(false);
    void flip.offsetWidth;
    flip.classList.remove('swap');
    if (api.isOpen) flip.focus({ preventScroll: true });     // the button just tapped is gone
  }

  async function reply(yes) {
    if (busy) return;
    busy = true;
    const w = word;
    try {
      if (!forgotten.has(w.id)) {              // only the first answer of the day counts
        await answer(w, yes);
        if (yes) knew++;
      }
      if (yes) sound.land(); else sound.tap();
      queue.shift();
      if (!yes) { forgotten.add(w.id); queue.push(w); }
      if (queue.length) deal(queue[0]); else finish();
    } catch (err) {
      console.error(err);
      toast('Could not save that answer', 'error');
    } finally { busy = false; }
  }

  function finish() {
    word = null;
    status.textContent = '';
    flip.hidden = true;
    const missed = total - knew;
    actions.replaceChildren(h('div', { class: 'stage-end' },
      h('p', { class: 'empty-title', text: 'Done for today' }),
      h('p', { class: 'muted', text: `You knew ${knew} of ${total}.${missed ? ` ${plural(missed, 'word')} will come back tomorrow.` : ''}` }),
      button('Finish', () => api.close(), 'primary')));
  }

  function show() {
    flip.hidden = false;
    el.hidden = false;
    api.isOpen = true;
    requestAnimationFrame(() => { el.classList.add('show'); flip.focus({ preventScroll: true }); });
  }

  flip.addEventListener('click', () => { sound.tap(); turn(); });
  close.addEventListener('click', () => api.close());
  el.addEventListener('pointerdown', (e) => { if (e.target === el && !practising) api.close(); });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); api.close(); return; }
    if (!word || e.target.closest('button')) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); turn(); }
    if (practising && turned() && e.key === 'ArrowLeft') reply(false);
    if (practising && turned() && e.key === 'ArrowRight') reply(true);
  });
  // an edit changes the card on the table; a delete takes it away
  onWordsChange((all) => {
    if (!api.isOpen || practising || !word) return;
    if (!all.includes(word)) api.close(); else deal(word);
  });

  const api = {
    el,
    isOpen: false,
    view(w) { practising = false; queue = []; deal(w); show(); },
    practise(list) {
      if (!list.length) return;
      practising = true; queue = [...list]; total = list.length; knew = 0; forgotten = new Set();
      deal(queue[0]);
      show();
    },
    close() {
      if (!api.isOpen) return;
      api.isOpen = false;
      if (canSpeak) speechSynthesis.cancel();
      el.classList.remove('show');
      setTimeout(() => { if (!api.isOpen) el.hidden = true; }, 250);
    },
  };
  registerEditor('w', api, () => false);
  return api;
}

// ============================================================ add / edit
function createWordSheet() {
  let word = null;             // the word being edited, null while adding
  let lang = 'en';
  let source = '';
  let request = null;          // the running lookup
  let looked = '';             // the last word looked up, with its language
  let typed = new Set();       // fields filled in by hand: a lookup never overwrites them

  const wordIn = h('input', { class: 'field word-in', type: 'text', placeholder: 'Word', 'aria-label': 'Word', maxlength: 80, autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'done' });
  const langBtns = Object.entries(LANGS).map(([key, label]) => h('button', { class: 'seg', type: 'button', 'data-lang': key, text: label, onclick: () => { setLang(key); search(); } }));
  const status = h('p', { class: 'word-status', role: 'status' });
  const senses = h('div', { class: 'sense-list' });
  const field = (key, label, rows) => {
    const input = h('textarea', { class: 'field area', rows, maxlength: 600, 'aria-label': label });
    input.addEventListener('input', () => { if (input.value.trim()) typed.add(key); else typed.delete(key); });
    return { input, row: h('label', { class: 'dialog-field' }, h('span', { text: label }), input) };
  };
  const meaning = field('meaning', 'Meaning', 2);
  const example = field('example', 'Example', 2);
  const mine = field('mine', 'My own sentence', 2);
  const say = field('say', 'How to say it', 1);
  const title = h('p', { class: 'ed-meta' });
  const close = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close' }, icon('close'));
  const del = h('button', { class: 'btn ghost danger-text', type: 'button' }, icon('trash'), h('span', { text: 'Delete' }));
  const save = h('button', { class: 'btn primary', type: 'submit', text: 'Save' });
  const panel = h('form', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Word', novalidate: true },
    h('div', { class: 'sheet-head' }, title, close),
    h('div', { class: 'word-row' }, wordIn, h('div', { class: 'segmented', role: 'group', 'aria-label': 'Language' }, langBtns)),
    status, senses, meaning.row, example.row, mine.row, say.row,
    h('div', { class: 'sheet-actions' }, del, h('span', { class: 'spacer' }), save));
  const el = h('div', { class: 'sheet-wrap words-wrap', hidden: true }, panel);
  let pos = '';

  function setLang(key) {
    lang = key;
    for (const b of langBtns) b.setAttribute('aria-pressed', String(b.dataset.lang === key));
    for (const i of [wordIn, example.input, mine.input]) i.lang = key;
  }

  /** Fills the fields the person hasn't written in themselves. */
  function use(sense) {
    pos = sense.pos;
    if (!typed.has('meaning')) meaning.input.value = sense.meaning;
    if (!typed.has('example')) example.input.value = sense.example;
  }

  function setStatus(text, link) {
    status.replaceChildren(text, ...(link ? [' ', h('a', { href: link, target: '_blank', rel: 'noopener noreferrer', text: 'Wiktionary' }), ' via ',
      h('a', { href: 'https://freedictionaryapi.com', target: '_blank', rel: 'noopener noreferrer', text: 'FreeDictionaryAPI.com' })] : []));
  }

  function reset() {
    request?.abort();
    request = null;
    source = ''; pos = '';
    senses.replaceChildren();
    setStatus('');
    if (!typed.has('meaning')) meaning.input.value = '';
    if (!typed.has('example')) example.input.value = '';
    if (!typed.has('say')) say.input.value = '';
  }

  async function search() {
    waitThenSearch.cancel();
    const text = wordIn.value.trim();
    const key = `${lang}:${text}`;
    if (!api.isOpen || key === looked) return;
    looked = key;
    reset();
    if (!text) return;
    if (findWord(text, lang, word?.id)) { setStatus('This word is already in your vault.'); return; }
    if (lang === 'ru' && !isCyrillic(text)) { setStatus('Type it in Russian letters, like книга, to get its meaning.'); return; }
    if (lang === 'en' && isCyrillic(text)) return;
    const mineOnly = request = new AbortController();
    const timer = setTimeout(() => mineOnly.abort('slow'), 10000);
    setStatus('Looking it up…');
    try {
      const found = await lookUp(text, lang, mineOnly.signal);
      if (request !== mineOnly) return;
      if (!found) { setStatus('Not in the dictionary. Check the spelling, or write the meaning yourself.'); return; }
      source = found.source;
      if (!typed.has('say')) say.input.value = found.say;
      use(found.senses[0]);
      setStatus('Meaning from', source || 'https://en.wiktionary.org');
      if (found.senses.length > 1) {
        senses.replaceChildren(...found.senses.map((s, i) => h('button', {
          class: 'sense', type: 'button', 'aria-pressed': String(i === 0),
          onclick: (e) => {
            typed.delete('meaning'); typed.delete('example');
            use(s);
            for (const b of senses.children) b.setAttribute('aria-pressed', String(b === e.currentTarget));
          },
        }, s.pos ? h('i', { text: s.pos }) : null, h('span', { text: s.meaning }))));
      }
    } catch (err) {
      if (request !== mineOnly) return;
      looked = '';                    // try again on the next change
      setStatus(navigator.onLine === false ? 'You’re offline. Write the meaning yourself, or add it later.' : 'The dictionary can’t be reached. Write the meaning yourself.');
    } finally { clearTimeout(timer); }
  }
  const waitThenSearch = debounce(search, 600);

  wordIn.addEventListener('input', () => {
    if (isCyrillic(wordIn.value) && lang !== 'ru') setLang('ru');
    waitThenSearch();
  });
  wordIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); search(); } });

  panel.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = wordIn.value.trim();
    if (!text) { wordIn.focus(); return; }
    if (findWord(text, lang, word?.id)) { setStatus('This word is already in your vault.'); return; }
    const fields = {
      word: text, lang, pos, source,
      meaning: meaning.input.value.trim(), example: example.input.value.trim(), mine: mine.input.value.trim(), say: say.input.value.trim(),
    };
    save.disabled = true;
    try {
      if (word) await updateWord(word, fields);
      else { await addWord(fields); sound.land(); }
      api.close();
    } catch (err) {
      console.error(err);
      toast('Could not save that word', 'error');
    } finally { save.disabled = false; }
  });

  let confirmTimer;
  const resetDel = () => { clearTimeout(confirmTimer); del.classList.remove('confirm'); del.querySelector('span').textContent = 'Delete'; };
  del.addEventListener('click', async () => {
    if (!del.classList.contains('confirm')) {
      del.classList.add('confirm');
      del.querySelector('span').textContent = 'Tap again to delete';
      confirmTimer = setTimeout(resetDel, 3000);
      return;
    }
    const id = word.id;
    api.close();
    await removeWord(id);
    toast('Word deleted');
  });
  close.addEventListener('click', () => api.close());
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); api.close(); } });

  const api = {
    el,
    isOpen: false,
    open(w = null) {
      word = w;
      typed = new Set();
      resetDel();
      reset();
      setLang(w?.lang || lang);
      wordIn.value = w?.word || '';
      for (const [key, f] of Object.entries({ meaning, example, mine, say })) {
        f.input.value = w?.[key] || '';
        if (f.input.value) typed.add(key);
      }
      pos = w?.pos || '';
      source = w?.source || '';
      looked = w ? `${lang}:${w.word}` : '';
      if (source) setStatus('Meaning from', source);
      title.textContent = w ? 'Edit word' : 'New word';
      del.hidden = !w;
      el.hidden = false;
      api.isOpen = true;
      panel.scrollTop = 0;
      requestAnimationFrame(() => el.classList.add('show'));
      if (!w) wordIn.focus({ preventScroll: true });
    },
    close() {
      if (!api.isOpen) return;
      api.isOpen = false;
      waitThenSearch.cancel();
      request?.abort();
      request = null;
      document.activeElement?.blur?.();
      el.classList.remove('show');
      setTimeout(() => { if (!api.isOpen) el.hidden = true; }, 250);
    },
  };
  registerEditor('x', api, () => false);
  return api;
}
