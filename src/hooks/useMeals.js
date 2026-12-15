import { useEffect, useState } from 'react';
import { getAllMeals } from '../services/mealApi';

export default function useMeals(query, category = '') {
  const [state, setState] = useState({ meals: null, error: null });

  useEffect(() => {
    let isCurrent = true;
    getAllMeals()
      .then((meals) => isCurrent && setState({ meals, error: null }))
      .catch((error) => isCurrent && setState({ meals: null, error: error.message }));
    return () => {
      isCurrent = false;
    };
  }, []);

  const normalizedQuery = query.toLowerCase();
  const recipes = (state.meals ?? []).filter((meal) => (
    meal.name.toLowerCase().includes(normalizedQuery)
    && (!category || meal.category === category)
  ));

  return {
    recipes,
    error: state.error,
    isLoading: !state.meals && !state.error,
  };
}
