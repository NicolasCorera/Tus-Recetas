const USERS_KEY = 'tusrecetas:users';
const SESSION_KEY = 'tusrecetas:session';

function read(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

async function hashPassword(password, salt) {
  const bytes = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function startSession({ id, name, email }) {
  const user = { id, name, email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export function loadSession() {
  return read(SESSION_KEY, null);
}

export function endSession() {
  localStorage.removeItem(SESSION_KEY);
}

export async function createUser({ name, email, password }) {
  const users = read(USERS_KEY, []);
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error('Ya existe una cuenta con ese correo.');
  }
  const id = crypto.randomUUID();
  const user = { id, name: name.trim(), email: normalizedEmail, passwordHash: await hashPassword(password, id) };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  return startSession(user);
}

export async function verifyUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = read(USERS_KEY, []).find((current) => current.email === normalizedEmail);
  if (!user || user.passwordHash !== await hashPassword(password, user.id)) {
    throw new Error('Correo o contraseña incorrectos.');
  }
  return startSession(user);
}
