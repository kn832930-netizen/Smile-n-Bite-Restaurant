import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { ViewState } from '../types';
import { Star } from 'lucide-react';

// High-quality aesthetic images for the background slider
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop", // Warm luxury interior
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop", // Modern dark aesthetic
  "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=2070&auto=format&fit=crop", // Fine dining setting
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop", // Atmospheric bar/dining
];

interface HeroProps {
  onCtaClick: (view: ViewState) => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance the slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-stone-950">
      
      {/* Background Carousel */}
      {HERO_IMAGES.map((img, index) => (
        <div 
          key={img}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={img} 
            alt={`Restaurant Ambience ${index + 1}`} 
            className="w-full h-full object-cover scale-105"
          />
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-stone-950/30" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-center gap-2 animate-fade-in-up text-gold-500 mb-2">
           <div className="flex">
             {[1,2,3,4,5].map(i => (
               <Star key={i} className={`w-4 h-4 ${i <= 4 ? 'fill-current' : i === 5 ? 'fill-current opacity-50' : ''}`} />
             ))}
           </div>
           <span className="text-sm tracking-widest uppercase font-semibold shadow-black drop-shadow-md">4.6 Rating (632 Reviews)</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-medium leading-tight tracking-tight drop-shadow-2xl">
          Smile 'n' <span className="italic text-gold-500">Bite</span>
        </h1>
        <p className="text-stone-200 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed drop-shadow-lg">
          Experience our famous Unlimited Italian & Chinese Thalis.<br/>
          Delicious food, great vibes, and unforgettable memories.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center pt-6">
          <Button size="lg" onClick={() => onCtaClick('reservations')}>
            Book a Table
          </Button>
          <Button variant="outline" size="lg" onClick={() => onCtaClick('menu')} className="bg-stone-950/30 backdrop-blur-sm">
            View Our Menu
          </Button>
        </div>
      </div>
      
      {/* Slider Indicators */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {HERO_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'w-8 bg-gold-500' : 'w-2 bg-stone-500 hover:bg-stone-300'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-400 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
      </div>
    </section>
  );
};