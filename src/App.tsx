import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Register from './components/Register';
import AdminDashboard from './components/AdminDashboard';
import { VideoConsultationPage } from './components/VideoConsultationPage';
import { authClient, cloudbaseConfigError, isCloudbaseConfigured } from './lib/cloudbase';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authClient) {
      setLoading(false);
      return;
    }

    let unsubscribeFn: (() => void) | undefined;

    authClient
      .getSession()
      .then((result: any) => {
        setSession(result?.data?.session || null);
      })
      .catch(() => {
        setSession(null);
      })
      .finally(() => setLoading(false));

    const subscription = authClient.onAuthStateChange((event: any, session: any) => {
      setSession(session || null);
      setLoading(false);
    });

    unsubscribeFn = subscription?.data?.subscription?.unsubscribe;

    return () => unsubscribeFn?.();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isCloudbaseConfigured) {
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center p-6 text-center text-off-white">
        <div className="max-w-md rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold text-gold mb-4">CloudBase configuration issue</h2>
          <p className="mb-6 text-sm text-off-white/80">{cloudbaseConfigError || 'CloudBase is not configured correctly.'}</p>
          <a href="/login" className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-charcoal font-bold">Return to Login</a>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/video-consultation" element={<VideoConsultationPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
