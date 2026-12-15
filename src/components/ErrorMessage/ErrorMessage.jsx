import styles from './ErrorMessage.module.css';

export default function ErrorMessage({ message }) {
  return (
    <p role="alert" className={styles.error}>{message}</p>
  );
}
