import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, Search, CheckCircle, Bell } from 'lucide-react';
import './DashboardShowcase.css';

const DashboardShowcase = () => {
  return (
    <section className="dashboard-showcase section-padding">
      <div className="showcase-bg-element"></div>
      <div className="container">
        <div className="section-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Your Entire Inventory, <span className="text-gradient">One Dashboard</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-description"
          >
            Manage all your registered belongings and track recovery requests in real time.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="large-dashboard-mockup glass-card"
        >
          <div className="dashboard-sidebar">
            <div className="sidebar-logo">
              <div className="logo-icon-small"></div>
              <span>ReturnJi Dashboard</span>
            </div>
            <div className="sidebar-nav">
              <div className="nav-item active">Overview</div>
              <div className="nav-item">My Items</div>
              <div className="nav-item">Recovery Requests</div>
              <div className="nav-item">Settings</div>
            </div>
          </div>
          
          <div className="dashboard-main">
            <div className="main-header">
              <h3>Overview</h3>
              <div className="date-picker">All Time</div>
            </div>
            
            <div className="metrics-grid">
              <div className="metric-box">
                <div className="metric-header">
                  <span className="metric-title">Registered Items</span>
                  <div className="metric-icon primary"><QrCode size={16} /></div>
                </div>
                <div className="metric-value">12</div>
              </div>
              
              <div className="metric-box">
                <div className="metric-header">
                  <span className="metric-title">QR Activations</span>
                  <div className="metric-icon green"><CheckCircle size={16} /></div>
                </div>
                <div className="metric-value">12</div>
              </div>
              
              <div className="metric-box">
                <div className="metric-header">
                  <span className="metric-title">Recent Scans</span>
                  <div className="metric-icon orange"><Search size={16} /></div>
                </div>
                <div className="metric-value">2</div>
              </div>
              
              <div className="metric-box">
                <div className="metric-header">
                  <span className="metric-title">Recovery Requests</span>
                  <div className="metric-icon red"><Bell size={16} /></div>
                </div>
                <div className="metric-value">1</div>
              </div>
            </div>
            
            <div className="recent-activity">
              <h4>Recent Activity</h4>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon warning"><Search size={14} /></div>
                  <div className="activity-details">
                    <span className="activity-title">Backpack Scanned</span>
                    <span className="activity-time">Today, 2:45 PM • MG Road, Bangalore</span>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon success"><CheckCircle size={14} /></div>
                  <div className="activity-details">
                    <span className="activity-title">Successful Return: Water Bottle</span>
                    <span className="activity-time">Yesterday, 10:30 AM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardShowcase;
