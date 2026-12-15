import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import PageHeading from '../components/PageHeading/PageHeading.jsx';
import SearchBar from '../components/SearchBar/SearchBar.jsx';
import RecipeList from '../components/RecipeList/RecipeList.jsx';
import Loader from '../components/Loader/Loader.jsx';
import EmptyState from '../components/EmptyState/EmptyState.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import Button from '../components/Button/Button.jsx';
import { getCategoryByValue } from '../utils/categories.js';
import useMeals from '../hooks/useMeals.js';
import useMyRecipes from '../hooks/useMyRecipes.js';
import styles from './RecipesPage.module.css';

const PAGE_SIZE = 25;

export default function RecipesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const categoryValue = searchParams.get('categoria') ?? '';
  const category = getCategoryByValue(categoryValue);
  const { recipes: apiRecipes, isLoading, error } = useMeals(query, category?.value ?? '');
  const { recipes: myRecipes } = useMyRecipes();
  const normalizedQuery = query.toLowerCase();
  const matchingMine = myRecipes
    .filter((recipe) => recipe.name.toLowerCase().includes(normalizedQuery))
    .filter((recipe) => !category || [category.value, category.label].some((name) => name.toLowerCase() === recipe.category.trim().toLowerCase()))
    .map((recipe) => ({ ...recipe, isMine: true }));
  const savedSourceIds = new Set(myRecipes.map((recipe) => recipe.sourceId));
  const recipes = [...matchingMine, ...apiRecipes.filter((recipe) => !savedSourceIds.has(recipe.id))];

  const filterKey = `${category?.value ?? ''}|${query}`;
  const [pagination, setPagination] = useState({ key: filterKey, count: PAGE_SIZE });
  const visibleCount = pagination.key === filterKey ? pagination.count : PAGE_SIZE;

  function handleShowMore() {
    setPagination({ key: filterKey, count: visibleCount + PAGE_SIZE });
  }

  function handleSearch(value) {
    const params = {};
    if (value) params.q = value;
    if (category) params.categoria = category.value;
    setSearchParams(params, { replace: true });
  }

  return (
    <section className={styles.page}>
      <PageMeta title="Tus Recetas | Recetas" description="Buscá recetas de todo el mundo." />
      <PageHeading label="01 — Catálogo"><em>Recetas</em></PageHeading>
      {category && (
        <div>
          <Button to={query ? `/recetas?q=${encodeURIComponent(query)}` : '/recetas'} variant="ghost" size="small" icon="close">{category.label}</Button>
        </div>
      )}
      <SearchBar initialValue={query} onSearch={handleSearch} />
      {isLoading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && (
        <>
          {recipes.length > 0 && (
            <p className={styles.count}>{recipes.length} {recipes.length === 1 ? 'receta' : 'recetas'}</p>
          )}
          <RecipeList
            recipes={recipes.slice(0, visibleCount)}
            headingLevel="h2"
            getLink={(recipe) => (recipe.isMine ? `/mis-recetas/${recipe.id}` : `/recetas/${recipe.id}`)}
            emptyContent={<EmptyState message="No se encontraron recetas." />}
          />
          {recipes.length > visibleCount && (
            <div className={styles.more}>
              <Button icon="expand_more" onClick={handleShowMore}>Mostrar más</Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
