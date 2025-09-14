// src/AddUser.js
import React, { useState } from 'react';
import axios from 'axios';

const AddUser = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'normal_user',
  });
  const [message, setMessage] = useState('');

  const { name, email, password, address, role } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      };
      const res = await axios.post('http://localhost:9000/api/admin/add-user', formData, config);
      setMessage(res.data.msg);
    } catch (err) {
      setMessage(err.response.data.msg || 'An error occurred. Please try again.');
    }
  };

  return (
    <div>
      <h2>Add New User</h2>
      <form onSubmit={onSubmit}>
        <input type="text" name="name" value={name} onChange={onChange} placeholder="Name" required />
        <input type="email" name="email" value={email} onChange={onChange} placeholder="Email" required />
        <input type="password" name="password" value={password} onChange={onChange} placeholder="Password" required />
        <input type="text" name="address" value={address} onChange={onChange} placeholder="Address" />
        <select name="role" value={role} onChange={onChange}>
          <option value="normal_user">Normal User</option>
          <option value="store_owner">Store Owner</option>
          <option value="system_administrator">System Administrator</option>
        </select>
        <button type="submit">Add User</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AddUser;