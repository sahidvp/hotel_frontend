import { useState, useRef } from 'react';

export default function TiltCard({ children, max = 15, scale = 1.03, perspective = 1000 }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
    transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
  });
  const [glareStyle, setGlareStyle] = useState({
    opacity: 0,
    transform: 'translate(-50%, -50%)',
    transition: 'opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
  });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation based on cursor position relative to card center
    const rotateX = ((centerY - y) / centerY) * max;
    const rotateY = ((x - centerX) / centerX) * max;

    setStyle({
      transform: `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
      transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)',
    });

    // Move the glare highlight layer
    setGlareStyle({
      opacity: 0.15,
      left: `${x}px`,
      top: `${y}px`,
      transform: 'translate(-50%, -50%)',
      transition: 'opacity 0.2s ease',
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`,
      transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
    });

    setGlareStyle({
      opacity: 0,
      transform: 'translate(-50%, -50%)',
      transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {/* Glare Reflection overlay */}
      <div
        style={{
          position: 'absolute',
          width: '150%',
          height: '150%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)',
          pointerEvents: 'none',
          zIndex: 10,
          mixBlendMode: 'overlay',
          ...glareStyle,
        }}
      />
      
      {/* Inner wrapper to support child 3D layers if any */}
      <div style={{ transform: 'translateZ(10px)', height: '100%' }}>
        {children}
      </div>
    </div>
  );
}
