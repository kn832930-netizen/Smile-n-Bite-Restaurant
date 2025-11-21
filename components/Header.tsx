import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { ViewState } from '../types';
import { Menu, X, Utensils } from 'lucide-react';

interface HeaderProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onChangeView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed w-full z-50 transition-all duration-500 ${
    isScrolled ? 'bg-stone-950/90 backdrop-blur-md py-4 shadow-lg border-b border-stone-800' : 'bg-transparent py-6'
  }`;

  return (
    <header className={navClasses}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => onChangeView('home')}
        >
          <Utensils className="w-6 h-6 text-gold-500 transition-transform group-hover:rotate-12" />
          <span className="text-2xl font-serif font-bold tracking-widest text-stone-100 uppercase">
            Smile 'n' Bite
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => onChangeView(link.id as ViewState)}
              className={`text-sm uppercase tracking-widest transition-colors duration-300 ${
                currentView === link.id ? 'text-gold-500 font-semibold' : 'text-stone-300 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => onChangeView('reservations')}
            className="ml-4 px-5 py-2 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-stone-950 transition-all duration-300 text-xs uppercase tracking-widest font-bold"
          >
            Book Table
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-stone-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-stone-900 border-b border-stone-800 shadow-xl">
          <div className="flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onChangeView(link.id as ViewState);
                  setIsMobileMenuOpen(false);
                }}
                className={`py-3 px-6 text-left uppercase tracking-wider ${
                  currentView === link.id ? 'text-gold-500 bg-stone-800' : 'text-stone-300'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};