import styles from './Icon.module.css';

export default function Icon({ name }) {
  return (
    <span className={`material-symbols-outlined ${styles.icon}`} aria-hidden="true">{name}</span>
  );
}
