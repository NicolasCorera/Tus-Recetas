import { useNavigate, useParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import RecipeDetail from '../components/RecipeDetail/RecipeDetail.jsx';
import Loader from '../components/Loader/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import useMeal from '../hooks/useMeal.js';
import useMyRecipes from '../hooks/useMyRecipes.js';
import Icon from '../components/Icon/Icon.jsx';
import styles from './RecipeDetailPage.module.css';

export default function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { recipe, isLoading, error } = useMeal(id);
  const { addRecipe } = useMyRecipes();

  function handleSave() {
    const saved = addRecipe({
      name: recipe.name,
      category: recipe.category,
      area: recipe.area,
      image: recipe.image,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
    });
    navigate(`/mis-recetas/${saved.id}`);
  }

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!recipe) return <ErrorMessage message="Receta no encontrada." />;

  return (
    <div className={styles.page}>
      <PageMeta title={`Tus Recetas | ${recipe.name}`} description={`Receta de ${recipe.name}.`} />
      <RecipeDetail recipe={recipe}>
        <button type="button" onClick={handleSave}><Icon name="bookmark_add" /> Guardar en mis recetas</button>
      </RecipeDetail>
    </div>
  );
}
