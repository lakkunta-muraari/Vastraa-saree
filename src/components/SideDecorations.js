import React from 'react';
import './SideDecorations.css';

const SideDecorations = () => {
  return (
    <div className="side-decorations-container">
      {/* Left Floral Vine */}
      <div className="floral-decor-left">
        <svg viewBox="0 0 100 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Stem/Vine */}
          <path d="M-10,0 C20,100 -20,200 10,300 C30,400 -10,500 5,600 C20,700 -20,800 -10,900" stroke="var(--accent-gold)" strokeWidth="0.8" strokeOpacity="0.22" />
          
          {/* Floral group 1 (Lotus and leaves) */}
          <g transform="translate(15, 150) rotate(-15) scale(0.65)">
            {/* Center petal */}
            <path d="M0 -30 C-10 -10 -5 10 0 30 C5 10 10 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.9" strokeOpacity="0.25" />
            {/* Left petals */}
            <path d="M0 -30 C-25 -20 -20 15 0 30 C-10 15 -15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
            <path d="M0 -30 C-35 -5 -30 20 0 30 C-20 20 -20 0 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.18" />
            {/* Right petals */}
            <path d="M0 -30 C25 -20 20 15 0 30 C10 15 15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
            <path d="M0 -30 C35 -5 30 20 0 30 C20 20 20 0 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.18" />
            {/* Lotus Base */}
            <path d="M-15 15 C-5 25 5 25 15 15 C8 22 -8 22 -15 15Z" fill="var(--accent-gold)" fillOpacity="0.1" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
          </g>

          {/* Leaf 1 */}
          <path d="M5,170 C40,160 50,190 10,210 C25,195 25,175 5,170Z" fill="var(--accent-gold)" fillOpacity="0.05" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.18" />
          
          {/* Leaf 2 */}
          <path d="M-5,110 C-30,90 -40,130 -10,140 C-25,125 -25,115 -5,110Z" fill="var(--accent-gold)" fillOpacity="0.05" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.18" />

          {/* Floral group 2 (Lotus and leaves) */}
          <g transform="translate(8, 420) rotate(10) scale(0.55)">
            <path d="M0 -30 C-10 -10 -5 10 0 30 C5 10 10 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.9" strokeOpacity="0.25" />
            <path d="M0 -30 C-25 -20 -20 15 0 30 C-10 15 -15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
            <path d="M0 -30 C25 -20 20 15 0 30 C10 15 15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
            <path d="M-15 15 C-5 25 5 25 15 15 C8 22 -8 22 -15 15Z" fill="var(--accent-gold)" fillOpacity="0.10" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
          </g>

          {/* Leaf 3 */}
          <path d="M1,440 C30,450 35,480 5,490 C18,475 15,455 1,440Z" fill="var(--accent-gold)" fillOpacity="0.05" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.18" />

          {/* Floral group 3 */}
          <g transform="translate(18, 680) rotate(-20) scale(0.6)">
            <path d="M0 -30 C-10 -10 -5 10 0 30 C5 10 10 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.9" strokeOpacity="0.25" />
            <path d="M0 -30 C-25 -20 -20 15 0 30 C-10 15 -15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
            <path d="M0 -30 C25 -20 20 15 0 30 C10 15 15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
          </g>

          {/* Buds and decorative dots */}
          <circle cx="8" cy="70" r="1.5" fill="var(--accent-gold)" fillOpacity="0.25" />
          <circle cx="15" cy="280" r="2" fill="var(--accent-gold)" fillOpacity="0.2" />
          <circle cx="2" cy="390" r="1.5" fill="var(--accent-gold)" fillOpacity="0.25" />
          <circle cx="10" cy="580" r="2" fill="var(--accent-gold)" fillOpacity="0.18" />
        </svg>
      </div>

      {/* Right Floral Vine */}
      <div className="floral-decor-right">
        <svg viewBox="0 0 100 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Stem/Vine */}
          <path d="M110,0 C80,100 120,200 90,300 C70,400 110,500 95,600 C80,700 120,800 110,900" stroke="var(--accent-gold)" strokeWidth="0.8" strokeOpacity="0.22" />
          
          {/* Floral group 1 */}
          <g transform="translate(85, 220) rotate(15) scale(0.65)">
            <path d="M0 -30 C-10 -10 -5 10 0 30 C5 10 10 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.9" strokeOpacity="0.25" />
            <path d="M0 -30 C-25 -20 -20 15 0 30 C-10 15 -15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
            <path d="M0 -30 C-35 -5 -30 20 0 30 C-20 20 -20 0 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.18" />
            <path d="M0 -30 C25 -20 20 15 0 30 C10 15 15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
            <path d="M0 -30 C35 -5 30 20 0 30 C20 20 20 0 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.18" />
            <path d="M-15 15 C-5 25 5 25 15 15 C8 22 -8 22 -15 15Z" fill="var(--accent-gold)" fillOpacity="0.1" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
          </g>

          {/* Leaf 1 */}
          <path d="M92,240 C60,230 50,260 85,280 C70,265 70,245 92,240Z" fill="var(--accent-gold)" fillOpacity="0.05" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.18" />

          {/* Floral group 2 */}
          <g transform="translate(90, 520) rotate(-10) scale(0.55)">
            <path d="M0 -30 C-10 -10 -5 10 0 30 C5 10 10 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.9" strokeOpacity="0.25" />
            <path d="M0 -30 C-25 -20 -20 15 0 30 C-10 15 -15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
            <path d="M0 -30 C25 -20 20 15 0 30 C10 15 15 -10 0 -30Z" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
            <path d="M-15 15 C-5 25 5 25 15 15 C8 22 -8 22 -15 15Z" fill="var(--accent-gold)" fillOpacity="0.10" stroke="var(--accent-gold)" strokeWidth="0.75" strokeOpacity="0.22" />
          </g>

          {/* Buds and dots */}
          <circle cx="92" cy="110" r="1.5" fill="var(--accent-gold)" fillOpacity="0.25" />
          <circle cx="85" cy="350" r="2" fill="var(--accent-gold)" fillOpacity="0.2" />
          <circle cx="98" cy="470" r="1.5" fill="var(--accent-gold)" fillOpacity="0.25" />
          <circle cx="90" cy="650" r="2" fill="var(--accent-gold)" fillOpacity="0.18" />
        </svg>
      </div>
    </div>
  );
};

export default SideDecorations;
