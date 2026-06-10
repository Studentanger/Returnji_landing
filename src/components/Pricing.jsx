import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import './Pricing.css';

const plans = [
  {
    name: "Starter",
    price: "$49",
    description: "Perfect for emerging brands just getting started.",
    features: [
      "Up to 200 returns/month",
      "Standard return portal",
      "Email notifications",
      "Basic analytics",
      "Shopify integration"
    ],
    buttonText: "Start Free Trial",
    isPopular: false
  },
  {
    name: "Growth",
    price: "$149",
    description: "Everything you need to scale your reverse logistics.",
    features: [
      "Up to 1,000 returns/month",
      "Custom branded portal",
      "WhatsApp & SMS notifications",
      "Advanced AI categorization",
      "Exchange optimization",
      "All integrations"
    ],
    buttonText: "Start Free Trial",
    isPopular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for high-volume merchants.",
    features: [
      "Unlimited returns",
      "Headless API access",
      "Dedicated success manager",
      "Custom workflows",
      "SLA guarantee",
      "Multi-store support"
    ],
    buttonText: "Contact Sales",
    isPopular: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="pricing section-padding">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Simple, <span className="text-gradient">transparent pricing</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-description"
          >
            Start for free, then choose a plan that grows with your business. No hidden fees.
          </motion.p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className={`pricing-card glass-card ${plan.isPopular ? 'popular' : ''}`}
            >
              {plan.isPopular && <div className="popular-badge">Most Popular</div>}
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                <span className="amount">{plan.price}</span>
                {plan.price !== "Custom" && <span className="period">/mo</span>}
              </div>
              <p className="plan-description">{plan.description}</p>
              
              <button className={`btn ${plan.isPopular ? 'btn-primary' : 'btn-secondary'} pricing-btn`}>
                {plan.buttonText}
              </button>
              
              <div className="plan-features">
                {plan.features.map((feature, i) => (
                  <div key={i} className="feature-item">
                    <Check size={18} className="text-primary" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
