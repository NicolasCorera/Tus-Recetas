import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../../utils/images.js';
import { formatNumber } from '../../utils/text.js';
import styles from './RecipeCard.module.css';

export default function RecipeCard({ recipe, to, index, variant = 'overlay', headingLevel = 'h3', children }) {
  const Heading = headingLevel;
  const [isLoaded, setIsLoaded] = useState(false);

  function handleLoad() {
    setIsLoaded(true);
  }

  function handleImageRef(node) {
    if (node?.complete) setIsLoaded(true);
  }

  return (
    <article className={`${styles.card} ${styles[variant]} ${isLoaded ? '' : styles.loading}`}>
      <img
        src={recipe.image || IMAGES.noImage}
        alt={recipe.name}
        loading="lazy"
        ref={handleImageRef}
        onLoad={handleLoad}
        onError={handleLoad}
        className={styles.image}
      />
      <div className={styles.body}>
        <p className={styles.meta}>
          {recipe.category && <span className={styles.tag}>{recipe.category}</span>}
          <span>{formatNumber(index)}</span>
        </p>
        <Heading className={styles.title}>
          <Link to={to} viewTransition className={styles.link}>{recipe.name}</Link>
        </Heading>
        {children && <div className={styles.actions}>{children}</div>}
      </div>
    </article>
  );
}
