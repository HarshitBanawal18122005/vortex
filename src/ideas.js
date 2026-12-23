import { getAllIdeas, putIdea, deleteIdea, makeIdea } from './db.js';

// In-memory list of ideas, mirrored to IndexedDB.
let ideas = [];
const listeners = new Set();
const emit = () => listeners.forEach((fn) => fn(ideas));

export const onIdeasChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const allIdeas = () => ideas;

export async function loadIdeas() {
  ideas = (await getAllIdeas()).sort((a, b) => a.createdAt - b.createdAt);
  emit();
  return ideas;
}

export async function addIdea(title) {
  const idea = makeIdea(title);
  ideas = [...ideas, idea];
  await putIdea(idea);
  emit();
  return idea;
}

export async function updateIdea(idea, changes) {
  Object.assign(idea, changes, { updatedAt: Date.now() });
  ideas = [...ideas];
  await putIdea(idea);
  emit();
}

export async function removeIdea(id) {
  ideas = ideas.filter((i) => i.id !== id);
  await deleteIdea(id);
  emit();
}
