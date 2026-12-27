import { Link, NavLink } from 'react-router-dom';
import Icon from '../Icon/Icon.jsx';
import { IMAGES } from '../../utils/images.js';
import ProfileMenu from '../ProfileMenu/ProfileMenu.jsx';
import styles from './Header.module.css';

export default function Header({ hideActive = false }) {
  function getLinkClassName({ isActive }) {
    return isActive && !hideActive ? `${styles.link} ${styles.active}` : styles.link;
  }

  return (
    <header className={styles.header}>
      <div className={styles.pill}>
        <Link viewTransition to="/" className={styles.logo}>
          <img src={IMAGES.logo} alt="" width="36" height="36" className={styles.logoImage} />
          Tus <em>Recetas</em>
        </Link>
        <nav aria-label="Principal" className={styles.nav}>
          <NavLink viewTransition to="/" end className={getLinkClassName}><Icon name="home" /> Inicio</NavLink>
          <NavLink viewTransition to="/recetas" className={getLinkClassName}><Icon name="restaurant_menu" /> Recetas</NavLink>
          <NavLink viewTransition to="/mis-recetas" className={getLinkClassName}><Icon name="menu_book" /> Mis recetas</NavLink>
          <NavLink viewTransition to="/contacto" className={getLinkClassName}><Icon name="mail" /> Contacto</NavLink>
        </nav>
        <ProfileMenu />
      </div>
    </header>
  );
}
