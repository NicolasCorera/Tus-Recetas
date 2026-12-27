const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';
const MAX_INGREDIENTS = 20;

function normalizeMeal(meal) {
  const ingredients = [];
  for (let i = 1; i <= MAX_INGREDIENTS; i += 1) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim() ?? '';
    if (name) ingredients.push(`${measure} ${name}`.trim());
  }
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory ?? '',
    area: meal.strArea ?? '',
    image: meal.strMealThumb ?? '',
    instructions: meal.strInstructions ?? '',
    ingredients,
  };
}

async function request(path, signal) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, { signal });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('No se pudo conectar con el servidor.', { cause: error });
  }
  if (!response.ok) throw new Error('No se pudieron cargar las recetas.');
  try {
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('No se pudieron cargar las recetas.', { cause: error });
  }
}

export async function searchMeals(query, signal) {
  const data = await request(`/search.php?s=${encodeURIComponent(query)}`, signal);
  return (data.meals ?? []).map(normalizeMeal);
}

export async function getMealById(id, signal) {
  const data = await request(`/lookup.php?i=${encodeURIComponent(id)}`, signal);
  return Array.isArray(data.meals) && data.meals.length > 0 ? normalizeMeal(data.meals[0]) : null;
}

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');
let allMealsPromise = null;

export function getAllMeals() {
  if (!allMealsPromise) {
    allMealsPromise = Promise.all(LETTERS.map((letter) => request(`/search.php?f=${letter}`)))
      .then((responses) => {
        const byId = new Map();
        responses.forEach((data) => {
          (data.meals ?? []).forEach((meal) => byId.set(meal.idMeal, normalizeMeal(meal)));
        });
        return [...byId.values()].sort((a, b) => a.name.localeCompare(b.name));
      })
      .catch((error) => {
        allMealsPromise = null;
        throw error;
      });
  }
  return allMealsPromise;
}
