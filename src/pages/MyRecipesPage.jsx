import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import Banner from '../components/Banner/Banner.jsx';
import RecipeList from '../components/RecipeList/RecipeList.jsx';
import { getPlaceholderImage } from '../utils/images.js';
import useMyRecipes from '../hooks/useMyRecipes.js';
import Icon from '../components/Icon/Icon.jsx';
import styles from './MyRecipesPage.module.css';

export default function MyRecipesPage() {
  const { recipes, deleteRecipe } = useMyRecipes();

  function handleDelete(recipe) {
    if (window.confirm(`¿Eliminar "${recipe.name}"?`)) deleteRecipe(recipe.id);
  }

  return (
    <section className={styles.page}>
      <PageMeta title="Tus Recetas | Mis recetas" description="Tus recetas guardadas." />
      <Banner text="Mis recetas" alt="Banner de mis recetas">
        <h1>Mis recetas</h1>
      </Banner>
      <Link to="/mis-recetas/nueva"><Icon name="add" /> Nueva receta</Link>
      <RecipeList
        recipes={recipes}
        getLink={(recipe) => `/mis-recetas/${recipe.id}`}
        emptyMessage={(
          <>
            <img src={getPlaceholderImage(600, 300, 'Sin recetas')} alt="Sin recetas guardadas" />
            <p>Todavía no tenés recetas.</p>
          </>
        )}
        renderActions={(recipe) => (
          <>
            <Link to={`/mis-recetas/${recipe.id}/editar`}><Icon name="edit" /> Editar</Link>
            <button type="button" onClick={() => handleDelete(recipe)}><Icon name="delete" /> Eliminar</button>
          </>
        )}
      />
    </section>
  );
}
