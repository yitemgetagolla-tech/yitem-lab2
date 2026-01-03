
import React, { useState, useRef } from 'react';
import { Module, AdminUser } from '../types';
import { saveModule, deleteModule, uploadFile } from '../services/firebase';
import { generateModuleDescription } from '../services/gemini';
import { useNavigate } from 'react-router-dom';

interface UploadState {
  isUploading: boolean;
  progress: number;
  fileName: string;
}

const FileUploader: React.FC<{
  label: string;
  accept: string;
  onUpload: (url: string) => void;
  currentUrl?: string;
  icon: React.ReactNode;
}> = ({ label, accept, onUpload, currentUrl, icon }) => {
  const [state, setState] = useState<UploadState>({ isUploading: false, progress: 0, fileName: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setState({ isUploading: true, progress: 0, fileName: file.name });
    try {
      const url = await uploadFile(file, (pct) => {
        setState(prev => ({ ...prev, progress: pct }));
      });
      onUpload(url);
    } catch (err) {
      alert("Upload failed. Please try again.");
    } finally {
      setState(prev => ({ ...prev, isUploading: false }));
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-gray-700">{label}</label>
      <div 
        onClick={() => fileInputRef.current?.click()}
        className={`relative group cursor-pointer border-2 border-dashed rounded-2xl p-4 transition-all flex flex-col items-center justify-center min-h-[100px] ${
          state.isUploading ? 'border-teal-500 bg-teal-50' : currentUrl ? 'border-teal-200 bg-white' : 'border-gray-200 hover:border-teal-400 bg-gray-50'
        }`}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept={accept} 
          onChange={handleFileChange} 
          disabled={state.isUploading}
        />
        
        {state.isUploading ? (
          <div className="w-full space-y-2 text-center">
            <p className="text-xs font-bold text-teal-700 animate-pulse">Uploading {state.fileName}...</p>
            <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
              <div className="bg-teal-600 h-full transition-all duration-150" style={{ width: `${state.progress}%` }}></div>
            </div>
          </div>
        ) : (
          <>
            <div className="text-teal-700 mb-2">{icon}</div>
            <p className="text-sm font-semibold text-gray-600">
              {currentUrl ? 'Change File' : `Select ${label}`}
            </p>
            {currentUrl && (
              <p className="text-[10px] text-teal-600 truncate max-w-full px-4 mt-1 font-mono">
                {state.fileName || 'File Attached'}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const AdminPanel: React.FC<{ modules: Module[]; admin: AdminUser | null; onRefresh: () => void }> = ({ modules, admin, onRefresh }) => {
  const [editingModule, setEditingModule] = useState<Partial<Module> | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const navigate = useNavigate();

  if (!admin?.isLoggedIn) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold mb-4">Unauthorized</h2>
        <button onClick={() => navigate('/login')} className="text-teal-700 underline font-semibold">Go to Login</button>
      </div>
    );
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingModule) {
      const fullModule: Module = {
        id: editingModule.id || Date.now().toString(),
        title: editingModule.title || 'Untitled',
        subtitle: editingModule.subtitle || '',
        ageRange: editingModule.ageRange || '5–7',
        description: editingModule.description || '',
        thumbnailUrl: editingModule.thumbnailUrl || 'https://picsum.photos/seed/new/800/450',
        videoUrl: editingModule.videoUrl || '',
        pdfUrl: editingModule.pdfUrl || '',
        status: editingModule.status || 'draft',
        order: editingModule.order || modules.length + 1,
        createdAt: editingModule.createdAt || Date.now(),
        updatedAt: Date.now(),
      };
      await saveModule(fullModule);
      setEditingModule(null);
      onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this module?')) {
      await deleteModule(id);
      onRefresh();
    }
  };

  const handleAiDescription = async () => {
    if (!editingModule?.title || !editingModule?.subtitle) {
      alert("Please enter a title and subtitle first!");
      return;
    }
    setIsGenerating(true);
    const desc = await generateModuleDescription(editingModule.title, editingModule.subtitle);
    setEditingModule({ ...editingModule, description: desc });
    setIsGenerating(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl child-friendly-shadow">
        <div>
          <h2 className="text-3xl font-black text-gray-800">Admin Panel</h2>
          <p className="text-gray-500">Engineering ideas management</p>
        </div>
        <button 
          onClick={() => setEditingModule({ status: 'draft', ageRange: '5–7', order: modules.length + 1 })}
          className="bg-teal-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-teal-800"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Module
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {modules.sort((a,b) => a.order - b.order).map(m => (
          <div key={m.id} className="bg-white p-6 rounded-3xl child-friendly-shadow flex flex-col sm:flex-row gap-6 items-center border border-gray-50">
            <img src={m.thumbnailUrl} alt="" className="w-full sm:w-48 aspect-video object-cover rounded-xl" />
            <div className="flex-grow text-center sm:text-left">
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-2">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${m.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {m.status}
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                  Order: {m.order}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-800">{m.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{m.subtitle}</p>
              <div className="flex justify-center sm:justify-start gap-3">
                <button 
                  onClick={() => setEditingModule(m)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-bold"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(m.id)}
                  className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-xl text-sm font-bold"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingModule && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] p-8 sm:p-12 shadow-2xl">
            <h3 className="text-2xl font-black text-gray-800 mb-8">{editingModule.id ? 'Edit Module' : 'Create Module'}</h3>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Title</label>
                  <input 
                    type="text" 
                    value={editingModule.title || ''}
                    onChange={(e) => setEditingModule({...editingModule, title: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="e.g. Solar Power Basics"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Subtitle</label>
                  <input 
                    type="text" 
                    value={editingModule.subtitle || ''}
                    onChange={(e) => setEditingModule({...editingModule, subtitle: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="Short summary line"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-bold text-gray-700">Description</label>
                  <button 
                    type="button"
                    onClick={handleAiDescription}
                    disabled={isGenerating}
                    className="text-xs text-teal-700 font-bold flex items-center gap-1 hover:text-teal-900"
                  >
                    {isGenerating ? '...' : 'Generate with AI'}
                  </button>
                </div>
                <textarea 
                  value={editingModule.description || ''}
                  onChange={(e) => setEditingModule({...editingModule, description: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500 h-24"
                />
              </div>

              {/* UPLOAD SECTION */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <FileUploader 
                  label="Thumbnail"
                  accept="image/*"
                  onUpload={(url) => setEditingModule({...editingModule, thumbnailUrl: url})}
                  currentUrl={editingModule.thumbnailUrl}
                  icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                />
                <FileUploader 
                  label="Video (MP4)"
                  accept="video/mp4"
                  onUpload={(url) => setEditingModule({...editingModule, videoUrl: url})}
                  currentUrl={editingModule.videoUrl}
                  icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>}
                />
                <FileUploader 
                  label="Slides (PDF)"
                  accept="application/pdf"
                  onUpload={(url) => setEditingModule({...editingModule, pdfUrl: url})}
                  currentUrl={editingModule.pdfUrl}
                  icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Age Range</label>
                  <input 
                    type="text" 
                    value={editingModule.ageRange || ''}
                    onChange={(e) => setEditingModule({...editingModule, ageRange: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="5–7"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Order</label>
                  <input 
                    type="number" 
                    value={editingModule.order || 0}
                    onChange={(e) => setEditingModule({...editingModule, order: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Status</label>
                  <select 
                    value={editingModule.status || 'draft'}
                    onChange={(e) => setEditingModule({...editingModule, status: e.target.value as any})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="submit"
                  className="flex-grow bg-teal-700 hover:bg-teal-800 text-white font-bold py-4 rounded-2xl shadow-lg transition-all"
                >
                  Save Module
                </button>
                <button 
                  type="button"
                  onClick={() => setEditingModule(null)}
                  className="px-8 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
