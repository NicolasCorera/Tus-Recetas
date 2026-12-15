import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import Button from '../components/Button/Button.jsx';
import { IMAGES } from '../utils/images.js';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  const { setIsNotFound } = useOutletContext();

  useEffect(() => {
    setIsNotFound(true);
    return () => setIsNotFound(false);
  }, [setIsNotFound]);

  return (
    <section className={styles.page}>
      <PageMeta title="Tus Recetas | Página no encontrada" description="La página que buscás no existe." />
      <div className={styles.content}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Página no <em>encontrada</em></h1>
        <Button to="/" icon="home">Volver al inicio</Button>
      </div>
      <img src={IMAGES.notFound} alt="Plato vacío sobre una mesa" className={styles.image} />
    </section>
  );
}
