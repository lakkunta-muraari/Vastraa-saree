import React, { useState, useEffect } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ onComplete }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
    }, 2200);

    const completeTimer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className={`loading-screen ${fadeOut ? 'fade-out' : ''}`}>
      {/* Decorative corner motifs */}
      <div className="loading-motif loading-motif-tl">
        <svg viewBox="0 0 80 80" fill="none">
          <path d="M0 80C0 35.8 35.8 0 80 0" stroke="currentColor" strokeWidth="1" />
          <path d="M0 60C0 26.9 26.9 0 60 0" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="loading-motif loading-motif-br">
        <svg viewBox="0 0 80 80" fill="none">
          <path d="M80 0C80 44.2 44.2 80 0 80" stroke="currentColor" strokeWidth="1" />
          <path d="M80 20C80 53.1 53.1 80 20 80" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Main logo animation */}
      <div className="loading-content">
        {/* Animated gold thread circle */}
        <div className="loading-thread-circle">
          <svg viewBox="0 0 120 120" className="thread-svg">
            <circle 
              cx="60" cy="60" r="55" 
              fill="none" 
              stroke="url(#goldGrad)" 
              strokeWidth="0.8"
              className="thread-circle-path"
            />
            <circle 
              cx="60" cy="60" r="48" 
              fill="none" 
              stroke="url(#goldGrad)" 
              strokeWidth="0.5"
              className="thread-circle-path-inner"
            />
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C8A86B" />
                <stop offset="50%" stopColor="#D4C09A" />
                <stop offset="100%" stopColor="#A6874E" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Brand name */}
        <h1 className="loading-brand">
          {'MANIKYA DRAPES'.split('').map((letter, i) => (
            <span 
              key={i} 
              className="loading-letter"
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            >
              {letter}
            </span>
          ))}
        </h1>
        
        {/* Tagline */}
        <p className="loading-tagline">Luxury Handwoven Sarees</p>

        {/* Gold thread line */}
        <div className="loading-thread-line">
          <svg viewBox="0 0 200 2" className="thread-line-svg">
            <line 
              x1="0" y1="1" x2="200" y2="1" 
              stroke="#C8A86B" 
              strokeWidth="1"
              className="thread-line-path"
            />
          </svg>
        </div>
      </div>

      {/* Floating particles */}
      <div className="loading-particles">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i} 
            className="loading-particle"
            style={{
              left: `${15 + Math.random() * 70}%`,
              top: `${15 + Math.random() * 70}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default LoadingScreen;
