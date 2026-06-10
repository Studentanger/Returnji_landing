import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import './Problem.css';

const scenarios = [
  "Forgotten water bottles in classrooms",
  "Lost backpacks on campus",
  "Misplaced keys",
  "Missing luggage while travelling",
  "Wallets left behind",
  "Office equipment that never returns"
];

const Problem = () => {
  return (
    <section className="problem section-padding">
      <div className="container">
        <div className="problem-content">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="problem-text"
          >
            <h2>Lost Items Are <span className="text-primary">More Common Than You Think</span></h2>
            <div className="problem-statement glass-card">
              <AlertCircle size={24} className="text-primary" />
              <p>Most lost belongings never return because there is no simple way for a finder to identify or contact the owner.</p>
            </div>
          </motion.div>
          
          <div className="scenarios-grid">
            {scenarios.map((scenario, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="scenario-card"
              >
                {scenario}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
