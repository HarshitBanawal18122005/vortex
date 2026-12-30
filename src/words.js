import * as db from './db.js';

/*
 * Vocabulary: the saved words, and when each one comes back for practice.
 * A new word is due the day it is added. Every "Knew it" pushes it further away
 * (GAPS), "Forgot" starts it over tomorrow. After the last gap it counts as learned
 * and still comes back once a month.
 *
 * A word: { id, word, lang: 'en'|'ru', say, pos, meaning, example, mine, source,
 *           createdAt, updatedAt, step, due, last }   (due and last are day numbers)
 */
export const LANGS = { en: 'English', ru: 'Russian' };
export const GAPS = [1, 3, 7, 14, 30];
export const DAILY = 10;

let words = [];
const listeners = new Set();
const emit = () => listeners.forEach((fn) => fn(words));

export const onWordsChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const allWords = () => words;

/** Days since 1970 on this device's own calendar, so a new day starts at local midnight. */
export function today() {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
}

export async function loadWords() {
  words = (await db.getAll('words')).sort((a, b) => b.createdAt - a.createdAt);
  emit();
}

const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
export const findWord = (word, lang, exceptId) =>
  words.find((w) => w.lang === lang && w.id !== exceptId && same(w.word, word));

export async function addWord(fields) {
  const now = Date.now();
  const word = { id: db.uid(), ...fields, createdAt: now, updatedAt: now, step: 0, due: today(), last: 0 };
  await db.put('words', word);
  words = [word, ...words];
  emit();
  return word;
}

export async function updateWord(word, changes) {
  const next = { ...word, ...changes, updatedAt: Date.now() };
  await db.put('words', next);
  Object.assign(word, next);
  emit();
}

export async function removeWord(id) {
  await db.remove('words', id);
  words = words.filter((w) => w.id !== id);
  emit();
}

export const isLearned = (w) => w.step >= GAPS.length;
export const waiting = () => words.filter((w) => w.due <= today()).sort((a, b) => a.due - b.due || a.createdAt - b.createdAt);

/** The words to practise now: at most DAILY a day, the longest-waiting first. */
export function todaysWords() {
  const done = words.filter((w) => w.last === today()).length;
  return waiting().slice(0, Math.max(0, DAILY - done));
}

/** Records the first answer for a word today and plans when it returns. */
export function answer(word, knew) {
  const day = today();
  return updateWord(word, knew
    ? { step: Math.min(word.step + 1, GAPS.length), due: day + GAPS[Math.min(word.step, GAPS.length - 1)], last: day }
    : { step: 0, due: day + 1, last: day });
}
