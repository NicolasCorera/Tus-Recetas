import { IMAGES } from './images.js';

export const CATEGORIES = [
  { label: 'Desayuno', value: 'Breakfast', image: IMAGES.categoryBreakfast },
  { label: 'Postres', value: 'Dessert', image: IMAGES.categoryDessert },
  { label: 'Carne', value: 'Beef', image: IMAGES.categoryBeef },
  { label: 'Pollo', value: 'Chicken', image: IMAGES.categoryChicken },
  { label: 'Mariscos', value: 'Seafood', image: IMAGES.categorySeafood },
  { label: 'Vegetariano', value: 'Vegetarian', image: IMAGES.categoryVegetarian },
];

export function getCategoryByValue(value) {
  return CATEGORIES.find((category) => category.value === value) ?? null;
}
