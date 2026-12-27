import { Link, Outlet, useLocation } from 'react-router-dom';
import Icon from '../Icon/Icon.jsx';
import useScrollToTop from '../../hooks/useScrollToTop.js';
import { IMAGES } from '../../utils/images.js';
import styles from './AuthLayout.module.css';

export default function AuthLayout() {
  const { pathname } = useLocation();
  useScrollToTop();

  return (
    <div className={styles.layout}>
      <div className={styles.media}>
        <img src={IMAGES.heroMain} alt="Plato cocinándose en una olla" className={styles.image} />
      </div>
      <main className={styles.main}>
        <Link to="/" viewTransition className={styles.back}><Icon name="arrow_back" /> Inicio</Link>
        <div key={pathname} className={styles.panel}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
