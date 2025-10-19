import React from 'react';

const AccountDeletionPolicy = () => {
  return (
    <div className="policy-container">
      <h1>Account Deletion Policy</h1>
      
      <div className="metadata">
        <p><strong>Posted as of:</strong> [19-06-2025]</p>
        <p><strong>Last updated as of:</strong> [19-06-2025]</p>
      </div>

      <section>
        <p>
          At <strong>CradleWell</strong>, we respect your right to control your personal data. If you no longer 
          wish to use our services, you may request deletion of your account and associated personal 
          information. This policy explains the process, scope, and consequences of account deletion.
        </p>
      </section>

      <section>
        <h2>How to Request Account Deletion</h2>
        <p>You can request account deletion in any of the following ways:</p>
        
        <h3>1. In-App Option (if available):</h3>
        <p>Navigate to <strong>Profile &gt; Settings &gt; Delete Account</strong> in the CradleWell mobile application.</p>

        <h3>2. Email Request:</h3>
        <p>
          Send an email to 📧 <a href="mailto:care@cradlewell.com">care@cradlewell.com</a> from your 
          registered email address with the subject line:<br />
          <strong>"Request for Account Deletion"</strong>
        </p>

        <h3>3. Support Request:</h3>
        <p>You may also contact our support team through the in-app help section or via phone, if applicable.</p>
      </section>

      <section>
        <h2>Data That Will Be Deleted</h2>
        <p>Upon account deletion, we will permanently remove or anonymize:</p>
        <ul>
          <li>Your <strong>identity and contact details</strong> (name, phone number, email, address, date of birth)</li>
          <li><strong>Government IDs submitted</strong> (Aadhaar, PAN)</li>
          <li><strong>Newborn details</strong> (name, DOB, age, gender, birth weight, height, feeding records, vaccination history)</li>
          <li><strong>Medical reports uploaded to the app</strong></li>
          <li><strong>Service interaction data</strong>, including appointments, caregiver notes, and feedback</li>
        </ul>
      </section>

      <section>
        <h2>Data That May Be Retained</h2>
        <p>
          Certain data may be retained for a limited period, as required by law or for legitimate 
          business purposes, such as:
        </p>
        <ul>
          <li>Transaction records for accounting and tax compliance</li>
          <li>Legal, regulatory, or security obligations</li>
          <li>Dispute resolution and fraud prevention</li>
        </ul>
        <p>
          Such retained data will be <strong>securely stored</strong> and <strong>restricted from normal processing or access</strong>.
        </p>
      </section>

      <section>
        <h2>Processing Time</h2>
        <ul>
          <li>Account deletion requests are processed within <strong>15 working days of verification</strong>.</li>
          <li>You will receive a confirmation email once your account and data are deleted (except for legally required retained data).</li>
        </ul>
      </section>

      <section>
        <h2>Consequences of Account Deletion</h2>
        <ul>
          <li>Once deleted, your account cannot be restored.</li>
          <li>You will lose access to all past records, including medical history and newborn care data.</li>
          <li>If you wish to use CradleWell services again, you will need to create a new account.</li>
        </ul>
      </section>

      <section>
        <h2>Withdrawing a Deletion Request</h2>
        <p>
          If you submit an account deletion request but change your mind, you must contact us at 
          📧 <a href="mailto:care@cradlewell.com">care@cradlewell.com</a> within <strong>7 days of the request</strong>. 
          After this period, the deletion process cannot be reversed.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>For any concerns about account deletion, please reach out to:</p>
        <p>
          <strong>Grievance Officer</strong><br />
          CradleWell<br />
          📧 <a href="mailto:care@cradlewell.com">care@cradlewell.com</a>
        </p>
      </section>
    </div>
  );
};

export default AccountDeletionPolicy;