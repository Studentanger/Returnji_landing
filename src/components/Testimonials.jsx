import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    quote: "ReturnJi has completely transformed our reverse logistics. We've seen a 45% increase in exchanges instead of pure refunds, and our support ticket volume dropped overnight.",
    author: "Sarah Jenkins",
    role: "Operations Director",
    company: "Lumina Apparel",
    avatar: "SJ"
  },
  {
    quote: "The AI categorization feature is incredibly accurate. It automatically routes damaged goods and processes clean returns instantly. It paid for itself in the first week.",
    author: "Marcus Chen",
    role: "Founder",
    company: "TechGear",
    avatar: "MC"
  },
  {
    quote: "Our customer satisfaction score for returns went from 3.2 to 4.9. The automated WhatsApp updates keep customers happy and reduce 'where is my refund' questions.",
    author: "Elena Rodriguez",
    role: "Head of Customer Experience",
    company: "Glow Beauty",
    avatar: "ER"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials section-padding">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Loved by <span className="text-gradient">merchants</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-description"
          >
            See how modern e-commerce brands are using ReturnJi to turn returns into a competitive advantage.
          </motion.p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 * index }}
              className="testimonial-card glass-card"
            >
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <p className="quote">"{testimonial.quote}"</p>
              <div className="author-info">
                <div className="avatar">{testimonial.avatar}</div>
                <div>
                  <div className="author-name">{testimonial.author}</div>
                  <div className="author-role">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
