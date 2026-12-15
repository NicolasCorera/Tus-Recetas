import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon.jsx';
import styles from './IconCard.module.css';

export default function IconCard({ title, icon, description, to }) {
  return (
    <article className={styles.card}>
      <Icon name={icon} />
      <h3 className={styles.title}>{to ? <Link to={to}>{title}</Link> : title}</h3>
      {description && <p>{description}</p>}
    </article>
  );
}
