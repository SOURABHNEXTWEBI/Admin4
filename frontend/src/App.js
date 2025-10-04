import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// Components
import LandingPage from './components/LandingPage';
import AdminLogin from './components/AdminLogin';
import ProjectHeadLogin from './components/ProjectHeadLogin';
import AdminDashboard from './components/AdminDashboard';
import ProjectHeadDashboard from './components/ProjectHeadDashboard';

// Context
import { AuthProvider, useAuth } from './hooks/useAuth';

const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/projecthead/login" element={<ProjectHeadLogin />} />
      <Route 
        path="/admin/dashboard" 
        element={user && user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/admin/login" />} 
      />
      <Route 
        path="/projecthead/dashboard" 
        element={user && user.role === 'projecthead' ? <ProjectHeadDashboard /> : <Navigate to="/projecthead/login" />} 
      />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
