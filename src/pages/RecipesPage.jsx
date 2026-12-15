import { useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import Banner from '../components/Banner/Banner.jsx';
import SearchBar from '../components/SearchBar/SearchBar.jsx';
import RecipeList from '../components/RecipeList/RecipeList.jsx';
import Loader from '../components/Loader/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import useMeals from '../hooks/useMeals.js';
import styles from './RecipesPage.module.css';

export default function RecipesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const { recipes, isLoading, error } = useMeals(query);

  function handleSearch(value) {
    setSearchParams(value ? { q: value } : {});
  }

  return (
    <section className={styles.page}>
      <PageMeta title="Tus Recetas | Recetas" description="Buscá recetas de todo el mundo." />
      <Banner text="Recetas" alt="Banner de recetas">
        <h1>Recetas</h1>
      </Banner>
      <SearchBar key={query} initialValue={query} onSearch={handleSearch} />
      {isLoading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && (
        <RecipeList
          recipes={recipes}
          getLink={(recipe) => `/recetas/${recipe.id}`}
          emptyMessage={<p>No se encontraron recetas.</p>}
        />
      )}
    </section>
  );
}
