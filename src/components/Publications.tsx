'use client'

import { motion } from 'framer-motion'
import { BookOpen, ArrowUpRight, Award, ExternalLink } from 'lucide-react'

export default function Publications() {
  const publications = [
    {
      title: 'Hybrid Attention-Enhanced Physics-Informed Neural Framework for Accurate Electric Vehicle Range Prediction',
      journal: 'Neural Computing and Applications (Springer)',
      date: 'August 2026',
      indexing: 'Scopus Q1 Indexed',
      icon: <BookOpen className="text-primary" size={32} />,
      description: 'Presented a novel approach utilizing Physics-Informed Neural Networks (PINNs) to predict electric vehicle range. The model integrates physical laws, such as energy conservation and battery dynamics, with neural network training to ensure physically consistent and highly accurate predictions, outperforming traditional data-driven baselines.',
      tech: ['Deep Learning', 'PINNs', 'PyTorch', 'EV Range Estimation', 'Attention Mechanism'],
      link: 'https://doi.org/10.1007/s00521-026-12400-9',
      gradient: 'from-primary/20 to-transparent border-primary/20'
    }
  ]

  return (
    <section id="publications" className="py-24 px-4 relative bg-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Journal <span className="text-gradient">Publications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-1 gap-8 max-w-6xl">
          {publications.map((pub, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className={`glass hover-target p-8 md:p-10 rounded-3xl relative overflow-hidden group bg-gradient-to-br ${pub.gradient} border flex flex-col md:flex-row gap-8`}
            >
              <div className="flex-grow flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-[var(--surface)] rounded-2xl border border-[rgba(255,255,255,0.05)] shadow-inner shrink-0">
                    {pub.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-mono text-[var(--text-color)] opacity-80 uppercase tracking-widest">{pub.journal}</h3>
                    <p className="text-xs text-[var(--text-color)] opacity-60 mt-1">{pub.date}</p>
                  </div>
                </div>

                <h4 className="text-2xl md:text-4xl font-bold text-[var(--text-color)] mb-4 group-hover:text-white transition-colors leading-tight">
                  {pub.title}
                </h4>

                <div className="flex items-center gap-3 mb-6">
                  <span className="px-4 py-1.5 bg-yellow-500/20 border border-yellow-500/50 rounded-full text-sm font-bold text-yellow-400 flex items-center gap-2 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                    <Award size={16} />
                    {pub.indexing}
                  </span>
                </div>

                <p className="text-lg text-[var(--text-color)] opacity-80 leading-relaxed mb-8 flex-grow max-w-4xl">
                  {pub.description}
                </p>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-8">
                    {pub.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1.5 bg-[var(--surface)] border border-[rgba(255,255,255,0.05)] rounded-lg text-sm font-mono text-[var(--text-color)] opacity-90">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all group/btn"
                  >
                    Read Publication
                    <ExternalLink size={18} className="group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
