import { Link } from 'react-router-dom';
import { getPlaceholderImage } from '../../utils/images.js';
import styles from './ImageCard.module.css';

export default function ImageCard({ title, to }) {
  return (
    <article className={styles.card}>
      <img src={getPlaceholderImage(400, 300, title)} alt={title} loading="lazy" className={styles.image} />
      <h3 className={styles.title}>{to ? <Link to={to}>{title}</Link> : title}</h3>
    </article>
  );
}
