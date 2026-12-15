import Icon from '../Icon/Icon.jsx';
import styles from './EmptyState.module.css';

export default function EmptyState({ icon = 'search_off', message, children }) {
  return (
    <div className={styles.empty}>
      <span className={styles.icon}><Icon name={icon} /></span>
      <p className={styles.message}>{message}</p>
      {children}
    </div>
  );
}
