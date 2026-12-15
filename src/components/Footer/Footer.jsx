import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <nav aria-label="Pie de página" className={styles.nav}>
          <Link to="/">Inicio</Link>
          <Link to="/recetas">Recetas</Link>
          <Link to="/mis-recetas">Mis recetas</Link>
        </nav>
        <p className={styles.wordmark}>Tus <em>Recetas</em></p>
      </div>
    </footer>
  );
}
