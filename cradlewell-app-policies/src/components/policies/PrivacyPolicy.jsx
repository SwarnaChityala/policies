import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="policy-container">
      <h1>Privacy Policy</h1>
      
      <div className="metadata">
        <p><strong>Posted as of:</strong> [19-06-2025]</p>
        <p><strong>Last updated as of:</strong> [19-06-2025]</p>
      </div>

      <section>
        <h2>Introduction</h2>
        <p>
          CradleWell ("We", "Us", or "Our") is committed to safeguarding the privacy and personal 
          information of every individual ("You" or "User") using Our web and mobile platforms to 
          access home-based postnatal and newborn care services.
        </p>
        <p>
          This Privacy Policy explains how We collect, use, store, process, and disclose Your personal 
          data. It also explains Your rights and choices regarding such data, in compliance with the 
          <em> Information Technology Act, 2000, Information Technology (Reasonable Security Practices 
          and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital 
          Personal Data Protection Act, 2023.</em>
        </p>
        <p>By using Our services, You consent to the practices described in this Privacy Policy.</p>
      </section>

      <section>
        <h2>Information We Collect</h2>
        <p>We may collect the following categories of personal information:</p>
        
        <h3>1. Identity and Contact Information</h3>
        <ul>
          <li>Name, Mobile number, Email address, Address, Date of Birth</li>
          <li>Aadhaar card or PAN card (for verification purposes)</li>
        </ul>

        <h3>2. Demographic and Family Details</h3>
        <ul>
          <li>Gender, Caregiver preferences</li>
          <li>Family details related to care services</li>
        </ul>

        <h3>3. Newborn Information</h3>
        <ul>
          <li>Baby's name, Date of Birth, Age, Gender</li>
          <li>Birth weight, Height, Feeding details (breastfeeding, bottle-feeding, etc.)</li>
          <li>Vaccination records and health milestones</li>
        </ul>

        <h3>4. Health-related Information</h3>
        <ul>
          <li>Maternal health details</li>
          <li>Medical history and medical reports voluntarily submitted by Users</li>
          <li>Postnatal care requirements</li>
        </ul>

        <h3>5. Location Data</h3>
        <ul>
          <li>Current or approximate location to provide personalized services and assign caregivers</li>
        </ul>

        <h3>6. Platform Usage Data</h3>
        <ul>
          <li>Browsing behavior, session logs, device identifiers, and IP address</li>
        </ul>

        <h3>7. Service Interaction Data</h3>
        <ul>
          <li>Appointment bookings, feedback, support requests, and transaction records</li>
        </ul>
      </section>

      <section>
        <h2>How We Use Your Information</h2>
        <p>We use the collected information for the following purposes:</p>
        <ul>
          <li>Delivering requested caregiving services (daily nurse, newborn care, lactation support, etc.)</li>
          <li>Scheduling appointments and assigning caregivers</li>
          <li>Maintaining medical and newborn care records</li>
          <li>Providing nutrition and healing plans tailored to mother and child</li>
          <li>Sending service updates, reminders, and communications</li>
          <li>Ensuring compliance with healthcare and legal obligations</li>
          <li>Improving platform functionality and personalizing recommendations</li>
          <li>Processing payments (through secure third-party providers)</li>
        </ul>
      </section>

      <section>
        <h2>Sharing of Information</h2>
        <p>We do not sell or rent Your personal information. However, We may share information:</p>
        <ul>
          <li>With authorized healthcare professionals and service providers bound by confidentiality agreements</li>
          <li>With third-party vendors (payment gateways, analytics providers) as necessary for service delivery</li>
          <li>With government or law enforcement authorities, when required by applicable laws</li>
        </ul>
      </section>

      <section>
        <h2>Data Security</h2>
        <p>
          We treat Your data as a critical asset. We implement industry-standard security practices, 
          including <strong>encryption, restricted access, and regular audits</strong>. However, no system 
          is entirely secure, and We cannot guarantee absolute data security.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>
          Our platform may use cookies for functionality, analytics, and personalization. You may disable 
          cookies through Your browser settings, but certain features may not function properly.
        </p>
      </section>

      <section>
        <h2>Your Rights</h2>
        <p>As a User, You have the right to:</p>
        <ul>
          <li>Access a copy of the data We hold about You</li>
          <li>Request corrections to inaccurate data</li>
          <li>Withdraw consent at any time</li>
          <li>Request deletion of Your data (subject to legal retention requirements)</li>
          <li>Lodge complaints with the Data Protection Authority</li>
        </ul>
      </section>

      <section>
        <h2>Legal Compliance</h2>
        <p>This Privacy Policy is published in compliance with:</p>
        <ul>
          <li>The <strong>Information Technology Act, 2000 and its amendments</strong></li>
          <li>The <strong>Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</strong></li>
          <li>The <strong>Digital Personal Data Protection Act, 2023</strong></li>
        </ul>
      </section>

      <section>
        <h2>Consent Withdrawal, Data Download & Removal</h2>
        <p>To withdraw consent, download a copy of Your data, or request deletion of Your data, please email:</p>
        <p>📧 <a href="mailto:care@cradlewell.com">care@cradlewell.com</a></p>
      </section>

      <section>
        <h2>Grievance Officer</h2>
        <p>In case of any concerns or complaints regarding Your data, please contact:</p>
        <p>
          <strong>Grievance Officer</strong><br />
          CradleWell<br />
          📧 <a href="mailto:care@cradlewell.com">care@cradlewell.com</a>
        </p>
      </section>

      <section>
        <h2>Amendments</h2>
        <p>
          We may update this Privacy Policy from time to time. The most current version will always be 
          available on Our platform. Continued use of Our services after changes are made constitutes 
          acceptance of the revised policy.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;