import { useState, useEffect } from 'react';
import {
  Menu, X, MapPin, Phone, Mail, ChevronRight,
  Wifi, Coffee, Droplets, Utensils,
  ChevronDown
} from 'lucide-react';
import './App.css';

// 3D & Motion Components
import ThreeDBackground from './components/ThreeDBackground';
import TiltCard from './components/TiltCard';
import ScrollReveal from './components/ScrollReveal';
import CustomCursor from './components/CustomCursor';

// WhatsApp Configuration
const WHATSAPP_NUMBER = "919072829481"; // Replace with your WhatsApp business number (include country code, without '+' or spaces)
const WHATSAPP_MESSAGE = "Hello! I would like to book a room at Park Lane Calicut. Could you please share the availability and tariff details?";

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* 3D Background & Custom Cursor */}
      <ThreeDBackground />
      <CustomCursor />

      {/* Scroll Progress Bar */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <a href="#" className="nav-brand">
          PARK LANE CALICUT<span className="gold-dot">.</span>
        </a>

        <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#about">About</a>
          <a href="#rooms">Rooms</a>
          <a href="#amenities">Amenities</a>
          <a href="#dining">Dining</a>
        </div>

        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="book-btn">
          Book Now
        </a>

        <button className="menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Hero Section */}
      <header className="hero" id="home">
        <img src="/hotel_hero.png" alt="Park Lane Hotel Exterior" className="hero-bg" />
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
            <button className="hero-btn">
              Explore Rooms <ChevronRight size={20} />
            </button>
          </ScrollReveal>
        </div>
        <a href="#about" className="scroll-indicator">
          <ChevronDown size={32} />
        </a>
      </header>

      {/* About Showcase Section */}
      <section className="section" id="about">
        <div className="section-header">
          <ScrollReveal animation="scale-in">
            <span className="section-subtitle">Our Heritage</span>
            <h2 className="section-title">A Legacy of Distinction</h2>
          </ScrollReveal>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <ScrollReveal animation="slide-up" delay={200}>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.9', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
              For over a century, Park Lane Calicut has stood as a beacon of sophistication and world-class hospitality. Combining classic luxury with ultra-modern comforts, our hotel offers an unmatched sanctuary for the discerning business traveler and leisure guest alike.
            </p>
            <p style={{ fontSize: '1rem', lineHeight: '1.8', color: 'var(--color-text-muted)' }}>
              From bespoke butler service to award-winning dining, we strive to exceed every expectation, ensuring your stay is nothing short of extraordinary.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services/Amenities Section */}
      <section className="section" id="amenities">
        <div className="section-header">
          <ScrollReveal animation="scale-in">
            <span className="section-subtitle">World-Class Facilities</span>
            <h2 className="section-title">Elevate Your Stay</h2>
          </ScrollReveal>
        </div>

        <div className="services-grid">
          <ScrollReveal animation="slide-up" delay={0}>
            <TiltCard max={15} scale={1.03}>
              <div className="service-card">
                <Wifi size={40} className="service-icon" />
                <h3 className="service-title">High-Speed WiFi</h3>
                <p className="service-desc">Stay connected with our complimentary premium high-speed internet access throughout the property.</p>
              </div>
            </TiltCard>
          </ScrollReveal>

          <ScrollReveal animation="slide-up" delay={150}>
            <TiltCard max={15} scale={1.03}>
              <div className="service-card">
                <Utensils size={40} className="service-icon" />
                <h3 className="service-title">Fine Dining</h3>
                <p className="service-desc">Savor exquisite culinary creations crafted by Michelin-starred chefs in our signature restaurants.</p>
              </div>
            </TiltCard>
          </ScrollReveal>

          <ScrollReveal animation="slide-up" delay={300}>
            <TiltCard max={15} scale={1.03}>
              <div className="service-card">
                <Droplets size={40} className="service-icon" />
                <h3 className="service-title">Infinity Pool</h3>
                <p className="service-desc">Relax and unwind in our temperature-controlled indoor infinity pool with panoramic views.</p>
              </div>
            </TiltCard>
          </ScrollReveal>

          <ScrollReveal animation="slide-up" delay={450}>
            <TiltCard max={15} scale={1.03}>
              <div className="service-card">
                <Coffee size={40} className="service-icon" />
                <h3 className="service-title">Spa & Wellness</h3>
                <p className="service-desc">Rejuvenate your mind and body with bespoke treatments at our award-winning luxury spa.</p>
              </div>
            </TiltCard>
          </ScrollReveal>
        </div>
      </section>

      {/* Rooms Showcase */}
      <section className="section rooms" id="rooms">
        <div className="section-header">
          <ScrollReveal animation="scale-in">
            <span className="section-subtitle">Accommodations</span>
            <h2 className="section-title">Luxurious Sanctuaries</h2>
          </ScrollReveal>
        </div>

        <ScrollReveal animation="slide-up" delay={100}>
          <TiltCard max={4} scale={1.015}>
            <div className="room-card">
              <div className="room-img-wrapper">
                <img src="/room_suite.png" alt="Presidential Suite" className="room-img" />
              </div>
              <div className="room-content">
                <span className="room-price">From $850 / night</span>
                <h3 className="room-title">Presidential Suite</h3>
                <p className="room-desc">
                  Our crown jewel. The Presidential Suite offers sweeping city views, a private terrace, a separate living area, and a marble bathroom equipped with a deep soaking tub. Designed for the ultimate lavish experience.
                </p>
                <div className="room-features">
                  <span className="feature"><Wifi size={18} /> Free WiFi</span>
                  <span className="feature"><Coffee size={18} /> Breakfast</span>
                  <span className="feature"><MapPin size={18} /> City View</span>
                </div>
                <a href="#" className="room-btn">View Details <ChevronRight size={18} /></a>
              </div>
            </div>
          </TiltCard>
        </ScrollReveal>

        <ScrollReveal animation="slide-up" delay={200}>
          <TiltCard max={4} scale={1.015}>
            <div className="room-card">
              <div className="room-img-wrapper">
                <img src="/amenity_pool.jpeg" alt="Wellness Spa & Pool" className="room-img" />
              </div>
              <div className="room-content">
                <span className="room-price">Exclusive Access</span>
                <h3 className="room-title">The Grand Oasis</h3>
                <p className="room-desc">
                  Immerse yourself in our stunning indoor infinity pool. Whether you prefer an early morning swim or a relaxing evening dip, the Grand Oasis provides the perfect serene environment to escape the bustling city.
                </p>
                <div className="room-features">
                  <span className="feature"><Droplets size={18} /> Heated Pool</span>
                  <span className="feature"><Coffee size={18} /> Poolside Bar</span>
                </div>
                <a href="#" className="room-btn">Explore Wellness <ChevronRight size={18} /></a>
              </div>
            </div>
          </TiltCard>
        </ScrollReveal>
      </section>

      {/* Dining Section (Linked in Navbar) */}
      <section className="section" id="dining">
        <div className="section-header">
          <ScrollReveal animation="scale-in">
            <span className="section-subtitle">Gastronomy</span>
            <h2 className="section-title">Culinary Masterpieces</h2>
          </ScrollReveal>
        </div>

        <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <ScrollReveal animation="slide-up" delay={100}>
              <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: '300' }}>The Park Lane Restaurant</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Indulge in a sensory journey at our main restaurant where modern gastronomy meets traditional flavors. Using only local organic ingredients, our master chefs create changing seasonal menus paired with rare vintages from our extensive wine cellar.
              </p>
              <a href="#" className="room-btn">Reserve a Table <ChevronRight size={18} /></a>
            </ScrollReveal>
          </div>
          <div style={{ flex: '1.2', minWidth: '300px' }}>
            <ScrollReveal animation="scale-in" delay={300}>
              <TiltCard max={6} scale={1.02}>
                <div style={{ borderRadius: '12px', overflow: 'hidden', height: '350px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <img src="/hotel_hero.png" alt="Dining Room" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </TiltCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="footer-content">
          <div className="footer-col">
            <ScrollReveal animation="fade">
              <h3>PARK LANE CALICUT<span className="gold-dot">.</span></h3>
              <p style={{ marginTop: '1.5rem' }}>
                Setting the standard for luxury hospitality, offering unforgettable experiences in the world's most vibrant city.
              </p>
              <div className="social-links">
                <a href="#">Fb</a>
                <a href="#">Tw</a>
                <a href="#">Ig</a>
              </div>
            </ScrollReveal>
          </div>

          <div className="footer-col">
            <ScrollReveal animation="fade" delay={150}>
              <h4>Quick Links</h4>
              <div className="footer-links">
                <a href="#about">About Us</a>
                <a href="#rooms">Our Rooms</a>
                <a href="#amenities">Dining & Spa</a>
                <a href="#contact">Contact</a>
              </div>
            </ScrollReveal>
          </div>

          <div className="footer-col">
            <ScrollReveal animation="fade" delay={300}>
              <h4>Contact Us</h4>
              <p><MapPin size={20} className="text-gold" /> 123 Luxury Ave, Manhattan, NY 10019</p>
              <p><Phone size={20} className="text-gold" /> +1 (555) 123-4567</p>
              <p><Mail size={20} className="text-gold" /> parklane@gmail.com</p>
            </ScrollReveal>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Park Lane Hotel. All rights reserved. Designed for Excellence.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
