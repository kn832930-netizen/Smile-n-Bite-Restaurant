import React from 'react';
import { MENU_CATEGORIES } from '../constants';

export const MenuSection: React.FC = () => {
  return (
    <div className="py-24 px-6 bg-stone-950 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold-500 uppercase tracking-widest text-sm font-semibold">Delicious & Affordable</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mt-2 mb-6">Our Menu</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto" />
        </div>

        <div className="space-y-20">
          {MENU_CATEGORIES.map((category) => (
            <div key={category.id} className="animate-fade-in">
              <h3 className="text-3xl font-serif text-gold-400 mb-8 border-b border-stone-800 pb-4 inline-block pr-12">
                {category.label}
              </h3>
              
              <div className="grid gap-8 md:grid-cols-2">
                {category.items.map((item) => (
                  <div key={item.id} className="group bg-stone-900/50 p-4 border border-stone-900 hover:border-gold-500/20 transition-colors rounded-sm flex gap-4 items-start">
                    
                    {/* Image */}
                    {item.image && (
                      <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 overflow-hidden rounded-sm">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-lg md:text-xl font-medium text-stone-200 group-hover:text-gold-400 transition-colors truncate pr-4">
                          {item.name}
                        </h4>
                        <span className="text-gold-500 font-serif text-lg whitespace-nowrap">₹{item.price}</span>
                      </div>
                      
                      <p className="text-stone-400 text-sm leading-relaxed font-light line-clamp-2 md:line-clamp-3 mb-2">
                        {item.description}
                      </p>
                      
                      {item.dietary && (
                        <div className="flex gap-2">
                          {item.dietary.map(tag => (
                            <span key={tag} className="text-[10px] uppercase tracking-wider border border-stone-700 px-1.5 py-0.5 rounded text-stone-500">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};