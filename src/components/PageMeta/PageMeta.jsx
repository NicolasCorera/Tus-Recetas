import styles from './PageMeta.module.css';

export default function PageMeta({ title, description }) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} className={styles.meta} />
    </>
  );
}
