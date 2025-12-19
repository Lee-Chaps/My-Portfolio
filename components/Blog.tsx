
import React, { useState } from 'react';
import { PORTFOLIO_DATA, BlogPost } from '../types';
import Reveal from './Reveal';

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Helper function to render Markdown-like content
  const renderContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-bold text-earth-900 mt-6 mb-3">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('#### ')) {
        return <h4 key={index} className="text-lg font-semibold text-earth-800 mt-4 mb-2">{line.replace('#### ', '')}</h4>;
      }
      if (line.startsWith('> ')) {
        return <blockquote key={index} className="border-l-4 border-gold-400 pl-4 italic text-earth-700 my-4 bg-earth-50 p-3 rounded-r-lg">{line.replace('> ', '')}</blockquote>;
      }
      if (line.startsWith('- ')) {
        return <li key={index} className="ml-5 list-disc text-earth-700 mb-1">{line.replace('- ', '')}</li>;
      }
      if (line.match(/^\d\./)) {
         return <li key={index} className="ml-5 list-decimal text-earth-700 mb-1">{line.replace(/^\d\.\s/, '')}</li>;
      }
      if (line.trim() === '') {
        return <br key={index} />;
      }
      // Bold text highlighting
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={index} className="text-earth-700 leading-relaxed mb-2">
          {parts.map((part, i) => {
             if (part.startsWith('**') && part.endsWith('**')) {
                 return <strong key={i} className="font-bold text-earth-900">{part.slice(2, -2)}</strong>;
             }
             return part;
          })}
        </p>
      );
    });
  };

  return (
    <section id="insights" className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-earth-900 mb-4">Insights & Engineering</h2>
            <p className="text-earth-800/70 max-w-2xl mx-auto text-lg">
              Thoughts on Generative AI, prompt engineering, and the ethical challenges of building modern software.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.blogPosts && PORTFOLIO_DATA.blogPosts.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 150} className="h-full">
              <article 
                className="group h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-earth-100 shadow-sm hover:shadow-xl hover:border-gold-200 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {post.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-earth-900 rounded-full shadow-sm">
                            {tag}
                        </span>
                    ))}
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                   <div className="flex items-center gap-3 text-xs text-gold-600 font-medium mb-3">
                       <span>{post.date}</span>
                       <span>•</span>
                       <span>{post.readTime}</span>
                   </div>
                   <h3 className="text-xl font-serif font-bold text-earth-900 mb-3 group-hover:text-gold-600 transition-colors">
                       {post.title}
                   </h3>
                   <p className="text-earth-600 text-sm leading-relaxed mb-6 line-clamp-3">
                       {post.excerpt}
                   </p>
                   
                   <div className="mt-auto pt-4 border-t border-earth-50 flex items-center text-earth-900 font-bold text-sm group-hover:translate-x-2 transition-transform duration-300">
                       Read Article
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                       </svg>
                   </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Reading Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-earth-900/60 backdrop-blur-sm animate-fade-in-up" onClick={() => setSelectedPost(null)}>
            <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative" onClick={e => e.stopPropagation()}>
                
                {/* Hero Image */}
                <div className="relative h-64 md:h-80 w-full">
                    <img 
                        src={selectedPost.imageUrl} 
                        alt={selectedPost.title} 
                        className="w-full h-full object-cover"
                    />
                    <button 
                        onClick={() => setSelectedPost(null)}
                        className="absolute top-4 right-4 p-2 bg-white/90 rounded-full text-earth-900 hover:bg-gold-500 hover:text-white transition-colors shadow-lg"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8">
                         <div className="flex gap-2 mb-3">
                            {selectedPost.tags.map(tag => (
                                <span key={tag} className="px-3 py-1 bg-gold-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
                                    {tag}
                                </span>
                            ))}
                         </div>
                         <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2 shadow-sm">{selectedPost.title}</h2>
                         <p className="text-white/80 text-sm font-medium">
                             {selectedPost.date} • {selectedPost.readTime}
                         </p>
                    </div>
                </div>

                {/* Article Content */}
                <div className="p-8 md:p-12">
                    <div className="prose prose-earth max-w-none">
                        {renderContent(selectedPost.content)}
                    </div>

                    <div className="mt-12 pt-8 border-t border-earth-100 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-full bg-earth-100 flex items-center justify-center text-earth-900 font-bold font-serif">LC</div>
                             <div>
                                 <p className="text-sm font-bold text-earth-900">Lee-Ann Chapanduka</p>
                                 <p className="text-xs text-earth-500">AI / ML Engineer</p>
                             </div>
                        </div>
                        <button 
                             onClick={() => setSelectedPost(null)}
                             className="px-6 py-2 bg-earth-900 text-white rounded-lg text-sm font-medium hover:bg-gold-600 transition-colors"
                        >
                            Back to Insights
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </section>
  );
};

export default Blog;
