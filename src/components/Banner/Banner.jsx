import styles from './Banner.module.css';

export default function Banner({ label, image, alt, children }) {
  return (
    <section className={styles.banner}>
      <div className={styles.content}>
        {label && <p className={styles.label}>{label}</p>}
        {children}
      </div>
      <img src={image} alt={alt} className={styles.image} />
    </section>
  );
}
