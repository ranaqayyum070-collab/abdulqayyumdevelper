
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.tsx';
import AnimatedBackground from './components/AnimatedBackground.tsx';
import AIChatAssistant from './components/AIChatAssistant.tsx';
import Home from './pages/Home.tsx';
import Projects from './pages/Portfolio.tsx';
import Skills from './pages/About.tsx';
import Contact from './pages/Contact.tsx';
import Experience from './pages/Experience.tsx';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash.slice(1) || '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/': return <Home onNavigate={navigate} />;
      case '/projects': return <Projects />;
      case '/skills': return <Skills />;
      case '/experience': return <Experience />;
      case '/contact': return <Contact />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      
      <main className="min-h-screen">
        {renderPage()}
      </main>

      <footer className="py-20 border-t border-white/5 px-6 mt-20">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-serif font-bold tracking-tighter">
            <span className="text-white">AQ</span>
            <span className="text-gray-600">.DEV</span>
          </div>
          <div className="text-gray-600 text-[10px] uppercase tracking-widest text-center">
            Designed & Developed by Abdul Qayyum © {new Date().getFullYear()}
          </div>
          <div className="flex space-x-6 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
            <button onClick={() => navigate('/projects')} className="hover:text-cyan-400 transition-colors">Portfolio</button>
            <button onClick={() => navigate('/contact')} className="hover:text-cyan-400 transition-colors">Contact</button>
          </div>
        </div>
      </footer>

      <AIChatAssistant />
    </div>
  );
};

export default App;
