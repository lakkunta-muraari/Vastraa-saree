import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { MandalaMotif } from './HeritageMotifs';
import './Footer.css';

const instagramGallery = [
  { id: 1, image: '/images/saree-product-1.png' },
  { id: 2, image: '/images/saree-product-2.png' },
  { id: 3, image: '/images/saree-product-3.png' },
  { id: 4, image: '/images/saree-product-4.png' },
  { id: 5, image: '/images/saree-5.jpg' },
  { id: 6, image: '/images/saree-6.jpg' },
];

const Footer = () => {
  return (
    <footer className="luxury-footer">
      {/* Background motif for luxury texture */}
      <MandalaMotif size={280} className="footer-bg-mandala" style={{ left: '-5%', bottom: '-5%', color: 'rgba(200, 168, 107, 0.04)', opacity: 0.8 }} />

      {/* Instagram Gallery Row */}
      <div className="footer-instagram-section">
        <div className="instagram-header">
          <span className="inst-eyebrow">Atelier Lifestyle</span>
          <h3>Tales of the Weave on Instagram</h3>
          <a href="https://instagram.com/manikyadrapes.heritage" target="_blank" rel="noopener noreferrer" className="inst-handle">@manikyadrapes.heritage</a>
        </div>
        <div className="instagram-grid-row">
          {instagramGallery.map((item) => (
            <a key={item.id} href="https://instagram.com/manikyadrapes.heritage" target="_blank" rel="noopener noreferrer" className="instagram-item">
              <img src={item.image} alt={`MANIKYA DRAPES Saree collection ${item.id}`} loading="lazy" />
              <div className="instagram-hover-overlay">
                <FiInstagram />
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="footer-main-content">
        <div className="container">
          <div className="footer-columns-grid">
            
            {/* Column 1: Brand & Atelier Pitch */}
            <div className="footer-column-brand">
              <div className="footer-logo-brand">
                <span className="logo-text gold-shimmer">MANIKYA DRAPES</span>
              </div>
              <p className="footer-brand-desc">
                The Heritage of Indian Masterpieces. Woven slowly by master weavers to preserve century-old artistic lineages in pure silk and precious zari threads.
              </p>
              <div className="footer-social-row">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Instagram"><FiInstagram /></a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Facebook"><FiFacebook /></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Twitter"><FiTwitter /></a>
              </div>
            </div>

            {/* Column 2: Collections */}
            <div className="footer-column-links">
              <h4>Collections</h4>
              <div className="footer-gold-line" />
              <ul>
                <li><Link to="/shop/banarasi">Banarasi Handloom</Link></li>
                <li><Link to="/shop/kanjeevaram">Kanjeevaram Silk</Link></li>
                <li><Link to="/shop/paithani">Paithani Heritage</Link></li>
                <li><Link to="/shop/tussar">Tussar & Ikat Weaves</Link></li>
                <li><Link to="/shop">View Atelier Catalog</Link></li>
              </ul>
            </div>

            {/* Column 3: Atelier Care */}
            <div className="footer-column-links">
              <h4>Atelier Care</h4>
              <div className="footer-gold-line" />
              <ul>
                <li><Link to="/about">Bespoke Concierge</Link></li>
                <li><Link to="/about">Heritage Care Guide</Link></li>
                <li><Link to="/contact">Secure Insured Shipping</Link></li>
                <li><Link to="/contact">Returns & Exchanges</Link></li>
                <li><Link to="/about">Artisan Welfare Fund</Link></li>
              </ul>
            </div>

            {/* Column 4: Contact & Concierge Registry */}
            <div className="footer-column-contact">
              <h4>The Atelier</h4>
              <div className="footer-gold-line" />
              <ul className="footer-contact-info">
                <li>
                  <FiMail className="contact-icon" />
                  <span>concierge@manikyadrapes.in</span>
                </li>
                <li>
                  <FiPhone className="contact-icon" />
                  <span>+91 98765 43210</span>
                </li>
                <li>
                  <FiMapPin className="contact-icon" />
                  <span>Atelier Chambers, Hyderabad, India</span>
                </li>
              </ul>
              
              {/* Mini Newsletter inside Footer */}
              <div className="footer-newsletter-mini">
                <p>Register for private previews</p>
                <form className="mini-form" onSubmit={(e) => e.preventDefault()}>
                  <input type="email" placeholder="Your email address" required />
                  <button type="submit" aria-label="Subscribe"><FiArrowRight /></button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer Bottom copyright bar */}
      <div className="footer-bottom-bar">
        <div className="container">
          <div className="bottom-bar-flex">
            <p>© 2026 Manikya Drapes Heritage. All rights reserved.</p>
            <div className="bottom-bar-links">
              <a href="#privacy">Privacy Policy</a>
              <span className="dot-sep">•</span>
              <a href="#terms">Terms & Conditions</a>
              <span className="dot-sep">•</span>
              <a href="#security">Security</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
