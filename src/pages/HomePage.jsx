import PageMeta from '../components/PageMeta/PageMeta.jsx';
import Button from '../components/Button/Button.jsx';
import Banner from '../components/Banner/Banner.jsx';
import CategoryRow from '../components/CategoryRow/CategoryRow.jsx';
import IconCard from '../components/IconCard/IconCard.jsx';
import RecipeList from '../components/RecipeList/RecipeList.jsx';
import Loader from '../components/Loader/Loader.jsx';
import EmptyState from '../components/EmptyState/EmptyState.jsx';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage.jsx';
import useFeaturedMeals from '../hooks/useFeaturedMeals.js';
import { IMAGES } from '../utils/images.js';
import { CATEGORIES } from '../utils/categories.js';
import styles from './HomePage.module.css';

const FEATURED_COUNT = 3;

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
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.label}>Edición culinaria</p>
          <h1 className={styles.title}>Tus <em>Recetas</em></h1>
          <p className={styles.subtitle}>Descubrí recetas y guardá las tuyas.</p>
          <Button to="/recetas" icon="restaurant_menu">Ver recetas</Button>
        </div>
        <div className={styles.collage}>
          <img src={IMAGES.heroMain} alt="Plato cocinándose en una olla" className={styles.collageMain} />
          <img src={IMAGES.heroTop} alt="Cocinando en una sartén" className={styles.collageTop} />
          <img src={IMAGES.heroBottom} alt="Mujer preparando un plato" className={styles.collageBottom} />
        </div>
      </section>
      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <p className={styles.label}>01 — Selección editorial</p>
          <h2>Recetas <em>destacadas</em></h2>
        </header>
        {isLoading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {!isLoading && !error && (
          <RecipeList
            recipes={recipes}
            layout="staggered"
            getLink={(recipe) => `/recetas/${recipe.id}`}
            emptyContent={<EmptyState message="No hay recetas destacadas." />}
          />
        )}
      </section>
      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <p className={styles.label}>02 — Explorá por momento</p>
          <h2>Categorías</h2>
        </header>
        <ul>
          {CATEGORIES.map((category) => (
            <li key={category.value}>
              <CategoryRow title={category.label} image={category.image} to={`/recetas?categoria=${category.value}`} />
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <p className={styles.label}>03 — En tres pasos</p>
          <h2>Cómo <em>funciona</em></h2>
        </header>
        <ul className={styles.steps}>
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <IconCard title={step.title} icon={step.icon} description={step.description} index={index} />
            </li>
          ))}
        </ul>
      </section>
      <Banner image={IMAGES.bannerHome} alt="Banner para crear una receta">
        <h2>Creá tu <em>propia</em> receta</h2>
        <Button to="/mis-recetas/nueva" icon="add">Nueva receta</Button>
      </Banner>
    </div>
  );
}
