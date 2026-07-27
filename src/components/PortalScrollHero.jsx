import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function PortalScrollHero() {
  const containerRef = useRef(null);
  const frameRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check if screen is mobile to serve an optimized responsive experience
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Smooth scroll interpolation (lerp) loop
  useEffect(() => {
    if (isMobile) return;

    let animationFrameId;
    let targetProgress = 0;
    let currentProgress = 0;

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const containerHeight = rect.height;
      const containerTop = rect.top + window.scrollY;
      const scrollY = window.scrollY;

      // Calculate progress between 0 and 1
      const totalScrollable = containerHeight - window.innerHeight;
      if (totalScrollable > 0) {
        const rawProgress = (scrollY - containerTop) / totalScrollable;
        targetProgress = Math.max(0, Math.min(1, rawProgress));
      }
    };

    const updateAnimation = () => {
      // Lerp (Linear Interpolation) for buttery smooth motion
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0001) {
        currentProgress += diff * 0.08; // Inertia factor (lower = smoother/slower)
      } else {
        currentProgress = targetProgress;
      }

      const frame = frameRef.current;
      if (frame) {
        frame.style.setProperty('--portal-progress', currentProgress.toFixed(4));
      }

      animationFrameId = requestAnimationFrame(updateAnimation);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial call to set current state
    handleScroll();
    
    // Start animation loop
    animationFrameId = requestAnimationFrame(updateAnimation);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile]);

  // Mobile layout (responsive, high-performance cross-fade / parallax)
  if (isMobile) {
    return (
      <header className="hero mobile-portal-hero" id="home">
        <div className="mobile-bg-wrapper">
          <img src="/hotel_hero.png" alt="Park Lane Hotel Exterior" className="mobile-hero-bg exterior" />
          <img src="/hotel_lobby.png" alt="Park Lane Hotel Interior" className="mobile-hero-bg interior" />
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <ScrollReveal animation="fade" delay={100} duration={1000}>
            <span className="hero-subtitle">Welcome to Elegance</span>
          </ScrollReveal>

          <ScrollReveal animation="slide-up" delay={300} duration={1000}>
            <h1 className="hero-title">Experience Luxury Redefined</h1>
          </ScrollReveal>

          <ScrollReveal animation="slide-up" delay={500} duration={1000}>
            <p className="hero-desc">
              Discover a world of unparalleled comfort, impeccable service, and breathtaking views at the heart of the city.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="scale-in" delay={700} duration={1000}>
            <a href="#rooms" className="hero-btn">
              Explore Rooms <ChevronRight size={20} />
            </a>
          </ScrollReveal>
        </div>
        <a href="#about" className="scroll-indicator">
          <ChevronDown size={32} />
        </a>
      </header>
    );
  }

  // Desktop immersive scroll-driven portal zoom layout
  return (
    <div className="portal-scroll-container" ref={containerRef} id="home">
      <div className="portal-sticky-frame" ref={frameRef}>
        
        {/* Layer 1: Hotel Exterior (Behind / Zooming out) */}
        <div className="portal-layer layer-exterior">
          <img src="/hotel_hero.png" alt="Park Lane Hotel Exterior" className="portal-image" />
          <div className="layer-overlay dark-tint"></div>
        </div>

        {/* Layer 2: Hotel Interior Lobby (Clipped circle that expands) */}
        <div className="portal-layer layer-interior">
          <img src="/hotel_lobby.png" alt="Park Lane Hotel Interior" className="portal-image" />
          <div className="layer-overlay warm-tint"></div>
        </div>

        {/* Content Layer A: Shown at the beginning (Exterior view context) */}
        <div className="portal-content content-exterior">
          <span className="portal-subtitle gold-text">A Grand Gateway</span>
          <h1 className="portal-title">PARK LANE CALICUT</h1>
          <p className="portal-desc">
            A luxury landmark setting the standards for hospitality. Scroll down to enter our sanctuary of design.
          </p>
          <div className="scroll-hint-wrapper">
            <span className="scroll-hint-text">Scroll to enter</span>
            <div className="scroll-hint-mouse">
              <div className="scroll-hint-wheel"></div>
            </div>
          </div>
        </div>

        {/* Content Layer B: Shown at the end (Interior lobby context) */}
        <div className="portal-content content-interior-text">
          <span className="portal-subtitle gold-text">Welcome to Luxury</span>
          <h1 className="portal-title font-light">Experience Redefined</h1>
          <p className="portal-desc">
            Bespoke amenities, signature dining, and meticulously crafted suites await your arrival.
          </p>
          <a href="#rooms" className="portal-cta-btn">
            Explore Rooms <ChevronRight size={20} />
          </a>
        </div>

        {/* Custom scroll progress indicator line */}
        <div className="portal-local-progress-bar"></div>
        
      </div>
    </div>
  );
}
