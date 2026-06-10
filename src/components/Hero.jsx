import React from 'react';
import { motion } from 'framer-motion';
import heroRightImg from '../assets/hero-right.jpg';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="hero-badge new-badge"
          >
            <span className="badge-text-new">SECURE YOUR WORLD</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hero-title new-title"
          >
            Lost<br/>something?
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hero-subtitle new-subtitle"
          >
            Never lose again using ReturnJi. The high-end recovery network for people who value their belongings.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hero-cta new-cta"
          >
            <button className="btn btn-primary btn-large pill-btn">
              Get Started
            </button>
            <button className="btn btn-white btn-large pill-btn">
              View Pricing
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="hero-social-proof"
          >
             <div className="avatars">
                <div className="avatar-circle"></div>
                <div className="avatar-circle"></div>
                <div className="avatar-circle"></div>
             </div>
             <span className="social-text">Trusted by many owners</span>
          </motion.div>
        </div>

        <motion.div 
          className="hero-image-right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="image-wrapper-fancy">
            <img src={heroRightImg} alt="ReturnJi Products" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
