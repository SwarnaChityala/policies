import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to CradleWell</h1>
        <p>Hospital-grade postnatal and newborn care at home</p>
        <div className="cta-buttons">
          <Link to="/user-support" className="btn btn-primary">
            User App Support
          </Link>
          <Link to="/nurse-support" className="btn btn-secondary">
            Nurse App Support
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">👶</div>
          <h3>Newborn Care</h3>
          <p>Expert care for your newborn with certified nurses and caregivers</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">🤱</div>
          <h3>Postnatal Support</h3>
          <p>Comprehensive care for mothers during the postnatal period</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">🏥</div>
          <h3>Hospital Grade Care</h3>
          <p>Professional healthcare services delivered at your home</p>
        </div>
      </section>

      <section className="quick-links">
        <h2 className="text-center mb-2">Quick Links</h2>
        <div className="features">
          <div className="feature-card">
            <h3>User App</h3>
            <p>For families and parents</p>
            <div className="cta-buttons">
              <Link to="/privacy-policy" className="btn btn-primary">
                Privacy Policy
              </Link>
              <Link to="/account-deletion-policy" className="btn btn-secondary">
                Delete Account
              </Link>
            </div>
          </div>
          
          <div className="feature-card">
            <h3>Nurse App</h3>
            <p>For healthcare professionals</p>
            <div className="cta-buttons">
              <Link to="/nurse-privacy-policy" className="btn btn-primary">
                Privacy Policy
              </Link>
              <Link to="/nurse-account-deletion-policy" className="btn btn-secondary">
                Delete Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;