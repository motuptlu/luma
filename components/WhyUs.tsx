import React from 'react';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { month: 'Jan', satisfaction: 92 },
  { month: 'Feb', satisfaction: 94 },
  { month: 'Mar', satisfaction: 95 },
  { month: 'Apr', satisfaction: 98 },
  { month: 'May', satisfaction: 97 },
  { month: 'Jun', satisfaction: 99 },
];

const WhyUs: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        <div className="md:w-1/2">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-lumina-500">Excellence</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 text-lumina-900 mb-6">
            Consistency in Perfection
          </h2>
          <p className="font-sans text-lumina-800 leading-relaxed mb-8">
             Our commitment to quality is measurable. We track our client satisfaction continuously to ensure every visit exceeds expectations. 
             Lumina isn't just about hair; it's about the consistent delivery of confidence.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="border-l-2 border-lumina-500 pl-4">
              <h4 className="font-serif text-3xl text-lumina-900">2.5k+</h4>
              <p className="text-xs font-sans uppercase tracking-wider text-lumina-500">Happy Clients</p>
            </div>
            <div className="border-l-2 border-lumina-500 pl-4">
              <h4 className="font-serif text-3xl text-lumina-900">15+</h4>
              <p className="text-xs font-sans uppercase tracking-wider text-lumina-500">Awards Won</p>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 h-64 md:h-80 w-full">
           <h3 className="font-serif text-lg text-center mb-4 text-lumina-800">Client Satisfaction Index (2024)</h3>
           <ResponsiveContainer width="100%" height="100%">
             <LineChart data={data}>
               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
               <XAxis 
                 dataKey="month" 
                 axisLine={false} 
                 tickLine={false} 
                 tick={{fontFamily: 'Montserrat', fontSize: 10, fill: '#9A7D6A'}} 
               />
               <Tooltip 
                 contentStyle={{ backgroundColor: '#fff', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                 itemStyle={{ fontFamily: 'Montserrat', fontSize: 12, color: '#2C231E' }}
               />
               <Line 
                 type="monotone" 
                 dataKey="satisfaction" 
                 stroke="#B89782" 
                 strokeWidth={2} 
                 dot={{ r: 4, fill: '#B89782', strokeWidth: 0 }} 
                 activeDot={{ r: 6 }} 
               />
             </LineChart>
           </ResponsiveContainer>
        </div>

      </div>
    </section>
  );
};

export default WhyUs;