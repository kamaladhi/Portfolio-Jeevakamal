'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Network, Shield, Zap } from 'lucide-react'

export default function FeaturedWork() {
  const projects = [
    {
      title: 'Digital Twin for Urban Microgrid Resilience',
      tagline: 'Cyber-Physical System',
      description: 'Designed a cyber-physical digital twin integrating CNN-BiLSTM load forecasting, Model Predictive Control (MPC) for dispatch optimization, and Extended Kalman Filter (EKF) for real-time state estimation.',
      tech: ['CNN-BiLSTM', 'EKF', 'MPC (PuLP)', 'MQTT', 'FastAPI'],
      icon: <Network className="text-purple-400" size={40} />,
      link: 'https://github.com/kamaladhi/A-Predictive-Cyber-Physical-Digital-Twin-for-Urban-Microgrid-Resilience',
      post: 'https://www.linkedin.com/posts/jeevakamal-k-r_ai-digitaltwin-smartgrid-ugcPost-7445030802830286849-yfXY/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAERoRhgBCfHVfdZpFzPDs9p82iNbE6Riq-A'
    },
    {
      title: 'FedRetinaNet: Defect Detection',
      tagline: 'Decentralized Architecture',
      description: 'Developed a privacy-preserving federated RetinaNet framework for insulator defect detection. Achieved an mAP@50 of 0.91, retaining 97% of centralized model performance while preserving edge data privacy.',
      tech: ['Federated Learning', 'PyTorch', 'RetinaNet', 'ResNet-50'],
      icon: <Shield className="text-blue-400" size={40} />,
      link: 'https://github.com/kamaladhi/FedRetinaNet-Insulator-Defect-Detection'
    },
    {
      title: 'EV Range Prediction using PINNs',
      tagline: 'Physics-Constrained ML',
      description: 'Engineered a Physics-Informed Neural Network (PINN) layered with LSTM and Attention mechanisms to predict EV range under non-stationary real-world traffic. Integrates SUMO simulation for dynamic drive cycles and enforces physical power balance and SOC bounds directly into the multi-head loss function.',
      tech: ['PINNs', 'LSTM', 'Attention', 'PyTorch', 'SUMO'],
      icon: <Zap className="text-emerald-400" size={40} />,
      link: 'https://github.com/kamaladhi/EV-Range-prediction-using-PINNS-under-real-traffic-condition'
    }
  ]

  return (
    <section id="projects" className="py-32 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Advanced <span className="text-gradient">Architectures</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mb-6"></div>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl">
            Swipe or scroll horizontally to explore production-grade model architectures and cyber-physical systems.
          </p>
        </motion.div>
      </div>

      {/* Native Horizontal Scroll Container */}
      <div className="w-full overflow-x-auto pb-16 pt-4 px-4 md:px-8 snap-x snap-mandatory flex gap-6 md:gap-8 custom-scrollbar">
        {projects.map((project, idx) => (
          <motion.div 
            key={idx} 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="snap-center shrink-0 w-[85vw] md:w-[500px] lg:w-[550px] glass glass-hover rounded-3xl p-6 md:p-8 flex flex-col relative group"
          >
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                <div className="p-3 bg-slate-900 border border-slate-700 rounded-2xl shadow-inner">
                  {project.icon}
                </div>
                {project.post && (
                  <a href={project.post} target="_blank" rel="noopener noreferrer" className="hover-target shrink-0 px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold rounded-full hover:bg-yellow-500/20 transition-colors">
                    🏆 LinkedIn Feature
                  </a>
                )}
              </div>

              <div className="mb-4">
                <h3 className="text-xs font-mono text-indigo-400 uppercase tracking-widest mb-2">{project.tagline}</h3>
                <h4 className="text-2xl md:text-3xl font-bold text-slate-200 group-hover:text-purple-400 transition-colors leading-tight">
                  {project.title}
                </h4>
              </div>

              <p className="text-base text-slate-400 leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1.5 bg-accent/10 border border-accent/30 rounded-lg text-sm font-mono text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-shadow">
                      {tech}
                    </span>
                  ))}
                </div>

                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-target inline-flex items-center gap-2 text-slate-200 font-medium text-lg hover:text-purple-400 transition-colors group/btn"
                >
                  View System Architecture 
                  <ArrowUpRight className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
