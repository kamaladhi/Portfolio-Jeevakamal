export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-white/10 bg-slate-950">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-400 font-medium">
          © {new Date().getFullYear()} Jeevakamal K R. All rights reserved.
        </p>
        <div className="flex items-center gap-2 text-sm text-slate-500 font-mono">
          Built with <span className="text-purple-500">Next.js</span> & <span className="text-indigo-500">Tailwind</span>
        </div>
      </div>
    </footer>
  )
}
