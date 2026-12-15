import { useEffect, useState } from 'react';
import { searchMeals } from '../services/mealApi';

export default function useMeals(query) {
  const [result, setResult] = useState({ query: null, recipes: [], error: null });

  useEffect(() => {
    const controller = new AbortController();
    searchMeals(query, controller.signal)
      .then((recipes) => setResult({ query, recipes, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setResult({ query, recipes: [], error: error.message });
      });
    return () => controller.abort();
  }, [query]);

  return {
    recipes: result.recipes,
    error: result.query === query ? result.error : null,
    isLoading: result.query !== query,
  };
}
