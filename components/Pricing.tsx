import React from 'react';
import { PRICING_MENU } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-lumina-500">Investment</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 text-lumina-900">Service Menu</h2>
        </div>

        <div className="space-y-6">
          {PRICING_MENU.map((item, index) => (
            <div 
              key={index} 
              className="flex items-end justify-between group hover:bg-lumina-50 p-4 rounded-sm transition-colors duration-300 border-b border-dashed border-lumina-200"
            >
              <div className="flex-1">
                <h3 className="font-serif text-xl text-lumina-900 group-hover:text-lumina-600 transition-colors">{item.name}</h3>
              </div>
              <div className="flex-1 mx-4 mb-2 border-b border-lumina-100 hidden md:block"></div>
              <div>
                <span className="font-sans text-sm font-medium text-lumina-900">{item.price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="font-sans text-xs text-lumina-500 italic">
            *Prices may vary based on hair length, texture, and stylist level.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;