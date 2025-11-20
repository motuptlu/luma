import React from 'react';

const Booking: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-lumina-100 relative">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row gap-16">
        
        <div className="lg:w-1/2">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-lumina-500">Reservations</span>
          <h2 className="font-serif text-4xl md:text-6xl mt-4 text-lumina-900 mb-6">
            Begin Your <br/><span className="italic text-lumina-600">Transformation</span>
          </h2>
          <p className="font-sans text-lumina-800 mb-10 leading-loose font-light">
            Select your preferred date and service. For bespoke color corrections or bridal parties, please contact our concierge directly.
          </p>
          
          <div className="bg-white p-8 shadow-sm">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="group">
                   <label className="block font-sans text-[10px] uppercase tracking-widest text-lumina-500 mb-2">First Name</label>
                   <input type="text" className="w-full border-b border-lumina-200 pb-2 focus:border-lumina-800 outline-none transition-colors bg-transparent" />
                </div>
                <div className="group">
                   <label className="block font-sans text-[10px] uppercase tracking-widest text-lumina-500 mb-2">Last Name</label>
                   <input type="text" className="w-full border-b border-lumina-200 pb-2 focus:border-lumina-800 outline-none transition-colors bg-transparent" />
                </div>
              </div>
              <div>
                 <label className="block font-sans text-[10px] uppercase tracking-widest text-lumina-500 mb-2">Email Address</label>
                 <input type="email" className="w-full border-b border-lumina-200 pb-2 focus:border-lumina-800 outline-none transition-colors bg-transparent" />
              </div>
              <div>
                 <label className="block font-sans text-[10px] uppercase tracking-widest text-lumina-500 mb-2">Service Type</label>
                 <select className="w-full border-b border-lumina-200 pb-2 focus:border-lumina-800 outline-none transition-colors bg-transparent font-serif text-lg text-lumina-900">
                   <option>Select a service...</option>
                   <option>Couture Cut</option>
                   <option>Balayage</option>
                   <option>Treatment</option>
                 </select>
              </div>
              <button className="w-full bg-lumina-900 text-white py-4 font-sans text-xs uppercase tracking-[0.2em] hover:bg-lumina-700 transition-colors mt-4">
                Request Appointment
              </button>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 relative h-[600px] hidden lg:block">
           <img 
             src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2036&auto=format&fit=crop" 
             alt="Booking Visual" 
             className="w-full h-full object-cover"
           />
           <div className="absolute top-10 -left-10 bg-white p-8 shadow-lg max-w-xs">
             <h4 className="font-serif text-2xl text-lumina-900 mb-2">Opening Hours</h4>
             <ul className="space-y-2 font-sans text-xs text-lumina-600">
               <li className="flex justify-between"><span>Mon - Fri</span> <span>9:00 AM - 8:00 PM</span></li>
               <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 6:00 PM</span></li>
               <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
             </ul>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Booking;