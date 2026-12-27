import { Link } from 'react-router-dom';
import { IMAGES } from '../../utils/images.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link to="/" aria-label="Tus Recetas, inicio" className={styles.logo}>
          <img src={IMAGES.logo} alt="" width="64" height="64" />
        </Link>
        <nav aria-label="Pie de página" className={styles.nav}>
          <Link to="/">Inicio</Link>
          <Link to="/recetas">Recetas</Link>
          <Link to="/mis-recetas">Mis recetas</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
        <p className={styles.wordmark}>Tus <em>Recetas</em></p>
      </div>
    </footer>
  );
}
