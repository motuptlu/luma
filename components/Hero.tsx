import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-lumina-200">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-80 scale-105 animate-slow-zoom"
          >
            {/* Using a high-quality placeholder stock video */}
            <source src="https://cdn.coverr.co/videos/coverr-hair-salon-treatment-5343/1080p.mp4" type="video/mp4" />
            <img 
              src="https://images.unsplash.com/photo-1633681926022-84c23e8cb246?q=80&w=2000&auto=format&fit=crop" 
              alt="Salon Ambience" 
              className="w-full h-full object-cover"
            />
          </video>
          {/* Gradients for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-lumina-50/90"></div>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`relative z-10 text-center px-6 max-w-5xl mx-auto transition-all duration-1000 delay-300 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <p className="font-sans text-xs md:text-sm uppercase tracking-[0.5em] text-white mb-6 drop-shadow-md">
          Paris • New York • Tokyo
        </p>
        
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-white mb-8 leading-[0.9] tracking-tight drop-shadow-lg">
          <span className="block opacity-90">Beauty in</span>
          <span className="block italic font-light text-white/90">Motion</span>
        </h1>
        
        <p className="font-sans text-white/90 text-sm md:text-base max-w-lg mx-auto mb-12 leading-loose tracking-wide drop-shadow-md">
          A sanctuary of transformative aesthetics. Experience the fusion of precision artistry and luxury wellness.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a 
            href="#booking"
            className="bg-white/90 backdrop-blur-sm text-lumina-900 px-10 py-4 font-sans text-[11px] uppercase tracking-[0.2em] hover:bg-lumina-900 hover:text-white transition-all duration-500 min-w-[200px]"
          >
            Book Appointment
          </a>
          <a 
            href="#services"
            className="border border-white/60 text-white px-10 py-4 font-sans text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-lumina-900 transition-all duration-500 min-w-[200px]"
          >
            Explore Menu
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-float opacity-70 hover:opacity-100 transition-opacity cursor-pointer z-20">
        <a href="#about">
          <ChevronDown className="text-lumina-900 w-10 h-10 font-thin" strokeWidth={1} />
        </a>
      </div>
    </section>
  );
};

export default Hero;