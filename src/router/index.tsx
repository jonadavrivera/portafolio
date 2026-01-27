import { Outlet } from 'react-router-dom';
import PageTransition from '../components/layout/PageTransition';

function Layout() {
  return (
    <PageTransition>
      <Outlet />
    </PageTransition>
  );
}

export default Layout;