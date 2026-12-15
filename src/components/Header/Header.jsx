import { Link, NavLink } from 'react-router-dom';
import Icon from '../Icon/Icon.jsx';
import { getPlaceholderImage } from '../../utils/images.js';
import ProfileMenu from '../ProfileMenu/ProfileMenu.jsx';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        <img src={getPlaceholderImage(40, 40, 'TR')} alt="" width="40" height="40" />
        Tus Recetas
      </Link>
      <nav aria-label="Principal" className={styles.nav}>
        <NavLink to="/" end><Icon name="home" /> Inicio</NavLink>
        <NavLink to="/recetas"><Icon name="restaurant_menu" /> Recetas</NavLink>
        <NavLink to="/mis-recetas"><Icon name="menu_book" /> Mis recetas</NavLink>
      </nav>
      <ProfileMenu />
    </header>
  );
}
