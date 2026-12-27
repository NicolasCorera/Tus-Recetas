import { Route, createBrowserRouter, createRoutesFromElements } from 'react-router-dom';
import Layout from '../components/Layout/Layout.jsx';
import AuthLayout from '../components/AuthLayout/AuthLayout.jsx';
import HomePage from '../pages/HomePage.jsx';
import RecipesPage from '../pages/RecipesPage.jsx';
import RecipeDetailPage from '../pages/RecipeDetailPage.jsx';
import MyRecipesPage from '../pages/MyRecipesPage.jsx';
import MyRecipeDetailPage from '../pages/MyRecipeDetailPage.jsx';
import NewRecipePage from '../pages/NewRecipePage.jsx';
import EditRecipePage from '../pages/EditRecipePage.jsx';
import ContactPage from '../pages/ContactPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<AuthLayout />}>
        <Route path="ingresar" element={<LoginPage />} />
        <Route path="registro" element={<RegisterPage />} />
      </Route>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="recetas" element={<RecipesPage />} />
        <Route path="recetas/:id" element={<RecipeDetailPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="mis-recetas" element={<MyRecipesPage />} />
          <Route path="mis-recetas/nueva" element={<NewRecipePage />} />
          <Route path="mis-recetas/:id" element={<MyRecipeDetailPage />} />
          <Route path="mis-recetas/:id/editar" element={<EditRecipePage />} />
        </Route>
        <Route path="contacto" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </>,
  ),
);
