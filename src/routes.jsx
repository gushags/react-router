// routes.jsx

import App from './App';
import Profile from './Profile';
import ErrorPage from './ErrorPage';
import About from './About';

const routes = [
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
  },
  {
    path: 'profile',
    element: <Profile />,
  },
  {
    path: 'profile/:name',
    element: <Profile />,
  },
  {
    path: 'about',
    element: <About />,
  },
];

export default routes;
