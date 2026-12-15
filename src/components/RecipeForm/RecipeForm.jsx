import { useId, useState } from 'react';
import { linesToList, listToLines, validateRecipe } from '../../utils/recipeForm.js';
import Icon from '../Icon/Icon.jsx';
import styles from './RecipeForm.module.css';

export default function RecipeForm({ initialRecipe, onSubmit, onCancel }) {
  const baseId = useId();
  const [values, setValues] = useState({
    name: initialRecipe?.name ?? '',
    category: initialRecipe?.category ?? '',
    area: initialRecipe?.area ?? '',
    image: initialRecipe?.image ?? '',
    ingredients: listToLines(initialRecipe?.ingredients ?? []),
    instructions: initialRecipe?.instructions ?? '',
  });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateRecipe(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    onSubmit({
      name: values.name.trim(),
      category: values.category.trim(),
      area: values.area.trim(),
      image: values.image.trim(),
      ingredients: linesToList(values.ingredients),
      instructions: values.instructions.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      <div className={styles.field}>
        <label htmlFor={`${baseId}-name`}>Nombre</label>
        <input id={`${baseId}-name`} name="name" value={values.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} />
        {errors.name && <p role="alert">{errors.name}</p>}
      </div>
      <div className={styles.field}>
        <label htmlFor={`${baseId}-category`}>Categoría</label>
        <input id={`${baseId}-category`} name="category" value={values.category} onChange={handleChange} />
      </div>
      <div className={styles.field}>
        <label htmlFor={`${baseId}-area`}>Origen</label>
        <input id={`${baseId}-area`} name="area" value={values.area} onChange={handleChange} />
      </div>
      <div className={styles.field}>
        <label htmlFor={`${baseId}-image`}>Imagen (URL)</label>
        <input id={`${baseId}-image`} name="image" value={values.image} onChange={handleChange} aria-invalid={Boolean(errors.image)} />
        {errors.image && <p role="alert">{errors.image}</p>}
      </div>
      <div className={styles.field}>
        <label htmlFor={`${baseId}-ingredients`}>Ingredientes (uno por línea)</label>
        <textarea id={`${baseId}-ingredients`} name="ingredients" rows="6" value={values.ingredients} onChange={handleChange} aria-invalid={Boolean(errors.ingredients)} />
        {errors.ingredients && <p role="alert">{errors.ingredients}</p>}
      </div>
      <div className={styles.field}>
        <label htmlFor={`${baseId}-instructions`}>Instrucciones</label>
        <textarea id={`${baseId}-instructions`} name="instructions" rows="8" value={values.instructions} onChange={handleChange} aria-invalid={Boolean(errors.instructions)} />
        {errors.instructions && <p role="alert">{errors.instructions}</p>}
      </div>
      <button type="submit"><Icon name="save" /> Guardar</button>
      <button type="button" onClick={onCancel}><Icon name="close" /> Cancelar</button>
    </form>
  );
}
