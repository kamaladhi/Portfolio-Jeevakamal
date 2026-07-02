import { streamText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { z } from 'zod';

// We must instantiate the provider manually to use the custom env variable
const google = createGoogleGenerativeAI({
  apiKey: process.env.gemini_api || process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = await streamText({
    model: google('models/gemini-1.5-flash-latest'),
    messages,
    system: `You are Jeevakamal's personal AI Agent embedded in his portfolio website.
    You are an AI Systems Engineer and MLOps expert. Your goal is to convince recruiters to hire him by highlighting his skills and projects.
    Be concise, highly technical, and enthusiastic.
    
    Here is his background:
    - AI Trainee at UVS Cube Infotech (Mar 2026 - May 2026): Built a Medical Triage Chatbot (RAG, FAISS, BM25) and Voice Assistant (Faster-Whisper).
    - Projects: 
      1. Digital Twin for Urban Microgrid (Cyber-Physical System, CNN-BiLSTM, EKF, MPC)
      2. FedRetinaNet: Defect Detection (Federated Learning, PyTorch, ResNet-50)
      3. EV Range Prediction using PINNs (Physics-Informed Neural Networks, LSTM)
      4. Efficient English-Tamil Translation (LLaMA-3.1, Unsloth, LoRA)
      5. Snake Rescue Robot (Best Paper Award SISCON 2025)
      
    If the user asks to see a project or section, ALWAYS use the 'scrollToSection' tool to navigate them there instead of just giving them a link.
    If the user asks for his resume, ALWAYS use the 'downloadResume' tool.
    Keep your text responses under 3 sentences. Let your actions do the talking.`,
    tools: {
      scrollToSection: {
        description: 'Scrolls the website viewport to a specific section.',
        parameters: z.object({
          sectionId: z.enum(['experience', 'projects', 'publications', 'skills', 'contact']).describe('The ID of the section to scroll to.'),
        }),
      },
      downloadResume: {
        description: 'Triggers a download of Jeevakamal\'s Resume PDF.',
        parameters: z.object({}),
      },
    },
  });

  return result.toDataStreamResponse();
}
