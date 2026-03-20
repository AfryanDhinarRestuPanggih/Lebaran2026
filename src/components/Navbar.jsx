import React, { useState, useEffect } from 'react';
import { Menu, X, Moon } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Tentang', href: '#about' },
    { name: 'Ucapan', href: '#greeting' },
    { name: 'Galeri', href: '#gallery' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className={`text-2xl font-bold tracking-tight ${scrolled ? 'text-emerald-800' : 'text-white'}`}>
              Lebaran<span className="text-gold-500">2026</span>
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-gold-500 ${scrolled ? 'text-emerald-900' : 'text-white'}`}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#greeting" 
                className={`ml-4 px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 ${scrolled ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-gold-500 text-emerald-900 hover:bg-gold-600'}`}
              >
                Kirim Ucapan
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md ${scrolled ? 'text-emerald-800 hover:text-emerald-600' : 'text-white hover:text-gold-400 focus:outline-none'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-b border-emerald-100">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 rounded-md text-base font-medium text-emerald-900 hover:bg-emerald-50 hover:text-emerald-600"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 pb-2 px-3">
             <a 
              href="#greeting" 
              onClick={() => setIsOpen(false)}
              className="w-full block text-center px-5 py-3 rounded-xl bg-emerald-600 text-white font-bold"
            >
              Kirim Ucapan
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
