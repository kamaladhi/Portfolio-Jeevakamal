'use client'

import { useState, useEffect } from 'react'
import { Menu, X, FileText, Palette } from 'lucide-react'
import Link from 'next/link'
import { useTheme } from 'next-themes'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#publications', label: 'Publications' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ]

  const cycleTheme = () => {
    if (theme === 'dark') setTheme('cyberpunk')
    else if (theme === 'cyberpunk') setTheme('ocean')
    else setTheme('dark')
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/10 shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="#" className="text-2xl font-bold text-gradient font-mono tracking-tighter hover:opacity-80 transition">
            JEEVAKAMAL K R<span className="text-white">.</span>
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-300 hover:text-purple-400 transition duration-300"
              >
                {item.label}
              </Link>
            ))}
            <a 
              href="/Resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-purple-400 border border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
            >
              <FileText size={18} />
              Resume
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-slate-300 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-slate-900 border-b border-white/10 py-4 px-4 flex flex-col gap-4 shadow-xl">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-base font-medium text-slate-300 hover:text-purple-400 transition"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a 
              href="/Resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-base font-medium text-purple-400"
              onClick={() => setIsOpen(false)}
            >
              <FileText size={18} />
              Resume
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
