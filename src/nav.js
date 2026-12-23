/*
 * Opening entries from anywhere (a "Connected to" row, a [[link]], a node in
 * the brain map). Each editor registers how to open its kind of entry; only
 * one editor sheet is open at a time.
 */
const openers = new Map();     // 'i' | 'v' -> (id) => boolean
const editors = [];            // { isOpen, close() }

export function registerEditor(kind, editor, open) {
  openers.set(kind, open);
  editors.push(editor);
}

export const anyEditorOpen = () => editors.some((e) => e.isOpen);

export function closeEditors() {
  let closed = false;
  for (const e of editors) if (e.isOpen) { e.close(); closed = true; }
  return closed;
}

/** Opens the editor for a node key ('i:…' or 'v:…'). Returns false if unavailable. */
export function openEntry(key) {
  const open = openers.get(key[0]);
  if (!open) return false;
  const swap = closeEditors();
  if (swap) setTimeout(() => open(key.slice(2)), 160);
  else return open(key.slice(2));
  return true;
}
