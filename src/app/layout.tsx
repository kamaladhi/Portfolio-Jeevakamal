import type { Metadata } from 'next'
import { Space_Grotesk, Poppins, JetBrains_Mono } from 'next/font/google'
import MagicCursor from '@/components/MagicCursor'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space'
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins'
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono'
})

export const metadata: Metadata = {
  title: 'Jeevakamal | AI Systems Engineer',
  description: 'Portfolio of Jeevakamal K R, an AI Systems Engineer specializing in scalable architectures, hybrid RAG pipelines, and edge optimization.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${spaceGrotesk.variable} ${poppins.variable} ${jetbrains.variable} font-sans bg-slate-950 text-slate-200 antialiased selection:bg-purple-500/30 selection:text-purple-200`}>
        <MagicCursor />
        {children}
      </body>
    </html>
  )
}
