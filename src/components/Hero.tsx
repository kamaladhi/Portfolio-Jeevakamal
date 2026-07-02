'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowDown, Terminal } from 'lucide-react'

export default function Hero() {
  const codeSnippet = `import torch
import torch.nn as nn

class JeevakamalNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.skills = nn.Sequential(
            MLOpsLayer(deploy=True),
            RAGPipeline(mode='hybrid'),
            EdgeOptimization(target='WASM')
        )
        
    def forward(self, input):
        # Transforming complex requirements
        # into production-grade systems
        return self.skills(input)
        
# Status: Ready for Deployment
model = JeevakamalNet().to('cuda')`;

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-12 px-4 overflow-hidden bg-transparent">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-30">
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-accent/20 blur-[120px] rounded-full mix-blend-screen animate-pulse-glow" />
      </div>

      <div className="max-w-7xl mx-auto w-full z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Typography */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start relative"
        >
          <div className="px-4 py-2 mb-8 rounded-md border border-accent/30 bg-accent/10 backdrop-blur-md flex items-center gap-2">
            <Terminal size={14} className="text-accent" />
            <span className="text-xs font-mono text-cyan-300 font-medium tracking-wide">
              {">"} whoami --role ai_systems_engineer
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 relative">
            <span className="text-slate-200 block mb-2 drop-shadow-lg">JEEVAKAMAL K R</span>
            <span className="text-gradient pb-2 inline-block font-extrabold">
              AI Engineer.
            </span>
          </h1>

          <p className="text-xl text-slate-400 mb-10 max-w-xl leading-relaxed font-light">
            I build and deploy <strong className="text-slate-200 font-medium">production-grade intelligent systems.</strong> Specializing in scalable architectures, hybrid RAG pipelines, and edge optimization.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto">
            <a href="#experience" className="hover-target btn-primary flex items-center justify-center gap-2 group">
              View Case Studies
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </a>
            <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="hover-target btn-outline flex items-center justify-center gap-2 group">
              <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
              Resume
            </a>
          </div>

          <div className="flex gap-6">
            <a href="https://github.com/kamaladhi" target="_blank" rel="noopener noreferrer" className="hover-target text-slate-500 hover:text-white transition-colors">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/jeevakamal-k-r-248435280" target="_blank" rel="noopener noreferrer" className="hover-target text-slate-500 hover:text-[#0A66C2] transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="mailto:jeevakamal2005@gmail.com" className="hover-target text-slate-500 hover:text-accent transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        {/* Right Side: Code Editor Window */}
        <motion.div
          initial={{ opacity: 0, x: 30, rotateY: -15, perspective: 1000 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          whileHover={{ scale: 1.02, rotateY: -5, rotateX: 5 }}
          className="relative w-full max-w-lg mx-auto lg:mx-0 hidden md:block"
        >
          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-accent rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 animate-pulse-glow"></div>
          
          <div className="relative bg-[#050505]/90 backdrop-blur-xl rounded-xl border border-white/10 overflow-hidden shadow-2xl">
            {/* Editor Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
              </div>
              <div className="text-xs text-slate-400 font-mono">profile.json</div>
              <div className="w-10"></div> {/* Spacer for alignment */}
            </div>
            
            {/* Editor Content */}
            <div className="p-6 overflow-x-auto">
              <motion.pre 
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.8 } }
                }}
                className="font-mono text-sm leading-relaxed text-slate-300"
              >
                <code>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}><span className="text-yellow-300">{"{"}</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'  '}<span className="text-blue-300">"name"</span><span className="text-slate-300">: </span><span className="text-green-300">"JEEVAKAMAL K R"</span><span className="text-slate-300">,</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'  '}<span className="text-blue-300">"role"</span><span className="text-slate-300">: </span><span className="text-green-300">"AI Systems Engineer"</span><span className="text-slate-300">,</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'  '}<span className="text-blue-300">"skills"</span><span className="text-slate-300">: </span><span className="text-yellow-300">{"["}</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'    '}<span className="text-green-300">"Machine Learning"</span><span className="text-slate-300">,</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'    '}<span className="text-green-300">"Generative AI"</span><span className="text-slate-300">,</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'    '}<span className="text-green-300">"RAG Pipelines"</span><span className="text-slate-300">,</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'    '}<span className="text-green-300">"Edge Deployments"</span><span className="text-slate-300">,</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'    '}<span className="text-green-300">"Backend Architecture"</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'  '}<span className="text-yellow-300">{"]"}</span><span className="text-slate-300">,</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>{'  '}<span className="text-blue-300">"status"</span><span className="text-slate-300">: </span><span className="text-green-300">"Ready for new challenges"</span></motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}><span className="text-yellow-300">{"}"}</span></motion.div>
                </code>
              </motion.pre>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

