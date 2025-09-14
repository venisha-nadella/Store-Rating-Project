// src/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import toast from 'react-hot-toast';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  
  const { email, password } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const user = { email, password };
      const res = await axios.post('http://localhost:9000/api/auth/login', user);
      
      // Store the JWT in local storage
      localStorage.setItem('token', res.data.token);
      
      // Decode the token to get the user's role
      const decoded = jwtDecode(res.data.token);
      const userRole = decoded.user.role;
      toast.success('Login successful!');
      
      // Redirect user based on their role
      switch (userRole) {
        case 'system_administrator':
          navigate('/admin');
          break;
        case 'store_owner':
          navigate('/store-owner');
          break;
        case 'normal_user':
          navigate('/user');
          break;
        default:
          navigate('/');
      }
    } catch (err) {
      toast.error(err.response?.data?.msg || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignupClick = (e) => {
    e.preventDefault();
    navigate('/signup');
  };

  /*
  const handleForgotPassword = (e) => {
    e.preventDefault();
    // Add your forgot password logic here
    toast.info('Forgot password feature coming soon!');
  };
  */

  return (
    <div className="login-container">
      <h1>Log In</h1>
      <p>Sign in to your account</p>
      
      <div className="security-notice">
        🔒 Your login is secured with JWT authentication
      </div>
      
      <form className="login-form" onSubmit={e => onSubmit(e)}>
        <div className="form-group">
          <input
            type="email"
            placeholder="Email Address"
            name="email"
            value={email}
            onChange={e => onChange(e)}
            required
            autoComplete="email"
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
            autoComplete="current-password"
          />
        </div>
        
        <button 
          type="submit" 
          className={`submit-btn ${isLoading ? 'loading' : ''}`}
          disabled={isLoading}
        >
          {isLoading ? '' : 'Sign In'}
        </button>
      </form>
      
        {/*
      <div className="forgot-password">
        <a href="/forgot-password" onClick={handleForgotPassword}>
          Forgot your password?
        </a>
      </div>
      */}
      
      <div className="signup-link">
        <p>
          Don't have an account?{' '}
          <a href="/signup" onClick={handleSignupClick}>
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;