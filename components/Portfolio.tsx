import React, { useRef, useEffect } from 'react';
import { PORTFOLIO_IMAGES } from '../constants';

const Portfolio: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Simple auto-scroll or just horizontal scroll enabling
  // For this demo, we stick to native horizontal scroll with hiding scrollbars
  
  return (
    <section id="portfolio" className="py-24 bg-lumina-900 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end text-white">
         <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-lumina-300">Lookbook</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4">Signature Works</h2>
         </div>
         <div className="hidden md:block font-sans text-xs tracking-widest text-lumina-300">SCROLL TO EXPLORE &rarr;</div>
      </div>

      <div 
        className="flex overflow-x-auto space-x-8 pb-12 px-6 md:px-12 no-scrollbar"
        ref={scrollRef}
      >
        {PORTFOLIO_IMAGES.map((img, index) => (
          <div 
            key={index} 
            className="min-w-[300px] md:min-w-[400px] h-[500px] relative group overflow-hidden flex-shrink-0"
          >
            <img 
              src={img} 
              alt={`Portfolio ${index}`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;