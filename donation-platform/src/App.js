import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import Navbar from './components/Navbar';
import AdminDashboard from './pages/AdminDashboard';
import DonorDashboard from './pages/DonorDashboard';
import RecipientDashboard from './pages/RecipientDashboard';
import LogisticsDashboard from './pages/LogisticsDashboard';

const AppContent = () => {
  const { user, userType } = useAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const renderDashboard = () => {
    switch (userType) {
      case 'admin':
        return <AdminDashboard />;
      case 'donor':
        return <DonorDashboard />;
      case 'recipient':
        return <RecipientDashboard />;
      case 'logistics':
        return <LogisticsDashboard />;
      default:
        return <div>Invalid user type</div>;
    }
  };

  const styles = {
    app: {
      minHeight: '100vh',
      background: '#f8f9fa'
    }
  };

  if (!user || !isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div style={styles.app}>
      <Navbar />
      {renderDashboard()}
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;