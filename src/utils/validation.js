const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email) {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateContact({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Ingresá tu nombre.';
  if (!isValidEmail(email)) errors.email = 'Ingresá un correo válido.';
  if (message.trim().length < 10) errors.message = 'El mensaje debe tener al menos 10 caracteres.';
  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!isValidEmail(email)) errors.email = 'Ingresá un correo válido.';
  if (!password) errors.password = 'Ingresá tu contraseña.';
  return errors;
}

export function validateRegister({ name, email, password, confirmation }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Ingresá tu nombre.';
  if (!isValidEmail(email)) errors.email = 'Ingresá un correo válido.';
  if (password.length < 6) errors.password = 'La contraseña debe tener al menos 6 caracteres.';
  if (confirmation !== password) errors.confirmation = 'Las contraseñas no coinciden.';
  return errors;
}
