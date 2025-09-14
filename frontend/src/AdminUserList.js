// src/AdminUserList.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminUserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({ name: '', email: '', role: '' });
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

  useEffect(() => {
    const fetchUsers = async () => {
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
        const res = await axios.get('http://localhost:9000/api/admin/users', config);
        setUsers(res.data);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError('Failed to fetch user list.');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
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

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>User List</h2>
      <div>
        <input type="text" name="name" placeholder="Filter by Name" value={filters.name} onChange={handleFilterChange} />
        <input type="text" name="email" placeholder="Filter by Email" value={filters.email} onChange={handleFilterChange} />
        <select name="role" value={filters.role} onChange={handleFilterChange}>
          <option value="">All Roles</option>
          <option value="system_administrator">System Admin</option>
          <option value="store_owner">Store Owner</option>
          <option value="normal_user">Normal User</option>
        </select>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th onClick={() => requestSort('name')}>Name</th>
            <th onClick={() => requestSort('email')}>Email</th>
            <th onClick={() => requestSort('address')}>Address</th>
            <th onClick={() => requestSort('role')}>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.address}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUserList;