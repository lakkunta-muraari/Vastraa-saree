import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiTrash2, FiArrowRight } from 'react-icons/fi';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <motion.div 
            className="empty-wishlist"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="empty-wishlist-icon">
              <FiHeart />
            </div>
            <h2>Your Wishlist is Empty</h2>
            <p>Save your favorite sarees for later</p>
            <Link to="/shop" className="btn btn-primary">
              Explore Collection <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <div className="container">
          <h1>My Wishlist</h1>
          <p>{wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved</p>
        </div>
      </div>

      <div className="container">
        <div className="wishlist-grid">
          {wishlistItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="wishlist-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="wishlist-image" onClick={() => navigate(`/product/${item.id}`)}>
                <img src={item.image} alt={item.name} />
                <button 
                  className="remove-wishlist-btn"
                  onClick={(e) => { e.stopPropagation(); removeFromWishlist(item.id); }}
                >
                  <FiTrash2 />
                </button>
              </div>
              <div className="wishlist-info">
                <h3 onClick={() => navigate(`/product/${item.id}`)}>{item.name}</h3>
                <span className="wishlist-fabric">{item.fabric}</span>
                <div className="wishlist-price">
                  <span>₹{item.price.toLocaleString('en-IN')}</span>
                  {item.originalPrice && (
                    <span className="original">₹{item.originalPrice.toLocaleString('en-IN')}</span>
                  )}
                </div>
                <button 
                  className="btn btn-primary add-cart-btn"
                  onClick={() => addToCart(item)}
                >
                  <FiShoppingCart /> Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
