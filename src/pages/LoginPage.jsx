import { Navigate, useLocation } from 'react-router-dom';
import PageMeta from '../components/PageMeta/PageMeta.jsx';
import AuthCard from '../components/AuthCard/AuthCard.jsx';
import LoginForm from '../components/LoginForm/LoginForm.jsx';
import useAuth from '../hooks/useAuth.js';

export default function LoginPage() {
  const { user } = useAuth();
  const { state } = useLocation();

  if (user) return <Navigate to={state?.from ?? '/'} replace />;

  return (
    <>
      <PageMeta title="Tus Recetas | Ingresar" description="Ingresá a tu cuenta." />
      <AuthCard title={<em>Ingresar</em>}>
        <LoginForm />
      </AuthCard>
    </>
  );
}
