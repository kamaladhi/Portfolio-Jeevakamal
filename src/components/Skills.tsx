'use client'

import { motion } from 'framer-motion'
import { Brain, Server, Database, Settings, Activity, Sparkles } from 'lucide-react'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Generative AI & LLMs',
      icon: <Sparkles className="text-indigo-400" size={28} />,
      skills: ['LLMs', 'Prompt Engineering', 'RAG', 'GraphRAG', 'PEFT / LoRA', 'Model Quantization', 'LangChain / LangGraph', 'Llama 3.1', 'BLIP / Vision-Language']
    },
    {
      title: 'AI & Deep Learning',
      icon: <Brain className="text-purple-400" size={28} />,
      skills: ['Physics-Informed NNs (PINNs)', 'CNNs & LSTMs', 'Attention Mechanisms', 'Semantic Search', 'NLP & Translation', 'Computer Vision / YOLO', 'Speech Recognition (ASR)', 'Time Series Forecasting', 'Emotion Recognition']
    },
    {
      title: 'Backend Engineering',
      icon: <Server className="text-blue-400" size={28} />,
      skills: ['Python', 'C++', 'FastAPI', 'RESTful APIs', 'System Architecture', 'API Orchestration', 'Algorithm Development', 'JWT Security']
    },
    {
      title: 'Data Engineering & HPC',
      icon: <Database className="text-emerald-400" size={28} />,
      skills: ['Vector DBs (FAISS)', 'Graph DBs (Neo4j)', 'Redis', 'SQLite', 'CUDA / GPU Acceleration', 'Parallel Programming', 'OpenMP', 'Memory Profiling']
    },
    {
      title: 'DevOps & Tools',
      icon: <Settings className="text-orange-400" size={28} />,
      skills: ['Docker', 'Git / Version Control', 'PyTorch', 'Hugging Face', 'OpenCV']
    },
    {
      title: 'Domain & Simulation',
      icon: <Activity className="text-rose-400" size={28} />,
      skills: ['Electric Vehicles (EV)', 'Smart Grids', 'Digital Twins', 'Cyber-Physical Systems', 'SUMO Simulation', 'MATLAB/Simulink', 'HealthTech Data']
    }
  ]

  return (
    <section id="skills" className="py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-purple-600/5 blur-[150px] -z-10 rounded-full" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col items-center md:items-start"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mb-8"></div>
          
          <div className="glass p-6 md:p-8 rounded-2xl border-l-4 border-l-purple-500 border-t border-t-white/5 border-r border-r-white/5 border-b border-b-white/5 max-w-4xl relative overflow-hidden group bg-slate-900/50">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none" />
            <h3 className="text-xl md:text-2xl font-bold text-slate-200 mb-3 flex items-center gap-2">
               AI Systems Engineer — <span className="text-purple-400">Bridging AI & Systems</span>
            </h3>
            <p className="text-slate-400 leading-relaxed text-base md:text-lg">
              Specializing in building end-to-end AI pipelines, from training custom architectures and fine-tuning large language models to deploying robust, high-performance backends for mission-critical and domain-specific applications.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass glass-hover p-6 rounded-2xl flex flex-col h-full border border-slate-800 relative overflow-hidden group"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 shadow-inner shrink-0 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-200 leading-tight">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2 mt-4 relative z-10">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 text-sm font-mono text-slate-300 bg-white/5 border border-white/10 rounded-full hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-white transition-all shadow-sm cursor-default whitespace-nowrap"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
