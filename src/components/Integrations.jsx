import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, ShoppingBag, Store, CreditCard, DollarSign, Package, Truck } from 'lucide-react';
import './Integrations.css';

const integrations = [
  { name: 'Shopify', icon: <ShoppingCart size={32} />, color: '#95BF47' },
  { name: 'WooCommerce', icon: <Store size={32} />, color: '#96588A' },
  { name: 'Magento', icon: <ShoppingBag size={32} />, color: '#EE672F' },
  { name: 'Razorpay', icon: <CreditCard size={32} />, color: '#02042B' },
  { name: 'Stripe', icon: <DollarSign size={32} />, color: '#635BFF' },
  { name: 'Shiprocket', icon: <Package size={32} />, color: '#1B2C60' },
  { name: 'Delhivery', icon: <Truck size={32} />, color: '#E82A36' }
];

const Integrations = () => {
  return (
    <section className="integrations section-padding">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Works with your <span className="text-gradient">tech stack</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-description"
          >
            Connect ReturnJi to your favorite e-commerce platforms, payment gateways, and shipping providers in minutes.
          </motion.p>
        </div>

        <div className="integrations-grid">
          {integrations.map((integration, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * index }}
              className="integration-card glass-card"
            >
              <div className="integration-icon" style={{ color: integration.color }}>
                {integration.icon}
              </div>
              <span className="integration-name">{integration.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Integrations;
