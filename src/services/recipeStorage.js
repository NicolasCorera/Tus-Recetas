const STORAGE_KEY = 'tusrecetas:my-recipes';

function getUserKey(userId) {
  return `${STORAGE_KEY}:${userId}`;
}

export function loadRecipes(userId) {
  if (!userId) return [];
  try {
    const stored = localStorage.getItem(getUserKey(userId));
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveRecipes(userId, recipes) {
  try {
    localStorage.setItem(getUserKey(userId), JSON.stringify(recipes));
  } catch (error) {
    throw new Error('No se pudo guardar. El almacenamiento del navegador está lleno.', { cause: error });
  }
}

export function claimLegacyRecipes(userId) {
  const legacy = localStorage.getItem(STORAGE_KEY);
  if (!legacy) return;
  localStorage.setItem(getUserKey(userId), legacy);
  localStorage.removeItem(STORAGE_KEY);
}
