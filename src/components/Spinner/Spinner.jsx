import styles from './Spinner.module.css';

export default function Spinner({ label }) {
  return (
    <span role="status" className={styles.spinner}>
      <span className={styles.circle} aria-hidden="true" />
      {label}
    </span>
  );
}
