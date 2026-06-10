import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Bell, LayoutDashboard, MapPin, Truck, Layers } from 'lucide-react';
import './Features.css';

const featuresData = [
  {
    icon: <Shield size={24} />,
    title: "Private & Secure",
    description: "Protect owner information while enabling recovery."
  },
  {
    icon: <Bell size={24} />,
    title: "Instant Scan Alerts",
    description: "Get notified immediately when your item is found."
  },
  {
    icon: <LayoutDashboard size={24} />,
    title: "Item Dashboard",
    description: "Manage all registered belongings in one place."
  },
  {
    icon: <MapPin size={24} />,
    title: "Recovery Tracking",
    description: "Monitor return requests and recovery progress."
  },
  {
    icon: <Layers size={24} />,
    title: "Multiple Item Support",
    description: "Protect all your important belongings."
  },
  {
    icon: <Truck size={24} />,
    title: "Delivery Assistance",
    description: "Coordinate returns efficiently."
  }
];

const Features = () => {
  return (
    <section id="features" className="features section-padding">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Built for <span className="text-gradient">Privacy and Speed</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-description"
          >
            Every feature is designed to reunite you with your items quickly without compromising your security.
          </motion.p>
        </div>

        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="feature-card glass-card"
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
