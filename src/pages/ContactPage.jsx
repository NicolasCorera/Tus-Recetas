import PageMeta from '../components/PageMeta/PageMeta.jsx';
import PageHeading from '../components/PageHeading/PageHeading.jsx';
import ContactForm from '../components/ContactForm/ContactForm.jsx';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  return (
    <section className={styles.page}>
      <PageMeta title="Tus Recetas | Contacto" description="Envianos tu consulta o sugerencia." />
      <PageHeading><em>Contacto</em></PageHeading>
      <ContactForm />
    </section>
  );
}
