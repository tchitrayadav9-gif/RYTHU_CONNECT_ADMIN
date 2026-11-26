import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import LoginPage from './pages/LoginPage';
import FarmerRegisterPage from './pages/FarmerRegisterPage';
import FarmerDashboard from './pages/FarmerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import DeliveryDispatchPage from './pages/DeliveryDispatchPage';

// Route Guards
const AdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  if (loading) return <div className="p-12 text-center text-slate-500">Checking authorization...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/farmer" replace />;
  return children;
};

const FarmerRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="p-12 text-center text-slate-500">Checking authorization...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

// Root Redirect based on role
const RootRedirect = () => {
  const { isAuthenticated, isAdmin, isFarmer, loading } = useAuth();
  if (loading) return <div className="p-12 text-center text-slate-500">Loading portal...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isAdmin) return <Navigate to="/admin" replace />;
  return <Navigate to="/farmer" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Home redirect */}
              <Route path="/" element={<RootRedirect />} />

              {/* Public Auth */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register-farmer" element={<FarmerRegisterPage />} />

              {/* Farmer Portal */}
              <Route
                path="/farmer"
                element={
                  <FarmerRoute>
                    <FarmerDashboard />
                  </FarmerRoute>
                }
              />

              {/* Admin Console */}
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />

              {/* Delivery OTP Handover Dispatcher */}
              <Route
                path="/delivery-dispatch"
                element={
                  <FarmerRoute>
                    <DeliveryDispatchPage />
                  </FarmerRoute>
                }
              />

              {/* 404 */}
              <Route
                path="*"
                element={
                  <div className="py-24 text-center space-y-4">
                    <h2 className="text-3xl font-black text-slate-900">404 - Page Not Found</h2>
                    <p className="text-slate-500 text-xs">The requested administrative route does not exist.</p>
                    <a
                      href="/"
                      className="inline-block px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold"
                    >
                      Return to Console Home
                    </a>
                  </div>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
