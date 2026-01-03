
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="bg-white rounded-[3rem] p-10 sm:p-16 child-friendly-shadow border border-orange-50 text-center">
        <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-8">
           <svg className="w-12 h-12 text-teal-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
           </svg>
        </div>
        <h2 className="text-4xl font-black text-teal-900 mb-6">About Yitem Labs</h2>
        <p className="text-xl text-gray-600 leading-relaxed mb-8">
          Yitem Labs is an educational corner of the internet dedicated to <strong>"Engineering ideas for curious kids."</strong> We believe that every child is a natural engineer, constantly exploring, asking "why," and trying to understand how the world fits together.
        </p>
        <p className="text-xl text-gray-600 leading-relaxed mb-12">
          Our mission is to provide calm, safe, and high-quality educational content that sparks imagination and fosters a lifelong love for learning, science, and the environment.
        </p>
        
        <div className="pt-8 border-t border-orange-50">
          <p className="text-orange-600 font-bold tracking-widest uppercase text-xs mb-2">The Creator</p>
          <p className="text-2xl font-bold text-teal-800">Yitemgeta Fantu Golla</p>
          <p className="text-gray-400 mt-2 italic">Building tools for the next generation of thinkers.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
