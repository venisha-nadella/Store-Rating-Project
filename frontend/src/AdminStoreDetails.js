// src/AdminStoreDetails.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const AdminStoreDetails = () => {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStoreDetails = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        const res = await axios.get(`http://localhost:9000/api/admin/stores/${id}`, config);
        setStore(res.data);
      } catch (err) {
        console.error('Error fetching store details:', err);
        setError('Failed to fetch store details.');
      } finally {
        setLoading(false);
      }
    };
    fetchStoreDetails();
  }, [id]);

  if (loading) return <div>Loading store details...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Store Details</h2>
      {store && (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <p><strong>Name:</strong> {store.name}</p>
          <p><strong>Address:</strong> {store.address}</p>
          <p><strong>Overall Rating:</strong> {store.rating}</p>
        </div>
      )}
    </div>
  );
};

export default AdminStoreDetails;