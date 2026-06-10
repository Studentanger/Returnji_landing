import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './FinalCTA.css';

const FinalCTA = () => {
  return (
    <section className="final-cta section-padding">
      <div className="cta-particles">
        {/* Subtle animated particles via CSS */}
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 10 + 10}s`
          }}></div>
        ))}
      </div>
      
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="cta-content"
        >
          <h2>Never Let A Lost Item Become A <br/> Permanent Loss</h2>
          <p>Join the growing community using ReturnJi to protect the belongings they care about most.</p>
          
          <div className="cta-buttons">
            <button className="btn btn-secondary btn-large">
              Protect My Belongings <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
