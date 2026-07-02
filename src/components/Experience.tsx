'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Server, Activity, Database, Workflow, CheckCircle } from 'lucide-react'

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Smooth parallax translation for the right side
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section id="experience" ref={containerRef} className="py-32 px-4 relative bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Industry <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
        </motion.div>

        {/* Sticky Scroll Layout */}
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24 relative items-start">
          
          {/* Left Side: Sticky Company Info */}
          <div className="lg:sticky lg:top-32 space-y-6">
            <h3 className="text-4xl md:text-5xl font-bold text-slate-200 leading-tight">
              AI Trainee
              <span className="block text-purple-500 text-3xl mt-2">(Product Development)</span>
            </h3>
            
            <div className="glass p-6 rounded-2xl border-l-4 border-l-indigo-500">
              <h4 className="text-2xl font-bold text-slate-200 mb-2">UVS Cube Infotech</h4>
              <p className="text-slate-400 font-mono">Mar 2026 – May 2026 | Madurai</p>
            </div>

            <p className="text-lg text-slate-300 leading-relaxed pt-4">
              Designed and deployed production-grade healthcare AI systems with deterministic safety guarantees and low-latency hybrid retrieval pipelines.
            </p>
          </div>

          {/* Right Side: Scrollable Case Studies */}
          <motion.div style={{ y }} className="space-y-16">
            
            {/* Case Study 1 */}
            <div className="glass hover-target p-8 md:p-10 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-500" />
              
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-purple-500/10 rounded-2xl text-purple-400">
                  <Database size={32} />
                </div>
                <h4 className="text-2xl md:text-3xl font-bold text-slate-200">
                  Medical Triage Chatbot
                </h4>
              </div>

              <div className="mb-8">
                <h5 className="text-sm font-mono text-indigo-400 uppercase tracking-wider mb-3">The Architecture</h5>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Built a hybrid RAG pipeline combining FAISS (dense) and BM25 (sparse) retrieval over PubMedBERT embeddings. Integrated with FHIR R4/ABDM for real-time patient history injection into LLM prompts.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['FastAPI', 'FAISS', 'BM25', 'Redis', 'LLaMA-3.1'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-full text-xs font-mono text-slate-400">{tech}</span>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-sm font-mono text-indigo-400 uppercase tracking-wider mb-3">Engineering Metrics</h5>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-purple-500 mt-1 flex-shrink-0" size={18} />
                    <span className="text-slate-300">Engineered a deterministic severity scoring engine (0–100) with red-flag detection.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-purple-500 mt-1 flex-shrink-0" size={18} />
                    <span className="text-slate-300">Implemented Triple-Gate output safety guaranteeing zero false diagnostic statements.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="glass hover-target p-8 md:p-10 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-emerald-500" />
              
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-400">
                  <Activity size={32} />
                </div>
                <h4 className="text-2xl md:text-3xl font-bold text-slate-200">
                  Voice Assistant Pipeline
                </h4>
              </div>

              <div className="mb-8">
                <h5 className="text-sm font-mono text-blue-400 uppercase tracking-wider mb-3">The Architecture</h5>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Developed an end-to-end voice pipeline using Whisper for ASR, Llama-3.1 for NLU, and pyttsx3 for TTS. Enabled voice-to-UI control for hands-free healthcare app navigation.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Whisper', 'OpenWakeWord', 'Pyttsx3', 'Docker', 'NGINX'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-full text-xs font-mono text-slate-400">{tech}</span>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-sm font-mono text-blue-400 uppercase tracking-wider mb-3">Deployment & Infrastructure</h5>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                    <span className="text-slate-300">Deployed both systems to production via Docker + NGINX.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                    <span className="text-slate-300">Automated deployment pipelines using GitHub Actions CI/CD.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                    <span className="text-slate-300">Implemented Redis session caching and Groq→Gemini LLM failover strategies.</span>
                  </li>
                </ul>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}
