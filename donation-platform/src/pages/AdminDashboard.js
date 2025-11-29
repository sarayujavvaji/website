import React, { useState } from 'react';

const AdminDashboard = () => {
  const [drives, setDrives] = useState([]);
  const [newDrive, setNewDrive] = useState({
    title: '',
    description: '',
    targetAmount: '',
    emergencyType: '',
    location: '',
    startDate: '',
    endDate: ''
  });

  const handleCreateDrive = (e) => {
    e.preventDefault();
    setDrives([...drives, { ...newDrive, id: Date.now(), status: 'Active' }]);
    setNewDrive({ title: '', description: '', targetAmount: '', emergencyType: '', location: '', startDate: '', endDate: '' });
  };

  const styles = {
    container: { padding: '2rem' },
    section: { marginBottom: '2rem', background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    title: { fontSize: '1.5rem', marginBottom: '1rem', color: '#333' },
    form: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' },
    input: { padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' },
    button: { background: '#28a745', color: 'white', padding: '0.75rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    driveCard: { border: '1px solid #ddd', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' },
    stats: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' },
    statCard: { background: '#f8f9fa', padding: '1rem', borderRadius: '4px', textAlign: 'center' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.section}>
        <h2 style={styles.title}>Platform Statistics</h2>
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <h3>Total Donations</h3>
            <p style={{fontSize: '2rem', color: '#28a745'}}>$45,230</p>
          </div>
          <div style={styles.statCard}>
            <h3>Active Drives</h3>
            <p style={{fontSize: '2rem', color: '#007bff'}}>{drives.length}</p>
          </div>
          <div style={styles.statCard}>
            <h3>Total Users</h3>
            <p style={{fontSize: '2rem', color: '#6f42c1'}}>1,247</p>
          </div>
          <div style={styles.statCard}>
            <h3>Items Delivered</h3>
            <p style={{fontSize: '2rem', color: '#fd7e14'}}>3,456</p>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.title}>Create New Donation Drive</h2>
        <form style={styles.form} onSubmit={handleCreateDrive}>
          <input
            style={styles.input}
            placeholder="Drive Title"
            value={newDrive.title}
            onChange={(e) => setNewDrive({...newDrive, title: e.target.value})}
            required
          />
          <input
            style={styles.input}
            placeholder="Description"
            value={newDrive.description}
            onChange={(e) => setNewDrive({...newDrive, description: e.target.value})}
            required
          />
          <input
            style={styles.input}
            placeholder="Target Amount ($)"
            type="number"
            value={newDrive.targetAmount}
            onChange={(e) => setNewDrive({...newDrive, targetAmount: e.target.value})}
            required
          />
          <select
            style={styles.input}
            value={newDrive.emergencyType}
            onChange={(e) => setNewDrive({...newDrive, emergencyType: e.target.value})}
            required
          >
            <option value="">Select Emergency Type</option>
            <option value="flood">Flood</option>
            <option value="earthquake">Earthquake</option>
            <option value="hurricane">Hurricane</option>
            <option value="fire">Fire</option>
            <option value="general">General Need</option>
          </select>
          <input
            style={styles.input}
            placeholder="Location"
            value={newDrive.location}
            onChange={(e) => setNewDrive({...newDrive, location: e.target.value})}
            required
          />
          <input
            style={styles.input}
            type="date"
            placeholder="Start Date"
            value={newDrive.startDate}
            onChange={(e) => setNewDrive({...newDrive, startDate: e.target.value})}
            required
          />
          <input
            style={styles.input}
            type="date"
            placeholder="End Date"
            value={newDrive.endDate}
            onChange={(e) => setNewDrive({...newDrive, endDate: e.target.value})}
            required
          />
          <button style={styles.button} type="submit">Create Drive</button>
        </form>
      </div>

      <div style={styles.section}>
        <h2 style={styles.title}>Active Donation Drives</h2>
        {drives.map(drive => (
          <div key={drive.id} style={styles.driveCard}>
            <h3>{drive.title}</h3>
            <p><strong>Emergency:</strong> {drive.emergencyType}</p>
            <p><strong>Location:</strong> {drive.location}</p>
            <p><strong>Target:</strong> ${drive.targetAmount}</p>
            <p><strong>Period:</strong> {drive.startDate} to {drive.endDate}</p>
            <p><strong>Status:</strong> <span style={{color: '#28a745'}}>{drive.status}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;