
import React from 'react';
import { Module } from '../types';
import { Link } from 'react-router-dom';

const ModuleCard: React.FC<{ module: Module }> = ({ module }) => {
  const isPublished = module.status === 'published';

  if (!isPublished) {
    return (
      <div className="bg-transparent border-2 border-dashed border-gray-200 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center opacity-60">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-400 mb-1">{module.title}</h3>
        <p className="text-xs font-semibold text-gray-300 uppercase tracking-widest">Coming Soon</p>
      </div>
    );
  }

  return (
    <Link 
      to={`/module/${module.id}`}
      className="group bg-white rounded-[2rem] overflow-hidden child-friendly-shadow transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border border-transparent hover:border-teal-50"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <img 
          src={module.thumbnailUrl || `https://picsum.photos/seed/${module.id}/800/600`} 
          alt={module.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-teal-800 text-[10px] font-extrabold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
          Ages {module.ageRange}
        </div>
      </div>
      <div className="p-8">
        <h3 className="text-xl font-extrabold text-gray-800 leading-tight mb-2 group-hover:text-teal-700 transition-colors">
          {module.title}
        </h3>
        <p className="text-gray-500 text-sm font-medium leading-relaxed mb-6">
          {module.subtitle}
        </p>
        <div className="flex items-center text-orange-600 font-bold text-xs uppercase tracking-widest">
          Explore Module 
          <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  );
};

const Home: React.FC<{ modules: Module[] }> = ({ modules }) => {
  const publishedModules = modules.filter(m => m.status === 'published').sort((a, b) => a.order - b.order);
  const unpublishedModules = modules.filter(m => m.status !== 'published').sort((a, b) => a.order - b.order);
  
  // Flagship is usually the first published module
  const flagship = publishedModules[0];
  const remainingPublished = publishedModules.slice(1);

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Hero Section */}
      <section className="relative pt-12 pb-8 text-center hero-gradient rounded-[3rem]">
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <div className="inline-block animate-sway mb-6">
             <div className="bg-white p-4 rounded-full shadow-xl shadow-teal-900/5">
                <svg className="w-10 h-10 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </div>
          </div>
          <h2 className="text-5xl sm:text-6xl font-[800] text-teal-900 mb-6 leading-[1.1] tracking-tight">
            Welcome to Yitem Labs.<br/>
            <span className="text-orange-600">Let’s learn how things work.</span>
          </h2>
          <p className="text-xl text-teal-800/60 font-medium max-w-xl mx-auto leading-relaxed">
            Engineering ideas for curious kids (ages 5–7). A quiet space for big discoveries.
          </p>
        </div>
        
        {/* Floating background elements */}
        <div className="absolute top-10 left-10 w-12 h-12 bg-sun-yellow/20 rounded-full animate-float-slow hidden md:block" style={{ backgroundColor: '#FEF3C7' }}></div>
        <div className="absolute bottom-10 right-20 w-16 h-16 bg-sky-blue/20 rounded-lg rotate-12 animate-sway hidden md:block" style={{ backgroundColor: '#E0F2FE' }}></div>
      </section>

      {/* 2. Featured Module Spotlight */}
      {flagship && (
        <section className="max-w-5xl mx-auto px-2">
          <div className="group relative bg-white rounded-[3rem] overflow-hidden child-friendly-shadow border border-orange-50 transition-all duration-700 hover:shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-5 items-stretch">
              <div className="lg:col-span-3 aspect-video relative overflow-hidden">
                <img 
                  src={flagship.thumbnailUrl} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  alt={flagship.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                   <div className="bg-white/90 backdrop-blur px-8 py-4 rounded-full font-black text-teal-900 shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-500">
                      START THE STORY
                   </div>
                </div>
              </div>
              <div className="lg:col-span-2 p-10 sm:p-14 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-8 h-px bg-orange-300"></span>
                  <span className="text-orange-600 font-black text-[10px] uppercase tracking-[0.2em]">Featured Discovery</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-teal-900 mb-4 leading-tight">
                  {flagship.title}
                </h3>
                <p className="text-gray-500 text-lg font-medium leading-relaxed mb-10">
                  {flagship.description.split('.')[0]}.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    to={`/module/${flagship.id}`}
                    className="flex-1 bg-teal-700 hover:bg-teal-800 text-white text-center py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-teal-900/10 transition-all active:scale-95"
                  >
                    Watch the Story
                  </Link>
                  {flagship.pdfUrl && (
                    <a 
                      href={flagship.pdfUrl}
                      target="_blank"
                      className="flex-1 bg-orange-50 hover:bg-orange-100 text-orange-700 text-center py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all"
                    >
                      Open Slides
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Module Grid */}
      <section className="space-y-10">
        <div className="flex items-end justify-between px-2">
           <div>
              <h4 className="text-2xl font-black text-teal-900 mb-1">More Engineering Adventures</h4>
              <p className="text-teal-800/40 font-bold text-sm">Pick a path and start exploring</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {remainingPublished.map(m => <ModuleCard key={m.id} module={m} />)}
          {unpublishedModules.map(m => <ModuleCard key={m.id} module={m} />)}
          
          {/* Empty State placeholder if very few modules */}
          {publishedModules.length === 1 && unpublishedModules.length === 0 && (
             <div className="col-span-full py-20 bg-gray-50/50 rounded-[2rem] border-2 border-dashed border-gray-100 text-center">
                <p className="text-gray-400 font-bold">New engineering labs are currently being prepared...</p>
             </div>
          )}
        </div>
      </section>

      {/* 4. Emotional Hook */}
      <section className="text-center py-12">
        <div className="max-w-xl mx-auto space-y-4 px-6">
          <div className="w-12 h-1 bg-orange-100 mx-auto rounded-full"></div>
          <p className="text-2xl font-medium text-teal-800/40 italic">
            "You are a Little Engineer. Curiosity is always welcome here."
          </p>
          <div className="flex justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-100"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-teal-200"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-teal-100"></span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
