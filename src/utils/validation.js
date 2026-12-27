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
