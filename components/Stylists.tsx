import React from 'react';
import { STYLISTS } from '../constants';

const Stylists: React.FC = () => {
  return (
    <section id="stylists" className="py-32 bg-lumina-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-lumina-500">The Artists</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 text-lumina-900">Meet the Collective</h2>
          </div>
          <p className="font-sans text-lumina-600 text-sm max-w-md leading-relaxed">
            Our team is comprised of award-winning stylists and colorists who view hair as their canvas and you as their muse.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STYLISTS.map((stylist) => (
            <div key={stylist.id} className="group relative">
              <div className="relative h-[500px] w-full overflow-hidden">
                <img 
                  src={stylist.image} 
                  alt={stylist.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Floating Name Card */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out border-t border-white/20">
                  <h3 className="font-serif text-2xl text-lumina-900">{stylist.name}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <p className="font-sans text-[10px] uppercase tracking-widest text-lumina-500">{stylist.role}</p>
                    <span className="font-serif italic text-lumina-400 text-sm">{stylist.specialty}</span>
                  </div>
                </div>
              </div>
              
              {/* Name visible when not hovering (Mobile friendly) */}
              <div className="mt-4 md:hidden">
                <h3 className="font-serif text-xl text-lumina-900">{stylist.name}</h3>
                <p className="text-xs text-lumina-500 uppercase tracking-wider">{stylist.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stylists;