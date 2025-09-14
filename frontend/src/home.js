import React from 'react'
import { Link } from 'react-router-dom';
import './Home.css';

const Home= () => {
  return (
    <div className="page-transition">
              {/* Navigation Bar */}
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
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Rate & Discover Amazing Stores</h1>
          <p>
            Connect with local businesses, share your experiences, and help others 
            discover the best stores in your community. Join thousands of users 
            building a trusted marketplace together.
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="hero-btn primary">
              Get Started Free
            </Link>
            <Link to="/login" className="hero-btn secondary">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2>Why Choose Our Platform?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">⭐</span>
              <h3>Easy Rating System</h3>
              <p>
                Rate stores with our intuitive system. Share your experience 
                and help others make informed decisions.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🏪</span>
              <h3>Store Management</h3>
              <p>
                Store owners can manage their profiles, respond to reviews, 
                and improve their customer experience.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🛡️</span>
              <h3>Secure & Trusted</h3>
              <p>
                Advanced security with JWT authentication and role-based 
                access ensures your data is always protected.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📊</span>
              <h3>Analytics Dashboard</h3>
              <p>
                Comprehensive analytics for admins and store owners to 
                track performance and user engagement.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🌍</span>
              <h3>Community Driven</h3>
              <p>
                Build a strong community around local businesses with 
                verified reviews and authentic feedback.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📱</span>
              <h3>Responsive Design</h3>
              <p>
                Access our platform from any device with a beautiful, 
                mobile-first responsive design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <span className="stat-number">10K+</span>
            <span className="stat-label">Active Users</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">5K+</span>
            <span className="stat-label">Stores Listed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">25K+</span>
            <span className="stat-label">Reviews Posted</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">User Satisfaction</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
