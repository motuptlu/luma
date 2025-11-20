import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenAI: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenAI }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Stylists', href: '#stylists' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-700 ease-in-out ${
        scrolled 
          ? 'glass py-4 shadow-sm' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group relative z-50">
          <span className={`font-serif text-3xl tracking-[0.15em] font-medium ${scrolled ? 'text-lumina-900' : 'text-lumina-900 md:text-white'} transition-colors duration-500`}>
            LUMINA
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`font-sans text-[11px] uppercase tracking-[0.25em] font-medium transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] hover:after:w-full after:transition-all after:duration-500 ${
                scrolled 
                  ? 'text-lumina-800 hover:text-lumina-500 after:bg-lumina-500' 
                  : 'text-white/90 hover:text-white after:bg-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onOpenAI}
            className={`flex items-center gap-2 px-6 py-2.5 font-sans text-[11px] uppercase tracking-widest transition-all duration-500 rounded-sm border ${
              scrolled
                ? 'border-lumina-900 text-lumina-900 hover:bg-lumina-900 hover:text-white'
                : 'border-white/50 text-white hover:bg-white hover:text-lumina-900 backdrop-blur-sm'
            }`}
          >
            <Sparkles size={14} />
            <span>Aura AI</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden z-50 ${scrolled ? 'text-lumina-900' : 'text-lumina-900'}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-lumina-50 z-40 flex flex-col items-center justify-center gap-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
        }`}
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        
        {navLinks.map((link, i) => (
          <a 
            key={link.name} 
            href={link.href} 
            className="font-serif text-4xl text-lumina-900 hover:text-lumina-500 transition-all duration-500 transform translate-y-0 hover:-translate-y-1"
            style={{ transitionDelay: `${i * 50}ms` }}
            onClick={() => setMobileMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <button 
          onClick={() => { onOpenAI(); setMobileMenuOpen(false); }}
          className="mt-8 flex items-center gap-3 border border-lumina-900 text-lumina-900 px-8 py-4 uppercase tracking-[0.2em] text-xs hover:bg-lumina-900 hover:text-white transition-all duration-500"
        >
          <Sparkles size={16} />
          Consult Aura
        </button>
      </div>
    </nav>
  );
};

export default Navbar;