import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';

function SignalMark({ size = 22 }) {
  return (
    <span className="signal-mark" style={{ width: size, height: size }} aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}

export function LoginPage() {
  const [email, setEmail] = useState('amine@dzairtech.dz');
  const [password, setPassword] = useState('akira2026');
  const { setUser, setIsAdmin } = useAkira();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({
      id: "usr-8819",
      name: "Mohamed Amine",
      email: email,
      role: "merchant_owner",
      businessName: "DzAir Tech Store",
      phone: "0550123489",
      planId: "pro",
      billingCycle: "monthly",
      trialDaysRemaining: 11,
      isTrialActive: true,
      storeSlug: "dzair-tech",
      referralCode: "AMINE-DZ40",
      referralEarningsDZD: 19800,
      referralCount: 2,
    });
    navigate('/dashboard');
  };

  const handleDemoMerchant = () => {
    setIsAdmin(false);
    setUser({
      id: "usr-8819",
      name: "Mohamed Amine",
      email: "amine@dzairtech.dz",
      role: "merchant_owner",
      businessName: "DzAir Tech Store",
      phone: "0550123489",
      planId: "pro",
      billingCycle: "monthly",
      trialDaysRemaining: 11,
      isTrialActive: true,
      storeSlug: "dzair-tech",
      referralCode: "AMINE-DZ40",
      referralEarningsDZD: 19800,
      referralCount: 2,
    });
    navigate('/dashboard');
  };

  const handleDemoAdmin = () => {
    setIsAdmin(true);
    navigate('/admin');
  };

  return (
    <div className="auth-shell">
      <div className="auth-box">
        <div className="auth-header">
          <SignalMark size={28} />
          <h1>Welcome back.</h1>
          <p>Sign in to your Akira merchant workspace.</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="auth-field">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@store.dz"
            />
          </div>

          <div className="auth-field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label htmlFor="login-pass">Password</label>
              <Link to="/forgot-password" style={{ fontSize: 11, color: '#707166', textDecoration: 'none' }}>
                Forgot?
              </Link>
            </div>
            <input
              id="login-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="lime-button auth-submit-btn">
            Sign In <ArrowUpRight size={16} />
          </button>
        </form>

        <div className="auth-demo-grid">
          <button onClick={handleDemoMerchant} className="demo-btn">
            ⚡ Quick Merchant Demo
          </button>
          <button onClick={handleDemoAdmin} className="demo-btn">
            🛡️ Platform Admin Demo
          </button>
        </div>

        <div className="auth-footer-link">
          Don’t have a workspace? <Link to="/register">Create one free</Link>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const { setUser, setIsAdmin } = useAkira();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setIsAdmin(false);
    setUser({
      id: "usr-" + Math.floor(Math.random() * 9000 + 1000),
      name: name || "Nouveau Marchand",
      email: email,
      role: "merchant_owner",
      businessName: businessName || "Ma Boutique Algérie",
      phone: phone || "0550123456",
      planId: "starter",
      billingCycle: "monthly",
      trialDaysRemaining: 14,
      isTrialActive: true,
      storeSlug: (businessName || "boutique").toLowerCase().replace(/[^a-z0-9]/g, '-'),
      referralCode: "REF-" + Math.random().toString(36).substring(2, 7).toUpperCase(),
      referralEarningsDZD: 0,
      referralCount: 0,
    });
    navigate('/dashboard');
  };

  return (
    <div className="auth-shell">
      <div className="auth-box">
        <div className="auth-header">
          <SignalMark size={28} />
          <h1>Build your workspace.</h1>
          <p>14-day full access trial • No payment card required.</p>
        </div>

        <form onSubmit={handleRegister} className="auth-form">
          <div className="auth-field">
            <label htmlFor="reg-name">Your Full Name</label>
            <input
              id="reg-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mohamed Amine"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-store">Store or Brand Name</label>
            <input
              id="reg-store"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. DzAir Tech"
            />
          </div>

          <div className="field-grid">
            <div className="auth-field">
              <label htmlFor="reg-email">Work Email</label>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="amine@brand.dz"
              />
            </div>
            <div className="auth-field">
              <label htmlFor="reg-phone">Algerian Phone</label>
              <input
                id="reg-phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0550 12 34 89"
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="reg-pass">Choose Password</label>
            <input
              id="reg-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
            />
          </div>

          <button type="submit" className="lime-button auth-submit-btn">
            Launch Workspace <ArrowUpRight size={16} />
          </button>
        </form>

        <div style={{ marginTop: 20, display: 'flex', gap: 14, justifyContent: 'center', fontSize: 11, color: '#77786c' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Check size={13} style={{ color: '#849b00' }} /> 58 wilayas ready</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Check size={13} style={{ color: '#849b00' }} /> DZD billing</span>
        </div>

        <div className="auth-footer-link">
          Already have an account? <Link to="/login">Sign in here</Link>
        </div>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="auth-shell">
      <div className="auth-box">
        <div className="auth-header">
          <SignalMark size={28} />
          <h1>Reset password.</h1>
          <p>We will send a secure recovery link to your email.</p>
        </div>

        {sent ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <div style={{ width: 50, height: 50, borderRadius: '50%', background: 'var(--lime)', border: '2px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Check size={26} style={{ color: 'var(--ink)' }} />
            </div>
            <h3 style={{ fontFamily: 'Manrope', fontSize: 20, margin: '0 0 8px' }}>Reset instructions sent</h3>
            <p style={{ fontSize: 13, color: '#68695e', margin: '0 0 24px' }}>
              If an account matches <b>{email}</b>, you will receive password reset instructions within a few minutes.
            </p>
            <Link to="/login" className="dark-button" style={{ display: 'inline-flex' }}>
              Return to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="reset-email">Account Email</label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@store.dz"
              />
            </div>
            <button type="submit" className="lime-button auth-submit-btn">
              Send Reset Link <ArrowUpRight size={16} />
            </button>
          </form>
        )}

        <div className="auth-footer-link">
          Remembered your password? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}

export function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div className="auth-shell">
      <div className="auth-box">
        <div className="auth-header">
          <SignalMark size={28} />
          <h1>Choose new password.</h1>
          <p>Enter your new password below.</p>
        </div>

        {done ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <Check size={36} style={{ color: '#849b00', margin: '0 auto 12px', display: 'block' }} />
            <h3 style={{ fontFamily: 'Manrope', fontSize: 20 }}>Password updated</h3>
            <p style={{ fontSize: 13, color: '#68695e' }}>Redirecting you to the sign-in page...</p>
          </div>
        ) : (
          <form onSubmit={handleReset} className="auth-form">
            <div className="auth-field">
              <label htmlFor="new-pass">New Password</label>
              <input
                id="new-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
              />
            </div>
            <button type="submit" className="lime-button auth-submit-btn">
              Update Password <ArrowUpRight size={16} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
