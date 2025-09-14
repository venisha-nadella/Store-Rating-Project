// src/AdminStoreList.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const AdminStoreList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({ name: '', address: '' });
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

  useEffect(() => {
    const fetchStores = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          },
          params: {
            ...filters,
            sort: sortConfig.key,
            order: sortConfig.direction === 'ascending' ? 'ASC' : 'DESC',
          },
        };
        const res = await axios.get('http://localhost:9000/api/admin/stores', config);
        setStores(res.data);
      } catch (err) {
        console.error('Error fetching stores:', err);
        setError('Failed to fetch store list.');
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, [filters, sortConfig]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  if (loading) return <div>Loading stores...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Store List</h2>
      <div>
        <input type="text" name="name" placeholder="Filter by Name" value={filters.name} onChange={handleFilterChange} />
        <input type="text" name="address" placeholder="Filter by Address" value={filters.address} onChange={handleFilterChange} />
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th> {/* Added new header for ID */}
            <th onClick={() => requestSort('name')}>Name</th>
            <th onClick={() => requestSort('address')}>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id}>
              <td>{store.id}</td> {/* Display the store ID */}
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>
                <Link to={`/admin/stores/${store.id}`}>View Details</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminStoreList;