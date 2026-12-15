import Icon from '../Icon/Icon.jsx';
import { formatNumber } from '../../utils/text.js';
import styles from './IconCard.module.css';

export default function IconCard({ title, icon, description, index }) {
  return (
    <article className={styles.card}>
      <p className={styles.number}>{formatNumber(index)}</p>
      <span className={styles.icon}><Icon name={icon} /></span>
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
    </article>
  );
}
