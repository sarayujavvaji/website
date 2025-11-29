import React, { useState } from 'react';

const RecipientDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [newRequest, setNewRequest] = useState({
    itemName: '',
    category: '',
    quantity: '',
    urgency: '',
    reason: '',
    deliveryAddress: '',
    contactNumber: '',
    preferredDeliveryTime: '',
    familySize: '',
    specialNeeds: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setRequests([...requests, { ...newRequest, id: Date.now(), status: 'Pending', dateRequested: new Date().toLocaleDateString() }]);
    setNewRequest({ itemName: '', category: '', quantity: '', urgency: '', reason: '', deliveryAddress: '', contactNumber: '', preferredDeliveryTime: '', familySize: '', specialNeeds: '' });
  };

  const handleFeedback = (id, rating, comment) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, feedback: { rating, comment } } : req
    ));
  };

  const styles = {
    container: { padding: '2rem' },
    section: { marginBottom: '2rem', background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    title: { fontSize: '1.5rem', marginBottom: '1rem', color: '#333' },
    form: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' },
    input: { padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' },
    button: { background: '#dc3545', color: 'white', padding: '0.75rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    requestCard: { border: '1px solid #ddd', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' },
    stats: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' },
    statCard: { background: '#f8f9fa', padding: '1rem', borderRadius: '4px', textAlign: 'center' },
    feedbackForm: { marginTop: '1rem', padding: '1rem', background: '#f8f9fa', borderRadius: '4px' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.section}>
        <h2 style={styles.title}>My Request Statistics</h2>
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <h3>Total Requests</h3>
            <p style={{fontSize: '2rem', color: '#dc3545'}}>{requests.length}</p>
          </div>
          <div style={styles.statCard}>
            <h3>Fulfilled</h3>
            <p style={{fontSize: '2rem', color: '#28a745'}}>
              {requests.filter(r => r.status === 'Delivered').length}
            </p>
          </div>
          <div style={styles.statCard}>
            <h3>Pending</h3>
            <p style={{fontSize: '2rem', color: '#ffc107'}}>
              {requests.filter(r => r.status === 'Pending').length}
            </p>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.title}>Request Items</h2>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            style={styles.input}
            placeholder="Item Name"
            value={newRequest.itemName}
            onChange={(e) => setNewRequest({...newRequest, itemName: e.target.value})}
            required
          />
          <select
            style={styles.input}
            value={newRequest.category}
            onChange={(e) => setNewRequest({...newRequest, category: e.target.value})}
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
            placeholder="Quantity Needed"
            type="number"
            value={newRequest.quantity}
            onChange={(e) => setNewRequest({...newRequest, quantity: e.target.value})}
            required
          />
          <select
            style={styles.input}
            value={newRequest.urgency}
            onChange={(e) => setNewRequest({...newRequest, urgency: e.target.value})}
            required
          >
            <option value="">Urgency Level</option>
            <option value="critical">Critical (Emergency)</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <input
            style={styles.input}
            placeholder="Reason for Request"
            value={newRequest.reason}
            onChange={(e) => setNewRequest({...newRequest, reason: e.target.value})}
            required
          />
          <input
            style={styles.input}
            placeholder="Delivery Address"
            value={newRequest.deliveryAddress}
            onChange={(e) => setNewRequest({...newRequest, deliveryAddress: e.target.value})}
            required
          />
          <input
            style={styles.input}
            placeholder="Contact Number"
            value={newRequest.contactNumber}
            onChange={(e) => setNewRequest({...newRequest, contactNumber: e.target.value})}
            required
          />
          <input
            style={styles.input}
            type="datetime-local"
            placeholder="Preferred Delivery Time"
            value={newRequest.preferredDeliveryTime}
            onChange={(e) => setNewRequest({...newRequest, preferredDeliveryTime: e.target.value})}
          />
          <input
            style={styles.input}
            placeholder="Family Size"
            type="number"
            value={newRequest.familySize}
            onChange={(e) => setNewRequest({...newRequest, familySize: e.target.value})}
          />
          <input
            style={styles.input}
            placeholder="Special Needs/Requirements"
            value={newRequest.specialNeeds}
            onChange={(e) => setNewRequest({...newRequest, specialNeeds: e.target.value})}
          />
          <button style={styles.button} type="submit">Submit Request</button>
        </form>
      </div>

      <div style={styles.section}>
        <h2 style={styles.title}>My Requests</h2>
        {requests.map(request => (
          <div key={request.id} style={styles.requestCard}>
            <h3>{request.itemName}</h3>
            <p><strong>Category:</strong> {request.category}</p>
            <p><strong>Quantity:</strong> {request.quantity}</p>
            <p><strong>Urgency:</strong> <span style={{color: request.urgency === 'critical' ? '#dc3545' : '#ffc107'}}>{request.urgency}</span></p>
            <p><strong>Status:</strong> <span style={{color: request.status === 'Delivered' ? '#28a745' : '#ffc107'}}>{request.status}</span></p>
            <p><strong>Date Requested:</strong> {request.dateRequested}</p>
            
            {request.status === 'Delivered' && !request.feedback && (
              <div style={styles.feedbackForm}>
                <h4>Provide Feedback</h4>
                <select onChange={(e) => {
                  const rating = e.target.value;
                  const comment = prompt('Please provide additional comments:');
                  if (rating && comment) handleFeedback(request.id, rating, comment);
                }}>
                  <option value="">Rate this donation</option>
                  <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                  <option value="4">⭐⭐⭐⭐ Good</option>
                  <option value="3">⭐⭐⭐ Average</option>
                  <option value="2">⭐⭐ Poor</option>
                  <option value="1">⭐ Very Poor</option>
                </select>
              </div>
            )}
            
            {request.feedback && (
              <div style={{marginTop: '1rem', padding: '0.5rem', background: '#e9ecef', borderRadius: '4px'}}>
                <p><strong>Your Feedback:</strong> {request.feedback.rating}/5 stars</p>
                <p>{request.feedback.comment}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipientDashboard;