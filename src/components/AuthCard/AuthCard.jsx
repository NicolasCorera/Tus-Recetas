import { IMAGES } from '../../utils/images.js';
import styles from './AuthCard.module.css';

export default function AuthCard({ title, children }) {
  return (
    <section className={styles.card}>
      <img src={IMAGES.logo} alt="Logo de Tus Recetas" width="88" height="88" />
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
