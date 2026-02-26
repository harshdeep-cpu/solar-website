import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const CountUp = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = end / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-orb" />
        <div className="hero-orb-inner" />
        <div className="hero-content">
          <div className="hero-badge">
            <span /> India's #1 Solar Solution Provider
          </div>
          <h1 className="hero-title">
            Power Your World<br />
            With The <span className="highlight" data-text="SUN">SUN</span>
          </h1>
          <p className="hero-desc">
            From rooftop solar panels to intelligent home appliances — SolarNova delivers cutting-edge clean energy solutions for businesses and homes across India.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-num"><CountUp end={5000} suffix="+" /></div>
              <div className="stat-label">Installations</div>
            </div>
            <div className="stat">
              <div className="stat-num"><CountUp end={15} suffix="+" /></div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-num"><CountUp end={98} suffix="%" /></div>
              <div className="stat-label">Customer Satisfaction</div>
            </div>
          </div>
          <div className="hero-buttons">
            <Link to="/products" className="btn-primary">⚡ Explore Products</Link>
            <Link to="/franchise" className="btn-secondary">🤝 Become a Partner</Link>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{
        overflow: 'hidden',
        background: 'rgba(255,184,0,0.08)',
        borderTop: '1px solid rgba(255,184,0,0.2)',
        borderBottom: '1px solid rgba(255,184,0,0.2)',
        padding: '14px 0',
        whiteSpace: 'nowrap',
      }}>
        <div style={{
          display: 'inline-block',
          animation: 'marquee 20s linear infinite',
        }}>
          {[
            '☀️ Solar Panels', '🔋 Energy Storage', '🏠 Home Automation', '⚡ Inverters',
            '💧 Solar Pumps', '🌱 Green Energy', '🏭 Commercial Solar', '🔌 Smart Meters',
            '☀️ Solar Panels', '🔋 Energy Storage', '🏠 Home Automation', '⚡ Inverters',
            '💧 Solar Pumps', '🌱 Green Energy', '🏭 Commercial Solar', '🔌 Smart Meters',
          ].map((item, i) => (
            <span key={i} style={{
              marginRight: '60px',
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.8rem',
              letterSpacing: '3px',
              color: 'rgba(255,184,0,0.8)',
              textTransform: 'uppercase',
            }}>{item}</span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* WHY US */}
      <section className="section">
        <div className="section-header">
          <span className="section-tag">Why SolarNova</span>
          <h2 className="section-title">Built For The <span>Future</span></h2>
          <p className="section-desc">We combine advanced technology with unmatched service to deliver solar solutions that last decades.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
          {[
            { icon: '🛡️', title: '25-Year Warranty', desc: 'Industry-leading warranty on all solar panels with performance guarantee.' },
            { icon: '⚡', title: 'Max Efficiency', desc: 'Up to 22% efficiency ratings — among the highest in the industry.' },
            { icon: '🔧', title: '24/7 Support', desc: 'Round-the-clock maintenance and support from certified technicians.' },
            { icon: '💰', title: 'Zero Down EMI', desc: 'Flexible financing with zero down payment options for homes and businesses.' },
            { icon: '🌍', title: 'Eco Certified', desc: 'ISO 9001 certified, carbon-neutral manufacturing process.' },
            { icon: '📡', title: 'Smart Monitoring', desc: 'Real-time energy monitoring via our proprietary SolarNova app.' },
          ].map((item, i) => (
            <div key={i} className="value-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="value-icon">{item.icon}</div>
              <div className="value-title">{item.title}</div>
              <div className="value-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT PREVIEW */}
      <section className="section" style={{ background: 'rgba(255,184,0,0.02)', borderTop: '1px solid rgba(255,184,0,0.06)', borderBottom: '1px solid rgba(255,184,0,0.06)' }}>
        <div className="section-header">
          <span className="section-tag">Featured Products</span>
          <h2 className="section-title">Our <span>Bestsellers</span></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
          {[
            { icon: '☀️', name: 'ProSolar 550W Panel', cat: 'Solar Panel', price: '₹18,500', badge: 'BESTSELLER' },
            { icon: '🔋', name: 'PowerVault 10kWh', cat: 'Battery Storage', price: '₹85,000', badge: 'NEW' },
            { icon: '🏠', name: 'SmartHome Bundle', cat: 'Appliance Pack', price: '₹45,000', badge: 'HOT DEAL' },
          ].map((p, i) => (
            <div key={i} className="product-card">
              <div className="product-image">
                <div className="product-badge">{p.badge}</div>
                <span style={{ zIndex: 1, position: 'relative' }}>{p.icon}</span>
              </div>
              <div className="product-body">
                <div className="product-category">{p.cat}</div>
                <div className="product-name">{p.name}</div>
                <div className="product-footer">
                  <div className="product-price">
                    {p.price}<small>Starting price</small>
                  </div>
                  <Link to="/products" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.75rem' }}>View →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/products" className="btn-secondary">View All Products →</Link>
        </div>
      </section>

      {/* CTA FRANCHISE */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(255,184,0,0.1), rgba(255,107,0,0.05))',
          border: '1px solid rgba(255,184,0,0.2)',
          borderRadius: '24px',
          padding: '80px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: '-50%', right: '-10%',
            width: '400px', height: '400px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,184,0,0.1) 0%, transparent 70%)',
            animation: 'float 6s ease-in-out infinite',
          }} />
          <span className="section-tag">Join Our Network</span>
          <h2 className="section-title" style={{ marginBottom: '20px' }}>
            Start Your Own <span>Solar Business</span>
          </h2>
          <p style={{ fontFamily: 'Exo 2, sans-serif', color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 40px', lineHeight: '1.8' }}>
            Join 200+ franchise partners across India. Get training, support, and a proven business model with high returns.
          </p>
          <Link to="/franchise" className="btn-primary" style={{ fontSize: '0.9rem', padding: '18px 48px' }}>
            🚀 Apply for Franchise
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;