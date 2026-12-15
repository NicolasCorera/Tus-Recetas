import { useId, useState } from 'react';
import Icon from '../Icon/Icon.jsx';
import { getPlaceholderImage } from '../../utils/images.js';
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
        <img src={getPlaceholderImage(40, 40, 'Perfil')} alt="" width="40" height="40" className={styles.avatar} />
        Mi perfil
      </button>
      {isOpen && (
        <ul id={menuId} className={styles.menu}>
          <li>
            <button type="button"><Icon name="logout" /> Cerrar sesión</button>
          </li>
        </ul>
      )}
    </div>
  );
}
