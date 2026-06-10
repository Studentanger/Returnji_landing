import React from 'react';
import { motion } from 'framer-motion';
import { Star, GraduationCap, Plane, Building2, Heart } from 'lucide-react';
import './SocialProof.css';

const testimonials = [
  {
    quote: "My lost backpack was returned within hours after someone scanned my ReturnJi tag. I had my entire thesis on that laptop. Lifesaver!",
    author: "Rahul M.",
    role: "Student",
    avatar: "RM",
    icon: <GraduationCap size={16} />
  },
  {
    quote: "Left my camera bag in a cab in Mumbai. The driver scanned the tag, and the proxy system let us communicate without sharing my number. Got it back the same day.",
    author: "Sneha K.",
    role: "Travel Photographer",
    avatar: "SK",
    icon: <Plane size={16} />
  },
  {
    quote: "We issued ReturnJi tags to all our employees for their office laptops. It's incredibly reassuring to have a centralized dashboard for company assets.",
    author: "Vikram D.",
    role: "IT Director",
    avatar: "VD",
    icon: <Building2 size={16} />
  }
];

const SocialProof = () => {
  return (
    <section id="testimonials" className="social-proof section-padding">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Built For <span className="text-gradient">Everyday Life</span>
          </motion.h2>
          <p className="section-description">Join students, travelers, and professionals who trust ReturnJi.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="testimonial-card glass-card"
            >
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <p className="quote">"{testimonial.quote}"</p>
              <div className="author-info">
                <div className="avatar bg-primary text-white">{testimonial.avatar}</div>
                <div>
                  <div className="author-name">{testimonial.author}</div>
                  <div className="author-role">
                    <span className="role-icon">{testimonial.icon}</span>
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
