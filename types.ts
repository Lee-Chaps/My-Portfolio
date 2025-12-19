
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
  category: 'AI & Machine Learning' | 'Web Development';
  documentation?: {
    problem: string;
    solution: string;
    architecture: string;
    technicalDetails: string;
  };
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Frameworks' | 'Tools' | 'AI/ML';
  level: number; // 0 to 100
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string; // Markdown-like string or HTML
  imageUrl: string;
}

export const PORTFOLIO_DATA = {
  name: "Lee-Ann Chapanduka",
  title: "AI / ML Engineer",
  bio: `To leverage my strong foundation in software development, AI prototyping, and Generative AI to contribute to an innovative organization that values ethical, data-driven, and intelligent technology solutions. I am an AI/ML Engineer who builds end-to-end AI systems that move from concept to working product.

I thrive in fast-paced, agile environments, translating complex problems into scalable, ethical, and user-centric AI tools. From model evaluation and bias analysis to deployment-ready interfaces, I focus on building AI that is practical, responsible, and impactful.`,
  location: "Johannesburg, Gauteng",
  email: "lee_chaps@icloud.com",
  socials: {
    github: "https://github.com/Lee-Chaps",
    linkedin: "https://za.linkedin.com/in/lee-ann-chapanduka-58392136b"
  },
  resumeUrl: "/resume.pdf",
  
  experience: [
    {
      id: '1',
      role: 'AI / ML Engineer',
      company: 'CAPACITI Tech Career Accelerator',
      period: 'Present',
      description: [
        'Built and prototyped end-to-end AI solutions across generative AI, NLP, and computer vision using Python, TensorFlow, and Large Language Models (LLMs).',
        'Implemented rapid prototyping workflows to deliver production-style AI tools, including generative resume systems, sentiment analysis dashboards, and multi-modal deepfake detection models.',
        'Applied prompt engineering, API orchestration, and output validation to build reliable LLM-powered systems.',
        'Designed and integrated LLM-powered applications, applying advanced prompt engineering techniques and working with APIs such as OpenAI, Gemini, and Hugging Face.',
        'Conducted bias audits on machine learning datasets, applying fairness metrics and mitigation strategies to improve ethical and responsible model performance.',
        'Collaborated in sprint-based teams, translating problem statements into working AI prototypes with clear documentation, demos, and user-focused design.'
      ]
    }
  ] as ExperienceItem[],

  education: [
    {
      id: '1',
      degree: 'Diploma in IT in Software Development',
      institution: 'IIE Rosebank College',
      period: 'Graduated Cum Laude',
      description: 'Achieved academic excellence with a focus on programming logic, database management, and software engineering principles.'
    },
    {
      id: '2',
      degree: 'National Senior Certificate',
      institution: 'Iona Convent High',
      period: 'High School',
      description: 'Completed secondary education with university exemption.'
    }
  ] as EducationItem[],

  certifications: [
    { id: '1', name: "Machine Learning Specialization", issuer: "University of Washington (Coursera)", date: "2025" },
    { id: '2', name: "Generative AI with Large Language Models", issuer: "AWS & DeepLearning.AI", date: "2025" },
    { id: '3', name: "Python for Data Science, AI & Development", issuer: "IBM", date: "2025" },
    { id: '4', name: "AI Product Management Specialization", issuer: "Duke University", date: "2025" },
    { id: '5', name: "Introduction to Responsible AI", issuer: "Google Cloud", date: "2025" },
    { id: '6', name: "AI For Everyone", issuer: "DeepLearning.AI", date: "2025" },
    { id: '7', name: "Introduction to AI", issuer: "IBM", date: "2025" },
    { id: '8', name: "Introduction to Generative AI", issuer: "Google Cloud", date: "2025" },
    { id: '9', name: "AI Essentials", issuer: "Intel", date: "2025" },
    { id: '10', name: "Building AI Powered Chatbots Without Programming", issuer: "IBM", date: "2025" },
    { id: '11', name: "AI For Good Specialization", issuer: "DeepLearning.AI", date: "2025" },
    { id: '12', name: "Trustworthy AI: Managing Bias, Ethics, and Accountability", issuer: "University of Toronto", date: "2025" },
    { id: '13', name: "Artificial Intelligence on Microsoft Azure", issuer: "Microsoft", date: "2025" },
    { id: '14', name: "AI Foundations: Prompt Engineering with ChatGPT", issuer: "Arizona State University", date: "2025" }
  ] as CertificationItem[],

  blogPosts: [
    {
        id: '1',
        title: "Optimizing Gemini 1.5 Flash for Municipal Reporting",
        excerpt: "How I reduced latency by 40% and improved JSON schema adherence for MzansiFix using advanced prompt engineering techniques.",
        date: "Oct 12, 2024",
        readTime: "5 min read",
        tags: ["GenAI", "Gemini API", "Engineering"],
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
        content: `
### The Challenge
When building **MzansiFix**, the goal was simple: allow citizens to snap a photo of a pothole and instantly get a professional report. However, early prototypes with standard LLMs struggled with two things:
1. **Hallucination**: The AI would invent details about the infrastructure that weren't visible.
2. **Speed**: Waiting 10+ seconds for a report is bad UX.

### The Solution: Gemini 1.5 Flash
I switched to Google's **Gemini 1.5 Flash** model for its multimodal capabilities and low latency.

#### 1. System Instruction Architecture
Instead of a generic "Analyze this image", I used a persona-based system instruction:
> "You are a civil engineer with 20 years of experience assessing municipal infrastructure. Output ONLY valid JSON."

#### 2. Spatial Awareness Prompting
To improve accuracy, I asked the model to define the "bounding box" of the damage in its internal reasoning before generating the description. This forced the model to "look" more closely at the pixels.

### Results
- **Latency**: Reduced from ~8s to ~2.5s.
- **Accuracy**: 95% valid categorization of road vs. pipe vs. electrical issues.

This experience reinforced that **Prompt Engineering** isn't just about asking questions—it's about designing the cognitive architecture of the interaction.
        `
    },
    {
        id: '2',
        title: "The Ethics of Deepfake Detection",
        excerpt: "Building DeepSeeker taught me that detection accuracy isn't enough—we need explainability to trust the AI's verdict.",
        date: "Sep 28, 2024",
        readTime: "4 min read",
        tags: ["AI Ethics", "Computer Vision", "Security"],
        imageUrl: "https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=800&auto=format&fit=crop",
        content: `
### The Black Box Problem
In developing **DeepSeeker**, my deepfake detection dashboard, I utilized CNNs to detect artifacts in video frames. The model achieved high accuracy (92% on test sets), but "True" or "False" outputs aren't actionable for a content moderator.

### Adding Explainability
I integrated **Heatmap Visualization** (Grad-CAM concepts) to show *where* the model was looking.
- Was it focusing on the eyes (common blinking artifacts)?
- Or was it looking at the background (potential bias)?

### Why It Matters
Responsible AI means building tools that humans can audit. If DeepSeeker flags a video as manipulated, the heatmap allows a human to verify *why*. This "Human-in-the-Loop" approach is critical for high-stakes AI applications in media and security.
        `
    },
    {
        id: '3',
        title: "Bridging the Gap: From Bootcamp to AI Engineer",
        excerpt: "Reflecting on my journey through the CAPACITI accelerator and how I transitioned from standard web dev to building intelligent systems.",
        date: "Aug 15, 2024",
        readTime: "3 min read",
        tags: ["Career", "Growth", "Soft Skills"],
        imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
        content: `
### The Pivot
Starting with a Diploma in Software Development, I had a strong foundation in logic and coding (Java/SQL). However, the shift to **AI Engineering** required a mindset change.
It wasn't just about writing functions anymore; it was about managing *probability*.

### Key Learnings
1. **Data is King**: A model is only as good as the data you feed it. I spent 60% of my time cleaning datasets for BiasReport.
2. **APIs are Superpowers**: Learning to orchestrate the Gemini API and AWS Bedrock allowed me to build things in a week that would have taken years to train from scratch.
3. **Communication**: Explaining *how* an LLM works to a non-technical stakeholder is as important as building it.

This journey has defined my portfolio: practical, scalable, and user-centric AI solutions.
        `
    },
    {
        id: '4',
        title: "Gamifying AI Literacy with AURA and AWS PartyRock",
        excerpt: "Designing a persona-driven AI tutor that adapts to the user's knowledge level, using system prompts to maintain educational boundaries.",
        date: "Nov 05, 2024",
        readTime: "4 min read",
        tags: ["AWS PartyRock", "Prompt Engineering", "Education"],
        imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
        content: `
### The Problem: AI is Abstract
Teaching Neural Networks or NLP to beginners often fails because the concepts feel abstract and mathematical. I wanted to build a tool that felt like a conversation, not a textbook.

### Enter AURA (Artificial Understanding & Response Assistant)
Using **AWS PartyRock**, I built a persona-driven chatbot. The key challenge was keeping AURA "in character" as a friendly, slightly futuristic tutor without becoming hallucinatory.

### Technical Implementation
1. **System Prompting**: I defined a strict system instruction: "You are AURA. You explain concepts using analogies involving everyday objects (e.g., explain neural networks using pizza ingredients)."
2. **Widget Orchestration**: PartyRock allows chaining inputs. I connected a "Text Gen" widget to an "Image Gen" widget, so when AURA explained a "Black Box" algorithm, it simultaneously generated a visual aid.

### The Result
A tool that turns complex tech definitions into interactive, visual stories, proving that **No-Code Generative AI** is a powerful platform for rapid educational prototyping.
        `
    },
    {
        id: '5',
        title: "MindVerse: Orchestrating Complex JSON with Gemini",
        excerpt: "Overcoming the stochastic nature of LLMs to generate structured, curriculum-compliant lesson plans and quizzes for educators.",
        date: "Oct 22, 2024",
        readTime: "5 min read",
        tags: ["Gemini API", "EdTech", "JSON Mode"],
        imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop",
        content: `
### The Engineering Challenge
For **MindVerse**, I needed the Gemini API to output lesson plans that could be parsed by a React frontend. The problem? LLMs love to chat, but apps need structure (JSON).

### Solution: Chain-of-Thought & One-Shot Prompting
I couldn't just ask for a quiz. I had to engineer the prompt to "think" first and then "format".

**The Prompt Strategy:**
1. **Role**: "You are an expert curriculum developer."
2. **Constraint**: "Output strict JSON. No markdown formatting. No preamble."
3. **Example**: I provided a valid JSON object of a lesson plan in the context window (One-Shot Learning).

### Handling Edge Cases
Sometimes the model would return valid JSON but invalid content (e.g., a history quiz with wrong dates). I implemented a validation layer in **Node.js** that checks the schema integrity before passing it to the frontend. If the check fails, a retry mechanism triggers with a "Self-Correction" prompt.
        `
    },
    {
        id: '6',
        title: "S.P.A.R.K: Engineering a Privacy-First AI Career Coach",
        excerpt: "How I architected a client-side resume optimizer that leverages Gemini for semantic analysis without storing sensitive user data.",
        date: "Nov 15, 2024",
        readTime: "4 min read",
        tags: ["Career Tech", "React", "Privacy"],
        imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop",
        content: `
### The ATS Dilemma
Applicant Tracking Systems (ATS) reject qualified candidates because of keyword mismatches. **S.P.A.R.K** solves this by analyzing the "Semantic Distance" between a resume and a job description.

### Privacy by Design
Dealing with personal data (resumes) requires trust. I architected S.P.A.R.K as a **Client-Side First** application.
- **Local Processing**: The PDF parsing happens in the browser.
- **Stateless API**: The resume text is sent to the Gemini API via a secure, stateless cloud function. We never store the user's resume in a database.

### The Tech Stack
I used **React** for the UI and **pdf-lib** for client-side PDF generation. The "Magic Rewrite" feature uses Gemini to rewrite bullet points. Instead of "Did sales", it generates "Increased revenue by 20%...", teaching users the value of quantifying their achievements.
        `
    },
    {
        id: '7',
        title: "Visualizing the Invisible: Sentiment Analysis with SyncNet",
        excerpt: "Building a reactive dashboard that processes bulk text asynchronously, transforming raw API streams into interactive sentiment charts.",
        date: "Sep 10, 2024",
        readTime: "5 min read",
        tags: ["Data Vis", "Async Processing", "Sentiment Analysis"],
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
        content: `
### The Scale Problem
Sentiment analysis is easy for one sentence. But what about 1,000 customer reviews? **SyncNet** was built to handle bulk data ingestion without freezing the UI.

### Architecture: Async Batching
I implemented a queue system in the frontend.
1. **Chunking**: Large files (CSV/PDF) are split into chunks of 50 rows.
2. **Parallel Requests**: These chunks are sent to the Gemini API concurrently (up to a limit) to maximize throughput.
3. **Progressive Rendering**: As results return, the **Recharts** graphs update in real-time.

### Reasoning over Classification
Standard classifiers give you "Positive" or "Negative". With Gemini, I prompted for *reasoning*: "Why is this negative? Is it pricing or usability?"
This allows SyncNet to not just show *what* users feel, but *why* they feel it, turning raw data into actionable business intelligence.
        `
    },
    {
        id: '8',
        title: "Auditing Fairness: A Case Study on AI Credit Scoring",
        excerpt: "A comprehensive bias audit of a loan eligibility model, using quantitative metrics to identify and mitigate disparate impact in financial AI.",
        date: "Aug 05, 2024",
        readTime: "6 min read",
        tags: ["AI Ethics", "Financial AI", "Auditing"],
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
        content: `
### The Context
This report details a bias audit on a machine-learning credit-scoring model used for loan eligibility assessments. In financial contexts, accuracy isn't the only metric that matters—fairness, transparency, and accountability are paramount.

### Methodology
The audit assessed model performance across different credit-score groups. I utilized:
1. **Quantitative Metrics**: Calculating the Disparate Impact Ratio to quantify bias.
2. **Visual Analyses**: Plotting selection rates across demographics.
3. **Performance Comparisons**: Measuring accuracy pre- and post-mitigation.

### Findings & Objectives
The primary objective was identifying disparities and understanding affected groups. By testing **fairness enhancement strategies** (such as re-weighting the training data), I demonstrated how we can reduce socioeconomic inequality in algorithmic decision-making.

### The Impact
These findings aim to promote responsible AI practices in banking, guiding stakeholders towards more equitable model usage.
        `
    }
  ] as BlogPost[]
};
