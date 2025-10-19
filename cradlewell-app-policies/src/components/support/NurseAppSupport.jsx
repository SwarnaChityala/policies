import React from 'react';
import { Link } from 'react-router-dom';

const NurseAppSupport = () => {
  return (
    <div className="support-container">
      <h1>CradleWell Nurse App – Support</h1>
      
      <section className="intro">
        <p>Welcome to the official support page for the <strong>CradleWell Nurse App</strong>.</p>
        <p>We are here to assist our caregivers and nurses with app usage, scheduling, and technical issues.</p>
      </section>

      <section>
        <h2>About the App</h2>
        <p>
          The <strong>CradleWell Nurse App</strong> is designed for certified nurses and caregivers.  
          It enables staff to manage shifts, view patient assignments, update care reports, track visits,  
          and securely communicate with families and the CradleWell coordination team.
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
          <li><Link to="/nurse-privacy-policy">Privacy Policy</Link></li>
          <li><Link to="/nurse-account-deletion-policy">Account Deletion Policy</Link></li>
        </ul>
      </section>

      <section>
        <h2>FAQ</h2>
        
        <div className="faq-item">
          <h3>Q: How do I update my working hours?</h3>
          <p>
            A: Go to <strong>Profile &gt; Preferences &gt; Working Hours</strong> and submit your availability.
          </p>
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
        <p>Thank you for being part of <strong>CradleWell</strong>.</p>
        <p>Together, we provide safe, reliable, and hospital-grade care at home.</p>
      </section>
    </div>
  );
};

export default NurseAppSupport;