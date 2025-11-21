import React, { useState } from 'react';
import { Button } from './Button';
import { Calendar, Clock, Users } from 'lucide-react';

export const ReservationForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 bg-stone-900">
        <div className="text-center max-w-lg p-8 border border-gold-500/30 bg-stone-950 shadow-2xl rounded-sm">
          <div className="text-gold-500 text-5xl mb-4 font-serif">Thank You!</div>
          <h3 className="text-2xl text-white mb-4">Reservation Request Received</h3>
          <p className="text-stone-400">We have received your request. We will confirm your table via phone/email shortly.</p>
          <button 
            onClick={() => setSubmitted(false)} 
            className="mt-8 text-sm text-gold-500 underline hover:text-gold-400"
          >
            Make another booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-24 px-4 bg-stone-900 min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      
      <div className="max-w-4xl w-full bg-stone-950 border border-stone-800 p-8 md:p-12 shadow-2xl relative z-10 flex flex-col md:flex-row gap-12">
        
        {/* Info Side */}
        <div className="md:w-1/3 space-y-8 border-r border-stone-800 pr-8">
          <div>
            <h3 className="text-gold-500 uppercase tracking-widest text-xs font-bold mb-2">Opening Hours</h3>
            <div className="text-stone-300 space-y-1">
              <p>Mon - Sun</p>
              <p className="font-serif text-xl">11:00 AM - 10:30 PM</p>
            </div>
          </div>
          <div>
            <h3 className="text-gold-500 uppercase tracking-widest text-xs font-bold mb-2">Contact</h3>
            <div className="text-stone-300 space-y-1">
              <p>078618 05790</p>
              <p>contact@smilenbite.com</p>
            </div>
          </div>
          <div>
            <h3 className="text-gold-500 uppercase tracking-widest text-xs font-bold mb-2">Location</h3>
            <p className="text-stone-300 text-sm">
              Second Floor 224 & 225,<br/>
              Sonorous the business gateway,<br/>
              Silvasa Rd, Vapi, Gujarat
            </p>
          </div>
        </div>

        {/* Form Side */}
        <div className="md:w-2/3">
          <h2 className="text-3xl font-serif text-white mb-8">Book a Table</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-stone-500">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-gold-500" />
                  <input 
                    type="date" 
                    required 
                    className="w-full bg-stone-900 border border-stone-800 text-stone-200 pl-10 pr-4 py-3 focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-stone-500">Time</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 w-4 h-4 text-gold-500" />
                  <select 
                    required 
                    className="w-full bg-stone-900 border border-stone-800 text-stone-200 pl-10 pr-4 py-3 focus:border-gold-500 focus:outline-none appearance-none"
                  >
                    <option>11:00 AM</option>
                    <option>12:00 PM</option>
                    <option>1:00 PM</option>
                    <option>2:00 PM</option>
                    <option>7:00 PM</option>
                    <option>8:00 PM</option>
                    <option>9:00 PM</option>
                    <option>10:00 PM</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-stone-500">Guests</label>
              <div className="relative">
                <Users className="absolute left-3 top-3 w-4 h-4 text-gold-500" />
                <select 
                  required 
                  className="w-full bg-stone-900 border border-stone-800 text-stone-200 pl-10 pr-4 py-3 focus:border-gold-500 focus:outline-none appearance-none"
                >
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5 People</option>
                  <option>6+ People (Private Room Request)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-stone-500">Full Name</label>
              <input 
                type="text" 
                required 
                placeholder="John Doe"
                className="w-full bg-stone-900 border border-stone-800 text-stone-200 px-4 py-3 focus:border-gold-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-stone-500">Special Requests</label>
              <textarea 
                rows={3}
                placeholder="Birthday, Anniversary, Vegan options needed, etc."
                className="w-full bg-stone-900 border border-stone-800 text-stone-200 px-4 py-3 focus:border-gold-500 focus:outline-none transition-colors resize-none"
              />
            </div>

            <Button type="submit" className="w-full mt-4">Confirm Reservation</Button>
          </form>
        </div>
      </div>
    </div>
  );
};