
import React, { useState } from 'react';
import Reveal from './Reveal';

type ViewMode = 'presentation' | 'demo';

const Capstone: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('presentation');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [demoStep, setDemoStep] = useState(0);

  const slides = [
    {
      title: "MzansiFix",
      subtitle: "Bridging the gap between Citizens & Municipalities",
      content: "The Week 7 Capstone Project designed to revolutionize infrastructure reporting in South Africa.",
      highlight: true
    },
    {
      title: "The Problem",
      subtitle: "Broken Processes",
      content: "Citizens struggle to report potholes, burst pipes, and outages. Call centers are overwhelmed, and data is unstructured, leading to long turnaround times.",
      highlight: false
    },
    {
      title: "The Solution",
      subtitle: "AI-First Reporting",
      content: "A mobile-first web app where users simply snap a photo. Google Gemini AI analyzes the image, identifies the issue (e.g., 'Class 3 Pothole'), extracts geolocation, and generates a formal job card for the correct department.",
      highlight: false
    },
    {
      title: "Tech Stack",
      subtitle: "Modern & Scalable",
      content: "Frontend: React + Tailwind CSS\nBackend: Firebase Functions (Serverless)\nAI: Google Gemini 1.5 Flash (Multimodal)\nMaps: Google Maps API",
      highlight: false
    }
  ];

  const handleNextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const handlePrevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const demoSteps = [
    {
      label: "Upload Photo",
      desc: "User takes a photo of infrastructure damage.",
      action: "Tap to Upload",
      visual: (
        <div className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-gold-300 rounded-xl bg-gold-50 text-gold-600">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
           </svg>
           <span>Upload Image</span>
        </div>
      )
    },
    {
      label: "AI Analysis",
      desc: "Gemini 1.5 Flash analyzes the pixels.",
      action: "Analyzing...",
      visual: (
        <div className="relative h-48 bg-gray-900 rounded-xl overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center"></div>
             <div className="relative z-10 bg-black/60 backdrop-blur-md p-4 rounded-lg border border-green-500/50 text-green-400 font-mono text-xs">
                <p>{`> Detecting objects...`}</p>
                <p>{`> Found: "Pothole"`}</p>
                <p>{`> Severity: High`}</p>
                <p>{`> Loc: -26.2041, 28.0473`}</p>
                <span className="animate-pulse">_</span>
             </div>
        </div>
      )
    },
    {
      label: "Report Generated",
      desc: "A formal PDF report is created instantly.",
      action: "View Report",
      visual: (
        <div className="h-48 bg-white border border-earth-200 rounded-xl p-4 shadow-sm flex flex-col">
            <div className="flex justify-between items-center border-b border-earth-100 pb-2 mb-2">
                <span className="font-bold text-earth-900">Job Card #8821</span>
                <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">Urgent</span>
            </div>
            <div className="space-y-2 text-xs text-earth-600">
                <p><span className="font-bold">Type:</span> Road Infrastructure</p>
                <p><span className="font-bold">Location:</span> 12 Main Rd, JHB</p>
                <p><span className="font-bold">Desc:</span> 40cm diameter pothole obstructing left lane.</p>
            </div>
             <div className="mt-auto pt-2">
                <button className="w-full py-1 bg-earth-900 text-white text-xs rounded">Submit to Municipality</button>
            </div>
        </div>
      )
    }
  ];

  return (
    <section className="py-24 bg-earth-50 min-h-screen">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-12">
            <span className="inline-block py-1.5 px-4 rounded-full bg-gold-100 border border-gold-200 text-gold-700 text-xs font-bold tracking-widest uppercase mb-4">
               Week 7 Final Project
            </span>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-earth-900 mb-4">Capstone Showcase</h2>
            <p className="text-earth-800/70 max-w-2xl mx-auto">
              Presenting <strong>MzansiFix</strong>: An AI-powered solution for municipal infrastructure reporting.
            </p>
          </div>
        </Reveal>

        {/* View Switcher */}
        <Reveal delay={100}>
            <div className="flex justify-center mb-12">
                <div className="bg-white p-1 rounded-full border border-earth-200 shadow-sm inline-flex">
                    <button 
                        onClick={() => setViewMode('presentation')}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${viewMode === 'presentation' ? 'bg-earth-900 text-white shadow' : 'text-earth-600 hover:bg-earth-50'}`}
                    >
                        Presentation
                    </button>
                    <button 
                        onClick={() => setViewMode('demo')}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${viewMode === 'demo' ? 'bg-earth-900 text-white shadow' : 'text-earth-600 hover:bg-earth-50'}`}
                    >
                        Live Simulation
                    </button>
                </div>
            </div>
        </Reveal>

        {/* CONTENT AREA */}
        <Reveal delay={200}>
            <div className="max-w-4xl mx-auto">
                
                {/* PRESENTATION MODE */}
                {viewMode === 'presentation' && (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-earth-100 aspect-video flex flex-col relative group">
                         {/* Slide Content */}
                         <div className="flex-1 p-12 flex flex-col justify-center items-center text-center bg-gradient-to-br from-white to-earth-50">
                             <h3 className={`font-serif font-bold text-earth-900 mb-4 ${slides[currentSlide].highlight ? 'text-5xl lg:text-6xl' : 'text-3xl lg:text-4xl'}`}>
                                 {slides[currentSlide].title}
                             </h3>
                             <p className="text-gold-600 font-bold uppercase tracking-widest mb-8">
                                 {slides[currentSlide].subtitle}
                             </p>
                             <div className="max-w-2xl text-earth-700 leading-relaxed whitespace-pre-line">
                                 {slides[currentSlide].content}
                             </div>
                         </div>

                         {/* Controls */}
                         <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-center bg-white/50 backdrop-blur-sm border-t border-earth-100">
                             <button onClick={handlePrevSlide} className="p-2 rounded-full hover:bg-earth-100 text-earth-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                             </button>
                             <div className="flex gap-2">
                                 {slides.map((_, idx) => (
                                     <button 
                                        key={idx} 
                                        onClick={() => setCurrentSlide(idx)}
                                        className={`w-2.5 h-2.5 rounded-full transition-colors ${currentSlide === idx ? 'bg-earth-900' : 'bg-earth-200'}`}
                                     />
                                 ))}
                             </div>
                             <button onClick={handleNextSlide} className="p-2 rounded-full hover:bg-earth-100 text-earth-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                             </button>
                         </div>
                    </div>
                )}

                {/* DEMO MODE */}
                {viewMode === 'demo' && (
                    <div className="bg-earth-900 rounded-3xl p-8 shadow-2xl border border-white/10 relative overflow-hidden">
                        {/* Background Code Decor */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            {/* Phone Mockup */}
                            <div className="relative mx-auto border-gray-800 bg-gray-900 border-[14px] rounded-[2.5rem] h-[500px] w-[280px] shadow-xl flex flex-col overflow-hidden">
                                <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
                                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
                                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
                                <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
                                
                                {/* Screen Content */}
                                <div className="flex-1 bg-white overflow-hidden relative flex flex-col">
                                    {/* App Header */}
                                    <div className="bg-earth-900 p-4 text-white text-center text-sm font-bold">MzansiFix</div>
                                    
                                    {/* Dynamic Screen Area */}
                                    <div className="flex-1 p-4 flex flex-col justify-center animate-fade-in-up">
                                         {demoSteps[demoStep].visual}
                                         <p className="text-center text-xs text-earth-500 mt-4 font-medium">{demoSteps[demoStep].desc}</p>
                                    </div>

                                    {/* App Footer */}
                                    <div className="p-4 bg-gray-50 border-t border-gray-200">
                                        <button 
                                            onClick={() => setDemoStep((prev) => (prev + 1) % demoSteps.length)}
                                            className="w-full py-3 bg-gold-500 text-white rounded-xl font-bold text-sm shadow-lg hover:bg-gold-600 transition-colors"
                                        >
                                            {demoSteps[demoStep].action}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Demo Context */}
                            <div className="text-white space-y-6">
                                <div>
                                    <h3 className="text-2xl font-serif font-bold text-white mb-2">Interactive Walkthrough</h3>
                                    <p className="text-white/60 text-sm">Experience the user journey of reporting infrastructure issues powered by Generative AI.</p>
                                </div>

                                <div className="space-y-4">
                                    {demoSteps.map((step, idx) => (
                                        <div 
                                            key={idx}
                                            onClick={() => setDemoStep(idx)}
                                            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-4 ${
                                                demoStep === idx 
                                                    ? 'bg-white/10 border-gold-500/50' 
                                                    : 'bg-transparent border-white/5 hover:bg-white/5'
                                            }`}
                                        >
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                                                demoStep === idx ? 'bg-gold-500 text-earth-900' : 'bg-white/10 text-white/50'
                                            }`}>
                                                {idx + 1}
                                            </div>
                                            <div>
                                                <h4 className={`font-bold text-sm ${demoStep === idx ? 'text-white' : 'text-white/50'}`}>{step.label}</h4>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Capstone;
