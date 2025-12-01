import React, { PropsWithChildren } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Login } from './pages/Login';
import { Layout } from './components/Layout';
import { Translate } from './pages/Translate';
import { History } from './pages/History';
import { Plans } from './pages/Plans';
import { Chat } from './pages/Chat';

// Protected Route Wrapper
const ProtectedRoute = ({ children }: PropsWithChildren) => {
  const { isLoggedIn } = useApp();
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  return <Layout>{children}</Layout>;
};

// Public Route Wrapper (redirects to dashboard if logged in)
const PublicRoute = ({ children }: PropsWithChildren) => {
  const { isLoggedIn } = useApp();
  if (isLoggedIn) {
    return <Navigate to="/dashboard/translate" replace />;
  }
  return <>{children}</>;
}

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
      
      <Route path="/dashboard/translate" element={
        <ProtectedRoute>
          <Translate />
        </ProtectedRoute>
      } />
      
      <Route path="/dashboard/chat" element={
        <ProtectedRoute>
          <Chat />
        </ProtectedRoute>
      } />

      <Route path="/dashboard/history" element={
        <ProtectedRoute>
          <History />
        </ProtectedRoute>
      } />

      <Route path="/dashboard/plans" element={
        <ProtectedRoute>
          <Plans />
        </ProtectedRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AppProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProvider>
  );
};

export default App;