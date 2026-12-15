import styles from './PageHeading.module.css';

export default function PageHeading({ label, children }) {
  return (
    <div className={styles.heading}>
      {label && <p className={styles.label}>{label}</p>}
      <h1 className={styles.title}>{children}</h1>
    </div>
  );
}
