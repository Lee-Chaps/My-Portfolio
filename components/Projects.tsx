
import React, { useState } from 'react';
import { Project } from '../types';
import Reveal from './Reveal';

const projects: Project[] = [
  {
    id: '1',
    title: 'AURA',
    description: 'AURA (Artificial Understanding & Response Assistant) is an interactive AI educational chatbot designed to help users learn fundamental Artificial Intelligence (AI) concepts in a conversational and engaging way.',
    technologies: ['AWS PartyRock', 'GenAI', 'Education'],
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://partyrock.aws/u/KishanGosai007/HbgywbRUF/AURA-(Artificial-Understanding-and-Response-Assistant)',
    featured: true,
    category: 'AI & Machine Learning',
    documentation: {
        problem: "Artificial Intelligence concepts are transforming the world, yet they remain abstract and difficult for beginners to grasp due to a lack of interactive, accessible, and conversational learning resources. Traditional learning methods often lack engagement and fail to simplify complex topics like NLP and Neural Networks.",
        solution: "AURA is a persona-driven educational chatbot built on AWS PartyRock that simplifies AI topics into digestible, conversational modules. It utilizes structured Q&A flows, visual generation widgets, and a friendly teaching persona to guide users from basic definitions to complex ethical considerations.",
        architecture: "AURA leverages a serverless, no-code architecture provided by AWS PartyRock. It interfaces directly with Foundation Models (Claude 3) via Amazon Bedrock. The system integrates multiple widgets (Chat, Text Generation, Image Generation, Document Processing) into a unified single-page interface.",
        technicalDetails: "The core technical implementation relies on advanced Prompt Engineering. We defined a strict system prompt that establishes AURA's persona, tone, and teaching boundaries. It uses context-aware logic to handle edge cases, redirecting off-topic queries back to AI fundamentals. The 'Fun Fact' and 'Document Summary' widgets operate as independent functional blocks triggered by conversation keywords."
    }
  },
  {
    id: '2',
    title: 'DeepSeeker',
    description: 'A multi-modal AI system designed to detect, flag, and provide provenance information for manipulated audiovisual content (deepfakes) in the entertainment sector.',
    technologies: ['AI Forensics', 'Multi-modal AI', 'Deepfake Detection', 'Figma'],
    imageUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://www.figma.com/proto/4liiOiq63cAI9lr4SFnZ52/DeepSeeker-Prototype?node-id=14-69&t=RYKbjfu7eT0YtV50-1&starting-point-node-id=14%3A69',
    featured: true,
    category: 'AI & Machine Learning',
    documentation: {
        problem: "The entertainment industry faces severe risks from high-quality deepfakes, including reputational damage, fraud, and misinformation. Existing solutions often lack a unified interface for analyzing video, audio, and provenance simultaneously.",
        solution: "DeepSeeker is a comprehensive forensic dashboard that aggregates multi-modal detection tools. It combines video artifact analysis (face-swaps), audio voice-clone detection, and provenance/watermark checking into a single human-interpretable report for content moderators.",
        architecture: "The system follows a microservices architecture: Ingest Service -> Message Queue -> Specialized Workers (Video Frame Extractor, Audio Spectrogram Analyzer, Provenance Checker) -> Aggregator -> React Dashboard. This allows independent scaling of resource-intensive video processing tasks.",
        technicalDetails: "The pipeline integrates TensorFlow/PyTorch models for classification. The Video Worker uses OpenCV for frame extraction and CNNs for artifact detection. The Audio Worker leverages Resemblyzer for voice embeddings. The frontend visualizes results using heatmaps to pinpoint manipulated segments on a timeline."
    }
  },
  {
    id: '3',
    title: 'MindVerse',
    description: 'An AI-powered ed-tech platform enabling teachers to instantly generate and assign lesson plans, quizzes, and study guides using Google\'s Gemini API. Features a comprehensive teacher dashboard and student portal.',
    technologies: ['Google Gemini API', 'React', 'Tailwind CSS', 'EdTech'],
    imageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://mind-verse-black.vercel.app/',
    repoUrl: 'https://github.com/Lee-Chaps/MindVerse',
    featured: true,
    category: 'AI & Machine Learning',
    documentation: {
        problem: "Educators face burnout due to excessive time spent on administrative tasks like lesson planning and content creation. There is a need for a tool that automates this while allowing for personalization and curriculum alignment.",
        solution: "MindVerse is an intelligent assistant for educators that uses Google's Gemini API to instantly generate bespoke lesson plans, quizzes, and study guides. It features a dual-portal system: a Teacher Dashboard for content creation/assignment and a Student Portal for interactive learning.",
        architecture: "The application uses a layered architecture. The User Layer (React/Flutter) communicates with the Logic Layer (Node.js/Express) via REST APIs. The Logic Layer orchestrates calls to the Gemini API for content generation and Firebase/Firestore for persisting user data and lesson content.",
        technicalDetails: "We implemented 'Chain-of-Thought' and 'Contextual' prompting strategies to ensure Gemini outputs valid, structured JSON content for quizzes and lessons. The backend handles input validation to filter inappropriate content. The frontend dynamically renders Markdown content and interactive quiz components based on the AI response."
    }
  },
  {
    id: '4',
    title: 'S.P.A.R.K',
    description: 'S.P.A.R.K (Smart Personal AI Resume Kit) is a React application powered by Google Gemini that helps users craft ATS-friendly resumes, tailored cover letters, and interview prep kits based on specific job descriptions.',
    technologies: ['Google Gemini API', 'React', 'ATS Optimization', 'Career Tech'],
    imageUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://s-p-a-r-k-hazel.vercel.app/',
    repoUrl: 'https://github.com/Lee-Chaps/S.P.A.R.K-',
    featured: true,
    category: 'AI & Machine Learning',
    documentation: {
        problem: "Job seekers struggle to pass Applicant Tracking Systems (ATS) because manually tailoring resumes and cover letters for every unique job description is time-consuming, repetitive, and prone to formatting errors.",
        solution: "S.P.A.R.K utilizes Generative AI to analyze a user's base profile against a specific job description. It identifies keyword gaps and generates tailored, ATS-optimized resumes and cover letters. The system is specifically designed to create resumes optimized for AI/ML roles, ensuring the use of correct ATS keywords (Applicant Tracking Systems) and strategically focusing content on relevant ML techniques, tools, and achievements.",
        architecture: "The system adopts a modular client-server architecture. The Frontend (React, TypeScript, Tailwind) handles user input and live previews. The Backend (Node.js/Express) manages secure API routing to Google AI Studio. Data privacy is prioritized by using Local Storage rather than a centralized database.",
        technicalDetails: "Integration with the Gemini API follows a RESTful approach. We utilize `pdf-lib` and `docx` libraries for generating downloadable files on the client side. Performance is optimized using Request Batching to merge similar AI prompts and Asynchronous Processing to handle document generation without blocking the UI."
    }
  },
  {
    id: '5',
    title: 'SyncNet',
    description: 'A sentiment analysis dashboard powered by Google\'s Gemini API. It processes text or files (.txt/csv/pdf) to detect emotional tone and classify sources like reviews, featuring interactive visualizations and dark mode.',
    technologies: ['Google Gemini API', 'Sentiment Analysis', 'Data Visualization', 'React'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://sync-net-sandy.vercel.app/',
    repoUrl: 'https://github.com/Lee-Chaps/SyncNet',
    featured: true,
    category: 'AI & Machine Learning',
    documentation: {
        problem: "Businesses are flooded with unstructured text data (reviews, support tickets, social media) but lack efficient, scalable tools to decode the sentiment and hidden context within this volume of information.",
        solution: "SyncNet is an AI-powered dashboard that ingests bulk text (via CSV/PDF uploads) and uses Gemini's advanced reasoning to classify sentiment, identify key themes, and visualize the data through interactive charts.",
        architecture: "The application features a robust React frontend integrated with a file parsing layer. It connects to the Gemini API for semantic analysis. The system uses a batch processing queue to handle large files, updating the UI progressively as results arrive.",
        technicalDetails: "Key technical features include file parsing (PDF/CSV) to extract text snippets, asynchronous API calls to Gemini for sentiment classification, and data aggregation logic that maps AI outputs to Recharts components (Pie/Bar charts) for real-time visualization."
    }
  },
  {
    id: '6',
    title: 'MzansiFix',
    description: 'MzansiFix is a modern web application designed to bridge the gap between citizens and municipal service delivery. Leveraging the power of Google Gemini AI, the app allows users to snap a photo of a municipal issue (like a pothole, burst pipe, or illegal dumping) and instantly generates a comprehensive, professionally formatted report ready for submission to the correct department (e.g., JRA, Joburg Water, City Power).',
    technologies: ['Google Gemini API', 'React', 'Tailwind CSS', 'Google Maps API', 'Firebase'],
    imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://mzansifix.vercel.app/',
    repoUrl: 'https://github.com/Lee-Chaps/MzansiFix',
    featured: true,
    category: 'AI & Machine Learning',
    documentation: {
        problem: "Citizens often struggle to report municipal issues like potholes or burst pipes due to complex processes, lack of feedback, and difficulty in identifying the correct department.",
        solution: "MzansiFix leverages Google Gemini AI to analyze user-uploaded photos, automatically identifying the issue type and location, and generating a professionally formatted report for the correct municipal department (e.g., JRA, Joburg Water, City Power).",
        architecture: "The app uses a React frontend for capturing images and geolocation. The backend (Firebase Functions) integrates with the Google Gemini API (multimodal) to analyze the image content and generate the report text. Reports are stored in Firestore.",
        technicalDetails: "We use the Gemini 1.5 Flash model for fast image analysis. The prompt engineering ensures the AI acts as a civil engineer to accurately classify infrastructure damage. Google Maps API provides precise coordinates."
    }
  },
  {
    id: '7',
    title: 'BiasReport',
    description: 'A comprehensive bias audit of a machine-learning credit-scoring model used for loan eligibility. This project quantifies disparate impact and tests fairness enhancement strategies to ensure equitable financial decision-making.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    repoUrl: 'https://github.com/Lee-Chaps/BiasReport',
    featured: true,
    category: 'AI & Machine Learning',
    documentation: {
        problem: "Machine learning models used in finance (like credit scoring) often unknowingly perpetuate societal biases. Without auditing, these algorithms can unfairly deny loans to specific demographic groups based on historical data patterns.",
        solution: "BiasReport is an audit tool designed to detect and mitigate bias in loan eligibility models. It analyzes performance across credit-score groups, quantifying the 'Disparate Impact Ratio' and helping stakeholders visualize fairness gaps pre- and post-mitigation.",
        architecture: "The tool is built with Python. It ingests loan application datasets, uses Scikit-learn to train a baseline credit-scoring model, and then applies a custom fairness auditing module to evaluate the model's decisions against protected attributes.",
        technicalDetails: "The system calculates fairness metrics such as Equal Opportunity Difference and Disparate Impact. It visualizes these metrics using Plotly to show the trade-off between model accuracy and fairness. We implemented re-weighting algorithms to demonstrate how to reduce bias during the training phase."
    }
  }
];

const categories = ['All', 'AI & Machine Learning', 'Web Development'];

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projects.filter(project => 
    activeCategory === 'All' || project.category === activeCategory
  );

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-earth-900 mb-4">Featured Projects</h2>
            <p className="text-earth-800/70 max-w-2xl mx-auto">
              A selection of my recent work in AI, Machine Learning, and Web Development. All bootcamp projects feature standardized documentation to ensure maintainability and clarity.
            </p>
          </div>
        </Reveal>

        {/* Filter Tabs */}
        <Reveal delay={100}>
          <div className="flex flex-wrap justify-center gap-2 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-earth-900 text-white shadow-lg scale-105'
                    : 'bg-earth-50 text-earth-800 hover:bg-earth-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 100} className="h-full">
              <div className="group bg-earth-50 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-earth-100 flex flex-col h-full">
                <div className="relative overflow-hidden aspect-video">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                     <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold tracking-widest uppercase text-earth-900 shadow-sm border border-white/20">
                       {project.category === 'AI & Machine Learning' ? 'AI / ML' : 'Web Dev'}
                     </span>
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-white text-earth-900 rounded-full font-medium text-sm hover:bg-gold-400 transition-colors">
                        Live Demo
                      </a>
                    )}
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-earth-900 text-white rounded-full font-medium text-sm hover:bg-black transition-colors">
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-serif font-bold text-earth-900 mb-2">{project.title}</h3>
                  <p className="text-earth-800/70 mb-6">{project.description}</p>
                  
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-white border border-gold-200 text-earth-900 text-xs rounded-full font-medium">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                          <span className="px-3 py-1 bg-white border border-gold-200 text-earth-900 text-xs rounded-full font-medium">
                            +{project.technologies.length - 3}
                          </span>
                      )}
                    </div>

                    {/* Documentation & Links Row */}
                    <div className="flex items-center justify-between pt-4 border-t border-earth-200">
                        <button 
                            onClick={() => setSelectedProject(project)}
                            className="flex items-center gap-2 text-xs font-bold text-gold-600 hover:text-earth-900 transition-colors uppercase tracking-wider"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Read Documentation
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Documentation Modal */}
      {selectedProject && selectedProject.documentation && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-earth-900/60 backdrop-blur-sm animate-fade-in-up" onClick={() => setSelectedProject(null)}>
              <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
                  
                  {/* Modal Header */}
                  <div className="sticky top-0 bg-white border-b border-earth-100 p-6 flex items-center justify-between z-10">
                      <div>
                          <h3 className="text-2xl font-serif font-bold text-earth-900">{selectedProject.title}</h3>
                          <p className="text-sm text-gold-600 font-bold uppercase tracking-widest mt-1">Project Documentation</p>
                      </div>
                      <button 
                        onClick={() => setSelectedProject(null)}
                        className="p-2 rounded-full hover:bg-earth-50 text-earth-400 hover:text-earth-900 transition-colors"
                      >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                      </button>
                  </div>

                  {/* Modal Content */}
                  <div className="p-6 space-y-8">
                      {/* Problem Statement */}
                      <div className="bg-earth-50/50 p-6 rounded-xl border border-earth-100">
                          <h4 className="flex items-center gap-2 text-lg font-serif font-bold text-earth-900 mb-3">
                              <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2l2 2 2 2-2 2-2-2-2-2 2-2zM4 14l2 2 2 2-2 2-2-2-2-2 2-2zM20 14l-2 2-2 2 2 2 2-2 2-2-2-2z"></path><circle cx="12" cy="12" r="3" strokeWidth="2"></circle></svg>
                              Problem Statement
                          </h4>
                          <p className="text-earth-800/80 leading-relaxed text-sm">
                              {selectedProject.documentation.problem}
                          </p>
                      </div>

                      {/* Solution */}
                      <div className="bg-earth-50/50 p-6 rounded-xl border border-earth-100">
                          <h4 className="flex items-center gap-2 text-lg font-serif font-bold text-earth-900 mb-3">
                               <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
                              Solution
                          </h4>
                          <p className="text-earth-800/80 leading-relaxed text-sm">
                              {selectedProject.documentation.solution}
                          </p>
                      </div>

                      {/* Architecture */}
                      <div className="bg-earth-50/50 p-6 rounded-xl border border-earth-100">
                          <h4 className="flex items-center gap-2 text-lg font-serif font-bold text-earth-900 mb-3">
                              <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                              Architecture
                          </h4>
                          <p className="text-earth-800/80 leading-relaxed text-sm">
                              {selectedProject.documentation.architecture}
                          </p>
                      </div>

                       {/* Code Explanation */}
                      <div className="bg-earth-50/50 p-6 rounded-xl border border-earth-100">
                          <h4 className="flex items-center gap-2 text-lg font-serif font-bold text-earth-900 mb-3">
                              <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path></svg>
                              Technical Implementation
                          </h4>
                          <p className="text-earth-800/80 leading-relaxed text-sm">
                              {selectedProject.documentation.technicalDetails}
                          </p>
                      </div>

                       {/* Tech Stack */}
                      <div className="bg-earth-50/50 p-6 rounded-xl border border-earth-100">
                          <h4 className="flex items-center gap-2 text-lg font-serif font-bold text-earth-900 mb-3">
                              <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                              Tech Stack
                          </h4>
                          <div className="flex flex-wrap gap-2">
                              {selectedProject.technologies.map(tech => (
                                  <span key={tech} className="px-3 py-1 bg-white border border-earth-200 text-earth-800 text-sm rounded-lg">
                                      {tech}
                                  </span>
                              ))}
                          </div>
                      </div>
                  </div>

                  <div className="p-6 border-t border-earth-100 bg-earth-50 flex justify-end">
                      <button 
                        onClick={() => setSelectedProject(null)}
                        className="px-6 py-2 bg-earth-900 text-white rounded-lg font-medium hover:bg-gold-600 transition-colors"
                      >
                          Close
                      </button>
                  </div>
              </div>
          </div>
      )}
    </section>
  );
};

export default Projects;
