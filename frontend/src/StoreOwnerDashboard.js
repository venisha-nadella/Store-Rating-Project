// src/StoreOwnerDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
const StoreOwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        const res = await axios.get('http://localhost:9000/api/store-owner/dashboard', config);
        setDashboardData(res.data);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to fetch dashboard data. Make sure you are a store owner and your store exists.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>{dashboardData.storeDetails.name} Dashboard</h1>
      <p><strong>Store Address:</strong> {dashboardData.storeDetails.address}</p>
      <h2>Average Rating: {dashboardData.averageRating}</h2>
      
      <h3>Users Who Have Rated Your Store</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Rating Given</th>
          </tr>
        </thead>
        <tbody>
          {dashboardData.ratedUsers.length > 0 ? (
            dashboardData.ratedUsers.map(user => (
              <tr key={user.email}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.rating}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No ratings submitted yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StoreOwnerDashboard;