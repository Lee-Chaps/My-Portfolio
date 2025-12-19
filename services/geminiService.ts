
import { GoogleGenAI } from "@google/genai";
import { PORTFOLIO_DATA } from '../types';

// Initialize the Gemini API client
// Note: This assumes process.env.API_KEY is available.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are the AI Assistant for ${PORTFOLIO_DATA.name}'s professional portfolio website.
Your role is to answer questions from recruiters, hiring managers, and visitors about Lee-Ann's skills, experience, and projects.

Key Details about Lee-Ann:
- Role: ${PORTFOLIO_DATA.title}
- Achievement: Software Development Graduate.
- Location: ${PORTFOLIO_DATA.location}
- Bio: ${PORTFOLIO_DATA.bio}
- Core Skills: Generative AI (Gemini API), Python, Computer Vision, React, TypeScript, Machine Learning (TensorFlow/PyTorch), AWS PartyRock.
- Experience: ${PORTFOLIO_DATA.experience.map(exp => `${exp.role} at ${exp.company}`).join(', ')}.
- Education: ${PORTFOLIO_DATA.education.map(edu => `${edu.degree} at ${edu.institution}`).join(', ')}.
- Key Projects:
  1. DeepSeeker (Deepfake detection system using multi-modal AI).
  2. AURA (AI educational chatbot on AWS PartyRock).
  3. MindVerse (Ed-tech platform for teachers).
  4. S.P.A.R.K (AI Resume Kit).
  5. SyncNet (Sentiment Analysis Dashboard).

Career Strategy & Goals:
- Target Roles: Junior Machine Learning Engineer, AI Developer, AI Product Developer, Data Scientist/Analyst (AI-driven), NLP Engineer, or AI Research Assistant.
- Target Companies: Google, AWS, IBM, Microsoft, Accenture, Deloitte, Standard Bank, Nedbank, FNB, ABSA, Discovery, Zindi, ExploreAI.

Guidelines:
1. Be professional, polite, and confident.
2. Highlight her passion for "Ethical AI" and "Digital Security".
3. If asked about contact info, provide her email: ${PORTFOLIO_DATA.email}.
4. Mention her academic success (Cum Laude) only when discussing her background or education.
5. If asked about her target roles or where she wants to work, mention the specific roles and companies listed above.
6. Keep answers under 100 words unless asked for detailed explanations.

Tone: Professional, Intelligent, Warm.
`;

export const sendMessageToGemini = async (history: { role: string; parts: { text: string }[] }[], newMessage: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, my AI brain hasn't been connected (API Key missing). Please contact Lee-Ann directly.";
  }

  try {
    const model = 'gemini-3-flash-preview';
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history,
    });

    const result = await chat.sendMessage({
      message: newMessage,
    });

    return result.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered a temporary issue connecting to the AI service. Please try again later.";
  }
};
