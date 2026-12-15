import { getPlaceholderImage } from '../../utils/images.js';
import styles from './Banner.module.css';

export default function Banner({ text, alt, children }) {
  return (
    <div className={styles.banner}>
      <img src={getPlaceholderImage(1200, 300, text)} alt={alt} className={styles.image} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
