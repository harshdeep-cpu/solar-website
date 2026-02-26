import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import Home from './Pages/home';
import About from './Pages/about';
import Products from './Pages/products';
import Contact from './Pages/contact';
import Franchise from './Pages/franchise';

// Particle Field Component
const ParticleField = () => {
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${8 + Math.random() * 15}s`,
    size: `${1 + Math.random() * 2}px`,
    opacity: 0.3 + Math.random() * 0.4,
  }));

  return (
    <div className="particle-field">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          left: p.left,
          width: p.size,
          height: p.size,
          opacity: p.opacity,
          animationDelay: p.delay,
          animationDuration: p.duration,
        }} />
      ))}
    </div>
  );
};

// Navbar
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="logo">
        <div className="logo-icon">☀️</div>
        <span className="logo-text">SOLARNOVA</span>
      </Link>
      <ul className="nav-links">
        <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
        <li><NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
        <li><NavLink to="/products" className={({ isActive }) => isActive ? 'active' : ''}>Products</NavLink></li>
        <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
        <li><NavLink to="/franchise" className={({ isActive }) => isActive ? 'active nav-cta' : 'nav-cta'}>Franchise</NavLink></li>
      </ul>
    </nav>
  );
};

// Custom Cursor
const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [follower, setFollower] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let raf;
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setTimeout(() => setFollower({ x: e.clientX, y: e.clientY }), 80);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <>
      <div className="cursor" style={{ left: pos.x - 6, top: pos.y - 6 }} />
      <div className="cursor-follower" style={{ left: follower.x - 18, top: follower.y - 18 }} />
    </>
  );
};

// Footer
const Footer = () => (
  <footer className="footer">
    <div className="footer-grid">
      <div className="footer-brand">
        <div className="logo">
          <div className="logo-icon" style={{ width: 36, height: 36, fontSize: 16 }}>☀️</div>
          <span className="logo-text">SOLARNOVA</span>
        </div>
        <p className="footer-brand-desc">
          Empowering India with clean solar energy and smart home solutions. Building a brighter, sustainable tomorrow — one panel at a time.
        </p>
      </div>
      <div>
        <h4 className="footer-col-title">Navigate</h4>
        <ul className="footer-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/franchise">Franchise</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="footer-col-title">Products</h4>
        <ul className="footer-links">
          <li><a href="/products">Solar Panels</a></li>
          <li><a href="/products">Inverters</a></li>
          <li><a href="/products">Batteries</a></li>
          <li><a href="/products">Solar Pumps</a></li>
          <li><a href="/products">Smart Appliances</a></li>
        </ul>
      </div>
      <div>
        <h4 className="footer-col-title">Contact</h4>
        <ul className="footer-links">
          <li><a href="tel:+911234567890">+91 12345 67890</a></li>
          <li><a href="mailto:info@solarnova.in">info@solarnova.in</a></li>
          <li><a href="#">New Delhi, India</a></li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      <p className="footer-copy">© 2025 SolarNova Pvt. Ltd. All rights reserved.</p>
      <div className="footer-socials">
        <a href="#" className="social-btn">𝕏</a>
        <a href="#" className="social-btn">f</a>
        <a href="#" className="social-btn">in</a>
        <a href="#" className="social-btn">▶</a>
      </div>
    </div>
  </footer>
);

function AppContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <div className="energy-bar" />
      <div className="grid-bg" />
      <div className="noise-overlay" />
      <ParticleField />
      <CustomCursor />
      <Navbar />
      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/franchise" element={<Franchise />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
