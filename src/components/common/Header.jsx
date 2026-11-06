import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from './AkiraLogo';

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user } = useAkira();

  const links = [
    { label: 'Product', path: '/features' },
    { label: 'Solutions', path: '/about' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Resources', path: '/blog' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Akira Home">
        <AkiraLogo size={28} />
      </Link>

      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map((link) => (
          <Link
            key={link.path}
            className={location.pathname === link.path ? 'active' : ''}
            to={link.path}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link
          className="mobile-login"
          to={user ? '/dashboard' : '/login'}
          onClick={() => setOpen(false)}
        >
          {user ? 'Dashboard' : 'Log in'}
        </Link>
        <Link
          className="mobile-cta"
          to="/register"
          onClick={() => setOpen(false)}
        >
          Get started <ArrowUpRight size={15} />
        </Link>
      </nav>

      <div className="header-actions">
        <Link to={user ? '/dashboard' : '/login'} className="login-link">
          {user ? 'Dashboard' : 'Log in'}
        </Link>
        <Link to="/register" className="header-cta">
          Get started <ArrowUpRight size={15} />
        </Link>
      </div>

      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}
