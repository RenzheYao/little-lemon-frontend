import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Header = () => {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Booking', path: '/booking' },
    { name: 'Order Online', path: '/order-online' },
    { name: 'Login', path: '/login' },
  ];

  return (
    <header className="header" role="banner">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo" aria-label="Little Lemon Restaurant - Home">
            <img src={logo} alt="Little Lemon Restaurant Logo" />
          </Link>
          
          <nav className="main-nav" aria-label="Main navigation">
            <ul role="menubar">
              {navItems.map((item) => (
                <li key={item.name} role="none">
                  <Link 
                    to={item.path} 
                    role="menuitem"
                    aria-label={`Navigate to ${item.name}`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;