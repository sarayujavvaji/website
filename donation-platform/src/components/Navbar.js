import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, userType, logout } = useAuth();

  const styles = {
    navbar: {
      background: '#333',
      color: 'white',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold'
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    },
    button: {
      background: '#667eea',
      color: 'white',
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '5px',
      cursor: 'pointer'
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>Donation Platform</div>
      <div style={styles.userInfo}>
        <span>{userType.charAt(0).toUpperCase() + userType.slice(1)}: {user?.email}</span>
        <button style={styles.button} onClick={logout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;