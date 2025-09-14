// src/UserRoute.js
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const NormalUserRoute = () => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" />;
  }

  try {
    const decoded = jwtDecode(token);
    if (decoded.user.role === 'normal_user') {
      return <Outlet />;
    }
  } catch (error) {
    console.error('Failed to decode token:', error);
  }

  return <Navigate to="/login" />;
};

export default NormalUserRoute;
