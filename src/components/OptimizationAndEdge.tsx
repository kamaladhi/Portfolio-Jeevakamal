'use client'

import { motion } from 'framer-motion'
import { Cpu, ArrowUpRight, Database } from 'lucide-react'

export default function OptimizationAndEdge() {
  const sections = [
    {
      category: 'Agentic Knowledge Graph',
      icon: <Database className="text-cyan-400" size={32} />,
      title: 'ResearchOS: Enterprise GraphRAG Platform',
      description: 'Built an autonomous AI research operating system using Multimodal RAG and LangGraph agents. Engineered a tri-service microservice architecture (Nginx, FastAPI, Neo4j) to extract entities from ArXiv papers and construct explicit, traversable Knowledge Graphs for hallucination-free reasoning.',
      tech: ['FastAPI', 'Neo4j', 'LangGraph', 'GraphRAG', 'Docker'],
      link: 'https://github.com/kamaladhi/ResearchOS',
      gradient: 'from-cyan-500/20 to-transparent border-cyan-500/20'
    },
    {
      category: 'Model Engineering & Optimization',
      icon: <Cpu className="text-indigo-400" size={32} />,
      title: 'Efficient English-Tamil Translation',
      description: 'Fine-tuned a LLaMA-3.1-8B model specifically for English-to-Tamil translation. Utilized 4-bit LoRA (Low-Rank Adaptation) and Unsloth to drastically reduce memory footprint and training time while maintaining high BLEU scores.',
      tech: ['LLaMA-3.1', 'Unsloth', 'LoRA', 'HuggingFace', 'PyTorch'],
      link: 'https://github.com/kamaladhi/Efficient-English-Tamil-Translation-using-Unsloth-Optimized-Transformer',
      gradient: 'from-indigo-500/20 to-transparent border-indigo-500/20'
    }
  ]

  return (
    <section className="py-24 px-4 relative bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Applied AI <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl">
          {sections.map((sec, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className={`glass hover-target p-6 md:p-8 rounded-3xl relative overflow-hidden group bg-gradient-to-br ${sec.gradient} border flex flex-col`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-slate-900 rounded-2xl border border-slate-700 shadow-inner shrink-0">
                  {sec.icon}
                </div>
                <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest">{sec.category}</h3>
              </div>

              <h4 className="text-2xl md:text-3xl font-bold text-slate-200 mb-4 group-hover:text-white transition-colors leading-tight">
                {sec.title}
              </h4>

              <p className="text-base text-slate-400 leading-relaxed mb-6 flex-grow">
                {sec.description}
              </p>

              <div className="mt-auto">

              <div className="flex flex-wrap gap-2 mb-8">
                {sec.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-900/80 border border-slate-700 rounded-lg text-sm font-mono text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>

              <a 
                href={sec.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-200 font-medium hover:text-white transition-colors group/btn"
              >
                View Repository
                <ArrowUpRight className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
