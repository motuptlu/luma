import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Clock, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  const instaImages = [
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=200&h=200&fit=crop',
  ];

  return (
    <footer className="bg-lumina-900 text-white overflow-hidden">
      {/* Instagram Strip */}
      <div className="w-full overflow-hidden bg-black py-0">
        <div className="flex animate-marquee whitespace-nowrap">
          {instaImages.map((img, i) => (
             <div key={i} className="w-[200px] h-[200px] flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer">
               <img src={img} className="w-full h-full object-cover" alt="Instagram" />
             </div>
          ))}
           {instaImages.map((img, i) => (
             <div key={`dup-${i}`} className="w-[200px] h-[200px] flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer">
               <img src={img} className="w-full h-full object-cover" alt="Instagram" />
             </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          
          {/* Brand */}
          <div className="space-y-8">
            <h2 className="font-serif text-4xl tracking-[0.2em]">LUMINA</h2>
            <p className="font-sans text-xs text-white/60 leading-loose max-w-xs tracking-wide">
              Redefining luxury beauty with a fusion of modern aesthetics, technology, and timeless elegance.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h3 className="font-serif text-2xl italic text-white/90">Atelier</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-xs font-sans text-white/70 tracking-wide">
                <MapPin className="w-4 h-4 mt-0.5 text-lumina-300" />
                <span>128 Madison Ave<br/>New York, NY 10016</span>
              </li>
              <li className="flex items-center gap-4 text-xs font-sans text-white/70 tracking-wide">
                <Phone className="w-4 h-4 text-lumina-300" />
                <span>+1 (212) 555-0198</span>
              </li>
              <li className="flex items-start gap-4 text-xs font-sans text-white/70 tracking-wide">
                <Clock className="w-4 h-4 mt-0.5 text-lumina-300" />
                <div>
                  <p>Mon - Fri: 9am - 8pm</p>
                  <p>Sat: 10am - 6pm</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h3 className="font-serif text-2xl italic text-white/90">The Edit</h3>
            <p className="text-xs font-sans text-white/60 tracking-wide">Join our inner circle for exclusive style trends.</p>
            <form className="flex border-b border-white/20 pb-2 pt-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent border-none outline-none text-white placeholder-white/40 w-full text-xs font-sans tracking-wider"
              />
              <button className="text-[10px] uppercase tracking-[0.2em] hover:text-lumina-300 transition-colors">
                Subscribe
              </button>
            </form>
          </div>

        </div>
        
        <div className="mt-20 pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center">
          <p className="font-sans text-[10px] text-white/30 uppercase tracking-widest mb-4 md:mb-0">
            © 2024 Lumina Salon.
          </p>
          <div className="flex gap-6">
             <a href="#" className="font-sans text-[10px] text-white/30 hover:text-white uppercase tracking-widest">Privacy</a>
             <a href="#" className="font-sans text-[10px] text-white/30 hover:text-white uppercase tracking-widest">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;