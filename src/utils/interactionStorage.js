export const INTERACTIONS_STORAGE_KEY = 'keenkeeper-interactions';

export function getInteractions() {
  try {
    const saved = window.localStorage.getItem(INTERACTIONS_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function createInteraction({ friendId, type, friendName }) {
  const normalizedType = type.toLowerCase();
  if (!['call', 'text', 'video'].includes(normalizedType)) {
    throw new TypeError('Interaction type must be call, text, or video.');
  }

  return {
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    friendId,
    type: normalizedType,
    date: new Date().toISOString(),
    title: `${normalizedType[0].toUpperCase()}${normalizedType.slice(1)} with ${friendName}`,
  };
}

export function saveInteractions(interactions) {
  window.localStorage.setItem(INTERACTIONS_STORAGE_KEY, JSON.stringify(interactions));
}
