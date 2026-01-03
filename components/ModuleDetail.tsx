
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Module } from '../types';

const ModuleDetail: React.FC<{ modules: Module[] }> = ({ modules }) => {
  const { id } = useParams<{ id: string }>();
  const module = modules.find(m => m.id === id);

  if (!module) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Module not found</h2>
        <Link to="/" className="text-teal-700 underline font-semibold">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-teal-700 font-medium group transition-colors">
        <svg className="w-5 h-5 mr-1 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to All Modules
      </Link>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-block bg-orange-100 text-orange-700 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full mb-3">
              Age {module.ageRange}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-teal-900">{module.title}</h2>
            <p className="text-xl text-gray-600 mt-1 font-medium">{module.subtitle}</p>
          </div>
        </div>

        {/* Video Player */}
        <div className="bg-black rounded-3xl overflow-hidden shadow-2xl aspect-video relative group">
          {module.videoUrl ? (
            <video 
              controls 
              className="w-full h-full object-contain"
              poster={module.thumbnailUrl || `https://picsum.photos/seed/${module.id}/800/450`}
            >
              <source src={module.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-white bg-gray-900">
               <svg className="w-16 h-16 text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
               </svg>
               <p className="text-lg font-semibold">Video coming soon</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-xl font-bold text-gray-800">About this Module</h4>
            <p className="text-gray-600 text-lg leading-relaxed">
              {module.description}
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-gray-800">Learning Materials</h4>
            <div className="bg-white p-6 rounded-3xl child-friendly-shadow border border-orange-50">
               <p className="text-sm text-gray-500 mb-4 font-medium">Follow along with the lesson slides. Perfect for review or teaching at home.</p>
               {module.pdfUrl ? (
                 <a 
                   href={module.pdfUrl} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="flex items-center justify-center w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-orange-200"
                 >
                   <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                   </svg>
                   Open Slides (PDF)
                 </a>
               ) : (
                 <div className="bg-gray-100 text-gray-400 font-bold py-4 px-6 rounded-2xl text-center">
                   Slides Pending
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleDetail;
