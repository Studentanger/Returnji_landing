import React from 'react';
import { motion } from 'framer-motion';
import { Sticker, Key, Briefcase } from 'lucide-react';
import './Products.css';

const products = [
  {
    image: "/src/assets/qr-stickers-new.jpg",
    title: "QR Stickers",
    description: "Durable, waterproof stickers perfect for electronics and everyday carry items.",
    uses: ["Laptops", "Bottles", "Books", "Gadgets", "Wallets"]
  },
  {
    image: "/src/assets/qr-stickers.jpg",
    title: "QR Keychains",
    description: "Premium metal keychains to keep your most important access items secure.",
    uses: ["House Keys", "Vehicle Keys", "Backpacks", "Accessories"]
  }
];

const Products = () => {
  return (
    <section id="products" className="products section-padding">
      <div className="container">
        <div className="section-header">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            A ReturnJi For <span className="text-gradient">Everything You Own</span>
          </motion.h2>
          <p className="section-description">Choose the right form factor to protect any belonging.</p>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="product-card glass-card"
            >
              <div className="product-image-wrapper">
                <img src={product.image} alt={product.title} />
              </div>
              <h3>{product.title}</h3>
              <p className="product-desc">{product.description}</p>
              <ul className="product-uses">
                {product.uses.map((use, i) => (
                  <li key={i}>{use}</li>
                ))}
              </ul>
              <button className="btn btn-secondary mt-auto">View Product</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
