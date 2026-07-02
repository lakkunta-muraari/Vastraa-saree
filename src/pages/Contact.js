import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiClock } from 'react-icons/fi';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>Get in Touch</h1>
            <p>We'd love to hear from you</p>
          </motion.div>
        </div>
      </div>

      <div className="container">
        <div className="contact-layout">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2>Contact Information</h2>
            <p>Reach out to us for any queries, bulk orders, or custom designs.</p>
            
            <div className="info-items">
              <div className="info-item">
                <FiMapPin />
                <div>
                  <span>Address</span>
                  <p>123 Silk Road, Banjara Hills, Hyderabad, Telangana 500034</p>
                </div>
              </div>
              <div className="info-item">
                <FiPhone />
                <div>
                  <span>Phone</span>
                  <p>+91 98765 43210</p>
                </div>
              </div>
              <div className="info-item">
                <FiMail />
                <div>
                  <span>Email</span>
                  <p>support@manikyadrapes.in</p>
                </div>
              </div>
              <div className="info-item">
                <FiClock />
                <div>
                  <span>Working Hours</span>
                  <p>Mon - Sat: 10:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2>Send us a Message</h2>
            {submitted ? (
              <div className="form-success">
                <h3>Thank you!</h3>
                <p>We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows="5" required />
                </div>
                <button type="submit" className="btn btn-primary">
                  <FiSend /> Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
