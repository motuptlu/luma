import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Stylists from './components/Stylists';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Booking from './components/Booking';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';

const App: React.FC = () => {
  const [isAIOpen, setIsAIOpen] = useState(false);

  return (
    <div className="relative bg-[#FDFCFB] overflow-x-hidden">
      <Navbar onOpenAI={() => setIsAIOpen(true)} />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Stylists />
        <Portfolio />
        <Pricing />
        <Testimonials />
        
        {/* Floating CTA Strip before footer */}
        <section className="py-20 bg-lumina-900 text-white text-center relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
           <div className="relative z-10">
             <p className="font-serif text-3xl md:text-5xl italic mb-8">"Luxury is in each detail."</p>
             <button 
                onClick={() => setIsAIOpen(true)}
                className="border border-white/50 px-10 py-4 font-sans text-xs uppercase tracking-[0.25em] hover:bg-white hover:text-lumina-900 transition-all duration-500"
             >
                Chat with Aura
             </button>
           </div>
        </section>
        
        <Booking />
      </main>

      <Footer />
      
      <AIConsultant isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
    </div>
  );
};

export default App;