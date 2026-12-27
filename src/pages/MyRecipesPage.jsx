import { useState } from 'react';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import Button from '../components/Button/Button.jsx';
import Banner from '../components/Banner/Banner.jsx';
import RecipeList from '../components/RecipeList/RecipeList.jsx';
import EmptyState from '../components/EmptyState/EmptyState.jsx';
import ConfirmDialog from '../components/ConfirmDialog/ConfirmDialog.jsx';
import { IMAGES } from '../utils/images.js';
import useMyRecipes from '../hooks/useMyRecipes.js';
import styles from './MyRecipesPage.module.css';

export default function MyRecipesPage() {
  const { recipes, deleteRecipe } = useMyRecipes();
  const [recipeToDelete, setRecipeToDelete] = useState(null);

  function handleAskDelete(recipe) {
    setRecipeToDelete(recipe);
  }

  function handleCancelDelete() {
    setRecipeToDelete(null);
  }

  function handleConfirmDelete() {
    deleteRecipe(recipeToDelete.id);
    setRecipeToDelete(null);
  }

  return (
    <div className={styles.page}>
      <PageMeta title="Tus Recetas | Mis recetas" description="Tus recetas guardadas." />
      <Banner label="02 — Tu colección" image={IMAGES.bannerMyRecipes} alt="Mezclando ingredientes en un bol">
        <h1>Mis <em>recetas</em></h1>
        <Button to="/mis-recetas/nueva" icon="add">Nueva receta</Button>
      </Banner>
      <RecipeList
        recipes={recipes}
        headingLevel="h2"
        getLink={(recipe) => `/mis-recetas/${recipe.id}`}
        emptyContent={(
          <EmptyState icon="menu_book" message="Todavía no tenés recetas.">
            <Button to="/mis-recetas/nueva" icon="add">Nueva receta</Button>
          </EmptyState>
        )}
        renderActions={(recipe) => (
          <>
            <Button to={`/mis-recetas/${recipe.id}/editar`} variant="light" size="small" icon="edit">Editar</Button>
            <Button variant="light" size="small" icon="delete" onClick={() => handleAskDelete(recipe)}>Eliminar</Button>
          </>
        )}
      />
      <ConfirmDialog
        isOpen={Boolean(recipeToDelete)}
        title="¿Eliminar esta receta?"
        confirmLabel="Eliminar"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}
