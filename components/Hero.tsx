
import React from 'react';
import { PORTFOLIO_DATA } from '../types';
import Reveal from './Reveal';

interface HeroProps {
  onNavigate: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: Main Introduction */}
      <section id="home" className="relative min-h-[85vh] flex items-center pt-0 overflow-hidden bg-earth-50">
        {/* Decorative Background Elements - Animated */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-gold-100/40 to-transparent pointer-events-none" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-gold-300/20 rounded-full blur-3xl animate-blob mix-blend-multiply filter pointer-events-none" />
        <div className="absolute top-40 right-1/3 w-72 h-72 bg-purple-100/30 rounded-full blur-3xl animate-blob animation-delay-2000 mix-blend-multiply filter pointer-events-none" />
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-gold-200/20 rounded-full blur-3xl animate-blob animation-delay-4000 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 pb-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            
            {/* Text Content */}
            <div className="flex-1 text-center lg:text-left space-y-8 animate-fade-in-up">
              <div>
                <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-gold-100 text-gold-600 text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
                  Available for Hire
                </span>
                <h1 className="text-5xl lg:text-7xl font-serif font-bold text-earth-900 leading-[1.1] mb-4 tracking-tight">
                  Hello, I'm <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 to-gold-400 relative">
                    {PORTFOLIO_DATA.name}
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-gold-200 -z-10 opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                    </svg>
                  </span>
                </h1>
                <h2 className="text-2xl lg:text-3xl font-serif text-earth-800/80 font-medium">
                  {PORTFOLIO_DATA.title}
                </h2>
              </div>
              
              <div className="text-lg text-earth-800/70 font-light max-w-5xl mx-auto lg:mx-0 leading-relaxed space-y-6">
                {PORTFOLIO_DATA.bio.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <button 
                  onClick={() => onNavigate('projects')}
                  className="px-8 py-4 bg-earth-900 text-white rounded-full font-medium hover:bg-gold-600 transition-all shadow-xl shadow-gold-900/10 transform hover:-translate-y-1"
                >
                  View Work
                </button>
                <button 
                  onClick={() => onNavigate('contact')}
                  className="px-8 py-4 bg-white border border-earth-200 text-earth-900 rounded-full font-medium hover:bg-earth-50 transition-colors shadow-sm hover:shadow-md"
                >
                  Contact Me
                </button>
              </div>
            </div>

            {/* Image Content */}
            <div className="flex-1 relative w-full max-w-sm mx-auto lg:mx-0 group">
               <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border-[6px] border-white bg-white flex items-center justify-center transform rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  <a href={PORTFOLIO_DATA.socials.linkedin} target="_blank" rel="noopener noreferrer" className="block w-full h-full cursor-pointer" title="View LinkedIn Profile">
                    <img 
                      src="https://media.licdn.com/dms/image/v2/D5603AQGCLnxfYEguTA/profile-displayphoto-scale_400_400/B56ZfUoHAZGQAg-/0/1751618979511?e=1767225600&v=beta&t=V-qzc5AIV1R0c41NjnCl5GKkZ9n1VGZ-7XSFhme_xXU" 
                      alt={PORTFOLIO_DATA.name} 
                      className="w-full h-full object-cover" 
                    />
                  </a>
               </div>
               
               {/* Decorative Frame Element */}
               <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold-400/50 rounded-2xl -z-10 transform -rotate-3 group-hover:rotate-0 transition-transform duration-500" />
               <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold-200/30 rounded-full blur-xl -z-10" />
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: Developer DNA / Code Card */}
      <section className="py-24 bg-earth-900 relative overflow-hidden text-white">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-600/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
            <Reveal>
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    
                    {/* Left Side: Narrative */}
                    <div className="flex-1 space-y-8 text-center lg:text-left">
                        <h2 className="text-3xl lg:text-5xl font-serif font-bold leading-tight">
                            Architecting Intelligence,<br />
                            <span className="text-gold-400">Securing the Future.</span>
                        </h2>
                        <p className="text-white/70 text-lg leading-relaxed font-light">
                            My journey isn’t just about writing code — it’s about solving meaningful problems. 
                            I focus on bridging <span className="text-gold-300">generative AI</span> and real-world application, 
                            building systems that are intelligent, secure, and user-centric.
                        </p>
                        <p className="text-white/70 text-lg leading-relaxed font-light">
                             From detecting deepfakes with multi-modal AI to empowering educators through automated tools, 
                             I’m driven by the impact technology can have on people and society.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 pt-4 border-t border-white/10">
                            <div>
                                <span className="block text-3xl font-serif font-bold text-gold-500">7</span>
                                <span className="text-sm text-white/50 uppercase tracking-widest">Major Projects</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-serif font-bold text-gold-500">Cum Laude</span>
                                <span className="text-sm text-white/50 uppercase tracking-widest">Academic</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-serif font-bold text-gold-500">500+</span>
                                <span className="text-sm text-white/50 uppercase tracking-widest">Commits</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Code Card */}
                    <div className="flex-1 w-full max-w-xl">
                        <div className="rounded-xl overflow-hidden bg-[#1E1E1E] shadow-2xl border border-white/5 transform hover:scale-[1.02] transition-transform duration-500 group">
                            {/* Window Header */}
                            <div className="bg-[#252526] px-4 py-3 flex items-center gap-2 border-b border-white/5">
                                <div className="w-3 h-3 rounded-full bg-[#FF5F56] group-hover:bg-red-400 transition-colors"></div>
                                <div className="w-3 h-3 rounded-full bg-[#FFBD2E] group-hover:bg-yellow-400 transition-colors"></div>
                                <div className="w-3 h-3 rounded-full bg-[#27C93F] group-hover:bg-green-400 transition-colors"></div>
                                <div className="ml-4 text-xs text-white/30 font-mono group-hover:text-white/50 transition-colors">developer_profile.ts</div>
                            </div>

                            {/* Code Content */}
                            <div className="p-6 overflow-x-auto">
                                <pre className="font-mono text-[10px] sm:text-xs md:text-sm leading-relaxed">
                                    <code>
    <span className="text-gold-600">const</span> <span className="text-gold-200">developer</span> <span className="text-white/60">=</span> <span className="text-white/60">{`{`}</span><br/>
      <span className="text-gold-100">name</span><span className="text-white/60">:</span> <span className="text-gold-400">"{PORTFOLIO_DATA.name}"</span><span className="text-white/60">,</span><br/>
      <span className="text-gold-100">role</span><span className="text-white/60">:</span> <span className="text-gold-400">"{PORTFOLIO_DATA.title}"</span><span className="text-white/60">,</span><br/>
      <span className="text-gold-100">education</span><span className="text-white/60">:</span> <span className="text-gold-400">"Dipl. IT in Software Dev"</span><span className="text-white/60">,</span><br/>
      <span className="text-gold-100">stack</span><span className="text-white/60">: [</span><br/>
        <span className="text-emerald-400">"Python"</span><span className="text-white/60">,</span><br/>
        <span className="text-emerald-400">"React & TypeScript"</span><span className="text-white/60">,</span><br/>
        <span className="text-emerald-400">"Gemini API"</span><span className="text-white/60">,</span><br/>
        <span className="text-emerald-400">"TensorFlow"</span><br/>
      <span className="text-white/60">],</span><br/>
      <span className="text-gold-100">mission</span><span className="text-white/60">:</span> <span className="text-gold-400">"Building secure systems"</span><span className="text-white/60">,</span><br/>
      <span className="text-gold-100">status</span><span className="text-white/60">:</span> <span className="text-gold-400">"Open to Opportunities"</span><br/>
    <span className="text-white/60">{`}`};</span><br/>
    <br/>
    <span className="text-gold-600">export</span> <span className="text-gold-600">default</span> <span className="text-gold-200">developer</span><span className="text-white/60">;</span>
                                    </code>
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Hero;
