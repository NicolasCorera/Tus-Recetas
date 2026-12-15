import { useEffect, useState } from 'react';
import { getMealById } from '../services/mealApi';

export default function useMeal(id) {
  const [result, setResult] = useState({ id: null, recipe: null, error: null });

  useEffect(() => {
    const controller = new AbortController();
    getMealById(id, controller.signal)
      .then((recipe) => setResult({ id, recipe, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setResult({ id, recipe: null, error: error.message });
      });
    return () => controller.abort();
  }, [id]);

  return {
    recipe: result.id === id ? result.recipe : null,
    error: result.id === id ? result.error : null,
    isLoading: result.id !== id,
  };
}
