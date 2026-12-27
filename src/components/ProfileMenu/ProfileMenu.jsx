import { useId, useState } from 'react';
import Button from '../Button/Button.jsx';
import Icon from '../Icon/Icon.jsx';
import useAuth from '../../hooks/useAuth.js';
import { IMAGES } from '../../utils/images.js';
import styles from './ProfileMenu.module.css';

export default function ProfileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const { user, logout } = useAuth();

  function handleToggle() {
    setIsOpen((current) => !current);
  }

  function handleLogout() {
    setIsOpen(false);
    logout();
  }

  if (!user) {
    return <Button to="/ingresar" size="small" icon="login">Ingresar</Button>;
  }

  return (
    <div className={styles.profile}>
      <button type="button" onClick={handleToggle} aria-expanded={isOpen} aria-controls={menuId} className={styles.button}>
        <img src={IMAGES.avatar} alt="" width="32" height="32" className={styles.avatar} />
        {user.name}
        <Icon name={isOpen ? 'expand_less' : 'expand_more'} />
      </button>
      {isOpen && (
        <ul id={menuId} className={styles.menu}>
          <li>
            <button type="button" onClick={handleLogout} className={styles.menuItem}><Icon name="logout" /> Cerrar sesión</button>
          </li>
        </ul>
      )}
    </div>
  );
}
