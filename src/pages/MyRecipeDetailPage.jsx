import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import Button from '../components/Button/Button.jsx';
import RecipeDetail from '../components/RecipeDetail/RecipeDetail.jsx';
import ConfirmDialog from '../components/ConfirmDialog/ConfirmDialog.jsx';
import useMyRecipes from '../hooks/useMyRecipes.js';
import NotFoundPage from './NotFoundPage.jsx';
import styles from './MyRecipeDetailPage.module.css';

export default function MyRecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getRecipe, deleteRecipe } = useMyRecipes();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const recipe = getRecipe(id);

  function handleAskDelete() {
    setIsConfirmOpen(true);
  }

  function handleCancelDelete() {
    setIsConfirmOpen(false);
  }

  function handleConfirmDelete() {
    deleteRecipe(recipe.id);
    navigate('/mis-recetas', { viewTransition: true });
  }

  if (!recipe) return <NotFoundPage />;

  return (
    <div className={styles.page}>
      <PageMeta title={`Tus Recetas | ${recipe.name}`} description={`Receta de ${recipe.name}.`} />
      <RecipeDetail recipe={recipe}>
        <Button to={`/mis-recetas/${recipe.id}/editar`} variant="light" icon="edit">Editar</Button>
        <Button variant="onDark" icon="delete" onClick={handleAskDelete}>Eliminar</Button>
      </RecipeDetail>
      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="¿Eliminar esta receta?"
        confirmLabel="Eliminar"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}
