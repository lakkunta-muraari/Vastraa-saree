import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiUser, FiHeart, FiShoppingBag, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    {
      name: 'Shop By Occasions',
      path: '/shop',
      dropdown: [
        { name: 'Wedding Collection', path: '/shop/wedding' },
        { name: 'Festive Collection', path: '/shop/festivals' },
        { name: 'Party Wear Collection', path: '/shop/party' },
        { name: 'Traditional Collection', path: '/shop/bridal' },
        { name: 'Everyday Elegance', path: '/shop/casual' },
      ]
    },
    {
      name: 'Shop By Fabric',
      path: '/shop',
      dropdown: [
        { name: 'Banarasi Silk', path: '/shop/banarasi' },
        { name: 'Kanjeevaram Silk', path: '/shop/kanjeevaram' },
        { name: 'Paithani Heritage', path: '/shop/paithani' },
        { name: 'Tussar & Ikat Weaves', path: '/shop/tussar' },
      ]
    },
    { name: 'Collections', path: '/shop' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="navbar-top-bar">
        <div className="top-bar-item left-item">
          FREE SHIPPING PAN INDIA | COD AVAILABLE
        </div>
        <div className="top-bar-item center-item">
          <span className="star-icon">✦</span> Handwoven Heritage. Timeless Elegance. <span className="star-icon">✦</span>
        </div>
        <div className="top-bar-item right-item">
          SIGN UP & GET 10% OFF
        </div>
      </div>

      <motion.nav
        className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${isHome && !isScrolled ? 'navbar-transparent' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo" id="nav-logo">
            <div className="logo-emblem">
              <svg viewBox="0 0 100 100" fill="currentColor">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3"/>
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
                  <line
                    key={angle}
                    x1="50"
                    y1="50"
                    x2={50 + 38 * Math.cos(angle * Math.PI / 180)}
                    y2={50 + 38 * Math.sin(angle * Math.PI / 180)}
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                ))}
                <circle cx="50" cy="50" r="10" fill="currentColor"/>
              </svg>
            </div>
            <div className="logo-text-group">
              <span className="logo-title">MANIKYA DRAPES</span>
              <span className="logo-subtitle">WOVEN WITH HERITAGE</span>
            </div>
          </Link>

          {/* Centered Navigation */}
          <div className="nav-links desktop-only">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="nav-item"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link to={link.path} className="nav-link" id={`nav-${link.name.toLowerCase().replace(/\s/g, '-')}`}>
                  <span className="nav-link-text">{link.name}</span>
                  {link.dropdown && <FiChevronDown className="dropdown-icon" />}
                </Link>

                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.name && (
                    <motion.div
                      className="dropdown-menu"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="dropdown-item"
                          id={`dropdown-${item.name.toLowerCase().replace(/\s/g, '-')}`}
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Icons & Static Search */}
          <div className="nav-icons">
            {/* Search Input Box */}
            <form onSubmit={handleSearch} className="nav-search-static desktop-only">
              <input
                type="text"
                placeholder="Search for sarees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input-static"
              />
              <button type="submit" className="search-btn-static" aria-label="Search">
                <FiSearch />
              </button>
            </form>

            {user ? (
              <Link to="/profile" className="icon-btn" id="nav-account" aria-label="Account">
                <FiUser />
              </Link>
            ) : (
              <Link to="/login" className="icon-btn" id="nav-login" aria-label="Login">
                <FiUser />
              </Link>
            )}

            <Link to="/wishlist" className="icon-btn" id="nav-wishlist" aria-label="Wishlist">
              <FiHeart />
            </Link>

            <Link to="/cart" className="icon-btn cart-icon" id="nav-cart" aria-label="Cart">
              <FiShoppingBag />
              {cartCount > 0 && (
                <motion.span
                  className="cart-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={cartCount}
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            <button
              className="icon-btn mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              id="nav-mobile-toggle"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="mobile-menu-inner">
                {/* Search Bar for Mobile */}
                <form onSubmit={handleSearch} className="mobile-search-form">
                  <input
                    type="text"
                    placeholder="Search sarees..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="mobile-search-input"
                  />
                  <button type="submit" className="mobile-search-btn"><FiSearch /></button>
                </form>

                {navLinks.map((link) => (
                  <div key={link.name} className="mobile-nav-group">
                    <Link
                      to={link.path}
                      className="mobile-nav-link"
                      onClick={() => !link.dropdown && setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                    {link.dropdown && (
                      <div className="mobile-dropdown">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            className="mobile-dropdown-item"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer for non-transparent navbar */}
      {(!isHome || isScrolled) && <div className="navbar-spacer" />}
    </>
  );
};

export default Navbar;
