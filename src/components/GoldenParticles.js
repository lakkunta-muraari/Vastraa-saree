import React, { useEffect, useRef } from 'react';

const GoldenParticles = ({ count = 30, speed = 0.3 }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.parentElement.offsetWidth;
    let height = canvas.parentElement.offsetHeight;

    const setSize = () => {
      width = canvas.parentElement.offsetWidth;
      height = canvas.parentElement.offsetHeight;
      canvas.width = width;
      canvas.height = height;
    };

    setSize();

    // Create particles
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 0.5,
      speedX: (Math.random() - 0.5) * speed,
      speedY: -Math.random() * speed * 0.5 - 0.1,
      opacity: Math.random() * 0.5 + 0.1,
      opacitySpeed: (Math.random() - 0.5) * 0.005,
      hue: 38 + Math.random() * 15, // Gold hue range
    }));

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particlesRef.current.forEach(p => {
        // Update position
        p.x += p.speedX;
        p.y += p.speedY;

        // Update opacity
        p.opacity += p.opacitySpeed;
        if (p.opacity > 0.6 || p.opacity < 0.05) {
          p.opacitySpeed *= -1;
        }

        // Wrap around
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 55%, 55%, ${p.opacity})`;
        ctx.fill();

        // Add glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 55%, 55%, ${p.opacity * 0.15})`;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => setSize();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [count, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="golden-particles-canvas"
      aria-hidden="true"
    />
  );
};

export default GoldenParticles;
