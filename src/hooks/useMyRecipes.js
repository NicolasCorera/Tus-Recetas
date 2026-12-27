import { useState } from 'react';
import { loadRecipes, saveRecipes } from '../services/recipeStorage';
import useAuth from './useAuth.js';

export default function useMyRecipes() {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState(() => loadRecipes(user?.id));

  function persist(nextRecipes) {
    saveRecipes(user.id, nextRecipes);
    setRecipes(nextRecipes);
  }

  function addRecipe(data) {
    const recipe = { ...data, id: crypto.randomUUID() };
    persist([recipe, ...recipes]);
    return recipe;
  }

  function updateRecipe(id, data) {
    persist(recipes.map((recipe) => (recipe.id === id ? { ...recipe, ...data, id } : recipe)));
  }

  function deleteRecipe(id) {
    persist(recipes.filter((recipe) => recipe.id !== id));
  }

  function getRecipe(id) {
    return recipes.find((recipe) => recipe.id === id) ?? null;
  }

  function getRecipeBySourceId(sourceId) {
    return recipes.find((recipe) => recipe.sourceId === sourceId) ?? null;
  }

  return { recipes, addRecipe, updateRecipe, deleteRecipe, getRecipe, getRecipeBySourceId };
}
