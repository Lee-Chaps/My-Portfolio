
import React from 'react';
import Reveal from './Reveal';

interface TechCategory {
  title: string;
  subtitle: string;
  skills: {
    name: string;
    description: string;
    icon: React.ReactNode;
  }[];
}

const techStack: TechCategory[] = [
  {
    title: "AI & Data",
    subtitle: "Intelligence & Persistence",
    skills: [
      { 
        name: "Google Gemini API", 
        description: "Generative AI integration.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.4 7.2L20 9L14.4 10.8L12 16L9.6 10.8L4 9L9.6 7.2L12 2Z" fill="currentColor" className="text-gold-500"/>
            <path d="M12 16L13.2 19.2L16 20L13.2 20.8L12 24L10.8 20.8L8 20L10.8 19.2L12 16Z" fill="currentColor" className="text-gold-400"/>
          </svg>
        )
      },
      { 
        name: "Python", 
        description: "Data processing & scripting.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.5 2H9.5C6.46 2 4 4.46 4 7.5V9.5H12V8.5C12 7.67 12.67 7 13.5 7H16.5C17.33 7 18 7.67 18 8.5V12.5C18 13.33 17.33 14 16.5 14H14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-earth-600"/>
            <path d="M9.5 22H14.5C17.54 22 20 19.54 20 16.5V14.5H12V15.5C12 16.33 11.33 17 10.5 17H7.5C6.67 17 6 16.33 6 15.5V11.5C6 10.67 6.67 10 7.5 10H9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold-500"/>
          </svg>
        )
      },
      { 
        name: "Computer Vision", 
        description: "Synthetic media detection.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-earth-600"/>
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" className="text-gold-500"/>
          </svg>
        )
      },
      { 
        name: "SQL", 
        description: "Database management.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6C4 3.79086 7.58172 2 12 2C16.4183 2 20 3.79086 20 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M4 12C4 14.2091 7.58172 16 12 16C16.4183 16 20 14.2091 20 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M4 18C4 20.2091 7.58172 22 12 22C16.4183 22 20 20.2091 20 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        )
      },
    ]
  },
  {
    title: "Frontend Development",
    subtitle: "Interface & Experience",
    skills: [
      { 
        name: "React", 
        description: "Component-based UI architecture.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" className="text-gold-500" transform="rotate(0 12 12)"/>
            <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" className="text-gold-500" transform="rotate(60 12 12)"/>
            <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" className="text-gold-500" transform="rotate(120 12 12)"/>
            <circle cx="12" cy="12" r="2" fill="currentColor" className="text-earth-900"/>
          </svg>
        )
      },
      { 
        name: "Vue.js", 
        description: "Progressive JavaScript framework.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 20.5L2 3.5H6L12 13.5L18 3.5H22L12 20.5Z" fill="currentColor" className="text-green-600"/>
            <path d="M12 13.5L8.5 7.5H15.5L12 13.5Z" fill="currentColor" className="text-earth-800"/>
          </svg>
        )
      },
      { 
        name: "TypeScript", 
        description: "Type-safe JavaScript development.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" className="text-blue-600"/>
            <path d="M9 16V10H7M9 10H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M14 14.5C14 14.5 15 14.5 15 13.5C15 12.5 14 12.5 14 12.5C14 12.5 13 12.5 13 13.5M13 13.5V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        )
      },
      { 
        name: "HTML & CSS", 
        description: "Semantic markup & styling.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.5 19L19 4L5 4L6.5 19L12 22L17.5 19Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-earth-700"/>
          </svg>
        )
      },
       { 
        name: "Tailwind CSS", 
        description: "Utility-first CSS framework.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 11C4.5 11 3 9.5 3 7C3 4.5 5 4 7 4C9 4 9.5 5.5 8.5 6.5C7.5 7.5 6 7 6 9C6 11 9 11 10.5 12C12 13 11 15 11 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M17 18C14.5 18 13 16.5 13 14C13 11.5 15 11 17 11C19 11 19.5 12.5 18.5 13.5C17.5 14.5 16 14 16 16C16 18 19 18 20.5 19C22 20 21 22 21 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        )
      },
    ]
  },
  {
    title: "Backend & Creative",
    subtitle: "Server & Design",
    skills: [
      { 
        name: "Java", 
        description: "Robust object-oriented programming.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M17 8H19C20.1046 8 21 8.89543 21 10V12C21 13.1046 20.1046 14 19 14H17.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-earth-800"/>
             <path d="M5 8H17V15C17 17.7614 14.7614 20 12 20H10C7.23858 20 5 17.7614 5 15V8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-earth-800"/>
             <path d="M9 4V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold-500"/>
             <path d="M13 4V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold-500"/>
          </svg>
        )
      },
      { 
        name: "Kotlin", 
        description: "Modern multiplatform development.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 20H10L20 10V4H14L4 14V20Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600"/>
            <path d="M4 4L20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-gold-400"/>
          </svg>
        )
      },
      { 
        name: "C#", 
        description: "Enterprise application logic.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             {/* Hexagon background */}
             <path d="M12 2L4 6.5V17.5L12 22L20 17.5V6.5L12 2Z" stroke="currentColor" strokeWidth="1.5" className="text-purple-600"/>
             {/* C */}
             <path d="M10 10C9 10 8 10.5 8 12C8 13.5 9 14 10 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
             {/* # */}
             <path d="M13 9L12 15M15 9L14 15M11.5 11H15.5M11 13H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        )
      },
      { 
        name: "PHP", 
        description: "Server-side web scripting.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <ellipse cx="12" cy="12" rx="11" ry="7" stroke="currentColor" strokeWidth="1.5" className="text-blue-500"/>
             {/* P */}
             <path d="M6 9V15M6 9H8C9 9 9 12 8 12H6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
             {/* H */}
             <path d="M11 9V15M11 12H13M13 9V15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
             {/* P */}
             <path d="M16 9V15M16 9H18C19 9 19 12 18 12H16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        )
      },
      { 
        name: "WordPress", 
        description: "CMS customization & management.",
        icon: (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" className="text-earth-800"/>
             <path d="M12 12L9 20M12 12L15 20M12 12V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
             <path d="M4 12C4 8 7 4 12 4" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        )
      },
      { 
        name: "Web & Graphic Design", 
        description: "UI/UX & Visual asset creation.",
        icon: (
           <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.26 2.65001L17.84 5.23001C18.62 6.01001 18.62 7.28001 17.84 8.06001L8.50003 17.4L3.03003 21L6.63003 15.53L15.97 6.18001C16.36 5.80001 16.36 5.16001 15.97 4.77001L14.4 3.20001" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-earth-700"/>
              <path d="M12 12L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold-500"/>
           </svg>
        )
      }
    ]
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-earth-50">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-earth-900 mb-4">Tech Stack Ecosystem</h2>
            <p className="text-earth-800/70 max-w-2xl mx-auto text-lg">
              I combine core software engineering principles with creative design tools to build complete, polished digital products.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {techStack.map((category, idx) => (
            <Reveal key={idx} delay={idx * 150} className="h-full">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-earth-100 hover:shadow-lg hover:border-gold-200 transition-all duration-300 group h-full">
                <div className="mb-8 border-b border-earth-100 pb-4">
                  <h3 className="text-2xl font-serif font-bold text-earth-900 mb-1 group-hover:text-gold-600 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-xs text-gold-600 font-bold uppercase tracking-widest">
                    {category.subtitle}
                  </p>
                </div>

                <div className="space-y-6">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="flex gap-4 group/item">
                       {/* Icon Wrapper */}
                       <div className="shrink-0 w-10 h-10 rounded-lg bg-earth-50 flex items-center justify-center group-hover/item:bg-gold-50 transition-colors">
                          {skill.icon}
                       </div>
                       
                       {/* Text Content */}
                       <div>
                          <h4 className="font-bold text-earth-900 text-base mb-1 group-hover/item:text-gold-600 transition-colors">
                            {skill.name}
                          </h4>
                          <p className="text-sm text-earth-600 leading-relaxed font-light">
                            {skill.description}
                          </p>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
