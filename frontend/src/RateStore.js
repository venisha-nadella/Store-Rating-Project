// src/RateStore.js
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const RateStore = () => {
  const { storeId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(1);
  const [message, setMessage] = useState('');

  const handleRatingChange = (e) => {
    setRating(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      };
      const res = await axios.post(
        'http://localhost:9000/api/user/ratings',
        { storeId: storeId, rating: rating },
        config
      );
      setMessage(res.data.msg);
      // Navigate back to the dashboard after a successful rating submission
      setTimeout(() => {
        navigate('/user');
      }, 2000);
    } catch (err) {
      setMessage(err.response.data.msg || 'An error occurred.');
    }
  };

  return (
    <div>
      <h2>Rate Store (ID: {storeId})</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Your Rating:</label>
          <select value={rating} onChange={handleRatingChange}>
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
        </div>
        <button type="submit">Submit Rating</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default RateStore;