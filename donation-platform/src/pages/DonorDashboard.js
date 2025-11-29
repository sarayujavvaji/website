import React, { useState } from 'react';

const DonorDashboard = () => {
  const [donations, setDonations] = useState([]);
  const [newDonation, setNewDonation] = useState({
    itemName: '',
    category: '',
    quantity: '',
    condition: '',
    description: '',
    pickupAddress: '',
    contactNumber: '',
    preferredPickupTime: '',
    emergencyDrive: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setDonations([...donations, { ...newDonation, id: Date.now(), status: 'Pending Pickup', dateAdded: new Date().toLocaleDateString() }]);
    setNewDonation({ itemName: '', category: '', quantity: '', condition: '', description: '', pickupAddress: '', contactNumber: '', preferredPickupTime: '', emergencyDrive: '' });
  };

  const styles = {
    container: { padding: '2rem' },
    section: { marginBottom: '2rem', background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    title: { fontSize: '1.5rem', marginBottom: '1rem', color: '#333' },
    form: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' },
    input: { padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' },
    button: { background: '#007bff', color: 'white', padding: '0.75rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    donationCard: { border: '1px solid #ddd', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' },
    stats: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' },
    statCard: { background: '#f8f9fa', padding: '1rem', borderRadius: '4px', textAlign: 'center' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.section}>
        <h2 style={styles.title}>My Donation Statistics</h2>
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <h3>Total Donations</h3>
            <p style={{fontSize: '2rem', color: '#007bff'}}>{donations.length}</p>
          </div>
          <div style={styles.statCard}>
            <h3>Items Donated</h3>
            <p style={{fontSize: '2rem', color: '#28a745'}}>
              {donations.reduce((sum, d) => sum + parseInt(d.quantity || 0), 0)}
            </p>
          </div>
          <div style={styles.statCard}>
            <h3>Pending Pickups</h3>
            <p style={{fontSize: '2rem', color: '#ffc107'}}>
              {donations.filter(d => d.status === 'Pending Pickup').length}
            </p>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.title}>Donate Items</h2>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            style={styles.input}
            placeholder="Item Name"
            value={newDonation.itemName}
            onChange={(e) => setNewDonation({...newDonation, itemName: e.target.value})}
            required
          />
          <select
            style={styles.input}
            value={newDonation.category}
            onChange={(e) => setNewDonation({...newDonation, category: e.target.value})}
            required
          >
            <option value="">Select Category</option>
            <option value="food">Food</option>
            <option value="clothing">Clothing</option>
            <option value="medical">Medical Supplies</option>
            <option value="shelter">Shelter Materials</option>
            <option value="electronics">Electronics</option>
            <option value="books">Books & Education</option>
            <option value="toys">Toys</option>
            <option value="other">Other</option>
          </select>
          <input
            style={styles.input}
            placeholder="Quantity"
            type="number"
            value={newDonation.quantity}
            onChange={(e) => setNewDonation({...newDonation, quantity: e.target.value})}
            required
          />
          <select
            style={styles.input}
            value={newDonation.condition}
            onChange={(e) => setNewDonation({...newDonation, condition: e.target.value})}
            required
          >
            <option value="">Item Condition</option>
            <option value="new">New</option>
            <option value="like-new">Like New</option>
            <option value="good">Good</option>
            <option value="fair">Fair</option>
          </select>
          <input
            style={styles.input}
            placeholder="Description"
            value={newDonation.description}
            onChange={(e) => setNewDonation({...newDonation, description: e.target.value})}
          />
          <input
            style={styles.input}
            placeholder="Pickup Address"
            value={newDonation.pickupAddress}
            onChange={(e) => setNewDonation({...newDonation, pickupAddress: e.target.value})}
            required
          />
          <input
            style={styles.input}
            placeholder="Contact Number"
            value={newDonation.contactNumber}
            onChange={(e) => setNewDonation({...newDonation, contactNumber: e.target.value})}
            required
          />
          <input
            style={styles.input}
            type="datetime-local"
            placeholder="Preferred Pickup Time"
            value={newDonation.preferredPickupTime}
            onChange={(e) => setNewDonation({...newDonation, preferredPickupTime: e.target.value})}
          />
          <select
            style={styles.input}
            value={newDonation.emergencyDrive}
            onChange={(e) => setNewDonation({...newDonation, emergencyDrive: e.target.value})}
          >
            <option value="">Select Emergency Drive (Optional)</option>
            <option value="flood-relief-2024">Flood Relief 2024</option>
            <option value="earthquake-aid">Earthquake Aid</option>
            <option value="hurricane-support">Hurricane Support</option>
          </select>
          <button style={styles.button} type="submit">Add Donation</button>
        </form>
      </div>

      <div style={styles.section}>
        <h2 style={styles.title}>My Donations</h2>
        {donations.map(donation => (
          <div key={donation.id} style={styles.donationCard}>
            <h3>{donation.itemName}</h3>
            <p><strong>Category:</strong> {donation.category}</p>
            <p><strong>Quantity:</strong> {donation.quantity}</p>
            <p><strong>Condition:</strong> {donation.condition}</p>
            <p><strong>Status:</strong> <span style={{color: donation.status === 'Delivered' ? '#28a745' : '#ffc107'}}>{donation.status}</span></p>
            <p><strong>Date Added:</strong> {donation.dateAdded}</p>
            {donation.emergencyDrive && <p><strong>Emergency Drive:</strong> {donation.emergencyDrive}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonorDashboard;