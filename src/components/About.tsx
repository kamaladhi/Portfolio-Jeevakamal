'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, ChevronRight } from 'lucide-react'

export default function About() {
  const education = [
    {
      degree: 'B.Tech in Artificial Intelligence & Data Science',
      institution: 'Amrita Vishwa Vidyapeetham, Coimbatore',
      period: '2023 – 2027',
      score: 'CGPA: 8.53 / 10.0'
    },
    {
      degree: 'Class XII (Computer Science)',
      institution: 'Mahatma Montessori School CBSE, Madurai',
      period: '2023',
      score: '92%'
    }
  ]

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col items-center md:items-start"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side: Intro */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="glass p-8 rounded-2xl">
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                I'm an AI/ML Engineering Intern and B.Tech student with hands-on experience building production-grade AI systems. I specialize in conversational AI, hybrid RAG pipelines, voice AI, and computer vision using tools like PyTorch, FastAPI, and Docker.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                Recently, I built and deployed a medical triage chatbot and TOD voice assistant for a live healthcare platform. I am eager to engineer high-performance, scalable AI systems in fast-paced environments.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold text-gradient mb-2">3+</span>
                <span className="text-sm text-slate-400 font-medium uppercase tracking-wider">Publications</span>
              </div>
              <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold text-gradient mb-2">1st</span>
                <span className="text-sm text-slate-400 font-medium uppercase tracking-wider">Best Paper SISCON</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Education */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="text-purple-400" size={28} />
              <h3 className="text-2xl font-semibold text-slate-200">Education</h3>
            </div>

            <div className="space-y-4">
              {education.map((item, idx) => (
                <div key={idx} className="glass glass-hover p-6 rounded-2xl relative overflow-hidden group">
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold text-slate-200">{item.institution}</h4>
                      <span className="text-sm font-mono text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-slate-300 font-medium mb-2 flex items-center gap-2">
                      <ChevronRight size={16} className="text-purple-500" />
                      {item.degree}
                    </p>
                    <p className="text-slate-400 text-sm ml-6">{item.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
