import React from 'react';
import { Link } from 'react-router-dom';
import Navigation from './Navigation';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          Cradle<span>Well</span>
        </Link>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;