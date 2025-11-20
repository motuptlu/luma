import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#FDFCFB]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
           <h2 className="font-serif text-4xl md:text-5xl text-lumina-900">Voices of Lumina</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-10 shadow-sm border border-lumina-50 hover:shadow-lg transition-shadow duration-500 flex flex-col items-center text-center">
               <div className="flex gap-1 text-lumina-400 mb-6">
                 {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
               </div>
               <p className="font-serif text-xl italic text-lumina-800 mb-6 leading-relaxed">
                 "{t.text}"
               </p>
               <div className="w-10 h-[1px] bg-lumina-200 mb-4"></div>
               <span className="font-sans text-[10px] uppercase tracking-widest text-lumina-500">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;