'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, BookOpen, Github, FileText, PlayCircle, X } from 'lucide-react'

export default function Achievements() {
  const [activeVideo, setActiveVideo] = useState<{url: string, poster: string, title: string} | null>(null)

  const publications = [
    {
      title: 'Bio-Inspired Snake Robot for Real-Time Victim Detection in Disaster Environments',
      type: 'Publication & Hardware',
      icon: <Trophy className="text-yellow-400" size={24} />,
      badge: '🏆 Best Paper Award – SISCON 2025',
      github: 'https://github.com/kamaladhi/Snake-rescue-robot/tree/main',
      paper: 'https://ieeexplore.ieee.org/document/11409077',
      video: '/snake-demo.mp4',
      poster: '/snake-thumbnail.jpeg'
    },
    {
      title: 'Emotion-Aware Image Captioning using Deep Learning',
      type: 'Computer Vision & NLP',
      icon: <BookOpen className="text-indigo-400" size={24} />,
      badge: 'Published Paper',
      github: 'https://github.com/kamaladhi/Image-captioning-with-facial-expression',
      paper: 'https://ieeexplore.ieee.org/document/11410892'
    },
    {
      title: 'Solar Powered Agricultural Robot for Irrigation',
      type: 'Hardware & IoT',
      icon: <BookOpen className="text-blue-400" size={24} />,
      badge: 'Published Paper',
      paper: 'https://pubs.aip.org/aip/acp/article-abstract/3385/1/030009/3380740/Solar-powered-agricultural-robot-for-irrigation'
    }
  ]

  return (
    <section id="publications" className="py-32 px-4 relative bg-slate-950">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-purple-900/10 blur-[150px] -z-10 rounded-full" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col items-center md:items-start"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Academic <span className="text-gradient">Publications</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
        </motion.div>

        {/* PUBLICATIONS SECTION */}
        <div className="mb-20">
          <div className="flex flex-col gap-6">
            {publications.map((pub, idx) => (
              <motion.div
                key={`pub-${idx}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass hover-target p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group"
              >
                <div className="flex items-start md:items-center gap-6 w-full">
                  {pub.poster ? (
                    <div 
                      className="relative w-28 h-20 sm:w-32 sm:h-24 rounded-2xl overflow-hidden border border-slate-700 flex-shrink-0 group-hover:scale-105 transition-transform cursor-none shadow-lg" 
                      onClick={(e) => {
                        e.preventDefault();
                        if (pub.video) setActiveVideo({ url: pub.video as string, poster: pub.poster as string, title: pub.title });
                      }}
                    >
                      <img src={pub.poster} alt={pub.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                        <div className="bg-emerald-500/80 p-2 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                          <PlayCircle className="text-white w-6 h-6" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-900 rounded-2xl border border-slate-700 shadow-inner flex-shrink-0 group-hover:scale-110 transition-transform">
                      {pub.icon}
                    </div>
                  )}
                  <div className="flex-grow">
                    <h3 className="text-sm font-mono text-indigo-400 uppercase tracking-widest mb-2">{pub.type}</h3>
                    <h4 className="text-xl md:text-2xl font-bold text-slate-200 group-hover:text-purple-400 transition-colors">
                      {pub.title}
                    </h4>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto flex-shrink-0 mt-4 md:mt-0">
                  <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border whitespace-nowrap
                    ${pub.badge.includes('Best Paper') 
                      ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30 shadow-[0_0_15px_rgba(234,179,8,0.2)]' 
                      : 'bg-slate-900 text-slate-300 border-slate-700'}`}
                  >
                    {pub.badge}
                  </span>

                  <div className="flex items-center gap-2">
                    {pub.github && (
                      <a 
                        href={pub.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Source Code"
                        className="flex items-center justify-center p-3 rounded-full bg-white/5 border border-white/10 hover:bg-slate-700 hover:text-white transition-all text-slate-400 cursor-none"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {pub.paper && (
                      <a 
                        href={pub.paper}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Read Published Paper"
                        className="flex items-center justify-center p-3 rounded-full bg-white/5 border border-white/10 hover:bg-indigo-500/20 hover:border-indigo-500/50 hover:text-indigo-400 transition-all text-slate-400 cursor-none"
                      >
                        <FileText size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.3 }}
              className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800">
                <h3 className="text-slate-200 font-medium truncate pr-4">{activeVideo.title}</h3>
                <button 
                  onClick={() => setActiveVideo(null)}
                  className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors cursor-none"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="aspect-video w-full bg-black relative">
                <video 
                  src={activeVideo.url} 
                  poster={activeVideo.poster}
                  controls 
                  autoPlay 
                  className="w-full h-full object-contain"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
