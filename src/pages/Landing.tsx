import { useState } from 'react';
import { supabase, signInWithGoogle } from '../supabase';
import './Landing.css';

export const Landing = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSignup = async () => {
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email');
      return;
    }
    
    setLoading(true);
    
    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`
      }
    });
    
    if (error) {
      setMessage(error.message);
    } else {
      setMessage('Check your email for a magic link!');
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    await signInWithGoogle();
    setLoading(false);
  };

  return (
    <div className="landing">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">REELBOOK</h1>
          <button onClick={handleGoogleLogin} className="nav-login-btn" disabled={loading}>
            Login with Google
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h2 className="hero-title">
            Streamline Your Charter Business
          </h2>
          <p className="hero-subtitle">
            Weather-aware booking, digital waivers, and customer management for fishing guides
          </p>
          <div className="hero-cta">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="email-input"
              disabled={loading}
            />
            <button className="cta-button" onClick={handleSignup} disabled={loading}>
              {loading ? '...' : 'Start Free Trial'}
            </button>
            <button className="google-btn" onClick={handleGoogleLogin} disabled={loading}>
              Continue with Google
            </button>
          </div>
          {message && <p className="signup-message">{message}</p>}
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">⛅</div>
            <h3>Weather-Smart Scheduling</h3>
            <p>Automatic weather checks and rescheduling suggestions</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Digital Waivers</h3>
            <p>Electronic signatures and health forms on any device</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Instant Payments</h3>
            <p>Deposit collection and automated review requests</p>
          </div>
        </div>
      </section>

      <section className="pricing">
        <div className="pricing-content">
          <h2>Simple Pricing</h2>
          <div className="price-card">
            <span className="price">$39</span>
            <span className="period">/month</span>
            <ul>
              <li>Unlimited bookings</li>
              <li>Weather integration</li>
              <li>Digital waivers</li>
              <li>Customer CRM</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>ReelBook &copy; 2026 - Built for fishing guides, by fishing guides</p>
      </footer>
    </div>
  );
};