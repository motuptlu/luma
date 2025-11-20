import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-lumina-50 relative overflow-hidden">
      {/* Decorative background text */}
      <div className="absolute top-20 -left-20 font-serif text-[200px] leading-none text-lumina-100 opacity-50 select-none pointer-events-none z-0">
        Lumina
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          <div className="md:w-1/2 relative group">
            <div className="relative z-10 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1521590832169-bda15f362b33?q=80&w=1000&auto=format&fit=crop" 
                alt="Salon Interior" 
                className="w-full h-[600px] object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
              />
            </div>
            {/* Image Accent */}
            <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 border border-lumina-300 -z-0 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2"></div>
          </div>

          <div className="md:w-1/2 md:pl-10">
            <span className="block font-sans text-[10px] uppercase tracking-[0.3em] text-lumina-500 mb-6">
              The Philosophy
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-lumina-900 mb-8 leading-tight">
              We curate <br/>
              <span className="italic text-lumina-600">confidence.</span>
            </h2>
            <p className="font-sans text-lumina-800 leading-loose mb-8 font-light text-sm md:text-base">
              Established in 2024, Lumina was born from a desire to create a space where beauty isn't just maintained, but celebrated. We believe that hair is the most versatile accessory you own. 
            </p>
            <p className="font-sans text-lumina-800 leading-loose mb-12 font-light text-sm md:text-base">
              Our team of master stylists and colorists combine technical precision with an artist's eye, ensuring that every cut, color, and treatment is bespoke to your essence.
            </p>
            
            <div className="grid grid-cols-2 gap-8 border-t border-lumina-200 pt-8">
              <div>
                <h4 className="font-serif text-4xl text-lumina-900 mb-1">2.5k+</h4>
                <p className="font-sans text-[10px] uppercase tracking-wider text-lumina-500">Loyal Clients</p>
              </div>
              <div>
                <h4 className="font-serif text-4xl text-lumina-900 mb-1">15+</h4>
                <p className="font-sans text-[10px] uppercase tracking-wider text-lumina-500">Industry Awards</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;