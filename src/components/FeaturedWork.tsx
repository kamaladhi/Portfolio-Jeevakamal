'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Network, Shield, Zap, Eye, TrendingUp, Layers, Radio, Lock, Target, BarChart3, Brain, Gauge, Workflow, Scan, MessageSquare } from 'lucide-react'

export default function FeaturedWork() {
  const projects = [
    {
      title: 'Digital Twin for Urban Microgrid Resilience',
      tagline: 'Cyber-Physical System',
      description: 'Designed a cyber-physical digital twin integrating CNN-BiLSTM load forecasting, Model Predictive Control (MPC) for dispatch optimization, and Extended Kalman Filter (EKF) for real-time state estimation.',
      tech: ['CNN-BiLSTM', 'EKF', 'MPC (PuLP)', 'MQTT', 'FastAPI'],
      icon: <Network className="text-purple-400" size={40} />,
      link: 'https://github.com/kamaladhi/A-Predictive-Cyber-Physical-Digital-Twin-for-Urban-Microgrid-Resilience',
      post: 'https://www.linkedin.com/posts/jeevakamal-k-r_ai-digitaltwin-smartgrid-ugcPost-7445030802830286849-yfXY/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAERoRhgBCfHVfdZpFzPDs9p82iNbE6Riq-A',
      highlights: [
        { icon: <TrendingUp size={16} />, label: 'Load Forecasting', value: 'CNN-BiLSTM with 96% R²' },
        { icon: <Layers size={16} />, label: 'Control System', value: 'MPC + EKF real-time loop' },
        { icon: <Radio size={16} />, label: 'Communication', value: 'MQTT pub/sub pipeline' }
      ],
      accent: { border: 'border-l-purple-500', glow: 'bg-purple-500/15', tagColor: 'text-purple-400', hoverText: 'group-hover:text-purple-400', gradient: 'from-purple-500/10 via-transparent to-transparent', ring: 'ring-purple-500/50' }
    },
    {
      title: 'FedRetinaNet: Defect Detection',
      tagline: 'Decentralized Architecture',
      description: 'Developed a privacy-preserving federated RetinaNet framework for insulator defect detection. Achieved mAP@50 of 0.91, retaining 97% of centralized performance while preserving edge data privacy.',
      tech: ['Federated Learning', 'PyTorch', 'RetinaNet', 'ResNet-50'],
      icon: <Shield className="text-blue-400" size={40} />,
      link: 'https://github.com/kamaladhi/FedRetinaNet-Insulator-Defect-Detection',
      highlights: [
        { icon: <Lock size={16} />, label: 'Privacy', value: 'Federated edge training' },
        { icon: <Target size={16} />, label: 'Detection', value: 'mAP@50 of 0.91' },
        { icon: <BarChart3 size={16} />, label: 'Efficiency', value: '97% centralized parity' }
      ],
      accent: { border: 'border-l-blue-500', glow: 'bg-blue-500/15', tagColor: 'text-blue-400', hoverText: 'group-hover:text-blue-400', gradient: 'from-blue-500/10 via-transparent to-transparent', ring: 'ring-blue-500/50' }
    },
    {
      title: 'EV Range Prediction using PINNs',
      tagline: 'Physics-Constrained ML',
      description: 'Engineered a Physics-Informed Neural Network (PINN) layered with LSTM and Attention mechanisms to predict EV range under non-stationary real-world traffic with SUMO simulation.',
      tech: ['PINNs', 'LSTM', 'Attention', 'PyTorch', 'SUMO'],
      icon: <Zap className="text-emerald-400" size={40} />,
      link: 'https://github.com/kamaladhi/EV-Range-prediction-using-PINNS-under-real-traffic-condition',
      highlights: [
        { icon: <Brain size={16} />, label: 'Architecture', value: 'PINN + LSTM + Attention' },
        { icon: <Gauge size={16} />, label: 'Physics', value: 'SOC & power constraints' },
        { icon: <Workflow size={16} />, label: 'Simulation', value: 'SUMO drive cycles' }
      ],
      accent: { border: 'border-l-emerald-500', glow: 'bg-emerald-500/15', tagColor: 'text-emerald-400', hoverText: 'group-hover:text-emerald-400', gradient: 'from-emerald-500/10 via-transparent to-transparent', ring: 'ring-emerald-500/50' }
    },
    {
      title: 'AVIS: Emotion Recognition & Image Captioning',
      tagline: 'Affective Visual Intelligence',
      description: 'Built a dual-stream Affective Visual Intelligence System combining EfficientNet + MediaPipe CNN for 7-class emotion recognition (63% accuracy) with BLIP and LangGraph AI for empathetic captioning.',
      tech: ['EfficientNet', 'MediaPipe', 'BLIP', 'LangGraph', 'PyTorch'],
      icon: <Eye className="text-rose-400" size={40} />,
      link: 'https://github.com/kamaladhi/AVIS-Dual-Stream-Emotion-Recognition-and-Contextual-Image-Captioning',
      highlights: [
        { icon: <Scan size={16} />, label: 'Emotion Stream', value: 'EfficientNet + MediaPipe' },
        { icon: <MessageSquare size={16} />, label: 'Captioning', value: 'BLIP + LangGraph agents' },
        { icon: <Target size={16} />, label: 'Accuracy', value: '63% on 7-class FER' }
      ],
      accent: { border: 'border-l-rose-500', glow: 'bg-rose-500/15', tagColor: 'text-rose-400', hoverText: 'group-hover:text-rose-400', gradient: 'from-rose-500/10 via-transparent to-transparent', ring: 'ring-rose-500/50' }
    }
  ]

  const [activeIdx, setActiveIdx] = useState(0)

  // The active/hero project and the remaining side projects
  const heroProject = projects[activeIdx]
  const heroAccent = heroProject.accent
  const sideProjects = projects.filter((_, i) => i !== activeIdx).map((p, _) => ({
    ...p,
    originalIdx: projects.indexOf(p)
  }))

  return (
    <section id="projects" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/6 w-[500px] h-[500px] bg-purple-600/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/6 w-[400px] h-[400px] bg-indigo-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Advanced <span className="text-gradient">Architectures</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mb-6"></div>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl">
            Production-grade model architectures and cyber-physical systems. <span className="text-slate-500 hidden lg:inline">Click any card to explore.</span>
          </p>
        </motion.div>

        {/* ── Interactive Bento Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">

          {/* ━━ Hero Card (Left — 7 cols) ━━ */}
          <div className="lg:col-span-7 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-${activeIdx}`}
                initial={{ opacity: 0, scale: 0.97, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -10 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className={`glass glass-hover rounded-3xl p-8 lg:p-10 flex flex-col relative group border-l-4 ${heroAccent.border} overflow-hidden h-full`}
              >
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${heroAccent.gradient} opacity-60 pointer-events-none rounded-3xl`} />
                {/* Hover glow */}
                <div className={`absolute -top-20 -left-20 w-80 h-80 ${heroAccent.glow} blur-[100px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10 flex flex-col justify-between h-full">
                  {/* Top bar */}
                  <div className="flex justify-between items-start gap-4 mb-8">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.15, duration: 0.3 }}
                      className="p-4 bg-slate-900 border border-slate-700 rounded-2xl shadow-inner"
                    >
                      {heroProject.icon}
                    </motion.div>
                    {heroProject.post && (
                      <a href={heroProject.post} target="_blank" rel="noopener noreferrer" className="hover-target shrink-0 px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold rounded-full hover:bg-yellow-500/20 transition-colors flex items-center gap-1.5">
                        🏆 LinkedIn Feature
                      </a>
                    )}
                  </div>

                  {/* Title */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.35 }}
                    className="mb-6"
                  >
                    <h3 className={`text-xs font-mono ${heroAccent.tagColor} uppercase tracking-[0.2em] mb-3`}>{heroProject.tagline}</h3>
                    <h4 className={`text-3xl lg:text-4xl font-bold text-slate-100 ${heroAccent.hoverText} transition-colors leading-tight`}>
                      {heroProject.title}
                    </h4>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.35 }}
                    className="text-base lg:text-lg text-slate-400 leading-relaxed mb-6 max-w-xl"
                  >
                    {heroProject.description}
                  </motion.p>

                  {/* Key Highlights — only visible in hero */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.35 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
                  >
                    {heroProject.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] transition-colors">
                        <div className={`shrink-0 mt-0.5 ${heroAccent.tagColor}`}>
                          {h.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-0.5">{h.label}</p>
                          <p className="text-sm font-medium text-slate-200 leading-snug">{h.value}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>

                  {/* Tech + Link */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.35 }}
                    className="mt-auto"
                  >
                    <div className="flex flex-wrap gap-2 mb-8">
                      {heroProject.tech.map((tech, i) => (
                        <span key={i} className="px-4 py-2 bg-accent/10 border border-accent/30 rounded-lg text-sm font-mono text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-shadow">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={heroProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-target inline-flex items-center gap-2 text-slate-200 font-semibold text-lg hover:text-purple-400 transition-colors group/btn"
                    >
                      View System Architecture
                      <ArrowUpRight size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ━━ Right Column — 3 Stacked Cards (5 cols) ━━ */}
          <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-6">
            <AnimatePresence mode="popLayout">
              {sideProjects.map((project, idx) => (
                <motion.div
                  key={`side-${project.originalIdx}`}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.06, layout: { duration: 0.4 } }}
                  onClick={() => setActiveIdx(project.originalIdx)}
                  className={`glass rounded-2xl p-5 lg:p-6 flex flex-col relative group border-l-[3px] ${project.accent.border} overflow-hidden flex-1 cursor-pointer
                    hover:bg-white/[0.04] transition-all duration-300 hover:ring-1 ${project.accent.ring} hover:scale-[1.01] active:scale-[0.99]`}
                >
                  {/* Hover glow */}
                  <div className={`absolute -top-10 -left-10 w-48 h-48 ${project.accent.glow} blur-[60px] rounded-full pointer-events-none opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Header: icon + tagline + title inline */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 bg-slate-900 border border-slate-700 rounded-xl shadow-inner shrink-0 group-hover:scale-110 transition-transform duration-300">
                        {project.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className={`text-[10px] font-mono ${project.accent.tagColor} uppercase tracking-[0.2em] mb-0.5`}>{project.tagline}</h3>
                        <h4 className={`text-lg lg:text-xl font-bold text-slate-200 ${project.accent.hoverText} transition-colors leading-tight truncate`}>
                          {project.title}
                        </h4>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <div className="mt-auto">
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {project.tech.slice(0, 4).map((tech, i) => (
                          <span key={i} className="px-2.5 py-1 bg-accent/10 border border-accent/30 rounded-md text-xs font-mono text-cyan-300/80">
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="px-2.5 py-1 text-xs font-mono text-slate-500">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Click hint */}
                      <span className="inline-flex items-center gap-1.5 text-slate-500 group-hover:text-slate-300 font-medium text-xs transition-colors">
                        Click to expand
                        <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
