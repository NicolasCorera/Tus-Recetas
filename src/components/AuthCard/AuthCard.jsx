import PageHeading from '../PageHeading/PageHeading.jsx';
import { IMAGES } from '../../utils/images.js';
import styles from './AuthCard.module.css';

export default function AuthCard({ title, children }) {
  return (
    <section className={styles.card}>
      <img src={IMAGES.logo} alt="Logo de Tus Recetas" width="96" height="96" />
      <PageHeading>{title}</PageHeading>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
