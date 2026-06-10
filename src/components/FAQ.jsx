import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    question: "How does ReturnJi work?",
    answer: "Simply attach a ReturnJi QR tag to your item and register it via our web platform. If the item gets lost, anyone who finds it can scan the QR code to contact you securely through our proxy system without revealing your phone number."
  },
  {
    question: "Is my information public?",
    answer: "Absolutely not. ReturnJi uses a privacy-first proxy system. When a finder scans your tag, they use our platform to send you a message or call you. Your actual phone number, email, and identity remain completely hidden."
  },
  {
    question: "What happens when someone scans my QR?",
    answer: "You receive an instant alert (via email and SMS) with the approximate location (if the finder allows it). The finder is presented with a secure interface to message you or arrange a return."
  },
  {
    question: "Can I manage multiple items?",
    answer: "Yes! You can register and manage an unlimited number of QR tags from your ReturnJi dashboard. Perfect for families or businesses managing multiple assets."
  },
  {
    question: "Do I need an app?",
    answer: "No app is required for you or the finder. ReturnJi works seamlessly through any smartphone's native camera and standard web browser."
  },
  {
    question: "How do I activate my QR tag?",
    answer: "Just open your smartphone camera, scan the unactivated QR tag, and follow the simple on-screen instructions to link it to your account."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq section-padding">
      <div className="container">
        <div className="section-header">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h2>
          <p className="section-description">Everything you need to know about protecting your belongings.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`faq-item glass-card ${openIndex === index ? 'open' : ''}`}
            >
              <button className="faq-question" onClick={() => toggleFaq(index)}>
                {faq.question}
                <ChevronDown className="faq-icon" size={20} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="faq-answer-wrapper"
                  >
                    <div className="faq-answer">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
