// src/Signup.js
import React, { useState } from 'react';
import axios from 'axios';
import './Signup.css';
import toast from 'react-hot-toast';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = (url) => { window.location = url; };

  const { name, email, address, password } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
  e.preventDefault();
  setIsLoading(true);
  try {
    const newUser = { name, email, address, password, role: 'normal_user' };
    const res = await axios.post('http://localhost:9000/api/auth/signup', newUser);
    toast.success(res.data.msg);
    navigate('/login');
  } catch (err) {
    toast.error(err.response?.data?.msg || 'An error occurred. Please try again.');
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="signup-container">
      <h1>Sign Up</h1>
      <p>Create your account</p>
      <form className="signup-form" onSubmit={e => onSubmit(e)}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Full Name"
            name="name"
            value={name}
            onChange={e => onChange(e)}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            placeholder="Email Address"
            name="email"
            value={email}
            onChange={e => onChange(e)}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            placeholder="Address"
            name="address"
            value={address}
            onChange={e => onChange(e)}
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={password}
            onChange={e => onChange(e)}
            required
          />
        </div>
        <button 
          type="submit" 
          className={`submit-btn ${isLoading ? 'loading' : ''}`}
          disabled={isLoading}
        >
          {isLoading ? '' : 'Create Account'}
        </button>
      </form>
      
      <div className="login-link">
        <p>
          Already have an account?{' '}
          <a href="/login" onClick={(e) => {
            e.preventDefault();
            navigate('/login');
            console.log('Navigate to login page');
          }}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;