import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2024 CradleWell. All rights reserved.</p>
        <div className="footer-links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/account-deletion-policy">Account Deletion</Link>
          <Link to="/user-support">User Support</Link>
          <Link to="/nurse-support">Nurse Support</Link>
        </div>
        <p>Contact: 📧 care@cradlewell.com | 📞 +91-9363893639</p>
      </div>
    </footer>
  );
};

export default Footer;