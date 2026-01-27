import { createBrowserRouter } from 'react-router-dom';
import Layout from './index';
import Home from '../pages/Home';
import Proyectos from '../pages/Proyectos';
import NotFound from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/proyectos', element: <Proyectos /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
