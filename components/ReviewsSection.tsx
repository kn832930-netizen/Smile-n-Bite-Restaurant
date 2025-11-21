import React from 'react';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: "Payal Gupta",
    rating: 5,
    text: "Jst excellent place to hang around wit frnds enjoyed food n service too"
  },
  {
    id: 2,
    name: "R C",
    rating: 5,
    text: "The restaurant is a great spot for a tasty and filling meal."
  },
  {
    id: 3,
    name: "Khushi Singh",
    rating: 3,
    text: "I ordered a cheese corn pizza, but the staff took my order after 40 minutes."
  }
];

export const ReviewsSection: React.FC = () => {
  return (
    <div className="py-24 px-6 bg-stone-950 min-h-screen flex flex-col items-center">
      <div className="text-center mb-16 max-w-4xl">
        <span className="text-gold-500 uppercase tracking-widest text-sm font-semibold">What Our Guests Say</span>
        <h2 className="text-4xl md:text-5xl font-serif text-white mt-2 mb-6">Guest Reviews</h2>
        <div className="flex items-center justify-center gap-2 text-gold-500 text-2xl">
           <span className="font-bold text-white">4.6</span>
           <div className="flex">
             {[1,2,3,4,5].map(i => (
               <Star key={i} className={`w-6 h-6 ${i <= 4 ? 'fill-current' : i === 5 ? 'fill-current opacity-50' : ''}`} />
             ))}
           </div>
           <span className="text-sm text-stone-400 ml-2">(632 reviews)</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full">
        {REVIEWS.map((review) => (
          <div key={review.id} className="bg-stone-900 p-8 border border-stone-800 relative group hover:-translate-y-2 transition-transform duration-300">
            <Quote className="w-10 h-10 text-gold-500/20 absolute top-4 right-4" />
            <div className="flex gap-1 mb-4 text-gold-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-stone-700'}`} />
              ))}
            </div>
            <p className="text-stone-300 mb-6 leading-relaxed italic">"{review.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-500 font-bold text-xs">
                {review.name.charAt(0)}
              </div>
              <span className="text-sm font-semibold text-stone-200">{review.name}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 p-8 border border-gold-500/30 bg-gradient-to-b from-stone-900 to-stone-950 text-center max-w-2xl rounded-sm">
        <h3 className="text-2xl font-serif text-white mb-2">Reported by 159 people</h3>
        <p className="text-stone-400 mb-4">Price per person: ₹1–200</p>
        <div className="flex flex-wrap gap-2 justify-center">
           <span className="px-3 py-1 border border-stone-700 rounded-full text-xs text-stone-300 uppercase tracking-wider">All you can eat</span>
           <span className="px-3 py-1 border border-stone-700 rounded-full text-xs text-stone-300 uppercase tracking-wider">Private dining room</span>
           <span className="px-3 py-1 border border-stone-700 rounded-full text-xs text-stone-300 uppercase tracking-wider">Vegan options</span>
        </div>
      </div>
    </div>
  );
};