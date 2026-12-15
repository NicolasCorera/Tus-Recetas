import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import { getPlaceholderImage } from '../utils/images.js';
import Icon from '../components/Icon/Icon.jsx';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <section className={styles.page}>
      <PageMeta title="Tus Recetas | Página no encontrada" description="La página que buscás no existe." />
      <img src={getPlaceholderImage(600, 300, 'Página no encontrada')} alt="Página no encontrada" />
      <h1>Página no encontrada</h1>
      <Link to="/"><Icon name="home" /> Volver al inicio</Link>
    </section>
  );
}
