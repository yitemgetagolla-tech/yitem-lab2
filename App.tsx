
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Module, AdminUser } from './types';
import { getModules } from './services/firebase';
import Home from './components/Home';
import ModuleDetail from './components/ModuleDetail';
import AdminPanel from './components/AdminPanel';
import About from './components/About';
import AdminLogin from './components/AdminLogin';

const Layout: React.FC<{ children: React.ReactNode; admin?: AdminUser | null }> = ({ children, admin }) => {
  return (
    <div className="min-h-screen flex flex-col max-w-5xl mx-auto px-4 sm:px-6">
      <header className="py-8 flex justify-between items-center border-b border-orange-50 mb-8">
        <Link to="/" className="flex flex-col">
          <h1 className="text-3xl font-bold tracking-tight text-teal-800">Yitem Labs</h1>
          <p className="text-sm font-medium text-orange-600 italic">Engineering ideas for curious kids</p>
        </Link>
        <nav className="flex gap-6 items-center">
          <Link to="/" className="text-gray-600 hover:text-teal-700 font-medium">Modules</Link>
          <Link to="/about" className="text-gray-600 hover:text-teal-700 font-medium">About</Link>
          {admin?.isLoggedIn && (
            <Link to="/admin" className="bg-teal-700 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-teal-800 transition-colors">Admin Panel</Link>
          )}
        </nav>
      </header>
      
      <main className="flex-grow">
        {children}
      </main>

      <footer className="py-10 text-center text-gray-400 text-sm border-t border-orange-50 mt-12">
        <p>© {new Date().getFullYear()} Yitem Labs. Created by Yitemgeta Fantu Golla</p>
        <div className="mt-4">
          <Link to="/login" className="hover:text-teal-600 transition-colors opacity-30 hover:opacity-100 text-[10px] uppercase tracking-widest font-bold">
            Staff Access
          </Link>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  const [modules, setModules] = useState<Module[]>([]);
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getModules();
        setModules(data);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    // Check local session for admin
    const savedAdmin = localStorage.getItem('yitem_admin');
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin));
    }
  }, []);

  const refreshModules = async () => {
    const data = await getModules();
    setModules(data);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFCF8]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-teal-200 border-t-teal-700 rounded-full animate-spin"></div>
          <p className="text-teal-800 font-medium animate-pulse">Loading Yitem Labs...</p>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={
          <Layout admin={admin}>
            <Home modules={modules.filter(m => m.status === 'published')} />
          </Layout>
        } />
        <Route path="/module/:id" element={
          <Layout admin={admin}>
            <ModuleDetail modules={modules} />
          </Layout>
        } />
        <Route path="/about" element={
          <Layout admin={admin}>
            <About />
          </Layout>
        } />
        <Route path="/login" element={
          <Layout admin={admin}>
            <AdminLogin setAdmin={(u) => {
              setAdmin(u);
              localStorage.setItem('yitem_admin', JSON.stringify(u));
            }} />
          </Layout>
        } />
        <Route path="/admin" element={
          <Layout admin={admin}>
            <AdminPanel modules={modules} admin={admin} onRefresh={refreshModules} />
          </Layout>
        } />
      </Routes>
    </HashRouter>
  );
};

export default App;
