import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../Button/Button.jsx';
import FormField from '../FormField/FormField.jsx';
import useAuth from '../../hooks/useAuth.js';
import { validateLogin } from '../../utils/validation.js';
import styles from './LoginForm.module.css';

export default function LoginForm() {
  const { login } = useAuth();
  const { state } = useLocation();
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateLogin(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitError('');
    try {
      await login(values);
    } catch (error) {
      setSubmitError(error.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      <FormField label="Correo electrónico" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
      <FormField label="Contraseña" name="password" type="password" autoComplete="current-password" value={values.password} onChange={handleChange} error={errors.password} />
      {submitError && <p role="alert" className={styles.error}>{submitError}</p>}
      <Button type="submit" icon="login">Ingresar</Button>
      <p className={styles.switch}>¿No tenés cuenta? <Link to="/registro" state={state}>Registrate</Link></p>
    </form>
  );
}
