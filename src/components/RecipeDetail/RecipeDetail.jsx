import { getPlaceholderImage } from '../../utils/images.js';
import styles from './RecipeDetail.module.css';

export default function RecipeDetail({ recipe, children }) {
  return (
    <article className={styles.detail}>
      <h1>{recipe.name}</h1>
      <img src={recipe.image || getPlaceholderImage(400, 300, recipe.name)} alt={recipe.name} className={styles.image} />
      {(recipe.category || recipe.area) && (
        <p>{[recipe.category, recipe.area].filter(Boolean).join(' · ')}</p>
      )}
      <section>
        <h2>Ingredientes</h2>
        <ul>
          {recipe.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Instrucciones</h2>
        <p className={styles.instructions}>{recipe.instructions}</p>
      </section>
      {children}
    </article>
  );
}
