/*
 * Meanings from Wiktionary through FreeDictionaryAPI.com: free, no key, English and
 * Russian words explained in English. Only the word itself is sent. Their terms ask
 * for a visible credit and a link to the source page, shown on the word sheet.
 */
const API = 'https://freedictionaryapi.com/api/v1/entries';
const CITATION = /^\W*(c\. ?)?\d{4}\b/;       // '1821, Author, Title', the source of a quote
const RELATED = /^(synonym|antonym|hypernym|hyponym|holonym|meronym|coordinate term|near-synonym|related|see also|usage)[a-z ]*:/i;

/** A short, plain example sentence, or ''. */
function pickExample(sense, limit) {
  return (sense.examples || [])
    .concat((sense.quotes || []).map((q) => q.text || ''))
    .flatMap((s) => s.split('\n'))            // several examples can share one text
    .map((s) => s.trim())
    .find((s) => s && s.length <= limit && !RELATED.test(s) && !CITATION.test(s)) || '';
}

/** How to say it: stress and Latin letters for Russian, IPA for English. */
function pickSay(entry, lang) {
  if (lang === 'ru') {
    const form = (tag) => (entry.forms || []).find((f) => f.tags?.includes(tag))?.word;
    return [form('canonical'), form('romanization')].filter(Boolean).join(' · ');
  }
  return (entry.pronunciations || []).find((p) => p.type === 'ipa')?.text || '';
}

/**
 * Looks a word up. Resolves to { word, say, source, senses: [{ pos, meaning, example }] },
 * or null when the dictionary doesn't have it. Rejects when it can't be reached.
 */
export async function lookUp(word, lang, signal) {
  for (const form of new Set([word, word.toLowerCase()])) {
    const res = await fetch(`${API}/${lang}/${encodeURIComponent(form)}`, { signal });
    if (res.status === 404) continue;
    if (!res.ok) throw new Error(`Dictionary answered ${res.status}`);
    const data = await res.json();
    const senses = [];
    for (const entry of data.entries || []) {
      for (const s of entry.senses || []) {
        const meaning = (s.definition || '').trim();
        if (meaning) senses.push({ pos: entry.partOfSpeech || '', meaning, example: pickExample(s, 160) });
      }
    }
    if (senses.length) {
      return { word: form, say: pickSay(data.entries[0], lang), source: data.source?.url || '', senses: senses.slice(0, 5) };
    }
  }
  return null;
}
