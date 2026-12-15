export function linesToList(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function listToLines(list) {
  return list.join('\n');
}

export function validateRecipe(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'El nombre es obligatorio.';
  if (!values.ingredients.trim()) errors.ingredients = 'Agregá al menos un ingrediente.';
  if (!values.instructions.trim()) errors.instructions = 'Las instrucciones son obligatorias.';
  if (values.image.trim() && !/^https?:\/\//i.test(values.image.trim())) {
    errors.image = 'La imagen debe ser una URL válida.';
  }
  return errors;
}
