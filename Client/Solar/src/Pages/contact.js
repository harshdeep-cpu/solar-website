import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/contact', form);
      setStatus({ type: 'success', msg: res.data.message });
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', msg: err.response?.data?.message || 'Something went wrong. Please try again.' });
    }
    setLoading(false);
  };

  return (
    <>
      {/* HEADER */}
      <section style={{ padding: '80px 60px 20px', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(255,184,0,0.07) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Get In Touch</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '16px' }}>
            Let's <span>Connect</span>
          </h1>
          <p className="section-desc">Have questions about our products or services? Our experts are ready to help you go solar today.</p>
        </div>
      </section>

      {/* CONTACT GRID */}
      <div className="contact-grid">
        {/* INFO */}
        <div className="contact-info">
          <h2 className="contact-info-title">Reach Us Anytime</h2>
          <p className="contact-info-desc">
            Our team of solar consultants is available 6 days a week to answer your questions, schedule site visits, and guide you through the solar journey.
          </p>

          {[
            { icon: '📞', label: 'Phone', value: '+91 98765 43210' },
            { icon: '📧', label: 'Email', value: 'info@solarnova.in' },
            { icon: '📍', label: 'Address', value: 'Sector 62, Noida, Uttar Pradesh 201309' },
            { icon: '⏰', label: 'Working Hours', value: 'Mon–Sat: 9:00 AM – 6:00 PM' },
          ].map((d, i) => (
            <div key={i} className="contact-detail">
              <div className="contact-icon">{d.icon}</div>
              <div className="contact-detail-text">
                <div className="contact-detail-label">{d.label}</div>
                <div className="contact-detail-value">{d.value}</div>
              </div>
            </div>
          ))}

          {/* MAP PLACEHOLDER */}
          <div style={{
            marginTop: '32px',
            height: '200px',
            background: 'var(--dark-card)',
            border: '1px solid rgba(255,184,0,0.15)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '10px',
            color: 'var(--text-muted)',
          }}>
            <span style={{ fontSize: '40px' }}>📍</span>
            <span style={{ fontFamily: 'Orbitron', fontSize: '0.75rem', letterSpacing: '2px' }}>VIEW ON MAPS</span>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '8px 20px', fontSize: '0.75rem' }}>
              Open Google Maps
            </a>
          </div>
        </div>

        {/* FORM */}
        <form className="glass-form" onSubmit={handleSubmit}>
          <h3 style={{ fontFamily: 'Orbitron', fontSize: '1.2rem', fontWeight: '700', marginBottom: '30px', color: 'var(--solar-gold)', letterSpacing: '1px', position: 'relative', zIndex: 1 }}>
            Send Us a Message ⚡
          </h3>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                className="form-input" type="text" name="name" required
                value={form.name} onChange={handleChange}
                placeholder="Your full name"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                className="form-input" type="tel" name="phone" required
                value={form.phone} onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-input" type="email" name="email" required
              value={form.email} onChange={handleChange}
              placeholder="your@email.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea
              className="form-textarea" name="message" required
              value={form.message} onChange={handleChange}
              placeholder="Tell us about your energy needs, property size, budget, or any questions..."
              rows={5}
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }} disabled={loading}>
            {loading ? '⏳ Sending...' : '⚡ Send Message'}
          </button>

          {status && (
            <div className={status.type === 'success' ? 'success-msg' : 'error-msg'}>
              {status.type === 'success' ? '✅ ' : '❌ '}{status.msg}
            </div>
          )}
        </form>
      </div>

      {/* FAQ */}
      <section className="section" style={{ paddingTop: '40px' }}>
        <div className="section-header">
          <span className="section-tag">FAQ</span>
          <h2 className="section-title">Common <span>Questions</span></h2>
        </div>
        <div style={{ maxWidth: '700px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { q: 'How long does solar installation take?', a: 'Residential installations typically take 1–3 days. Commercial projects may take 2–6 weeks depending on scale.' },
            { q: 'Do you provide after-sales service?', a: 'Yes! We offer Annual Maintenance Contracts (AMC) and 24/7 emergency service for all our installations.' },
            { q: 'What is the payback period for solar?', a: 'Most residential systems pay back in 3–5 years, after which you enjoy free electricity for 20+ years.' },
            { q: 'Do you help with government subsidies?', a: 'Absolutely. We handle all paperwork for PM Surya Ghar and state subsidies on your behalf.' },
          ].map((faq, i) => (
            <FaqItem key={i} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>
    </>
  );
};

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background: 'var(--dark-card)',
      border: `1px solid ${open ? 'rgba(255,184,0,0.4)' : 'rgba(255,184,0,0.1)'}`,
      borderRadius: '12px',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: '100%',
        padding: '20px 24px',
        background: 'none',
        border: 'none',
        color: 'var(--text-primary)',
        fontFamily: 'Rajdhani, sans-serif',
        fontSize: '1rem',
        fontWeight: '600',
        textAlign: 'left',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        letterSpacing: '0.5px',
      }}>
        {q}
        <span style={{
          color: 'var(--solar-gold)',
          fontSize: '1.3rem',
          transition: 'transform 0.3s ease',
          transform: open ? 'rotate(45deg)' : 'rotate(0)',
          flexShrink: 0,
        }}>+</span>
      </button>
      {open && (
        <div style={{
          padding: '0 24px 20px',
          fontFamily: 'Exo 2, sans-serif',
          color: 'var(--text-muted)',
          lineHeight: '1.8',
          fontSize: '0.9rem',
          animation: 'slideInUp 0.3s ease',
        }}>
          {a}
        </div>
      )}
    </div>
  );
};

export default Contact;