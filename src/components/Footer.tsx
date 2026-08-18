import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-white pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" className="inline-block font-serif font-bold text-2xl tracking-widest uppercase text-white">
              MODERN CATERING
            </a>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#B08D57] font-medium">
              Food. Crafted for Moments.
            </p>
            <p className="font-sans text-xs text-gray-400 font-light max-w-sm leading-relaxed pt-2">
              Exceptional food. Beautifully served. Unforgettable occasions. Kerala heritage catering infused with global contemporary fine dining standards.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] font-sans tracking-[0.25em] text-[#B08D57] uppercase font-semibold block mb-4">
              NAVIGATION
            </span>
            <ul className="space-y-2 text-xs font-sans tracking-widest text-gray-300">
              <li><a href="#hero" className="hover:text-[#B08D57] transition-colors">HOME</a></li>
              <li><a href="#services" className="hover:text-[#B08D57] transition-colors">SERVICES</a></li>
              <li><a href="#menu" className="hover:text-[#B08D57] transition-colors">MENU</a></li>
              <li><a href="#events" className="hover:text-[#B08D57] transition-colors">EVENTS</a></li>
              <li><a href="#gallery" className="hover:text-[#B08D57] transition-colors">GALLERY</a></li>
              <li><a href="#about" className="hover:text-[#B08D57] transition-colors">ABOUT</a></li>
              <li><a href="#contact" className="hover:text-[#B08D57] transition-colors">CONTACT</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[10px] font-sans tracking-[0.25em] text-[#B08D57] uppercase font-semibold block mb-4">
              RESERVATIONS & ENQUIRIES
            </span>
            <div className="space-y-3 text-xs font-sans text-gray-300 font-light">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-[#B08D57] shrink-0" />
                <span>Marine Drive, Kochi, Kerala — 682031</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#B08D57] shrink-0" />
                <span>+91 98765 43210 / +91 484 2345678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#B08D57] shrink-0" />
                <span>concierge@moderncatering.in</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4 pt-4">
              <a href="#" className="w-9 h-9 rounded-full border border-white/20 hover:border-[#B08D57] hover:bg-[#B08D57] flex items-center justify-center text-white transition-all" aria-label="Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/20 hover:border-[#B08D57] hover:bg-[#B08D57] flex items-center justify-center text-white transition-all" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-sans text-gray-500 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Modern Catering. All rights reserved.</p>
          <p className="tracking-widest uppercase">
            Crafted by <span className="text-gray-300 font-medium">Amirs Production House . + (91) 9746280190</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
