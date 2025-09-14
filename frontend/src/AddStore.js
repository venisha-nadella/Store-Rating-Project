// src/AddStore.js
import React, { useState } from 'react';
import axios from 'axios';

const AddStore = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    owner_id: '',
  });
  const [message, setMessage] = useState('');

  const { name, address, owner_id } = formData;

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
      const res = await axios.post('http://localhost:9000/api/admin/add-store', formData, config);
      setMessage(res.data.msg);
    } catch (err) {
      setMessage(err.response.data.msg || 'An error occurred. Please try again.');
    }
  };

  return (
    <div>
      <h2>Add New Store</h2>
      <form onSubmit={onSubmit}>
        <input type="text" name="name" value={name} onChange={onChange} placeholder="Store Name" required />
        <input type="text" name="address" value={address} onChange={onChange} placeholder="Address" />
        <input type="number" name="owner_id" value={owner_id} onChange={onChange} placeholder="Store Owner ID" required />
        <button type="submit">Add Store</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AddStore;