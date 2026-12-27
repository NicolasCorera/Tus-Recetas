import { Navigate, Outlet, useLocation, useOutletContext } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';

export default function ProtectedRoute() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const context = useOutletContext();

  if (!user) return <Navigate to="/ingresar" replace state={{ from: pathname }} />;

  return <Outlet context={context} />;
}
