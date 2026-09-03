import type { Metadata } from 'next'
import { Space_Grotesk, Poppins, JetBrains_Mono } from 'next/font/google'
import MagicCursor from '@/components/MagicCursor'
import { ThemeProvider } from '@/components/ThemeProvider'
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
  title: 'JEEVAKAMAL K R | AI Systems Engineer',
  description: 'Portfolio of Jeevakamal K R, an AI Systems Engineer building end-to-end GenAI pipelines, custom Deep Learning models, and robust backend architectures.',
  keywords: ['AI Engineer', 'Machine Learning', 'GenAI', 'Deep Learning', 'Portfolio', 'Jeevakamal K R', 'Python', 'PyTorch', 'PINNs'],
  openGraph: {
    title: 'JEEVAKAMAL K R | AI Systems Engineer',
    description: 'Portfolio of Jeevakamal K R, an AI Systems Engineer building end-to-end GenAI pipelines, custom Deep Learning models, and robust backend architectures.',
    siteName: 'Jeevakamal Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JEEVAKAMAL K R | AI Systems Engineer',
    description: 'Portfolio of Jeevakamal K R, an AI Systems Engineer building end-to-end GenAI pipelines.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${poppins.variable} ${jetbrains.variable} font-sans antialiased selection:bg-primary/30 selection:text-primary`}>
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          <MagicCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
