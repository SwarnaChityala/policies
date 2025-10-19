import React from 'react';

const NurseAccountDeletionPolicy = () => {
  return (
    <div className="policy-container">
      <h1>Account Deletion Policy – CradleWell Nurse App</h1>
      
      <div className="metadata">
        <p><strong>Posted as of:</strong> [Date]</p>
        <p><strong>Last updated as of:</strong> [Date]</p>
      </div>

      <section>
        <p>
          At <strong>CradleWell</strong>, we respect the rights of our nurses and caregivers to control 
          their personal and professional information. If you no longer wish to use the CradleWell 
          Nurse App, you may request deletion of your account and associated personal data. This 
          policy explains the process, scope, and consequences of account deletion.
        </p>
      </section>

      <section>
        <h2>How to Request Account Deletion</h2>
        <p>You can request account deletion in the following ways:</p>
        
        <h3>1. In-App Option (if available):</h3>
        <p>Go to <strong>Profile &gt; Settings &gt; Delete Account</strong> in the CradleWell Nurse App.</p>

        <h3>2. Email Request:</h3>
        <p>
          Send an email to 📧 <a href="mailto:care@cradlewell.com">care@cradlewell.com</a> from your 
          registered email address with the subject line:<br />
          <strong>"Nurse Account Deletion Request"</strong>
        </p>

        <h3>3. Support Request:</h3>
        <p>Contact our support team through the in-app help section or via the official CradleWell contact number.</p>
      </section>

      <section>
        <h2>Data That Will Be Deleted</h2>
        <p>Upon confirmation of your account deletion request, we will permanently delete or anonymize the following information:</p>
        <ul>
          <li>Personal details (name, mobile number, email, date of birth, gender, address)</li>
          <li>Identity documents (Aadhaar and other ID proofs uploaded)</li>
          <li>Professional details (qualification, certifications, work experience, preferred working hours)</li>
          <li>Uploaded documents and profile photo</li>
          <li>Location history used for patient service updates</li>
          <li>Service logs, duty schedules, and reports submitted through the app</li>
        </ul>
      </section>

      <section>
        <h2>Data That May Be Retained</h2>
        <p>
          Certain information may be retained for a limited period as required by law or for legitimate 
          business purposes, including:
        </p>
        <ul>
          <li>Transaction and compliance records for audit and tax purposes</li>
          <li>Data necessary for legal, regulatory, or dispute resolution requirements</li>
          <li>Records related to service history that may be legally mandated to preserve</li>
        </ul>
        <p>Such retained data will be securely stored with restricted access and will not be used for active processing.</p>
      </section>

      <section>
        <h2>Processing Time</h2>
        <ul>
          <li>Account deletion requests will be processed within <strong>15 working days</strong> after verification.</li>
          <li>You will receive a confirmation email once your account and associated data are deleted, except for data retained for compliance.</li>
        </ul>
      </section>

      <section>
        <h2>Consequences of Account Deletion</h2>
        <ul>
          <li>Once deleted, your account cannot be restored.</li>
          <li>You will no longer be assigned shifts or patients through the CradleWell Nurse App.</li>
          <li>All professional history linked to your account will be permanently removed from the app.</li>
          <li>If you wish to work with CradleWell again, you will need to create a new account and re-submit verification documents.</li>
        </ul>
      </section>

      <section>
        <h2>Withdrawing a Deletion Request</h2>
        <p>
          If you change your mind after submitting a deletion request, you must contact us at 
          📧 <a href="mailto:care@cradlewell.com">care@cradlewell.com</a> within <strong>7 days</strong> 
          of your request. After this period, the deletion process cannot be reversed.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>For questions or concerns regarding account deletion, please contact:</p>
        <p>
          <strong>Grievance Officer</strong><br />
          CradleWell<br />
          📧 <a href="mailto:care@cradlewell.com">care@cradlewell.com</a>
        </p>
      </section>
    </div>
  );
};

export default NurseAccountDeletionPolicy;