import { useNavigate, useParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import PageHeading from '../components/PageHeading/PageHeading.jsx';
import RecipeForm from '../components/RecipeForm/RecipeForm.jsx';
import useMyRecipes from '../hooks/useMyRecipes.js';
import NotFoundPage from './NotFoundPage.jsx';
import styles from './EditRecipePage.module.css';

export default function EditRecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getRecipe, updateRecipe } = useMyRecipes();
  const recipe = getRecipe(id);

  function handleSubmit(data) {
    updateRecipe(id, data);
    navigate('/mis-recetas', { viewTransition: true });
  }

  function handleCancel() {
    navigate(`/mis-recetas/${id}`, { viewTransition: true });
  }

  if (!recipe) return <NotFoundPage />;

  return (
    <section className={styles.page}>
      <PageMeta title="Tus Recetas | Editar receta" description="Editá tu receta." />
      <PageHeading>Editar <em>receta</em></PageHeading>
      <RecipeForm initialRecipe={recipe} onSubmit={handleSubmit} onCancel={handleCancel} />
    </section>
  );
}
