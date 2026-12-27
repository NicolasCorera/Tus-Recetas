import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header/Header.jsx';
import Footer from '../Footer/Footer.jsx';
import useAuth from '../../hooks/useAuth.js';
import useScrollToTop from '../../hooks/useScrollToTop.js';
import styles from './Layout.module.css';

export default function Layout() {
  const { user } = useAuth();
  const [isNotFound, setIsNotFound] = useState(false);

  useScrollToTop();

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
