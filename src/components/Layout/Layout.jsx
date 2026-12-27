import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../Header/Header.jsx';
import Footer from '../Footer/Footer.jsx';
import useAuth from '../../hooks/useAuth.js';
import styles from './Layout.module.css';

export default function Layout() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.layout}>
      <Header hideActive={isNotFound} />
      <main key={user?.id ?? 'guest'} className={styles.main}>
        <Outlet context={{ setIsNotFound }} />
      </main>
      <Footer />
    </div>
  );
}
