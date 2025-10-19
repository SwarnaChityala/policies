import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [nurseDropdownOpen, setNurseDropdownOpen] = useState(false);

  return (
    <nav className="nav">
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        
        {/* User App Dropdown */}
        <li 
          className="nav-dropdown"
          onMouseEnter={() => setUserDropdownOpen(true)}
          onMouseLeave={() => setUserDropdownOpen(false)}
        >
          <button className="dropdown-toggle">
            User App ▼
          </button>
          {userDropdownOpen && (
            <div className="dropdown-menu">
              <Link to="/user-support" onClick={() => setUserDropdownOpen(false)}>
                User Support
              </Link>
              <Link to="/privacy-policy" onClick={() => setUserDropdownOpen(false)}>
                Privacy Policy
              </Link>
              <Link to="/account-deletion-policy" onClick={() => setUserDropdownOpen(false)}>
                Account Deletion
              </Link>
            </div>
          )}
        </li>

        {/* Nurse App Dropdown */}
        <li 
          className="nav-dropdown"
          onMouseEnter={() => setNurseDropdownOpen(true)}
          onMouseLeave={() => setNurseDropdownOpen(false)}
        >
          <button className="dropdown-toggle">
            Nurse App ▼
          </button>
          {nurseDropdownOpen && (
            <div className="dropdown-menu">
              <Link to="/nurse-support" onClick={() => setNurseDropdownOpen(false)}>
                Nurse Support
              </Link>
              <Link to="/nurse-privacy-policy" onClick={() => setNurseDropdownOpen(false)}>
                Privacy Policy
              </Link>
              <Link to="/nurse-account-deletion-policy" onClick={() => setNurseDropdownOpen(false)}>
                Account Deletion
              </Link>
            </div>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;