// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Signup from './Signup';
import Login from './Login';
import AdminDashboard from './AdminDashboard';
import AdminRoute from './AdminRoute';
import AdminStoreDetails from './AdminStoreDetails';
import NormalUserDashboard from './NormalUserDashboard';
import NormalUserRoute from './NormalUserRoute';
import RateStore from './RateStore';
import StoreOwnerDashboard from './StoreOwnerDashboard';
import StoreOwnerRoute from './StoreOwnerRoute';
import { Toaster } from 'react-hot-toast';
import Home from './home';


function App() {
  return (
    <Router>
      <div className="app">
        <Toaster position="top-right" reverseOrder={false} />

        {/* Navigation Bar 
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="logo">
              StoreRater
            </Link>
            <ul className="nav-links">
              <li>
                <Link to="/login" className="nav-btn login">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="nav-btn signup">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>
        </nav>
        */}

        {/* Routes */}
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home/>} />
          
          {/* Auth Routes */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          
          {/* Protected routes for Admin */}
          <Route path="/admin" element={<AdminRoute />}>
            <Route index element={<AdminDashboard />} />
            <Route path="stores/:id" element={<AdminStoreDetails />} />
          </Route>

          {/* Protected routes for Normal User */}
          <Route path="/user" element={<NormalUserRoute />}>
            <Route index element={<NormalUserDashboard />} />
            <Route path="rate-store/:storeId" element={<RateStore />} />
          </Route>

          {/* Protected routes for Store Owner */}
          <Route path="/store-owner" element={<StoreOwnerRoute />}>
            <Route index element={<StoreOwnerDashboard />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;