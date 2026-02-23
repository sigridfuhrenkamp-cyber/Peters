import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, Terminal } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ermittlung', href: '#beliefs' },
    { name: 'Einsatzberichte', href: '#news' },
    { name: 'Verlauf', href: '#timeline' },
    { name: 'Forensik', href: '#forensics' },
  ];

  return (
    <nav className={`fixed top-8 md:top-8 left-0 w-full z-50 transition-all duration-300 border-b ${
      isScrolled 
        ? 'bg-cyber-bg/95 backdrop-blur-md py-3 border-cyber-border shadow-2xl' 
        : 'bg-transparent py-6 border-transparent'
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="bg-cyber-red p-2 rounded-sm group-hover:bg-white transition-colors">
            <Shield className="text-white group-hover:text-cyber-red" size={24} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tighter text-white uppercase">Cybercrime Unit</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-cyber-red font-bold">Special Investigation Taskforce</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] font-bold uppercase tracking-widest text-slate-400 hover:text-cyber-red transition-colors flex items-center gap-2"
            >
              <span className="text-cyber-red/50 opacity-0 group-hover:opacity-100 transition-opacity">/</span>
              {link.name}
            </a>
          ))}
          <div className="h-4 w-[1px] bg-cyber-border mx-2"></div>
          <button className="flex items-center gap-2 px-5 py-2 bg-cyber-surface border border-cyber-border text-white text-[11px] font-bold uppercase tracking-widest hover:bg-cyber-red hover:border-cyber-red transition-all">
            <Terminal size={14} />
            Secure Login
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-cyber-bg border-b border-cyber-border py-8 px-4 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-bold uppercase tracking-widest text-white border-b border-cyber-border pb-4"
            >
              {link.name}
            </a>
          ))}
          <button className="w-full py-4 bg-cyber-red text-white text-xs font-bold uppercase tracking-widest">
            Secure Login
          </button>
        </div>
      )}
    </nav>
  );
};
