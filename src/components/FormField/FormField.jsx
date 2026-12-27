import { useId } from 'react';
import styles from './FormField.module.css';

export default function FormField({ label, error, multiline = false, ...props }) {
  const id = useId();
  const errorId = `${id}-error`;
  const Control = multiline ? 'textarea' : 'input';

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <Control id={id} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} {...props} />
      {error && <p id={errorId} role="alert" className={styles.error}>{error}</p>}
    </div>
  );
}
