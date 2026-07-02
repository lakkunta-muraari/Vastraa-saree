import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiGlobe, FiHeart } from 'react-icons/fi';
import './About.css';

const stats = [
  { icon: FiAward, number: '15+', label: 'Years of Excellence' },
  { icon: FiUsers, number: '50K+', label: 'Happy Customers' },
  { icon: FiGlobe, number: '25+', label: 'States Covered' },
  { icon: FiHeart, number: '100%', label: 'Authentic Products' },
];

const team = [
  { name: 'Radhika Sharma', role: 'Founder & Creative Director', image: '/images/saree-1.jpg' },
  { name: 'Vikram Reddy', role: 'Head of Operations', image: '/images/saree-2.jpg' },
  { name: 'Lakshmi Devi', role: 'Master Weaver Coordinator', image: '/images/saree-3.jpg' },
];

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero" style={{ backgroundImage: 'linear-gradient(rgba(26, 26, 26, 0.7), rgba(26, 26, 26, 0.7)), url(/images/hero-banner.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="about-hero-overlay" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Our Story</h1>
            <p>Preserving the art of Indian weaving for generations</p>
          </motion.div>
        </div>
      </div>

      <div className="container">
        <section className="about-intro section">
          <div className="about-grid">
            <motion.div
              className="about-image"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src="/images/about-weaving.jpg" alt="Weaving tradition" />
            </motion.div>
            <motion.div
              className="about-text"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2>Weaving Dreams Since 2010</h2>
              <div className="luxury-divider">
                <span className="luxury-divider-icon">✦</span>
              </div>
              <p>
                Manikya Drapes was born from a deep love for Indian textiles and a desire to 
                bring authentic handwoven sarees to every home. What started as a small 
                family venture in Hyderabad has grown into a trusted name in luxury 
                Indian wear.
              </p>
              <p>
                We work directly with master weavers from Varanasi, Kanchipuram, 
                Paithan, and Pochampally, ensuring fair wages and preserving ancient 
                weaving techniques that have been passed down through generations.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <stat.icon className="stat-icon" />
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="values-section section">
          <div className="section-header">
            <h2 className="section-title">Our Values</h2>
            <div className="luxury-divider">
              <span className="luxury-divider-icon">✦</span>
            </div>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <h3>Authenticity</h3>
              <p>Every saree is sourced directly from weavers, guaranteeing genuine craftsmanship and quality.</p>
            </div>
            <div className="value-card">
              <h3>Sustainability</h3>
              <p>We promote eco-friendly practices and support sustainable livelihoods for artisan communities.</p>
            </div>
            <div className="value-card">
              <h3>Heritage</h3>
              <p>We are committed to preserving India's rich textile heritage for future generations.</p>
            </div>
          </div>
        </section>

        <section className="team-section section">
          <div className="section-header">
            <h2 className="section-title">Our Team</h2>
            <div className="luxury-divider">
              <span className="luxury-divider-icon">✦</span>
            </div>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="team-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <span>{member.role}</span>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
