import EmptyState from '../EmptyState/EmptyState.jsx';
import styles from './ErrorMessage.module.css';

export default function ErrorMessage({ message, children }) {
  return (
    <div role="alert" className={styles.error}>
      <EmptyState icon="error" message={message}>{children}</EmptyState>
    </div>
  );
}
