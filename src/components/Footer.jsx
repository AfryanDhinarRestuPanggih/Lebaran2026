import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold mb-4">
              Lebaran<span className="text-gold-500">2026</span>
            </h2>
            <p className="text-emerald-100/60 max-w-sm">
              Membangung kebersamaan, menyebarkan kebaikan, dan merayakan kemenangan di hari yang fitrah.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-emerald-950 transition-all transform hover:scale-110">
              <Instagram size={24} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-emerald-950 transition-all transform hover:scale-110">
              <Facebook size={24} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-emerald-950 transition-all transform hover:scale-110">
              <Twitter size={24} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-emerald-950 transition-all transform hover:scale-110">
              <Youtube size={24} />
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 text-center text-emerald-100/40 text-sm">
          <p>© 2026 Lebaran Digital. Seluruh hak cipta dilindungi.</p>
          <div className="mt-4 flex justify-center gap-8">
            <a href="#" className="hover:text-gold-400 transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
