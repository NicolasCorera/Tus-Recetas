import { useNavigate, useParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import RecipeForm from '../components/RecipeForm/RecipeForm.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import useMyRecipes from '../hooks/useMyRecipes.js';
import styles from './EditRecipePage.module.css';

export default function EditRecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getRecipe, updateRecipe } = useMyRecipes();
  const recipe = getRecipe(id);

  function handleSubmit(data) {
    updateRecipe(id, data);
    navigate(`/mis-recetas/${id}`);
  }

  function handleCancel() {
    navigate(`/mis-recetas/${id}`);
  }

  if (!recipe) return <ErrorMessage message="Receta no encontrada." />;

  return (
    <section className={styles.page}>
      <PageMeta title="Tus Recetas | Editar receta" description="Editá tu receta." />
      <h1>Editar receta</h1>
      <RecipeForm initialRecipe={recipe} onSubmit={handleSubmit} onCancel={handleCancel} />
    </section>
  );
}
