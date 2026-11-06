import React from 'react';
import { Link } from 'react-router-dom';
import AkiraLogo from './AkiraLogo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link to="/" className="footer-brand" aria-label="Akira Home">
          <AkiraLogo size={28} />
        </Link>
        <p>Commerce intelligence for ambitious Algerian merchants.</p>
        <Link to="/register" className="footer-start">
          Start building <span>↗</span>
        </Link>
      </div>
      <div className="footer-grid">
        <div>
          <span className="footer-label">Product</span>
          <Link to="/features">Features</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
        <div>
          <span className="footer-label">Explore</span>
          <Link to="/about">About Akira</Link>
          <Link to="/blog">Resources</Link>
          <Link to="/faq">FAQ</Link>
        </div>
        <div>
          <span className="footer-label">Operations</span>
          <Link to="/dashboard/marketing/recovery">Cart recovery</Link>
          <Link to="/dashboard/inventory">Inventory</Link>
          <Link to="/dashboard/analytics/locations">Wilaya intelligence</Link>
        </div>
        <div className="footer-note">
          <span className="footer-label">Built for the real world</span>
          <p>58 wilayas. COD-first. DZD-ready. Human when it matters.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Akira Technologies</span>
        <span>Made for momentum in Algeria.</span>
      </div>
    </footer>
  );
}
