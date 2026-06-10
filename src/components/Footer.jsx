import React from 'react';
import './Footer.css';
import { QrCode } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer section-padding">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon">
                <QrCode size={20} color="#FFFFFF" />
              </div>
              <span className="logo-text text-white">ReturnJi</span>
            </div>
            <p className="footer-description text-primary-light">
              Because Lost Doesn't Have To Mean Gone. India's smart QR-powered lost-and-found recovery platform.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4>Product</h4>
              <a href="#">QR Stickers</a>
              <a href="#">Keychains</a>
              <a href="#">Luggage Tags</a>
              <a href="#">Dashboard</a>
            </div>
            <div className="link-group">
              <h4>Resources</h4>
              <a href="#">How It Works</a>
              <a href="#">Shop</a>
              <a href="#">FAQ</a>
              <a href="#">Help Center</a>
            </div>
            <div className="link-group">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
              <a href="#">Partners</a>
            </div>
            <div className="link-group">
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Refunds</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="copyright">
            &copy; {new Date().getFullYear()} ReturnJi. All rights reserved.
          </div>
          <div className="social-links">
            <a href="#" className="social-icon">X</a>
            <a href="#" className="social-icon">LI</a>
            <a href="#" className="social-icon">IG</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
