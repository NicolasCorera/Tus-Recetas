import { useNavigate, useParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import Button from '../components/Button/Button.jsx';
import RecipeDetail from '../components/RecipeDetail/RecipeDetail.jsx';
import Loader from '../components/Loader/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import useMeal from '../hooks/useMeal.js';
import useAuth from '../hooks/useAuth.js';
import useMyRecipes from '../hooks/useMyRecipes.js';
import NotFoundPage from './NotFoundPage.jsx';
import styles from './RecipeDetailPage.module.css';

export default function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { recipe, isLoading, error } = useMeal(id);
  const { addRecipe, deleteRecipe, getRecipeBySourceId } = useMyRecipes();
  const savedRecipe = getRecipeBySourceId(id);
  const isSaved = Boolean(savedRecipe);

  function handleSave() {
    if (!user) {
      navigate('/ingresar', { state: { from: `/recetas/${id}` }, viewTransition: true });
      return;
    }
    if (savedRecipe) {
      deleteRecipe(savedRecipe.id);
      return;
    }
    addRecipe({
      sourceId: id,
      name: recipe.name,
      category: recipe.category,
      area: recipe.area,
      image: recipe.image,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
    });
  }

  if (isLoading) return <Loader />;

  if (error) {
    return (
      <ErrorMessage message={error}>
        <Button to="/recetas" icon="arrow_back">Volver a recetas</Button>
      </ErrorMessage>
    );
  }

  if (!recipe) return <NotFoundPage />;

  return (
    <div className={styles.page}>
      <PageMeta title={`Tus Recetas | ${recipe.name}`} description={`Receta de ${recipe.name}.`} />
      <RecipeDetail recipe={recipe}>
        <Button
          variant="light"
          icon={isSaved ? 'bookmark_remove' : 'bookmark_add'}
          onClick={handleSave}
          className={isSaved ? styles.saved : undefined}
        >
          {isSaved ? 'Quitar de mis recetas' : 'Guardar en mis recetas'}
        </Button>
        <Button variant="onDark" to="/recetas" icon="arrow_back">Volver a recetas</Button>
      </RecipeDetail>
    </div>
  );
}
