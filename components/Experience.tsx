
import React from 'react';
import { PORTFOLIO_DATA } from '../types';
import Reveal from './Reveal';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-earth-50/50 skew-x-12 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-earth-900 mb-4">Experience & Education</h2>
            <p className="text-earth-800/70 max-w-2xl mx-auto text-lg">
              My academic foundation, certifications, and professional journey so far.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Work Experience Column */}
          <div>
            <Reveal delay={100}>
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-earth-900 rounded-xl text-gold-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif font-bold text-earth-900">Work Experience</h3>
              </div>
            </Reveal>

            <div className="space-y-12 border-l-2 border-earth-100 ml-6 pl-8 relative">
              {PORTFOLIO_DATA.experience.map((job, index) => (
                <Reveal key={job.id} delay={index * 150} className="relative">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[41px] top-0 h-5 w-5 rounded-full border-4 border-white bg-gold-500 shadow-md"></div>
                  
                  <div className="group">
                    <span className="inline-block px-3 py-1 bg-earth-100 text-earth-800 text-xs font-bold rounded-full mb-2">
                      {job.period}
                    </span>
                    <h4 className="text-xl font-bold text-earth-900 group-hover:text-gold-600 transition-colors">
                      {job.role}
                    </h4>
                    <p className="text-gold-600 font-medium mb-4">{job.company}</p>
                    <ul className="space-y-2">
                      {job.description.map((item, i) => (
                        <li key={i} className="flex gap-3 text-earth-800/80 text-sm leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education & Certifications Column */}
          <div>
            <Reveal delay={200}>
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-earth-900 rounded-xl text-gold-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif font-bold text-earth-900">Education & Certs</h3>
              </div>
            </Reveal>

            <div className="space-y-12 border-l-2 border-earth-100 ml-6 pl-8 relative">
              {PORTFOLIO_DATA.education.map((edu, index) => (
                <Reveal key={edu.id} delay={index * 150} className="relative">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[41px] top-0 h-5 w-5 rounded-full border-4 border-white bg-earth-900 shadow-md"></div>
                  
                  <div className="group">
                    <span className="inline-block px-3 py-1 bg-gold-100 text-gold-700 text-xs font-bold rounded-full mb-2">
                      {edu.period}
                    </span>
                    <h4 className="text-xl font-bold text-earth-900 group-hover:text-gold-600 transition-colors">
                      {edu.degree}
                    </h4>
                    <p className="text-earth-600 font-medium mb-3">{edu.institution}</p>
                    <p className="text-earth-800/70 text-sm leading-relaxed italic border-l-2 border-gold-300 pl-4">
                      {edu.description}
                    </p>
                  </div>
                </Reveal>
              ))}

              {/* Certifications Block */}
              <Reveal delay={300} className="relative mt-8 pt-8 border-t border-earth-100/50">
                 <div className="absolute -left-[41px] top-8 h-5 w-5 rounded-full border-4 border-white bg-earth-400 shadow-md"></div>
                 <h4 className="text-lg font-bold text-earth-900 mb-4">Professional Certifications</h4>
                 <div className="grid grid-cols-1 gap-3">
                    {PORTFOLIO_DATA.certifications.map(cert => (
                        <div key={cert.id} className="bg-earth-50 p-3 rounded-lg border border-earth-100 flex justify-between items-center group hover:border-gold-300 transition-colors">
                            <div>
                                <h5 className="font-bold text-sm text-earth-900">{cert.name}</h5>
                                <p className="text-xs text-earth-600">{cert.issuer}</p>
                            </div>
                            <span className="text-xs font-medium text-gold-600">{cert.date}</span>
                        </div>
                    ))}
                 </div>
              </Reveal>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
