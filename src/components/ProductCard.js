import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductCard.css';

const ProductCard = ({ product, index = 0, variant = 'default' }) => {
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <motion.div
      className={`luxury-product-card ${variant}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      id={`product-card-${product.id}`}
    >
      <Link to={`/product/${product.id}`} className="product-card-link">
        {/* Image Container */}
        <div className="product-image-container">
          <div className="product-image-inner">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
              loading="lazy"
            />
          </div>

          {/* Gold border reveal on hover */}
          <div className="product-gold-border" />

          {/* Wishlist button */}
          <motion.button
            className={`product-wishlist-btn ${inWishlist ? 'active' : ''}`}
            onClick={handleWishlist}
            whileTap={{ scale: 0.85 }}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <FiHeart className={inWishlist ? 'filled' : ''} />
          </motion.button>

          {/* Quick view overlay */}
          <div className="product-quick-view" onClick={handleAddToCart}>
            <FiEye />
            <span>Quick View</span>
          </div>

          {/* Badge */}
          {product.badge && (
            <div className={`product-badge ${product.badgeType || 'default'}`}>
              {product.badge}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="product-info">
          {product.fabric && (
            <span className="product-craft">{product.fabric}</span>
          )}
          <h3 className="product-name">{product.name}</h3>
          <div className="product-price-row">
            <span className="product-price">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="product-original-price">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
