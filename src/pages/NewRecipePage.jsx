import { useNavigate } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import PageHeading from '../components/PageHeading/PageHeading.jsx';
import RecipeForm from '../components/RecipeForm/RecipeForm.jsx';
import useMyRecipes from '../hooks/useMyRecipes.js';
import styles from './NewRecipePage.module.css';

export default function NewRecipePage() {
  const navigate = useNavigate();
  const { addRecipe } = useMyRecipes();

  function handleSubmit(data) {
    addRecipe(data);
    navigate('/mis-recetas', { viewTransition: true });
  }

  function handleCancel() {
    navigate('/mis-recetas', { viewTransition: true });
  }

  return (
    <section className={styles.page}>
      <PageMeta title="Tus Recetas | Nueva receta" description="Creá una nueva receta." />
      <PageHeading>Nueva <em>receta</em></PageHeading>
      <RecipeForm onSubmit={handleSubmit} onCancel={handleCancel} />
    </section>
  );
}
