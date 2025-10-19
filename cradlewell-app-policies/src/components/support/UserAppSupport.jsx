import React from 'react';
import { Link } from 'react-router-dom';

const UserAppSupport = () => {
  return (
    <div className="support-container">
      <h1>CradleWell User App – Support</h1>
      
      <section className="intro">
        <p>Welcome to the official support page for the <strong>CradleWell User App</strong>.</p>
        <p>We are here to help you with any questions, issues, or feedback related to our services.</p>
      </section>

      <section>
        <h2>About the App</h2>
        <p>
          The <strong>CradleWell User App</strong> provides hospital-grade postnatal and newborn care at home.  
          Users can book daily nurses, manage baby care, receive lactation guidance, track vaccinations,  
          and access family support resources — all through a secure and easy-to-use platform.
        </p>
      </section>

      <section>
        <h2>Contact Support</h2>
        <p>If you need assistance, please reach out to us:</p>
        <ul className="contact-list">
          <li>📧 Email: <strong>care@cradlewell.com</strong></li>
          <li>📞 Phone: <strong>+91-9363893639</strong></li>
          <li>🌐 Website: <a href="https://www.cradlewell.com" target="_blank" rel="noopener noreferrer">www.cradlewell.com</a></li>
        </ul>
      </section>

      <section>
        <h2>Helpful Links</h2>
        <ul className="links-list">
          <li><Link to="/privacy-policy">Privacy Policy</Link></li>
          <li><Link to="/account-deletion-policy">Account Deletion Policy</Link></li>
        </ul>
      </section>

      <section>
        <h2>FAQ</h2>
        
        <div className="faq-item">
          <h3>Q: How do I book a nurse?</h3>
          <p>A: Open the app, go to <strong>Services &gt; Book Now</strong>, and follow the instructions.</p>
        </div>

        <div className="faq-item">
          <h3>Q: How do I delete my account?</h3>
          <p>
            A: You can request account deletion from <strong>Profile &gt; Settings &gt; Delete Account</strong> 
            or email us at <strong>care@cradlewell.com</strong>.
          </p>
        </div>
      </section>

      <section className="closing">
        <p>Thank you for choosing <strong>CradleWell</strong>.</p>
        <p>We are committed to supporting mothers, babies, and families with trusted care.</p>
      </section>
    </div>
  );
};

export default UserAppSupport;