import RecipeCard from '../RecipeCard/RecipeCard.jsx';
import styles from './RecipeList.module.css';

export default function RecipeList({ recipes, getLink, renderActions, emptyMessage }) {
  if (recipes.length === 0) return <div>{emptyMessage}</div>;

  return (
    <ul className={styles.list}>
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} to={getLink(recipe)}>
            {renderActions?.(recipe)}
          </RecipeCard>
        </li>
      ))}
    </ul>
  );
}
