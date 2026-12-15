import RecipeCard from '../RecipeCard/RecipeCard.jsx';
import { getBentoPlacements } from '../../utils/bento.js';
import styles from './RecipeList.module.css';

export default function RecipeList({ recipes, getLink, renderActions, emptyContent, layout = 'bento', headingLevel = 'h3' }) {
  if (recipes.length === 0) return emptyContent;

  const isBento = layout === 'bento';
  const placements = isBento ? getBentoPlacements(recipes.length) : [];

  return (
    <ul className={`${styles.list} ${styles[layout]}`}>
      {recipes.map((recipe, index) => (
        <li key={recipe.id} className={styles.item} style={isBento ? placements[index] : undefined}>
          <RecipeCard
            recipe={recipe}
            to={getLink(recipe)}
            index={index}
            variant={isBento ? 'overlay' : 'stacked'}
            headingLevel={headingLevel}
          >
            {renderActions?.(recipe)}
          </RecipeCard>
        </li>
      ))}
    </ul>
  );
}
