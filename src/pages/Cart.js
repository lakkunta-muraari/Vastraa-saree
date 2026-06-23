import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowRight, FiTruck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const shippingCost = cartTotal > 5000 ? 0 : 150;
  const totalAmount = cartTotal + shippingCost;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <motion.div 
            className="empty-cart"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="empty-cart-icon">
              <FiShoppingBag />
            </div>
            <h2>Your Cart is Empty</h2>
            <p>Discover our exquisite collection of handwoven sarees</p>
            <Link to="/shop" className="btn btn-primary">
              Continue Shopping <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div className="container">
          <h1>Shopping Cart</h1>
          <p>{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart</p>
        </div>
      </div>

      <div className="container cart-container">
        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items-section">
            <div className="cart-items-header">
              <span>Product</span>
              <span>Quantity</span>
              <span>Total</span>
            </div>

            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="cart-item"
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="cart-item-product">
                    <div className="cart-item-image" onClick={() => navigate(`/product/${item.id}`)}>
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-info">
                      <h3 onClick={() => navigate(`/product/${item.id}`)}>{item.name}</h3>
                      <span className="cart-item-fabric">{item.fabric}</span>
                      <span className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <div className="cart-item-quantity">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <FiMinus />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <FiPlus />
                    </button>
                  </div>

                  <div className="cart-item-total">
                    <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="cart-actions">
              <Link to="/shop" className="btn btn-secondary">
                Continue Shopping
              </Link>
              <button className="btn btn-secondary clear-btn" onClick={clearCart}>
                <FiTrash2 /> Clear Cart
              </button>
            </div>
          </div>

          {/* Cart Summary */}
          <motion.div 
            className="cart-summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className={shippingCost === 0 ? 'free-shipping' : ''}>
                {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
              </span>
            </div>

            <div className="summary-row discount-row">
              <span>Discount</span>
              <span>-₹0</span>
            </div>

            <div className="summary-divider" />

            <div className="summary-row total-row">
              <span>Total</span>
              <span>₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>

            {shippingCost > 0 && (
              <div className="shipping-note">
                <FiTruck />
                <span>Add ₹{(5000 - cartTotal).toLocaleString('en-IN')} more for free shipping!</span>
              </div>
            )}

            <button 
              className="btn btn-primary checkout-btn"
              onClick={() => {
                if (user) {
                  navigate('/checkout');
                } else {
                  navigate('/login', { state: { from: '/checkout' } });
                }
              }}
            >
              Proceed to Checkout <FiArrowRight />
            </button>

            <div className="payment-icons">
              <span>We accept:</span>
              <div className="payment-methods">
                <span className="payment-method">UPI</span>
                <span className="payment-method">Cards</span>
                <span className="payment-method">COD</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
