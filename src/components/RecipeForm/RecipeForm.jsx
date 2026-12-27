import { useId, useState } from 'react';
import ListEditor from '../ListEditor/ListEditor.jsx';
import Icon from '../Icon/Icon.jsx';
import Button from '../Button/Button.jsx';
import { IMAGES } from '../../utils/images.js';
import { fileToDataUrl } from '../../utils/imageFile.js';
import { splitSteps } from '../../utils/text.js';
import { linesToList, listToLines, validateRecipe } from '../../utils/recipeForm.js';
import styles from './RecipeForm.module.css';

export default function RecipeForm({ initialRecipe, onSubmit, onCancel }) {
  const baseId = useId();
  const [values, setValues] = useState({
    name: initialRecipe?.name ?? '',
    category: initialRecipe?.category ?? '',
    area: initialRecipe?.area ?? '',
    image: initialRecipe?.image ?? '',
    ingredients: listToLines(initialRecipe?.ingredients ?? []),
    instructions: splitSteps(initialRecipe?.instructions ?? '').join('\n'),
  });
  const [errors, setErrors] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function processImage(file) {
    if (!file.type.startsWith('image/')) {
      setErrors((current) => ({ ...current, image: 'El archivo debe ser una imagen.' }));
      return;
    }
    try {
      const image = await fileToDataUrl(file);
      setValues((current) => ({ ...current, image }));
      setErrors((current) => ({ ...current, image: undefined }));
    } catch {
      setErrors((current) => ({ ...current, image: 'No se pudo leer la imagen.' }));
    }
  }

  function handleImageChange(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (file) processImage(file);
  }

  function handleDragOver(event) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) processImage(file);
  }

  function handleRemoveImage() {
    setValues((current) => ({ ...current, image: '' }));
    setErrors((current) => ({ ...current, image: undefined }));
  }

  function handleIngredientsChange(ingredients) {
    setValues((current) => ({ ...current, ingredients }));
  }

  function handleInstructionsChange(instructions) {
    setValues((current) => ({ ...current, instructions }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateRecipe(values);
    setErrors(validationErrors);
    setSubmitError('');
    if (Object.keys(validationErrors).length > 0) return;
    try {
      onSubmit({
        name: values.name.trim(),
        category: values.category.trim(),
        area: values.area.trim(),
        image: values.image,
        ingredients: linesToList(values.ingredients),
        instructions: linesToList(values.instructions).join('\n'),
      });
    } catch (error) {
      setSubmitError(error.message);
    }
  }

  const previewSrc = values.image || IMAGES.noImage;

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      <div className={`${styles.tile} ${styles.main}`}>
        <div className={styles.field}>
          <label htmlFor={`${baseId}-name`}>Nombre</label>
          <input id={`${baseId}-name`} name="name" value={values.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} />
          {errors.name && <p role="alert" className={styles.error}>{errors.name}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor={`${baseId}-category`}>Categoría</label>
          <input id={`${baseId}-category`} name="category" value={values.category} onChange={handleChange} />
        </div>
        <div className={styles.field}>
          <label htmlFor={`${baseId}-area`}>Origen</label>
          <input id={`${baseId}-area`} name="area" value={values.area} onChange={handleChange} />
        </div>
      </div>
      <div className={`${styles.tile} ${styles.media}`}>
        <label
          htmlFor={`${baseId}-image`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`${styles.dropzone} ${isDragging ? styles.dragging : ''}`}
        >
          <img src={previewSrc} alt="Vista previa de la imagen" className={styles.preview} />
          <span className={styles.dropHint}>
            <Icon name="upload" />
            {values.image ? 'Cambiar imagen' : 'Arrastrá una imagen o hacé clic'}
          </span>
          <input id={`${baseId}-image`} type="file" accept="image/*" onChange={handleImageChange} className={styles.fileInput} />
        </label>
        {values.image && (
          <Button variant="ghost" size="small" icon="delete" onClick={handleRemoveImage}>Quitar imagen</Button>
        )}
        {errors.image && <p role="alert" className={styles.error}>{errors.image}</p>}
      </div>
      <div className={`${styles.tile} ${styles.list}`}>
        <label htmlFor={`${baseId}-ingredients`}>Ingredientes</label>
        <ListEditor
          id={`${baseId}-ingredients`}
          value={values.ingredients}
          onChange={handleIngredientsChange}
          invalid={Boolean(errors.ingredients)}
          itemLabel="Ingrediente"
          addLabel="Agregar ingrediente"
        />
        {errors.ingredients && <p role="alert" className={styles.error}>{errors.ingredients}</p>}
      </div>
      <div className={`${styles.tile} ${styles.list}`}>
        <label htmlFor={`${baseId}-instructions`}>Instrucciones</label>
        <ListEditor
          id={`${baseId}-instructions`}
          value={values.instructions}
          onChange={handleInstructionsChange}
          invalid={Boolean(errors.instructions)}
          itemLabel="Paso"
          addLabel="Agregar paso"
          numbered
        />
        {errors.instructions && <p role="alert" className={styles.error}>{errors.instructions}</p>}
      </div>
      {submitError && <p role="alert" className={`${styles.error} ${styles.submitError}`}>{submitError}</p>}
      <div className={styles.actions}>
        <Button type="submit" icon="save">Guardar</Button>
        <Button variant="ghost" icon="close" onClick={onCancel}>Cancelar</Button>
      </div>
    </form>
  );
}
