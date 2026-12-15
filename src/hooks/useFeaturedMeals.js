import { useEffect, useState } from 'react';
import { searchMeals } from '../services/mealApi';

function pickRandom(list, count) {
  return [...list].sort(() => Math.random() - 0.5).slice(0, count);
}

export default function useFeaturedMeals(count) {
  const [result, setResult] = useState({ recipes: [], error: null, isLoading: true });

  useEffect(() => {
    const controller = new AbortController();
    searchMeals('', controller.signal)
      .then((recipes) => setResult({ recipes: pickRandom(recipes, count), error: null, isLoading: false }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setResult({ recipes: [], error: error.message, isLoading: false });
      });
    return () => controller.abort();
  }, [count]);

  return result;
}
