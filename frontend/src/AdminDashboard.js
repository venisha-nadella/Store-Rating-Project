// src/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminUserList from './AdminUserList';
import AdminStoreList from './AdminStoreList';
import AddUser from './AddUser'; // Import the new component
import AddStore from './AddStore'; // Import the new component

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        const res = await axios.get('http://localhost:9000/api/admin/dashboard-metrics', config);
        setMetrics(res.data);
      } catch (err) {
        console.error('Error fetching dashboard metrics:', err);
        setError('Failed to fetch dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>System Administrator Dashboard</h1>
      <div style={{ display: 'flex', justifyContent: 'space-around', margin: '20px 0' }}>
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Total Users</h3>
          <h2>{metrics.totalUsers}</h2>
        </div>
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Total Stores</h3>
          <h2>{metrics.totalStores}</h2>
        </div>
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Total Ratings</h3>
          <h2>{metrics.totalRatings}</h2>
        </div>
      </div>
      
      <hr />
      <AddUser />
      <hr />
      <AddStore />
      <hr />
      <AdminUserList />
      <hr />
      <AdminStoreList />
    </div>
  );
};

export default AdminDashboard;