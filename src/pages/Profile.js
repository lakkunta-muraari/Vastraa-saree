import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiShoppingBag, FiHeart, FiLogOut, FiMapPin, FiEdit } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { icon: FiShoppingBag, label: 'My Orders', path: '#' },
    { icon: FiHeart, label: 'Wishlist', path: '/wishlist' },
    { icon: FiMapPin, label: 'Addresses', path: '#' },
    { icon: FiEdit, label: 'Edit Profile', path: '#' },
  ];

  return (
    <div className="profile-page">
      <div className="container">
        <motion.div 
          className="profile-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="profile-header">
            <div className="profile-avatar">
              {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="profile-info">
              <h2>{user.displayName || 'User'}</h2>
              <p>{user.email}</p>
            </div>
          </div>

          <div className="profile-menu">
            {menuItems.map((item) => (
              <button 
                key={item.label}
                className="profile-menu-item"
                onClick={() => item.path !== '#' && navigate(item.path)}
              >
                <item.icon />
                <span>{item.label}</span>
              </button>
            ))}
            <button className="profile-menu-item logout" onClick={handleLogout}>
              <FiLogOut />
              <span>Logout</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
