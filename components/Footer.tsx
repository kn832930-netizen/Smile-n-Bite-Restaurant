import React from 'react';
import { Instagram, Facebook, Twitter, Utensils, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 border-t border-stone-900 text-stone-400 py-12 md:py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          
          {/* Brand */}
          <div className="space-y-6 max-w-sm">
            <div className="flex items-center gap-2 text-stone-100">
              <Utensils className="w-5 h-5 text-gold-500" />
              <span className="text-xl font-serif font-bold tracking-widest uppercase">Smile 'n' Bite</span>
            </div>
            <p className="text-sm leading-relaxed text-stone-500">
              Located in Sonorous. A great spot for a tasty and filling meal. 
              Service options include All you can eat, Private dining room, and Vegan options.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 rounded-full bg-stone-900 hover:bg-gold-500 hover:text-stone-950 transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-stone-900 hover:bg-gold-500 hover:text-stone-950 transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-stone-900 hover:bg-gold-500 hover:text-stone-950 transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-gold-500 uppercase tracking-widest text-xs font-bold">Contact</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3 group cursor-pointer">
                <MapPin className="w-4 h-4 text-stone-600 group-hover:text-gold-500 transition-colors mt-1 shrink-0" />
                <span className="group-hover:text-stone-200 transition-colors">
                  2nd Floor 224 & 225, Sonorous Gateway,<br />
                  Silvasa Rd, Vapi, Gujarat 396191
                </span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <Phone className="w-4 h-4 text-stone-600 group-hover:text-gold-500 transition-colors shrink-0" />
                <span className="group-hover:text-stone-200 transition-colors">078618 05790</span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <Mail className="w-4 h-4 text-stone-600 group-hover:text-gold-500 transition-colors shrink-0" />
                <span className="group-hover:text-stone-200 transition-colors">contact@smilenbite.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-6 w-full md:w-auto">
            <h4 className="text-gold-500 uppercase tracking-widest text-xs font-bold">Opening Hours</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-8 border-b border-stone-900 pb-2">
                <span className="text-stone-500">Mon - Sun</span>
                <span className="text-stone-200 font-serif">Open · Closes 10:30 PM</span>
              </div>
            </div>
          </div>

        </div>
        
        <div className="border-t border-stone-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-600 tracking-wider uppercase">
          <span>&copy; 2024 Smile 'n' Bite. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-stone-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};