import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'donor'
  });
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ email: formData.email }, formData.userType);
    onLogin();
  };

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    form: {
      background: 'white',
      padding: '2rem',
      borderRadius: '10px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
      width: '400px'
    },
    title: {
      textAlign: 'center',
      marginBottom: '2rem',
      color: '#333',
      fontSize: '2rem'
    },
    inputGroup: {
      marginBottom: '1rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: 'bold',
      color: '#555'
    },
    input: {
      width: '100%',
      padding: '0.75rem',
      border: '2px solid #ddd',
      borderRadius: '5px',
      fontSize: '1rem'
    },
    select: {
      width: '100%',
      padding: '0.75rem',
      border: '2px solid #ddd',
      borderRadius: '5px',
      fontSize: '1rem',
      background: 'white'
    },
    button: {
      width: '100%',
      padding: '0.75rem',
      background: '#667eea',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      fontSize: '1rem',
      cursor: 'pointer',
      marginTop: '1rem'
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Donation Platform Login</h2>
        
        <div style={styles.inputGroup}>
          <label style={styles.label}>Email:</label>
          <input
            style={styles.input}
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Password:</label>
          <input
            style={styles.input}
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>User Type:</label>
          <select
            style={styles.select}
            value={formData.userType}
            onChange={(e) => setFormData({...formData, userType: e.target.value})}
          >
            <option value="admin">Admin</option>
            <option value="donor">Donor</option>
            <option value="recipient">Recipient</option>
            <option value="logistics">Logistics Coordinator</option>
          </select>
        </div>

        <button style={styles.button} type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;