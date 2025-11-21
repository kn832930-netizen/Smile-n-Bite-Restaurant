import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { ReservationForm } from './components/ReservationForm';
import { AISommelier } from './components/AISommelier';
import { Footer } from './components/Footer';
import { ReviewsSection } from './components/ReviewsSection';
import { ViewState } from './types';

const ContactView = () => (
  <div className="min-h-screen bg-stone-900 flex items-center justify-center px-6 pt-24">
    <div className="text-center max-w-2xl space-y-8 animate-fade-in">
       <h2 className="text-4xl md:text-5xl font-serif text-white">Get in Touch</h2>
       <p className="text-stone-400 leading-relaxed text-lg">
         Whether you're planning a private party or simply have a question about our thalis, 
         our team is here to assist you.
       </p>
       <div className="grid md:grid-cols-2 gap-8 pt-8">
         <div className="p-8 border border-stone-800 bg-stone-950 hover:border-gold-500/50 transition-colors duration-300">
           <h3 className="text-gold-500 font-serif text-2xl mb-2">Events & Parties</h3>
           <p className="text-stone-400">contact@smilenbite.com</p>
           <p className="text-stone-500 text-sm mt-2">078618 05790</p>
         </div>
         <div className="p-8 border border-stone-800 bg-stone-950 hover:border-gold-500/50 transition-colors duration-300">
           <h3 className="text-gold-500 font-serif text-2xl mb-2">Visit Us</h3>
           <p className="text-stone-400">Sonorous Business Gateway</p>
           <p className="text-stone-500 text-sm mt-2">Vapi, Gujarat</p>
         </div>
       </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  return (
    <div className="bg-stone-950 min-h-screen flex flex-col text-stone-200 font-sans selection:bg-gold-500/30 selection:text-white">
      <Header currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="flex-grow">
        {currentView === 'home' && <Hero onCtaClick={setCurrentView} />}
        {currentView === 'menu' && <MenuSection />}
        {currentView === 'reviews' && <ReviewsSection />}
        {currentView === 'reservations' && <ReservationForm />}
        {currentView === 'contact' && <ContactView />}
      </main>

      <Footer />
      <AISommelier />
    </div>
  );
};

export default App;