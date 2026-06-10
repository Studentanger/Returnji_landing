import React from 'react';
import { motion } from 'framer-motion';
import './Benefits.css';

const stats = [
  { value: "70%", label: "Faster Return Processing", suffix: "" },
  { value: "45%", label: "Increase in Exchange Conversions", suffix: "" },
  { value: "60%", label: "Reduction in Support Tickets", suffix: "" },
  { value: "99.9", label: "Platform Reliability", suffix: "%" }
];

const Benefits = () => {
  return (
    <section className="benefits section-padding">
      <div className="container">
        <div className="benefits-grid">
          <div className="benefits-content">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Real results for <br/>
              <span className="text-gradient">growing brands</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="section-description"
            >
              ReturnJi doesn't just manage your returns; it actively works to recover revenue and improve your operational efficiency.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <button className="btn btn-secondary mt-4">Read Case Studies</button>
            </motion.div>
          </div>
          
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="stat-card-large glass-card"
              >
                <div className="stat-number">
                  {stat.value}<span className="stat-suffix">{stat.suffix}</span>
                </div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
