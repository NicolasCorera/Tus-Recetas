import { Link } from 'react-router-dom';
import { IMAGES } from '../../utils/images.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.row}>
          <Link viewTransition to="/" aria-label="Tus Recetas, inicio" className={styles.logo}>
            <img src={IMAGES.logo} alt="" width="48" height="48" />
          </Link>
          <nav aria-label="Pie de página" className={styles.nav}>
            <Link viewTransition to="/">Inicio</Link>
            <Link viewTransition to="/recetas">Recetas</Link>
            <Link viewTransition to="/mis-recetas">Mis recetas</Link>
            <Link viewTransition to="/contacto">Contacto</Link>
          </nav>
        </div>
        <p className={styles.wordmark}>Tus <em>Recetas</em></p>
      </div>
    </footer>
  );
}
