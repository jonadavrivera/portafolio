import { Outlet } from 'react-router-dom';
import PageTransition from '../components/layout/PageTransition';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

function Layout() {
  // Inicializar el scroll suave con Lenis
  useSmoothScroll();

  return (
    <PageTransition>
      <Outlet />
    </PageTransition>
  );
}

export default Layout;