'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Send, MessageSquare, Instagram } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
        setErrorMessage(data.error || 'Something went wrong.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Failed to connect to the server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 px-4 relative bg-transparent">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent -z-10" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col items-center md:items-start"
        >
          <div className="px-4 py-2 mb-6 rounded-md border border-accent/30 bg-accent/10 backdrop-blur-md flex items-center gap-2">
            <MessageSquare size={14} className="text-accent" />
            <span className="text-xs font-mono text-cyan-600 dark:text-cyan-300 font-medium tracking-wide">
              Let's Connect
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-purple-500 rounded-full"></div>
        </motion.div>

        {/* Contact Links Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <a href="mailto:jeevakamal2005@gmail.com" className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-accent/50 transition-all group flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-accent/10 rounded-xl text-accent group-hover:bg-accent group-hover:text-white transition-colors">
              <Mail size={24} />
            </div>
            <div>
              <h4 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Email</h4>
              <p className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[160px]">jeevakamal2005@gmail.com</p>
            </div>
          </a>
          <a href="https://linkedin.com/in/jeevakamal-k-r-248435280" target="_blank" rel="noopener noreferrer" className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all group flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <Linkedin size={24} />
            </div>
            <div>
              <h4 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">LinkedIn</h4>
              <p className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[140px]">Jeevakamal K R</p>
            </div>
          </a>
          <a href="https://github.com/kamaladhi" target="_blank" rel="noopener noreferrer" className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-purple-500/50 transition-all group flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors">
              <Github size={24} />
            </div>
            <div>
              <h4 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">GitHub</h4>
              <p className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[140px]">kamaladhi</p>
            </div>
          </a>
          <a href="https://instagram.com/kamaladhi_ai" target="_blank" rel="noopener noreferrer" className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-pink-500/50 transition-all group flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-pink-500/10 rounded-xl text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition-colors">
              <Instagram size={24} />
            </div>
            <div>
              <h4 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Instagram</h4>
              <p className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[140px]">kamaladhi_ai</p>
            </div>
          </a>
        </div>

        {/* Contact Form */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-[#050505]/80 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Your Email</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Your Message</label>
                <textarea 
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                  placeholder="Hello Jeevakamal, let's build scalable systems..."
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className={`mt-4 w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 group ${
                  isSubmitting 
                    ? 'bg-slate-800 cursor-not-allowed opacity-70' 
                    : 'bg-gradient-to-r from-accent to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-lg shadow-accent/25'
                }`}
              >
                {isSubmitting ? 'Sending...' : (
                  <>
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    Send Message
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm text-center">
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                  {errorMessage}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
