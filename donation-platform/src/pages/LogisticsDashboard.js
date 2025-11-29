import React, { useState } from 'react';

const LogisticsDashboard = () => {
  const [deliveries, setDeliveries] = useState([
    { id: 1, item: 'Food Packages', donor: 'John Doe', recipient: 'Jane Smith', status: 'Pending Pickup', priority: 'High', location: 'Downtown' },
    { id: 2, item: 'Winter Clothes', donor: 'Mary Johnson', recipient: 'Bob Wilson', status: 'In Transit', priority: 'Medium', location: 'Uptown' }
  ]);
  
  const [inventory, setInventory] = useState([
    { id: 1, item: 'Canned Food', quantity: 150, category: 'Food', location: 'Warehouse A' },
    { id: 2, item: 'Blankets', quantity: 75, category: 'Clothing', location: 'Warehouse B' }
  ]);

  const [newRoute, setNewRoute] = useState({
    driverName: '',
    vehicleType: '',
    startLocation: '',
    deliveryPoints: '',
    estimatedTime: '',
    maxCapacity: ''
  });

  const updateDeliveryStatus = (id, newStatus) => {
    setDeliveries(deliveries.map(delivery => 
      delivery.id === id ? { ...delivery, status: newStatus } : delivery
    ));
  };

  const handleRouteSubmit = (e) => {
    e.preventDefault();
    console.log('New route planned:', newRoute);
    setNewRoute({ driverName: '', vehicleType: '', startLocation: '', deliveryPoints: '', estimatedTime: '', maxCapacity: '' });
  };

  const styles = {
    container: { padding: '2rem' },
    section: { marginBottom: '2rem', background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    title: { fontSize: '1.5rem', marginBottom: '1rem', color: '#333' },
    form: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' },
    input: { padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' },
    button: { background: '#6f42c1', color: 'white', padding: '0.75rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    deliveryCard: { border: '1px solid #ddd', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' },
    stats: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' },
    statCard: { background: '#f8f9fa', padding: '1rem', borderRadius: '4px', textAlign: 'center' },
    statusButton: { padding: '0.25rem 0.5rem', margin: '0.25rem', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '0.8rem' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { background: '#f8f9fa', padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' },
    td: { padding: '0.75rem', borderBottom: '1px solid #dee2e6' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.section}>
        <h2 style={styles.title}>Logistics Overview</h2>
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <h3>Pending Pickups</h3>
            <p style={{fontSize: '2rem', color: '#ffc107'}}>
              {deliveries.filter(d => d.status === 'Pending Pickup').length}
            </p>
          </div>
          <div style={styles.statCard}>
            <h3>In Transit</h3>
            <p style={{fontSize: '2rem', color: '#007bff'}}>
              {deliveries.filter(d => d.status === 'In Transit').length}
            </p>
          </div>
          <div style={styles.statCard}>
            <h3>Delivered Today</h3>
            <p style={{fontSize: '2rem', color: '#28a745'}}>
              {deliveries.filter(d => d.status === 'Delivered').length}
            </p>
          </div>
          <div style={styles.statCard}>
            <h3>Total Inventory</h3>
            <p style={{fontSize: '2rem', color: '#6f42c1'}}>
              {inventory.reduce((sum, item) => sum + item.quantity, 0)}
            </p>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.title}>Plan Delivery Route</h2>
        <form style={styles.form} onSubmit={handleRouteSubmit}>
          <input
            style={styles.input}
            placeholder="Driver Name"
            value={newRoute.driverName}
            onChange={(e) => setNewRoute({...newRoute, driverName: e.target.value})}
            required
          />
          <select
            style={styles.input}
            value={newRoute.vehicleType}
            onChange={(e) => setNewRoute({...newRoute, vehicleType: e.target.value})}
            required
          >
            <option value="">Select Vehicle Type</option>
            <option value="van">Van</option>
            <option value="truck">Truck</option>
            <option value="motorcycle">Motorcycle</option>
            <option value="bicycle">Bicycle</option>
          </select>
          <input
            style={styles.input}
            placeholder="Start Location"
            value={newRoute.startLocation}
            onChange={(e) => setNewRoute({...newRoute, startLocation: e.target.value})}
            required
          />
          <input
            style={styles.input}
            placeholder="Delivery Points (comma separated)"
            value={newRoute.deliveryPoints}
            onChange={(e) => setNewRoute({...newRoute, deliveryPoints: e.target.value})}
            required
          />
          <input
            style={styles.input}
            placeholder="Estimated Time (hours)"
            type="number"
            value={newRoute.estimatedTime}
            onChange={(e) => setNewRoute({...newRoute, estimatedTime: e.target.value})}
            required
          />
          <input
            style={styles.input}
            placeholder="Max Capacity (kg)"
            type="number"
            value={newRoute.maxCapacity}
            onChange={(e) => setNewRoute({...newRoute, maxCapacity: e.target.value})}
            required
          />
          <button style={styles.button} type="submit">Plan Route</button>
        </form>
      </div>

      <div style={styles.section}>
        <h2 style={styles.title}>Active Deliveries</h2>
        {deliveries.map(delivery => (
          <div key={delivery.id} style={styles.deliveryCard}>
            <h3>{delivery.item}</h3>
            <p><strong>From:</strong> {delivery.donor}</p>
            <p><strong>To:</strong> {delivery.recipient}</p>
            <p><strong>Location:</strong> {delivery.location}</p>
            <p><strong>Priority:</strong> <span style={{color: delivery.priority === 'High' ? '#dc3545' : '#ffc107'}}>{delivery.priority}</span></p>
            <p><strong>Status:</strong> {delivery.status}</p>
            <div>
              <button 
                style={{...styles.statusButton, background: '#ffc107'}}
                onClick={() => updateDeliveryStatus(delivery.id, 'Pending Pickup')}
              >
                Pending Pickup
              </button>
              <button 
                style={{...styles.statusButton, background: '#007bff'}}
                onClick={() => updateDeliveryStatus(delivery.id, 'In Transit')}
              >
                In Transit
              </button>
              <button 
                style={{...styles.statusButton, background: '#28a745'}}
                onClick={() => updateDeliveryStatus(delivery.id, 'Delivered')}
              >
                Delivered
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.section}>
        <h2 style={styles.title}>Inventory Management</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Item</th>
              <th style={styles.th}>Quantity</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Location</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => (
              <tr key={item.id}>
                <td style={styles.td}>{item.item}</td>
                <td style={styles.td}>{item.quantity}</td>
                <td style={styles.td}>{item.category}</td>
                <td style={styles.td}>{item.location}</td>
                <td style={styles.td}>
                  <span style={{color: item.quantity > 50 ? '#28a745' : item.quantity > 20 ? '#ffc107' : '#dc3545'}}>
                    {item.quantity > 50 ? 'Well Stocked' : item.quantity > 20 ? 'Low Stock' : 'Critical'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogisticsDashboard;