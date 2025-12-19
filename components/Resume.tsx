
import React, { useState } from 'react';
import { PORTFOLIO_DATA, Project } from '../types';
import Reveal from './Reveal';

// Helper to get projects for the resume
const resumeProjects = [
  {
    title: "DeepSeeker",
    desc: "Developed a multi-modal AI system for deepfake detection using TensorFlow and Python. Implemented CNNs for video artifact analysis and audio spectrogram classification."
  },
  {
    title: "AURA",
    desc: "Built an interactive AI educational chatbot on AWS PartyRock. Designed structured conversation flows and system prompts to simplify complex NLP concepts for beginners."
  },
  {
    title: "MindVerse",
    desc: "Created an AI-powered ed-tech platform using Google Gemini API, React, and Node.js. Automated lesson plan generation and implemented prompt engineering strategies."
  },
   {
    title: "S.P.A.R.K",
    desc: "Developed an ATS-optimized resume builder using React and Gemini API. Implemented real-time resume preview and PDF generation logic."
  },
    {
    title: "SyncNet",
    desc: "Built a sentiment analysis dashboard processing bulk text data via Gemini API. Implemented data visualization using Recharts and async batch processing."
  },
  {
    title: "MzansiFix",
    desc: "Developed an AI-powered municipal reporting app using React and Google Gemini. Implemented image recognition to automatically classify infrastructure issues and generate reports for city councils."
  },
  {
    title: "BiasReport",
    desc: "Created a Python-based AI ethics tool to audit datasets for bias. utilized Pandas and Scikit-learn to calculate fairness metrics and visualize demographic disparities."
  }
];

const Resume: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    const element = document.getElementById('resume-content');
    
    // Check if html2pdf is loaded
    // @ts-ignore
    if (window.html2pdf && element) {
        const opt = {
          margin: [0.5, 0.5], // top, left, bottom, right margins
          filename: `Resume_${PORTFOLIO_DATA.name.replace(' ', '_')}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
        };
        
        // @ts-ignore
        window.html2pdf().set(opt).from(element).save().then(() => {
            setIsDownloading(false);
        }).catch((err: any) => {
            console.error("PDF generation failed", err);
            setIsDownloading(false);
            window.print(); // Fallback
        });
    } else {
        // Fallback to browser print if library fails to load
        window.print();
        setIsDownloading(false);
    }
  };

  return (
    <section className="py-24 bg-earth-50 min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* Actions Bar */}
        <Reveal>
            <div className="flex justify-between items-center max-w-4xl mx-auto mb-8 print:hidden">
                <h2 className="text-2xl font-serif font-bold text-earth-900">Digital Resume</h2>
                <button 
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="flex items-center gap-2 px-5 py-2 bg-earth-900 text-white rounded-full font-medium hover:bg-gold-600 transition-colors shadow-lg cursor-pointer disabled:opacity-70 disabled:cursor-wait"
                >
                    {isDownloading ? (
                        <>
                           <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                           </svg>
                           Generating PDF...
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download PDF
                        </>
                    )}
                </button>
            </div>
        </Reveal>

        {/* Resume Paper Container */}
        <Reveal delay={100}>
            <div id="resume-content" className="max-w-4xl mx-auto bg-white p-8 md:p-12 lg:p-16 rounded-sm shadow-xl border border-earth-100 print:shadow-none print:border-none print:p-0 print:max-w-none text-earth-900">
                
                {/* Header */}
                <header className="border-b-2 border-earth-900 pb-6 mb-8">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-earth-900 mb-2 uppercase tracking-tight">{PORTFOLIO_DATA.name}</h1>
                    <p className="text-xl text-gold-600 font-medium mb-4">{PORTFOLIO_DATA.title}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-earth-800 font-medium">
                        <a 
                          href={`mailto:${PORTFOLIO_DATA.email}`}
                          className="flex items-center gap-1 hover:text-gold-600 underline decoration-gold-200"
                        >
                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                             {PORTFOLIO_DATA.email}
                        </a>
                        <span className="flex items-center gap-1">
                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                             {PORTFOLIO_DATA.location}
                        </span>
                        <a 
                          href={PORTFOLIO_DATA.socials.linkedin} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 hover:text-gold-600 underline decoration-gold-200"
                        >
                             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                             LinkedIn
                        </a>
                         <a 
                            href={PORTFOLIO_DATA.socials.github} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:text-gold-600 underline decoration-gold-200"
                         >
                             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                             GitHub
                        </a>
                    </div>
                </header>

                {/* Professional Summary */}
                <section className="mb-8">
                    <h3 className="text-sm font-bold text-earth-400 uppercase tracking-widest border-b border-earth-100 pb-2 mb-3">Professional Summary</h3>
                    <p className="text-earth-900 leading-relaxed text-sm whitespace-pre-line">
                        {PORTFOLIO_DATA.bio}
                    </p>
                </section>

                {/* Technical Skills - ATS Keyword Optimized */}
                <section className="mb-8">
                    <h3 className="text-sm font-bold text-earth-400 uppercase tracking-widest border-b border-earth-100 pb-2 mb-3">Technical Skills</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="font-bold text-earth-900 block mb-1">AI & Machine Learning:</span>
                            <span className="text-earth-700">Google Gemini API, Python, TensorFlow, PyTorch, Computer Vision, Deepfake Detection, Prompt Engineering, NLP, AWS PartyRock.</span>
                        </div>
                        <div>
                             <span className="font-bold text-earth-900 block mb-1">Frontend Development:</span>
                             <span className="text-earth-700">React.js, TypeScript, Vue.js, Tailwind CSS, HTML5, CSS3, Responsive Design.</span>
                        </div>
                         <div>
                             <span className="font-bold text-earth-900 block mb-1">Backend & Languages:</span>
                             <span className="text-earth-700">Node.js, Java, Kotlin, C#, PHP, SQL, REST APIs.</span>
                        </div>
                        <div>
                             <span className="font-bold text-earth-900 block mb-1">Tools & Platforms:</span>
                             <span className="text-earth-700">Git, GitHub, Vercel, Firebase, Figma, WordPress, Agile/Scrum.</span>
                        </div>
                    </div>
                </section>

                {/* Experience */}
                <section className="mb-8">
                     <h3 className="text-sm font-bold text-earth-400 uppercase tracking-widest border-b border-earth-100 pb-2 mb-4">Work Experience</h3>
                     <div className="space-y-6">
                        {PORTFOLIO_DATA.experience.map((job) => (
                            <div key={job.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="text-lg font-bold text-earth-900">{job.role}</h4>
                                    <span className="text-sm text-earth-600 font-medium">{job.period}</span>
                                </div>
                                <div className="text-gold-600 font-medium text-sm mb-2">{job.company}</div>
                                <ul className="list-disc list-outside ml-4 space-y-1">
                                    {job.description.map((point, i) => (
                                        <li key={i} className="text-earth-800 text-sm leading-relaxed pl-1">{point}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                     </div>
                </section>

                {/* Education */}
                <section className="mb-8">
                    <h3 className="text-sm font-bold text-earth-400 uppercase tracking-widest border-b border-earth-100 pb-2 mb-4">Education</h3>
                    <div className="space-y-4">
                         {PORTFOLIO_DATA.education.map((edu) => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="text-base font-bold text-earth-900">{edu.degree}</h4>
                                    {edu.period.includes('Cum Laude') && (
                                        <span className="text-xs bg-gold-100 text-gold-700 px-2 py-0.5 rounded font-bold uppercase">Cum Laude</span>
                                    )}
                                </div>
                                <div className="text-earth-600 text-sm">{edu.institution}</div>
                                <p className="text-earth-500 text-xs mt-1 italic">{edu.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Projects Highlights (For ATS context) */}
                 <section className="mb-8">
                     <h3 className="text-sm font-bold text-earth-400 uppercase tracking-widest border-b border-earth-100 pb-2 mb-4">Key Projects</h3>
                     <div className="space-y-4">
                        {resumeProjects.map((proj, idx) => (
                             <div key={idx}>
                                <div className="mb-1">
                                     <h4 className="text-base font-bold text-earth-900">{proj.title}</h4>
                                </div>
                                <p className="text-earth-800 text-sm">{proj.desc}</p>
                             </div>
                        ))}
                     </div>
                </section>

                {/* Certifications */}
                <section>
                    <h3 className="text-sm font-bold text-earth-400 uppercase tracking-widest border-b border-earth-100 pb-2 mb-4">Certifications</h3>
                    <div className="space-y-3">
                         {PORTFOLIO_DATA.certifications.map((cert) => (
                            <div key={cert.id} className="flex justify-between items-baseline">
                                <div>
                                    <h4 className="text-sm font-bold text-earth-900">{cert.name}</h4>
                                    <span className="text-sm text-earth-600">{cert.issuer}</span>
                                </div>
                                <span className="text-sm text-earth-500">{cert.date}</span>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Resume;
