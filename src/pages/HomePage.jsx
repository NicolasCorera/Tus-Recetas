import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import Banner from '../components/Banner/Banner.jsx';
import Icon from '../components/Icon/Icon.jsx';
import ImageCard from '../components/ImageCard/ImageCard.jsx';
import IconCard from '../components/IconCard/IconCard.jsx';
import RecipeList from '../components/RecipeList/RecipeList.jsx';
import Loader from '../components/Loader/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import useFeaturedMeals from '../hooks/useFeaturedMeals.js';
import styles from './HomePage.module.css';

const FEATURED_COUNT = 3;

const CATEGORIES = [
  'Desayuno',
  'Almuerzo',
  'Cena',
  'Postres',
];

const STEPS = [
  { title: 'Buscá', icon: 'search', description: 'Encontrá recetas de todo el mundo.' },
  { title: 'Guardá', icon: 'bookmark', description: 'Sumá tus favoritas a Mis recetas.' },
  { title: 'Editá', icon: 'edit', description: 'Adaptalas a tu gusto.' },
];

export default function HomePage() {
  const { recipes, isLoading, error } = useFeaturedMeals(FEATURED_COUNT);

  return (
    <div className={styles.home}>
      <PageMeta title="Tus Recetas | Inicio" description="Descubrí recetas de todo el mundo y guardá las tuyas." />
      <Banner text="Tus Recetas" alt="Banner de Tus Recetas">
        <h1>Tus Recetas</h1>
        <p>Descubrí recetas y guardá las tuyas.</p>
        <Link to="/recetas"><Icon name="restaurant_menu" /> Ver recetas</Link>
      </Banner>
      <section className={styles.featured}>
        <h2>Recetas destacadas</h2>
        {isLoading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {!isLoading && !error && (
          <RecipeList
            recipes={recipes}
            getLink={(recipe) => `/recetas/${recipe.id}`}
            emptyMessage={<p>No hay recetas destacadas.</p>}
          />
        )}
      </section>
      <section className={styles.categories}>
        <h2>Categorías</h2>
        <ul>
          {CATEGORIES.map((category) => (
            <li key={category}>
              <ImageCard title={category} to="/recetas" />
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.steps}>
        <h2>Cómo funciona</h2>
        <ul>
          {STEPS.map((step) => (
            <li key={step.title}>
              <IconCard title={step.title} icon={step.icon} description={step.description} />
            </li>
          ))}
        </ul>
      </section>
      <Banner text="Tu propia receta" alt="Banner para crear una receta">
        <h2>Creá tu propia receta</h2>
        <Link to="/mis-recetas/nueva"><Icon name="add" /> Nueva receta</Link>
      </Banner>
    </div>
  );
}
