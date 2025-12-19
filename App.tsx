
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Resume from './components/Resume';
import Blog from './components/Blog';
import Capstone from './components/Capstone';
import AIAssistant from './components/AIAssistant';
import { PORTFOLIO_DATA } from './types';

type Page = 'home' | 'projects' | 'capstone' | 'experience' | 'skills' | 'insights' | 'contact' | 'resume';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navigateTo = (page: Page) => {
    setActivePage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-earth-50 text-earth-900 font-sans selection:bg-gold-200 selection:text-earth-900 flex flex-col">
      {/* Floating Glass Navigation */}
      <div className="fixed top-0 left-0 w-full z-50 px-4 py-4 flex justify-center pointer-events-none print:hidden">
        <nav className={`pointer-events-auto w-full max-w-5xl rounded-full transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-md shadow-lg border border-white/20' : 'bg-white/50 backdrop-blur-sm border border-transparent'
        }`}>
          <div className="px-4 md:px-6 py-3 flex justify-between items-center">
            <button onClick={() => navigateTo('home')} className="text-xl font-serif font-bold text-earth-900 tracking-tight cursor-pointer focus:outline-none flex items-center gap-1 group">
              LC<span className="text-gold-500 group-hover:animate-bounce">.</span>
            </button>
            
            {/* Desktop Navigation */}
            <ul className="hidden md:flex gap-1 bg-earth-900/5 p-1 rounded-full">
              {['home', 'projects', 'capstone', 'experience', 'skills', 'insights'].map((page) => (
                <li key={page}>
                  <button 
                    onClick={() => navigateTo(page as Page)} 
                    className={`px-3 lg:px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                      activePage === page 
                        ? 'bg-white text-earth-900 shadow-sm' 
                        : 'text-earth-800 hover:text-earth-900 hover:bg-white/50'
                    }`}
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>

            <div className="hidden md:flex items-center gap-3">
              <button 
                onClick={() => navigateTo('resume')}
                className={`flex items-center gap-2 text-sm font-medium transition-colors px-3 py-2 rounded-lg ${
                  activePage === 'resume' ? 'text-gold-600 bg-earth-50' : 'text-earth-800 hover:text-gold-600 hover:bg-earth-50/50'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Resume
              </button>
              <button 
                onClick={() => navigateTo('contact')} 
                className="px-5 py-2 bg-earth-900 text-white text-sm rounded-full font-medium hover:bg-gold-600 transition-colors shadow-lg shadow-gold-400/20 transform hover:-translate-y-0.5"
              >
                Hire Me
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-2">
              <button 
                onClick={() => navigateTo('contact')} 
                className="px-4 py-2 bg-earth-900 text-white text-xs rounded-full font-bold hover:bg-gold-600 transition-colors shadow-sm"
              >
                Hire Me
              </button>
              <button 
                className="text-earth-900 focus:outline-none p-2 rounded-full hover:bg-earth-50 transition-colors"
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="fixed top-24 left-4 right-4 z-40 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 animate-fade-in-up md:hidden overflow-hidden">
          <ul className="flex flex-col p-4 space-y-2 text-center">
            {['home', 'projects', 'capstone', 'experience', 'skills', 'insights', 'contact'].map((page) => (
              <li key={page}>
                <button 
                  onClick={() => navigateTo(page as Page)} 
                  className={`block w-full text-earth-800 font-medium py-3 rounded-xl capitalize transition-colors ${
                    activePage === page ? 'bg-earth-50 text-gold-600 font-bold' : 'hover:bg-earth-50'
                  }`}
                >
                  {page}
                </button>
              </li>
            ))}
            <li className="pt-2 border-t border-earth-100 mt-2">
              <button 
                onClick={() => navigateTo('resume')}
                className="flex items-center justify-center gap-2 text-earth-800 hover:text-gold-600 font-medium py-3 rounded-xl hover:bg-earth-50 w-full"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                View Resume
              </button>
            </li>
          </ul>
        </div>
      )}

      <main className="flex-grow pt-24 md:pt-32">
        <div className="animate-fade-in-up">
          {activePage === 'home' && <Hero onNavigate={navigateTo} />}
          {activePage === 'projects' && <Projects />}
          {activePage === 'capstone' && <Capstone />}
          {activePage === 'experience' && <Experience />}
          {activePage === 'skills' && <Skills />}
          {activePage === 'insights' && <Blog />}
          {activePage === 'resume' && <Resume />}
          {activePage === 'contact' && <Contact onOpenAI={() => setIsAIOpen(true)} />}
        </div>
      </main>

      {/* Fat Footer */}
      <footer className="bg-earth-900 text-white pt-16 pb-8 border-t border-white/10 mt-auto relative z-10 print:hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Brand */}
            <div className="md:col-span-1 space-y-4">
               <h3 className="text-2xl font-serif font-bold text-white">LC<span className="text-gold-500">.</span></h3>
               <p className="text-white/60 text-sm leading-relaxed">
                 Crafting intelligent digital experiences with a focus on security, scalability, and user-centric design.
               </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-serif font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['home', 'projects', 'capstone', 'experience', 'skills', 'insights'].map((page) => (
                   <li key={page}>
                     <button 
                       onClick={() => navigateTo(page as Page)} 
                       className="text-white/60 hover:text-gold-400 text-sm capitalize transition-colors"
                     >
                       {page}
                     </button>
                   </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-lg font-serif font-bold text-white mb-6">Connect</h4>
              <ul className="space-y-3">
                <li>
                  <a href={PORTFOLIO_DATA.socials.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/60 hover:text-gold-400 text-sm transition-colors">
                    LinkedIn
                  </a>
                </li>
                 <li>
                  <a href={PORTFOLIO_DATA.socials.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/60 hover:text-gold-400 text-sm transition-colors">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={`mailto:${PORTFOLIO_DATA.email}`} className="flex items-center gap-2 text-white/60 hover:text-gold-400 text-sm transition-colors">
                    {PORTFOLIO_DATA.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Powered By */}
            <div>
               <h4 className="text-lg font-serif font-bold text-white mb-6">Powered By</h4>
               <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold-400" fill="currentColor">
                       <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5 10 5 10-5-5-2.5-5 2.5z"/>
                    </svg>
                  </div>
                  <span>Google Gemini API</span>
               </div>
               <p className="text-xs text-white/40">
                 This portfolio uses React, Tailwind, and Generative AI to deliver a modern web experience.
               </p>
            </div>

          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Lee-Ann Chapanduka. All rights reserved.
            </p>
            <div className="flex gap-6">
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-white/40 hover:text-gold-400 text-sm transition-colors">
                    Back to Top
                </button>
            </div>
          </div>
        </div>
      </footer>

      <AIAssistant isOpen={isAIOpen} onToggle={() => setIsAIOpen(!isAIOpen)} />
    </div>
  );
};

export default App;
