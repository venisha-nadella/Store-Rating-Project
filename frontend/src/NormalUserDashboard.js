// src/NormalUserDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const NormalUserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState({ name: '', address: '' });

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          },
          params: {
            name: search.name,
            address: search.address,
          }
        };
        const res = await axios.get('http://localhost:9000/api/user/stores', config);
        setStores(res.data);
      } catch (err) {
        console.error('Error fetching stores:', err);
        setError('Failed to fetch stores.');
      } finally {
        setLoading(false);
      }
    };
    fetchStores();
  }, [search]);

  const handleSearchChange = (e) => {
    setSearch({ ...search, [e.target.name]: e.target.value });
  };

  if (loading) return <div>Loading stores...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>All Stores</h1>
      <div>
        <input type="text" name="name" placeholder="Search by name" value={search.name} onChange={handleSearchChange} />
        <input type="text" name="address" placeholder="Search by address" value={search.address} onChange={handleSearchChange} />
      </div>
      <table>
        <thead>
          <tr>
            <th>Store Name</th>
            <th>Address</th>
            <th>Overall Rating</th>
            <th>Your Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>{store.overallRating}</td>
              <td>{store.userSubmittedRating}</td>
              <td>
                <Link to={`/user/rate-store/${store.id}`}>Submit/Update Rating</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default NormalUserDashboard;