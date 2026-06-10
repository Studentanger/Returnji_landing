import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, QrCode, UserPlus, MapPin, Search, Bell, Handshake } from 'lucide-react';
import './HowItWorks.css';

const timelineSteps = [
  { icon: <ShoppingCart />, title: "Purchase", desc: "Purchase a ReturnJi QR product." },
  { icon: <QrCode />, title: "Claim", desc: "Scan and claim ownership." },
  { icon: <UserPlus />, title: "Attach", desc: "Attach it to your item." },
  { icon: <MapPin />, title: "Lost", desc: "Someone finds the item." },
  { icon: <Search />, title: "Scan", desc: "They scan the QR." },
  { icon: <Bell />, title: "Notify", desc: "You receive an instant notification." },
  { icon: <Handshake />, title: "Recover", desc: "ReturnJi helps coordinate recovery." },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="timeline-section section-padding">
      <div className="container">
        <div className="section-header">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            How ReturnJi <span className="text-gradient">Works</span>
          </motion.h2>
          <p className="section-description">A simple, secure process to get your belongings back.</p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {timelineSteps.map((step, index) => (
            <motion.div 
              key={index} 
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="timeline-dot">
                {step.icon}
              </div>
              <div className="timeline-content glass-card">
                <span className="step-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
