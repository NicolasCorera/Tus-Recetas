import Icon from '../Icon/Icon.jsx';
import { IMAGES } from '../../utils/images.js';
import { splitLastWord, splitSteps } from '../../utils/text.js';
import styles from './RecipeDetail.module.css';

export default function RecipeDetail({ recipe, children }) {
  const { start, last } = splitLastWord(recipe.name);
  const tags = [recipe.category, recipe.area].filter(Boolean).join(' · ');

  return (
    <article className={styles.detail}>
      <img
        src={recipe.image || IMAGES.noImage}
        alt={recipe.name}
        className={styles.image}
      />
      <div className={`${styles.tile} ${styles.titleTile}`}>
        {tags && <p className={styles.tags}>{tags}</p>}
        <h1 className={styles.title}>{start}<em>{last}</em></h1>
      </div>
      {children && <div className={`${styles.tile} ${styles.actions}`}>{children}</div>}
      <section className={`${styles.tile} ${styles.ingredients}`}>
        <h2 className={styles.heading}>Ingredientes</h2>
        <ul className={styles.ingredientList}>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={`${index}-${ingredient}`} className={styles.ingredient}>
              <Icon name="check_circle" />
              {ingredient}
            </li>
          ))}
        </ul>
      </section>
      <section className={`${styles.tile} ${styles.instructions}`}>
        <h2 className={styles.heading}>Instrucciones</h2>
        <ol className={styles.stepList}>
          {splitSteps(recipe.instructions).map((step, index) => (
            <li key={`${index}-${step}`} className={styles.step}>
              <span className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
