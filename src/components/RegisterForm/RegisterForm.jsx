import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../Button/Button.jsx';
import FormField from '../FormField/FormField.jsx';
import useAuth from '../../hooks/useAuth.js';
import { validateRegister } from '../../utils/validation.js';
import styles from './RegisterForm.module.css';

export default function RegisterForm() {
  const { register } = useAuth();
  const { state } = useLocation();
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmation: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateRegister(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitError('');
    try {
      await register(values);
    } catch (error) {
      setSubmitError(error.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      <FormField label="Nombre" name="name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />
      <FormField label="Correo electrónico" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
      <FormField label="Contraseña" name="password" type="password" autoComplete="new-password" value={values.password} onChange={handleChange} error={errors.password} />
      <FormField label="Repetir contraseña" name="confirmation" type="password" autoComplete="new-password" value={values.confirmation} onChange={handleChange} error={errors.confirmation} />
      {submitError && <p role="alert" className={styles.error}>{submitError}</p>}
      <Button type="submit" icon="person_add">Crear cuenta</Button>
      <p className={styles.switch}>¿Ya tenés cuenta? <Link to="/ingresar" state={state}>Ingresá</Link></p>
    </form>
  );
}
