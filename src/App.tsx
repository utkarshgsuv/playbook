import { useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { PlaybookStoreProvider } from './context/PlaybookStoreContext';
import { ToastProvider } from './context/ToastContext';
import { SearchFocusProvider, useSearchFocus } from './context/SearchFocusContext';
import ToastViewport from './components/common/ToastViewport';
import AppMasthead from './components/common/AppMasthead';
import HomePage from './pages/HomePage';
import PlaybookPage from './pages/PlaybookPage';
import CreatePlaybookPage from './pages/CreatePlaybookPage';
import NotFoundPage from './pages/NotFoundPage';

function GlobalSearchShortcut() {
  const { focusSearch } = useSearchFocus();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const isShortcut = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      if (!isShortcut) return;
      e.preventDefault();
      if (location.pathname !== '/') {
        navigate('/');
        window.setTimeout(focusSearch, 0);
      } else {
        focusSearch();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [focusSearch, navigate, location.pathname]);

  return null;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/playbook/:appId" element={<PlaybookPage />} />
      <Route path="/create" element={<CreatePlaybookPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function App() {
  return (
    <PlaybookStoreProvider>
      <ToastProvider>
        <SearchFocusProvider>
          <GlobalSearchShortcut />
          <AppMasthead />
          <AppRoutes />
          <ToastViewport />
        </SearchFocusProvider>
      </ToastProvider>
    </PlaybookStoreProvider>
  );
}

export default App;
