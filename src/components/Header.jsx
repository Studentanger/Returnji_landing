import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <span className="logo-text">ReturnJi</span>
        </div>
        <nav className="desktop-nav">
          <a href="#home" className="active">Home</a>
          <a href="#how-it-works">Working</a>
          <a href="#products">Products</a>
          <a href="#testimonials">Testimonials</a>
        </nav>
        <div className="header-actions">
          <button className="btn btn-primary rounded-btn">Get Started</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
