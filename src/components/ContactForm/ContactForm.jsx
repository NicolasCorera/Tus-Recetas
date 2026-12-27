import { useState } from 'react';
import Button from '../Button/Button.jsx';
import EmptyState from '../EmptyState/EmptyState.jsx';
import FormField from '../FormField/FormField.jsx';
import Spinner from '../Spinner/Spinner.jsx';
import { sendContactMessage } from '../../services/contactApi.js';
import { validateContact } from '../../utils/validation.js';
import styles from './ContactForm.module.css';

const EMPTY_VALUES = { name: '', email: '', message: '', honey: '' };

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const isSending = status === 'sending';

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateContact(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setStatus('sending');
    setSubmitError('');
    try {
      await sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        honey: values.honey,
      });
      setValues(EMPTY_VALUES);
      setStatus('sent');
    } catch (error) {
      setSubmitError(error.message);
      setStatus('idle');
    }
  }

  function handleReset() {
    setStatus('idle');
  }

  if (status === 'sent') {
    return (
      <div role="status">
        <EmptyState icon="mark_email_read" message="Mensaje enviado correctamente">
          <Button variant="ghost" onClick={handleReset}>Enviar otro mensaje</Button>
        </EmptyState>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={isSending} className={styles.form}>
      <fieldset disabled={isSending} className={styles.fields}>
        <FormField label="Nombre" name="name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />
        <FormField label="Correo electrónico" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
        <FormField label="Mensaje" name="message" multiline rows={6} value={values.message} onChange={handleChange} error={errors.message} />
        <input name="honey" value={values.honey} onChange={handleChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.honey} />
        {submitError && <p role="alert" className={styles.error}>{submitError}</p>}
        <Button type="submit" icon={isSending ? undefined : 'send'}>
          {isSending ? <Spinner label="Enviando…" /> : 'Enviar'}
        </Button>
      </fieldset>
    </form>
  );
}
