import React, { useState } from 'react';

const products = [
  {
    icon: '☀️', name: 'ProSolar 550W Monocrystalline Panel', cat: 'Solar Panels',
    desc: 'High-efficiency monocrystalline solar panel with 22% efficiency rating. PERC cell technology for maximum energy output even in low-light conditions.',
    specs: ['550W Peak Power', '22% Efficiency', '25-Year Warranty', 'IP68 Rated'],
    price: '₹18,500', badge: 'BESTSELLER',
  },
  {
    icon: '⚡', name: 'NovaPower 10kW Hybrid Inverter', cat: 'Inverters',
    desc: 'Advanced hybrid inverter with integrated MPPT solar charger and seamless grid/battery switching. Supports 3-phase installation.',
    specs: ['10kW Output', 'MPPT Charger', 'WiFi Monitor', '5-Year Warranty'],
    price: '₹55,000', badge: 'NEW',
  },
  {
    icon: '🔋', name: 'PowerVault LFP 10kWh Battery', cat: 'Battery Storage',
    desc: 'Lithium Iron Phosphate battery system with 6000+ cycle life. Wall-mounted, compact design with BMS protection.',
    specs: ['10kWh Capacity', '6000 Cycles', 'BMS Protection', '10-Year Warranty'],
    price: '₹85,000', badge: 'HOT DEAL',
  },
  {
    icon: '💧', name: 'AquaSolar 5HP Submersible Pump', cat: 'Solar Pumps',
    desc: 'Solar-powered submersible water pump ideal for agriculture and commercial use. No electricity bill, runs directly on solar power.',
    specs: ['5HP Motor', '100m Head', 'MPPT Drive', 'Stainless Steel'],
    price: '₹75,000', badge: 'POPULAR',
  },
  {
    icon: '🌬️', name: 'SolarCool 1.5T AC', cat: 'Smart Appliances',
    desc: 'India\'s first solar-compatible inverter AC that runs on solar+grid hybrid mode. 5-star rated with AI temperature control.',
    specs: ['1.5 Ton', '5-Star BEE', 'Solar Hybrid', 'AI Control'],
    price: '₹65,000', badge: 'NEW',
  },
  {
    icon: '🌡️', name: 'SolarHeat 200L Water Heater', cat: 'Smart Appliances',
    desc: 'Evacuated tube solar water heater with backup electric element. Provides hot water 365 days a year, zero electricity needed on sunny days.',
    specs: ['200L Tank', 'SS Inner Tank', 'Backup Heater', '5-Year Warranty'],
    price: '₹22,000', badge: null,
  },
  {
    icon: '🔌', name: 'Smart Solar Meter Pro', cat: 'Monitoring',
    desc: 'Real-time energy monitoring device with cloud connectivity. Track production, consumption, savings — all from your smartphone.',
    specs: ['Real-Time Data', 'App Control', '4G Connectivity', 'Cloud Storage'],
    price: '₹8,500', badge: null,
  },
  {
    icon: '🏭', name: 'Commercial 1MW Solar Plant', cat: 'Commercial',
    desc: 'End-to-end commercial solar power plant solutions for factories and businesses. Includes design, supply, installation, and AMC.',
    specs: ['1MW Capacity', 'Custom Design', 'Full Installation', '5yr AMC'],
    price: 'On Request', badge: 'ENTERPRISE',
  },
  {
    icon: '🔦', name: 'SolarStreet LED Light', cat: 'Street Lighting',
    desc: 'All-in-one solar street light with integrated panel, battery, and sensor. Zero wiring, zero electricity bills for municipalities.',
    specs: ['30W LED', 'Li-Ion Battery', 'Motion Sensor', 'IP66 Rated'],
    price: '₹12,000', badge: null,
  },
];

const categories = ['All', 'Solar Panels', 'Inverters', 'Battery Storage', 'Solar Pumps', 'Smart Appliances', 'Monitoring', 'Commercial', 'Street Lighting'];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hovered, setHovered] = useState(null);

  const filtered = activeCategory === 'All' ? products : products.filter(p => p.cat === activeCategory);

  return (
    <>
      {/* HEADER */}
      <section style={{ padding: '80px 60px 40px', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(255,184,0,0.07) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Our Products</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '16px' }}>
            Solar Energy <span>Ecosystem</span>
          </h1>
          <p className="section-desc">
            From individual panels to complete power plants — discover our full range of solar and smart home solutions.
          </p>
        </div>
      </section>

      {/* FILTER TABS */}
      <div style={{ padding: '0 60px 40px', overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: '10px', minWidth: 'max-content' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              background: activeCategory === cat ? 'linear-gradient(135deg, #FFB800, #FF6B00)' : 'rgba(255,184,0,0.08)',
              border: `1px solid ${activeCategory === cat ? 'transparent' : 'rgba(255,184,0,0.2)'}`,
              color: activeCategory === cat ? '#000' : 'var(--text-muted)',
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.7rem',
              fontWeight: '700',
              letterSpacing: '2px',
              padding: '10px 20px',
              borderRadius: '6px',
              cursor: 'pointer',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
              whiteSpace: 'nowrap',
            }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <section style={{ padding: '0 60px 80px' }}>
        <div className="products-grid">
          {filtered.map((p, i) => (
            <div key={i} className="product-card"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}>
              <div className="product-image">
                {p.badge && <div className="product-badge">{p.badge}</div>}
                <span style={{ zIndex: 1, position: 'relative' }}>{p.icon}</span>
              </div>
              <div className="product-body">
                <div className="product-category">{p.cat}</div>
                <div className="product-name">{p.name}</div>
                <div className="product-desc">{p.desc}</div>
                <div className="product-specs">
                  {p.specs.map((s, j) => <span key={j} className="spec-tag">{s}</span>)}
                </div>
                <div className="product-footer">
                  <div className="product-price">
                    {p.price}<small>Incl. GST</small>
                  </div>
                  <button className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.75rem', border: 'none' }}>
                    Enquire →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)', fontFamily: 'Orbitron' }}>
            No products in this category yet.
          </div>
        )}
      </section>

      {/* CUSTOM SOLUTION CTA */}
      <section style={{ padding: '0 60px 80px' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(255,184,0,0.08), rgba(0,212,255,0.04))',
          border: '1px solid rgba(255,184,0,0.2)',
          borderRadius: '20px',
          padding: '60px',
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'center',
          gap: '40px',
        }}>
          <div>
            <h3 style={{ fontFamily: 'Orbitron', fontSize: '1.5rem', fontWeight: '900', marginBottom: '12px' }}>
              Need a Custom <span style={{ background: 'linear-gradient(135deg, #FFB800, #FF6B00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Solar Solution?</span>
            </h3>
            <p style={{ fontFamily: 'Exo 2', color: 'var(--text-muted)', lineHeight: '1.7' }}>
              Our engineers design bespoke solar systems for factories, hospitals, housing societies, and more. Get a free site survey and custom proposal.
            </p>
          </div>
          <a href="/contact" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Get Free Quote</a>
        </div>
      </section>
    </>
  );
};

export default Products;