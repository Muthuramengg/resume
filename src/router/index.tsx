import { lazy, Suspense } from 'react';
import type { ComponentType } from 'react';
import { createBrowserRouter } from 'react-router-dom';

const Portfolio = lazy(() => import('../pages/Portfolio'));
const GamesHub = lazy(() => import('../pages/Games'));

const LoadingFallback = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    background: '#07070e',
    color: '#7c6fff',
    fontSize: '1.2rem',
  }}>
    Loading...
  </div>
);

const withSuspense = (Component: ComponentType) => (
  <Suspense fallback={<LoadingFallback />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: withSuspense(Portfolio),
  },
  {
    path: '/games/*',
    element: withSuspense(GamesHub),
  },
]);
