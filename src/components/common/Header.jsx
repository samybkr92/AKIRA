import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Store, 
  Terminal,
  Shield,
  Activity
} from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, isAdmin, setIsAdmin } = useAkira();

  const navLinks = [
    { label: "FONCTIONNALITÉS", path: "/features", id: "01" },
    { label: "TARIFS DZD", path: "/pricing", id: "02" },
    { label: "58 WILAYAS", path: "/dashboard/analytics/locations", id: "03" },
    { label: "À PROPOS", path: "/about", id: "04" },
    { label: "GUIDES", path: "/blog", id: "05" },
    { label: "FAQ", path: "/faq", id: "06" },
    { label: "CONTACT", path: "/contact", id: "07" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/15 bg-[#050507]/95 backdrop-blur-md transition-all font-sans">
      
      {/* Top Industrial Protocol Bar */}
      <div className="bg-black border-b border-white/10 py-1.5 px-4 sm:px-8 text-[10px] font-mono text-[#8E8E93] flex items-center justify-between">
        <div className="flex items-center gap-3 truncate">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0055FF] animate-pulse" />
            <span className="text-white font-bold tracking-widest uppercase">AKIRA // COD PROTOCOL</span>
          </div>
          <span className="text-white/20">/</span>
          <span className="hidden md:inline text-white/50 tracking-wider">
            MOTEUR ANTI-RETOUR • COURIER MATRIX • 58 WILAYAS ALGÉRIE
          </span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <Link 
            to="/store/dzair-tech" 
            className="flex items-center gap-1.5 text-white/80 hover:text-white transition tracking-wider text-[10px]"
          >
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
            <span className="underline decoration-white/30">STOREFRONT DÉMO</span>
          </Link>
          <span className="text-white/20">|</span>
          <button 
            onClick={() => setIsAdmin(!isAdmin)} 
            className={`font-mono text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 border transition ${
              isAdmin 
                ? 'bg-amber-400 text-black border-amber-400' 
                : 'text-white/70 hover:text-white border-white/20 hover:border-white/50'
            }`}
          >
            {isAdmin ? '[ADMIN ON]' : '[MODE ADMIN]'}
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Display: Lowercase slanted akira. wordmark matching the poster */}
        <Link to="/" className="flex items-baseline gap-2 group select-none">
          <span className="text-4xl sm:text-5xl font-black italic tracking-[-0.08em] lowercase leading-none text-white transform -skew-x-6 group-hover:text-[#0055FF] transition">
            akira<span className="text-[#0055FF]">.</span>
          </span>
          <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-white/40 hidden sm:inline border-l border-white/20 pl-2">
            V4.0 // SAAS
          </span>
        </Link>

        {/* Desktop Swiss Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-1.5 text-[11px] font-mono tracking-wider transition relative ${
                isActive(link.path)
                  ? 'text-white font-bold border-b-2 border-[#0055FF] bg-white/5'
                  : 'text-[#8E8E93] hover:text-white hover:bg-white/[0.03]'
              }`}
            >
              <span className="text-[#0055FF] text-[9px] mr-1">[{link.id}]</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          {user ? (
            <Link
              to="/dashboard"
              className="px-5 py-2.5 bg-[#0055FF] hover:bg-[#0044DD] text-white font-mono text-xs font-bold uppercase tracking-widest transition border border-[#0055FF] flex items-center gap-2"
            >
              <span>DASHBOARD MARCHAND</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-xs font-mono uppercase tracking-widest text-[#A1A1A6] hover:text-white border border-transparent hover:border-white/20 transition"
              >
                CONNEXION
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 bg-white hover:bg-[#0055FF] hover:text-white text-black font-mono text-xs font-black uppercase tracking-widest transition border border-white flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
              >
                <span>DÉMARRER</span>
                <span className="text-[10px]">→</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white border border-white/20 hover:bg-white/10"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#050507] px-4 py-6 space-y-4 font-mono">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 text-xs tracking-wider border-l-2 ${
                  isActive(link.path)
                    ? 'border-[#0055FF] text-white bg-white/5 font-bold'
                    : 'border-transparent text-[#8E8E93] hover:text-white'
                }`}
              >
                <span className="text-[#0055FF] text-[10px] mr-2">[{link.id}]</span>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            {user ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3 text-center bg-[#0055FF] text-white font-mono text-xs font-bold uppercase tracking-widest"
              >
                DASHBOARD MARCHAND →
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-2.5 text-center border border-white/20 text-white font-mono text-xs uppercase tracking-widest"
                >
                  CONNEXION
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-2.5 text-center bg-white text-black font-mono text-xs font-bold uppercase tracking-widest"
                >
                  OUVRIR UN COMPTE MARCHAND
                </Link>
              </>
            )}
          </div>
        </div>
      )}

    </header>
  );
}
