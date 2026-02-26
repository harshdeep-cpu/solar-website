import React, { useState } from 'react';
import axios from 'axios';

const benefits = [
  { icon: '💰', title: 'High ROI', desc: 'Average 40–60% profit margins with low operational costs.' },
  { icon: '🏆', title: 'Brand Power', desc: "Use SolarNova's established brand and marketing materials." },
  { icon: '📚', title: 'Full Training', desc: 'Comprehensive technical and sales training for your team.' },
  { icon: '🔧', title: 'Technical Support', desc: '24/7 technical helpline and field support from our experts.' },
  { icon: '📦', title: 'Ready Inventory', desc: 'Access to our full product catalog with preferential pricing.' },
  { icon: '📈', title: 'Lead Generation', desc: 'We share digital leads from your territory with you.' },
];

const Franchise = () => {
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', city: '',
    state: '', investment: '', businessExp: '', message: ''
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/franchise', form);
      setStatus({ type: 'success', msg: res.data.message });
      setStep(3); // success step
    } catch (err) {
      setStatus({ type: 'error', msg: err.response?.data?.message || 'Something went wrong. Please try again.' });
    }
    setLoading(false);
  };

  const states = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat',
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
    'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  ];

  return (
    <>
      {/* HERO */}
      <section className="franchise-hero">
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(255,184,0,0.08) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Business Opportunity</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '16px' }}>
            Build Your <span>Solar Empire</span>
          </h1>
          <p className="section-desc">
            Join India's fastest-growing solar franchise network. Low investment, high returns, and a mission that matters.
          </p>
          <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', marginTop: '40px', flexWrap: 'wrap' }}>
            {[
              { num: '200+', label: 'Active Partners' },
              { num: '22', label: 'States Covered' },
              { num: '₹8L', label: 'Min. Investment' },
              { num: '40%', label: 'Avg. ROI' },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Orbitron', fontSize: '2rem', fontWeight: '900', background: 'linear-gradient(135deg, #FFB800, #FF6B00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{stat.num}</div>
                <div style={{ fontFamily: 'Rajdhani', fontSize: '0.8rem', letterSpacing: '2px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <div className="franchise-benefits">
        {benefits.map((b, i) => (
          <div key={i} className="benefit-card" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="benefit-icon">{b.icon}</div>
            <div className="benefit-title">{b.title}</div>
            <div className="benefit-desc">{b.desc}</div>
          </div>
        ))}
      </div>

      {/* FRANCHISE PLANS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <span className="section-tag">Choose Your Plan</span>
          <h2 className="section-title">Franchise <span>Tiers</span></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {[
            {
              tier: 'STARTER', investment: '₹8–12 Lakhs', territory: 'City Level',
              features: ['Brand License', 'Product Supply', 'Basic Training', '10% Margin', 'Support Helpline'],
              color: 'rgba(255,184,0,0.1)',
            },
            {
              tier: 'GROWTH', investment: '₹20–35 Lakhs', territory: 'District Level',
              features: ['Everything in Starter', 'Sub-Dealer Rights', 'Advanced Training', '18% Margin', 'Lead Sharing', 'Co-op Marketing'],
              color: 'rgba(255,107,0,0.15)',
              popular: true,
            },
            {
              tier: 'MASTER', investment: '₹50+ Lakhs', territory: 'State Level',
              features: ['Everything in Growth', 'Master Franchise Rights', 'Sub-Franchise Rights', '25% Margin', 'Priority Support', 'Custom Marketing', 'Exclusive Territory'],
              color: 'rgba(0,212,255,0.08)',
            },
          ].map((plan, i) => (
            <div key={i} style={{
              background: plan.color,
              border: `1px solid ${plan.popular ? 'rgba(255,184,0,0.5)' : 'rgba(255,184,0,0.15)'}`,
              borderRadius: '20px',
              padding: '36px',
              position: 'relative',
              transition: 'all 0.3s ease',
            }}>
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #FFB800, #FF6B00)',
                  color: '#000',
                  fontFamily: 'Orbitron',
                  fontSize: '0.65rem',
                  fontWeight: '700',
                  letterSpacing: '2px',
                  padding: '6px 20px',
                  borderRadius: '50px',
                }}>MOST POPULAR</div>
              )}
              <div style={{ fontFamily: 'Orbitron', fontSize: '0.75rem', letterSpacing: '4px', color: 'var(--solar-gold)', textTransform: 'uppercase', marginBottom: '12px' }}>{plan.tier}</div>
              <div style={{ fontFamily: 'Orbitron', fontSize: '1.6rem', fontWeight: '900', background: 'linear-gradient(135deg, #FFB800, #FF6B00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '4px' }}>{plan.investment}</div>
              <div style={{ fontFamily: 'Rajdhani', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '28px' }}>{plan.territory}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {plan.features.map((f, j) => (
                  <li key={j} style={{ fontFamily: 'Exo 2', fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <span style={{ color: 'var(--solar-gold)', fontWeight: '700', flexShrink: 0 }}>✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* APPLICATION FORM */}
      <div className="franchise-form-wrapper">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="section-tag">Apply Now</span>
          <h2 className="section-title">Start Your <span>Application</span></h2>
        </div>

        {step === 3 ? (
          <div style={{ textAlign: 'center', padding: '80px 40px' }}>
            <div style={{ fontSize: '80px', marginBottom: '24px' }}>🎉</div>
            <h3 style={{ fontFamily: 'Orbitron', fontSize: '1.5rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, #FFB800, #FF6B00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Application Received!</h3>
            <p style={{ fontFamily: 'Exo 2', color: 'var(--text-muted)', lineHeight: '1.8', maxWidth: '500px', margin: '0 auto' }}>
              Thank you for your interest in SolarNova franchise. Our business development team will reach out within 48 hours to guide you through the next steps.
            </p>
            <div className="success-msg" style={{ maxWidth: '500px', margin: '24px auto 0' }}>
              ✅ Application submitted successfully! Check your email for confirmation.
            </div>
          </div>
        ) : (
          <form className="glass-form" onSubmit={handleSubmit}>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '30px', position: 'relative', zIndex: 1 }}>
              {['Personal Info', 'Business Details'].map((s, i) => (
                <div key={i} style={{
                  flex: 1,
                  height: '4px',
                  background: step > i ? 'linear-gradient(135deg, #FFB800, #FF6B00)' : 'rgba(255,184,0,0.2)',
                  borderRadius: '2px',
                  transition: 'all 0.3s ease',
                }} />
              ))}
            </div>
            <p style={{ fontFamily: 'Orbitron', fontSize: '0.7rem', letterSpacing: '2px', color: 'var(--solar-gold)', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
              STEP {step} OF 2 — {step === 1 ? 'PERSONAL INFORMATION' : 'BUSINESS DETAILS'}
            </p>

            {step === 1 && (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input className="form-input" type="text" name="fullName" required value={form.fullName} onChange={handleChange} placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-input" type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className="form-input" type="email" name="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input className="form-input" type="text" name="city" required value={form.city} onChange={handleChange} placeholder="Your city" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <select className="form-select" name="state" required value={form.state} onChange={handleChange}>
                      <option value="">Select State</option>
                      {states.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <button type="button" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => {
                    if (form.fullName && form.phone && form.email && form.city && form.state) setStep(2);
                    else alert('Please fill all fields to continue.');
                  }}>
                  Continue to Business Details →
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="form-group">
                  <label className="form-label">Investment Range</label>
                  <select className="form-select" name="investment" required value={form.investment} onChange={handleChange}>
                    <option value="">Select investment capacity</option>
                    <option value="8-12 Lakhs">₹8–12 Lakhs (Starter)</option>
                    <option value="20-35 Lakhs">₹20–35 Lakhs (Growth)</option>
                    <option value="50+ Lakhs">₹50+ Lakhs (Master)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Business Experience</label>
                  <select className="form-select" name="businessExp" required value={form.businessExp} onChange={handleChange}>
                    <option value="">Select experience level</option>
                    <option value="No experience">No prior business experience</option>
                    <option value="1-3 years">1–3 years in business</option>
                    <option value="3-7 years">3–7 years in business</option>
                    <option value="7+ years">7+ years in business</option>
                    <option value="Solar experience">Existing solar/electrical business</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Tell Us About Your Vision (Optional)</label>
                  <textarea
                    className="form-textarea" name="message" value={form.message} onChange={handleChange}
                    placeholder="Tell us about your business goals, why you want to partner with SolarNova, or any other information..."
                    rows={4}
                  />
                </div>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <button type="button" className="btn-secondary" onClick={() => setStep(1)} style={{ flex: 1, justifyContent: 'center' }}>
                    ← Back
                  </button>
                  <button type="submit" className="btn-primary" style={{ flex: 2, justifyContent: 'center', opacity: loading ? 0.7 : 1 }} disabled={loading}>
                    {loading ? '⏳ Submitting...' : '🚀 Submit Application'}
                  </button>
                </div>
                {status?.type === 'error' && <div className="error-msg">❌ {status.msg}</div>}
              </>
            )}
          </form>
        )}
      </div>
    </>
  );
};

export default Franchise;