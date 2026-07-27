import { useEffect, useRef } from 'react';

export default function ThreeDBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle setup
    const particleCount = 120;
    const particles = [];
    const focalLength = 350; // Focal length for 3D projection

    // Camera variables
    let mouse = { x: width / 2, y: height / 2 };
    let targetCam = { x: 0, y: 0 };
    let currentCam = { x: 0, y: 0 };
    let scrollY = window.scrollY;

    // Initialize particles in a 3D box
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: Math.random() * focalLength * 2 - focalLength,
        size: Math.random() * 1.5 + 0.5,
        speedZ: -0.2 - Math.random() * 0.3, // Move forward
        alpha: Math.random() * 0.5 + 0.2,
        seed: Math.random() * 100, // For individual sine wave animations
      });
    }

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      targetCam.x = (mouse.x - width / 2) * 0.25;
      targetCam.y = (mouse.y - height / 2) * 0.25;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    // Loop
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth camera interpolation (lerp)
      currentCam.x += (targetCam.x - currentCam.x) * 0.05;
      currentCam.y += (targetCam.y - currentCam.y) * 0.05;

      // Draw background subtle vignette / glow
      const grad = ctx.createRadialGradient(
        width / 2 + currentCam.x * 0.5,
        height / 2 + currentCam.y * 0.5,
        10,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.8
      );
      grad.addColorStop(0, 'rgba(18, 18, 18, 0.2)');
      grad.addColorStop(1, 'rgba(10, 10, 10, 0.9)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Sort particles by depth (Z-index) to render back-to-front (painters algorithm)
      particles.sort((a, b) => b.z - a.z);

      particles.forEach((p) => {
        // Move particle forward in Z space
        p.z += p.speedZ;

        // If particle moves behind the camera, wrap it to the far background
        if (p.z <= -focalLength) {
          p.z = focalLength * 2;
          p.x = (Math.random() - 0.5) * width * 1.5;
          p.y = (Math.random() - 0.5) * height * 1.5;
        }

        // Apply scroll drift (parallax upward/downward movement)
        const scrollOffset = scrollY * 0.15;
        const animatedY = p.y - scrollOffset + Math.sin(p.seed + Date.now() * 0.001) * 20;

        // Apply 3D perspective projection
        // We also apply camera offset to shift perspective relative to cursor
        const perspectiveScale = focalLength / (focalLength + p.z);
        const projectedX = (p.x - currentCam.x) * perspectiveScale + width / 2;
        const projectedY = (animatedY - currentCam.y) * perspectiveScale + height / 2;

        // Render only if within viewport bounds
        if (
          projectedX >= 0 &&
          projectedX <= width &&
          projectedY >= 0 &&
          projectedY <= height
        ) {
          const depthAlpha = Math.max(0.0, Math.min(1.0, (focalLength * 2 - p.z) / (focalLength * 2.5)));
          ctx.beginPath();
          ctx.arc(projectedX, projectedY, p.size * perspectiveScale, 0, Math.PI * 2);
          
          // Premium Gold styling (#d4af37)
          ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha * depthAlpha})`;
          ctx.fill();

          // Add a subtle glow for larger particles
          if (p.size > 1.5) {
            ctx.shadowBlur = 10 * perspectiveScale;
            ctx.shadowColor = 'rgba(212, 175, 55, 0.5)';
            ctx.fill();
            ctx.shadowBlur = 0; // reset
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: -1,
      }}
    />
  );
}
