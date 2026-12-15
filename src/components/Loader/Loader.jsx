import styles from './Loader.module.css';

export default function Loader() {
  return (
    <div role="status" className={styles.loader}>
      <span className={styles.block} />
      <span className={styles.block} />
      <span className={styles.block} />
      <span className={styles.hidden}>Cargando...</span>
    </div>
  );
}
