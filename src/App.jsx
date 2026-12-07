import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import FriendDetailsPage from './pages/FriendDetailsPage.jsx';
import TimelinePage from './pages/TimelinePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { InteractionProvider } from './context/InteractionContext.jsx';

const StatsPage = lazy(() => import('./pages/StatsPage.jsx'));

export default function App() {
  return (
    <InteractionProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="friends/:id" element={<FriendDetailsPage />} />
          <Route path="timeline" element={<TimelinePage />} />
          <Route
            path="stats"
            element={(
              <Suspense fallback={<p role="status" style={{ color: 'var(--color-muted)', textAlign: 'center' }}>Loading analytics…</p>}>
                <StatsPage />
              </Suspense>
            )}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </InteractionProvider>
  );
}
