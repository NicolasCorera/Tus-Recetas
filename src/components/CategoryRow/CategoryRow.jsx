import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon.jsx';
import styles from './CategoryRow.module.css';

export default function CategoryRow({ title, image, to }) {
  return (
    <Link to={to} viewTransition className={styles.row}>
      <img src={image} alt="" width="64" height="64" loading="lazy" className={styles.image} />
      <span className={styles.title}>{title}</span>
      <Icon name="north_east" />
    </Link>
  );
}
