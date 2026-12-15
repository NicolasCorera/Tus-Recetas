import { useId, useState } from 'react';
import Icon from '../Icon/Icon.jsx';
import { IMAGES } from '../../utils/images.js';
import styles from './ProfileMenu.module.css';

export default function ProfileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  function handleToggle() {
    setIsOpen((current) => !current);
  }

  return (
    <div className={styles.profile}>
      <button type="button" onClick={handleToggle} aria-expanded={isOpen} aria-controls={menuId} className={styles.button}>
        <img src={IMAGES.avatar} alt="" width="32" height="32" className={styles.avatar} />
        Mi perfil
        <Icon name={isOpen ? 'expand_less' : 'expand_more'} />
      </button>
      {isOpen && (
        <ul id={menuId} className={styles.menu}>
          <li>
            <button type="button" className={styles.menuItem}><Icon name="logout" /> Cerrar sesión</button>
          </li>
        </ul>
      )}
    </div>
  );
}
