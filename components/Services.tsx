import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'hair' | 'makeup' | 'spa'>('hair');

  const filteredServices = SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-lumina-500">Our Expertise</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 text-lumina-900">Curated Menu</h2>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-16">
          <div className="flex space-x-12 border-b border-lumina-100 pb-4">
            {['hair', 'makeup', 'spa'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`font-sans text-[11px] uppercase tracking-[0.2em] transition-all duration-500 relative ${
                  activeCategory === cat 
                    ? 'text-lumina-900' 
                    : 'text-lumina-300 hover:text-lumina-500'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <span className="absolute -bottom-4 left-0 w-full h-[1px] bg-lumina-900 animate-fade-in"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredServices.map((service) => (
            <div 
              key={service.id} 
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5] mb-6">
                <div className="absolute inset-0 bg-lumina-900/20 z-10 group-hover:opacity-0 transition-opacity duration-700"></div>
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />
                {/* Hover Overlay with Glassmorphism */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                  <div className="glass w-[90%] p-6 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="font-serif text-xl italic text-lumina-900 mb-2">{service.price}</p>
                    <button className="text-[10px] uppercase tracking-widest text-lumina-900 border-b border-lumina-900 pb-1">Book Now</button>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="font-serif text-2xl text-lumina-900 mb-2 group-hover:text-lumina-500 transition-colors duration-300">{service.title}</h3>
                <p className="text-lumina-600 font-sans text-xs font-light leading-relaxed max-w-xs mx-auto">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;