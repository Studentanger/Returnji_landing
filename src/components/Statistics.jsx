import React from 'react';
import { motion } from 'framer-motion';
import './Statistics.css';

const stats = [
  { value: "50,000+", label: "QR Tags Registered" },
  { value: "10,000+", label: "Items Recovered" },
  { value: "99%", label: "Privacy Rating" },
  { value: "< 2 mins", label: "Average Scan Alert Time" }
];

const Statistics = () => {
  return (
    <section className="statistics section-padding">
      <div className="container">
        <div className="stats-container glass-card">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="stat-item"
            >
              <div className="stat-value text-gradient">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
