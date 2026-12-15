import { Link } from 'react-router-dom';
import { getPlaceholderImage } from '../../utils/images.js';
import styles from './RecipeCard.module.css';

export default function RecipeCard({ recipe, to, children }) {
  return (
    <article className={styles.card}>
      <img src={recipe.image || getPlaceholderImage(400, 300, recipe.name)} alt={recipe.name} loading="lazy" className={styles.image} />
      <h3 className={styles.title}>
        <Link to={to}>{recipe.name}</Link>
      </h3>
      {recipe.category && <p>{recipe.category}</p>}
      {children}
    </article>
  );
}
