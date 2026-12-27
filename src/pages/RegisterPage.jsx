import { Navigate, useLocation } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import AuthCard from '../components/AuthCard/AuthCard.jsx';
import RegisterForm from '../components/RegisterForm/RegisterForm.jsx';
import useAuth from '../hooks/useAuth.js';

export default function RegisterPage() {
  const { user } = useAuth();
  const { state } = useLocation();

  if (user) return <Navigate to={state?.from ?? '/'} replace />;

  return (
    <>
      <PageMeta title="Tus Recetas | Crear cuenta" description="Creá tu cuenta para guardar recetas." />
      <AuthCard title={<>Crear <em>cuenta</em></>}>
        <RegisterForm />
      </AuthCard>
    </>
  );
}
