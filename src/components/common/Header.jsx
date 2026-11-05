import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Store, 
  SlidersHorizontal
} from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, isAdmin, setIsAdmin } = useAkira();

  const navLinks = [
    { label: "Fonctionnalités", path: "/features" },
    { label: "Tarifs DZD", path: "/pricing" },
    { label: "Wilaya Intelligence", path: "/dashboard/analytics/locations" },
    { label: "À Propos", path: "/about" },
    { label: "Guides & Analyses", path: "/blog" },
    { label: "FAQ", path: "/faq" },
    { label: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#050507]/95 backdrop-blur-md transition-all">
      {/* Top Clinical Ticker */}
      <div className="bg-black border-b border-white/10 py-1 px-4 text-[11px] font-mono text-[#A1A1A6] flex items-center justify-between">
        <div className="flex items-center gap-2 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0044FF] animate-pulse" />
          <span className="text-white font-bold tracking-wider uppercase">AKIRA OS V4.0</span>
          <span className="hidden sm:inline text-[#6E6E73]">• Moteur Anti-Retour & Logistique 58 Wilayas Algérie</span>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            to="/store/dzair-tech" 
            className="flex items-center gap-1 text-white hover:text-[#0044FF] transition"
          >
            <Store className="w-3 h-3 text-[#0044FF]" />
            <span className="underline">Storefront Démo</span>
          </Link>
          <span className="text-white/20">|</span>
          <button 
            onClick={() => setIsAdmin(!isAdmin)} 
            className={`font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded transition ${
              isAdmin ? 'bg-amber-400 text-black' : 'text-[#A1A1A6] hover:text-white'
            }`}
          >
            {isAdmin ? 'ADMIN ACTIVÉ' : 'MODE ADMIN'}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-baseline gap-2 group select-none">
          <span className="font-display font-black text-3xl sm:text-4xl tracking-[-0.07em] lowercase text-white group-hover:text-[#0044FF] transition">
            akira<span className="text-[#0044FF]">.</span>
          </span>
          <span className="text-[9px] font-mono tracking-mega uppercase text-[#6E6E73] hidden sm:inline">
            V4.0
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition ${
                isActive(link.path)
                  ? 'text-white bg-white/10 font-bold'
                  : 'text-[#A1A1A6] hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          {user ? (
            <Link
              to="/dashboard"
              className="px-5 py-2.5 rounded-full bg-[#0044FF] hover:bg-[#0038D1] text-white font-mono text-xs font-bold uppercase tracking-wider transition shadow-[0_0_20px_-5px_rgba(0,68,255,0.5)] flex items-center gap-2"
            >
              <span>Accéder au Dashboard</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#A1A1A6] hover:text-white transition"
              >
                Connexion
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-full bg-[#0044FF] hover:bg-[#0038D1] text-white font-mono text-xs font-bold uppercase tracking-wider transition shadow-[0_0_20px_-5px_rgba(0,68,255,0.5)]"
              >
                Essai 14 Jours
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#050507] px-4 pt-3 pb-6 space-y-2 font-mono text-xs">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-[#A1A1A6] hover:text-white uppercase tracking-wider"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 rounded-full bg-[#0044FF] text-white font-bold uppercase tracking-wider"
            >
              Dashboard Marchand
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
