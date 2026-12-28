import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './components/auth/AuthPage';
import AppLayout from './components/layout/AppLayout';
import { AuthProvider, useAuth } from './context/AuthContext';
import Dashboard from './pages/Dashboard';

function AppRoutes() {
  const { user, status, retry } = useAuth();

  if (status !== 'ready') {
    const loading = status === 'loading';
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <div className={`moon h-16 w-16 ${loading ? 'motion-safe:animate-pulse' : ''}`} />
        <p className="text-muted">{loading ? 'Loading Moonlog…' : "Can't reach the server right now."}</p>
        {!loading && (
          <button onClick={retry} className="btn-primary h-12 px-6">
            Try again
          </button>
        )}
      </main>
    );
  }

  return (
    <Routes>
      <Route path="/auth" element={user ? <Navigate to="/dashboard" replace /> : <AuthPage />} />
      <Route element={user ? <AppLayout /> : <Navigate to="/auth" replace />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: { color: '#33222b', borderRadius: '14px', fontWeight: 500 },
            success: { iconTheme: { primary: '#b54560', secondary: 'white' } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}
