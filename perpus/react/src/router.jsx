import { createBrowserRouter } from 'react-router-dom';
import DefaultLayout from './components/DefaultLayout';
import GuestLayout from './components/GuestLayout';
import Dashboard from './views/Dashboard';
import Users from './views/Users';
import Login from './views/Login';
import NotFound from './views/NotFound';
import FormDataBuku from './views/FormDataBuku';
import FormDataPeminjaman from './views/FormDataPeminjaman';

const router = createBrowserRouter([
  {
    path: '/',
    element: <DefaultLayout />,
    children: [
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/users', element: <Users /> },
      { path: '/form-data-buku', element: <FormDataBuku /> },
      { path: '/form-data-peminjaman', element: <FormDataPeminjaman /> },
    ],
  },
  {
    path: '/login',
    element: <GuestLayout />,
    children: [
      { path: '/login', element: <Login /> },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;
