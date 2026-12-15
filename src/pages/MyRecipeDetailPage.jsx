import { Link, useNavigate, useParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import RecipeDetail from '../components/RecipeDetail/RecipeDetail.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import useMyRecipes from '../hooks/useMyRecipes.js';
import Icon from '../components/Icon/Icon.jsx';
import styles from './MyRecipeDetailPage.module.css';

export default function MyRecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getRecipe, deleteRecipe } = useMyRecipes();
  const recipe = getRecipe(id);

  function handleDelete() {
    if (window.confirm(`¿Eliminar "${recipe.name}"?`)) {
      deleteRecipe(recipe.id);
      navigate('/mis-recetas');
    }
  }

  if (!recipe) return <ErrorMessage message="Receta no encontrada." />;

  return (
    <div className={styles.page}>
      <PageMeta title={`Tus Recetas | ${recipe.name}`} description={`Receta de ${recipe.name}.`} />
      <RecipeDetail recipe={recipe}>
        <Link to={`/mis-recetas/${recipe.id}/editar`}><Icon name="edit" /> Editar</Link>
        <button type="button" onClick={handleDelete}><Icon name="delete" /> Eliminar</button>
      </RecipeDetail>
    </div>
  );
}
