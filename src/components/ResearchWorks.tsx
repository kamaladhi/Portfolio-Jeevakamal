'use client'

import { motion } from 'framer-motion'
import { Database, ArrowUpRight } from 'lucide-react'

export default function ResearchWorks() {
  const researchWorks = [
    {
      title: 'Heterogeneous Satellite Imaging Benchmark',
      category: 'HPC & Edge Deployment',
      icon: <Database className="text-emerald-400" size={32} />,
      description: 'Developed a comprehensive benchmark for heterogeneous satellite imaging systems, integrating High Performance Computing (HPC) with Computer Vision (CV) to optimize edge deployment and processing performance.',
      tech: ['HPC', 'Computer Vision', 'Edge Computing', 'Benchmarking'],
      link: 'https://github.com/kamaladhi/Heterogeneous-Satellite-Imaging-Benchmark',
      gradient: 'from-emerald-500/20 to-transparent border-emerald-500/20'
    },
    {
      title: 'Shelf-Life Prediction of Fruits',
      category: 'Computer Vision & IoT',
      icon: <Database className="text-emerald-400" size={32} />,
      description: 'Designed an automated shelf-life prediction system for fruits using advanced Deep Learning models deployed alongside IoT sensor networks for real-time environmental monitoring and visual analysis.',
      tech: ['Deep Learning', 'IoT', 'Computer Vision', 'PyTorch'],
      link: 'https://github.com/kamaladhi/Shelf-life-of-fruits',
      gradient: 'from-emerald-500/20 to-transparent border-emerald-500/20'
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
            Research <span className="text-gradient">Works</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl">
          {researchWorks.map((work, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className={`glass hover-target p-6 md:p-8 rounded-3xl relative overflow-hidden group bg-gradient-to-br ${work.gradient} border flex flex-col`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-slate-900 rounded-2xl border border-slate-700 shadow-inner shrink-0">
                  {work.icon}
                </div>
                <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest">{work.category}</h3>
              </div>

              <h4 className="text-2xl md:text-3xl font-bold text-slate-200 mb-4 group-hover:text-white transition-colors leading-tight">
                {work.title}
              </h4>

              <p className="text-base text-slate-400 leading-relaxed mb-6 flex-grow">
                {work.description}
              </p>

              <div className="mt-auto">

              <div className="flex flex-wrap gap-2 mb-8">
                {work.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-900/80 border border-slate-700 rounded-lg text-sm font-mono text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>

              <a 
                href={work.link}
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
