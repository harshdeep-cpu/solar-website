import React from 'react';

const About = () => {
  return (
    <>
      {/* HERO */}
      <section className="about-hero">
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(255,184,0,0.06) 0%, transparent 70%)' }} />
        <div style={{ textAlign: 'center', width: '100%', position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Who We Are</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '24px' }}>
            Energizing India's <span>Solar Revolution</span>
          </h1>
          <p className="section-desc">
            Founded in 2009, SolarNova has grown from a small solar startup in Delhi to one of India's most trusted clean energy companies. We've powered 5000+ homes, 800+ businesses, and 200+ franchises across 22 states.
          </p>
        </div>
      </section>

      {/* OWNER SECTION */}
      <section className="owner-section">
        <div className="owner-card">
          <div className="owner-photo-wrapper">
            <div className="owner-photo-frame">
              <div className="scanline" />
              👨‍💼
            </div>
            <div className="owner-photo-decoration" />
            <div style={{
              position: 'absolute', bottom: '-20px', left: '-20px',
              background: 'var(--gradient-solar)',
              color: '#000',
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.7rem',
              fontWeight: '700',
              letterSpacing: '2px',
              padding: '10px 20px',
              borderRadius: '8px',
              zIndex: 2,
            }}>FOUNDER & CEO</div>
          </div>
        </div>

        <div className="owner-info">
          <div className="owner-role">Founder & Managing Director</div>
          <h2 className="owner-name">Rajesh Kumar Sharma</h2>
          <p className="owner-bio">
            With over 20 years of experience in renewable energy and electrical engineering, Mr. Rajesh Kumar Sharma founded SolarNova with a singular vision: to make clean, affordable energy accessible to every Indian household and business.
            <br /><br />
            A gold medallist from IIT Delhi in Electrical Engineering and an MBA from IIM Ahmedabad, Mr. Sharma has been recognized by Forbes India as one of the "Top 50 Clean Energy Entrepreneurs." His relentless drive for innovation has led to 3 patents in solar inverter technology and a network of 200+ franchise partners across India.
            <br /><br />
            "The sun gives us limitless energy every day. Our job is simply to harness it." — Rajesh Kumar Sharma
          </p>

          <div className="owner-achievements">
            <div className="achievement-box">
              <div className="achievement-num">20+</div>
              <div className="achievement-label">Years Exp.</div>
            </div>
            <div className="achievement-box">
              <div className="achievement-num">3</div>
              <div className="achievement-label">Patents</div>
            </div>
            <div className="achievement-box">
              <div className="achievement-num">₹200Cr</div>
              <div className="achievement-label">Revenue</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {['IIT Delhi Alumni', 'IIM Ahmedabad', 'Forbes Top 50', 'MNRE Certified'].map((tag, i) => (
              <span key={i} style={{
                background: 'rgba(255,184,0,0.1)',
                border: '1px solid rgba(255,184,0,0.25)',
                padding: '8px 18px',
                borderRadius: '50px',
                fontSize: '0.8rem',
                color: 'var(--solar-gold)',
                fontFamily: 'Rajdhani, sans-serif',
                fontWeight: '600',
                letterSpacing: '1px',
              }}>{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <span className="section-tag">Our Team</span>
          <h2 className="section-title">The <span>Minds Behind</span> SolarNova</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
          {[
            { icon: '👩‍💼', name: 'Priya Sharma', role: 'COO', exp: '15 Years' },
            { icon: '👨‍🔬', name: 'Dr. Anil Verma', role: 'CTO', exp: '12 Years' },
            { icon: '👩‍💻', name: 'Neha Gupta', role: 'CFO', exp: '10 Years' },
            { icon: '👨‍🏫', name: 'Suresh Patel', role: 'Head of Franchise', exp: '8 Years' },
          ].map((member, i) => (
            <div key={i} style={{
              background: 'var(--dark-card)',
              border: '1px solid rgba(255,184,0,0.1)',
              borderRadius: '16px',
              padding: '32px',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(255,184,0,0.4)';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(255,184,0,0.15)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,184,0,0.1)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ fontSize: '60px', marginBottom: '16px' }}>{member.icon}</div>
              <h3 style={{ fontFamily: 'Orbitron, monospace', fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>{member.name}</h3>
              <p style={{ fontFamily: 'Rajdhani', fontSize: '0.8rem', letterSpacing: '3px', color: 'var(--solar-gold)', textTransform: 'uppercase', marginBottom: '12px' }}>{member.role}</p>
              <span style={{
                background: 'rgba(255,184,0,0.08)',
                border: '1px solid rgba(255,184,0,0.2)',
                color: 'var(--text-muted)',
                fontSize: '0.75rem',
                padding: '4px 12px',
                borderRadius: '4px',
              }}>{member.exp}</span>
            </div>
          ))}
        </div>
      </section>

      {/* COMPANY VALUES */}
      <section className="section" style={{ background: 'rgba(255,184,0,0.02)', borderTop: '1px solid rgba(255,184,0,0.06)', borderBottom: '1px solid rgba(255,184,0,0.06)' }}>
        <div className="section-header">
          <span className="section-tag">Our Core Values</span>
          <h2 className="section-title">What We <span>Stand For</span></h2>
        </div>
        <div className="values-grid" style={{ paddingLeft: 0, paddingRight: 0 }}>
          {[
            { icon: '🌱', title: 'Sustainability First', desc: 'Every decision we make prioritizes environmental impact. We exist to create a cleaner planet, not just profit.' },
            { icon: '💡', title: 'Innovation Always', desc: 'We invest 15% of revenue in R&D to stay ahead of technology curves and deliver cutting-edge solutions.' },
            { icon: '🤝', title: 'Customer Promise', desc: 'We treat every customer as a long-term partner, offering lifetime support and honest advice.' },
            { icon: '⚡', title: 'Quality Uncompromised', desc: 'Every product goes through 47-point quality checks before reaching your doorstep.' },
          ].map((v, i) => (
            <div key={i} className="value-card">
              <div className="value-icon">{v.icon}</div>
              <div className="value-title">{v.title}</div>
              <div className="value-desc">{v.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MILESTONES */}
      <section className="section">
        <div className="section-header">
          <span className="section-tag">Our Journey</span>
          <h2 className="section-title">Milestones That <span>Defined Us</span></h2>
        </div>
        <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
          <div style={{
            position: 'absolute', left: '50%', top: 0, bottom: 0,
            width: '2px', background: 'linear-gradient(180deg, var(--solar-gold), transparent)',
            transform: 'translateX(-50%)',
          }} />
          {[
            { year: '2009', title: 'Founded in Delhi', desc: 'SolarNova started with 3 employees and a dream to solarize India.' },
            { year: '2013', title: '1000th Installation', desc: 'Crossed 1000 residential solar installations across NCR.' },
            { year: '2017', title: 'Franchise Launch', desc: 'Launched India-wide franchise program with 50 initial partners.' },
            { year: '2020', title: 'Smart Home Division', desc: 'Expanded into solar-powered smart home appliances.' },
            { year: '2024', title: '₹200 Crore Revenue', desc: '5000+ installations, 200+ franchises, 22 states covered.' },
          ].map((m, i) => (
            <div key={i} style={{
              display: 'flex',
              gap: '30px',
              marginBottom: '40px',
              flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
              alignItems: 'center',
            }}>
              <div style={{
                flex: 1,
                background: 'var(--dark-card)',
                border: '1px solid rgba(255,184,0,0.15)',
                borderRadius: '12px',
                padding: '24px',
                textAlign: i % 2 === 0 ? 'right' : 'left',
              }}>
                <div style={{ fontFamily: 'Orbitron', fontSize: '0.75rem', color: 'var(--solar-gold)', letterSpacing: '2px', marginBottom: '8px' }}>{m.year}</div>
                <div style={{ fontFamily: 'Orbitron', fontWeight: '700', marginBottom: '8px' }}>{m.title}</div>
                <div style={{ fontFamily: 'Exo 2', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{m.desc}</div>
              </div>
              <div style={{
                width: '20px', height: '20px', borderRadius: '50%',
                background: 'var(--gradient-solar)',
                flexShrink: 0, zIndex: 1,
                boxShadow: '0 0 20px rgba(255,184,0,0.5)',
              }} />
              <div style={{ flex: 1 }} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default About;