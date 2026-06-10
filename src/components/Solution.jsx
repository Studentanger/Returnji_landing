import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, Smartphone, Smile } from 'lucide-react';
import './Solution.css';

const Solution = () => {
  return (
    <section className="solution section-padding">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            One Scan Can <span className="text-gradient">Reconnect People</span> With Their Belongings
          </motion.h2>
        </div>

        <div className="solution-flow">
          <motion.div className="flow-step" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="step-icon glass-card"><QrCode size={32} className="text-primary" /></div>
            <h3>Step 1: Attach</h3>
            <p>Attach your ReturnJi QR tag to any item you want to protect.</p>
          </motion.div>
          
          <div className="flow-arrow"></div>
          
          <motion.div className="flow-step" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <div className="step-icon glass-card"><Smartphone size={32} className="text-primary" /></div>
            <h3>Step 2: Activate</h3>
            <p>Scan the tag and register your ownership securely in seconds.</p>
          </motion.div>

          <div className="flow-arrow"></div>

          <motion.div className="flow-step" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <div className="step-icon glass-card"><Smile size={32} className="text-primary" /></div>
            <h3>Step 3: Recover</h3>
            <p>If lost, a finder scans the QR. ReturnJi securely connects them with you.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
