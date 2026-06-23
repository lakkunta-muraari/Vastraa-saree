import React from 'react';

// Paisley motif SVG
export const PaisleyMotif = ({ size = 120, className = '', style = {} }) => (
  <div className={`heritage-motif ${className}`} style={{ width: size, height: size, ...style }}>
    <svg viewBox="0 0 120 120" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 10C35 10 15 35 15 60C15 85 35 110 60 110C70 110 75 100 75 90C75 75 65 65 60 55C55 45 55 30 60 20C65 30 70 40 70 55C70 65 80 75 85 80C90 70 95 55 90 40C85 25 75 10 60 10Z" 
        fillOpacity="0.1" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.15"/>
      <circle cx="60" cy="45" r="3" fillOpacity="0.08"/>
      <circle cx="65" cy="65" r="2" fillOpacity="0.06"/>
    </svg>
  </div>
);

// Lotus motif SVG
export const LotusMotif = ({ size = 100, className = '', style = {} }) => (
  <div className={`heritage-motif ${className}`} style={{ width: size, height: size, ...style }}>
    <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* Center petal */}
      <ellipse cx="50" cy="40" rx="8" ry="25" fillOpacity="0.08" transform="rotate(0 50 50)"/>
      {/* Left petals */}
      <ellipse cx="50" cy="40" rx="8" ry="25" fillOpacity="0.06" transform="rotate(-25 50 50)"/>
      <ellipse cx="50" cy="40" rx="8" ry="25" fillOpacity="0.05" transform="rotate(-50 50 50)"/>
      {/* Right petals */}
      <ellipse cx="50" cy="40" rx="8" ry="25" fillOpacity="0.06" transform="rotate(25 50 50)"/>
      <ellipse cx="50" cy="40" rx="8" ry="25" fillOpacity="0.05" transform="rotate(50 50 50)"/>
      {/* Base */}
      <path d="M35 70 Q50 60 65 70 Q50 75 35 70Z" fillOpacity="0.06"/>
      <circle cx="50" cy="50" r="4" fillOpacity="0.1"/>
    </svg>
  </div>
);

// Mandala outline motif
export const MandalaMotif = ({ size = 150, className = '', style = {} }) => (
  <div className={`heritage-motif ${className}`} style={{ width: size, height: size, ...style }}>
    <svg viewBox="0 0 150 150" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
      <circle cx="75" cy="75" r="70" strokeWidth="0.3" strokeOpacity="0.1"/>
      <circle cx="75" cy="75" r="55" strokeWidth="0.3" strokeOpacity="0.08"/>
      <circle cx="75" cy="75" r="40" strokeWidth="0.3" strokeOpacity="0.1"/>
      <circle cx="75" cy="75" r="25" strokeWidth="0.5" strokeOpacity="0.1"/>
      <circle cx="75" cy="75" r="10" strokeWidth="0.5" strokeOpacity="0.12"/>
      {/* Radial lines */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(angle => (
        <line
          key={angle}
          x1="75"
          y1="75"
          x2={75 + 70 * Math.cos(angle * Math.PI / 180)}
          y2={75 + 70 * Math.sin(angle * Math.PI / 180)}
          strokeWidth="0.2"
          strokeOpacity="0.06"
        />
      ))}
    </svg>
  </div>
);

// Decorative border pattern
export const BorderPattern = ({ width = 200, className = '' }) => (
  <div className={className} style={{ width, overflow: 'hidden' }}>
    <svg viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%' }}>
      <path 
        d="M0 10 Q25 0 50 10 Q75 20 100 10 Q125 0 150 10 Q175 20 200 10" 
        stroke="#C8A86B" 
        strokeWidth="0.5" 
        strokeOpacity="0.3"
      />
      {[25, 75, 125, 175].map(x => (
        <circle key={x} cx={x} cy="10" r="1.5" fill="#C8A86B" fillOpacity="0.2"/>
      ))}
    </svg>
  </div>
);

const HeritageMotifs = () => null; // Not used directly, import individual motifs
export default HeritageMotifs;
