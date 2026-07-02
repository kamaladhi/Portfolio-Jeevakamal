# Jeevakamal K R - AI/ML Engineer Portfolio

A premium, production-ready portfolio website showcasing AI/ML engineering expertise, highlighted projects, and professional achievements. Built with Next.js, Tailwind CSS, and Framer Motion.

## 🎯 Overview

This portfolio demonstrates:
- **Role Classification**: AI/ML Systems Engineer (Junior)
- **Key Focus**: Production-grade conversational AI, RAG pipelines, healthcare AI, voice systems
- **Seniority**: Early-stage professional with strong academic foundation and 3+ months industry experience
- **Impact**: Deployed systems serving real healthcare platforms with <2s latency and 99.9% uptime

## 🚀 Features

- ✨ **Smooth Animations**: Framer Motion for engaging transitions and micro-interactions
- 🎨 **AI-Themed Design**: Cyberpunk-inspired dark mode with cyan accents
- 📱 **Fully Responsive**: Mobile-first design optimized for all devices
- ⚡ **Performance Optimized**: Fast load times, optimized images, code-splitting
- 🔗 **Semantic Navigation**: Smooth scroll navigation with fixed header
- 💫 **Modern Stack**: Next.js 14+ with App Router, TypeScript, Tailwind CSS

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout with metadata
│   │   ├── page.tsx             # Main page
│   │   ├── globals.css          # Global styles
│   ├── components/
│   │   ├── Navbar.tsx           # Navigation header
│   │   ├── Hero.tsx             # Hero section with CTA
│   │   ├── About.tsx            # About section
│   │   ├── FeaturedWork.tsx      # Top 3 projects showcase
│   │   ├── Experience.tsx        # Experience & education timeline
│   │   ├── Skills.tsx           # Technical skills grid
│   │   ├── Achievements.tsx      # Publications & awards
│   │   ├── Contact.tsx          # Contact methods
│   │   └── Footer.tsx           # Footer with links
├── public/                      # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── .eslintrc.json
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS with custom extensions
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Steps

1. **Clone or extract the repository**
```bash
cd portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:3000`

5. **Build for production**
```bash
npm run build
npm start
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the accent colors:
```js
colors: {
  accent: '#00d9ff',      // Cyan
  accentGlow: '#0099cc',  // Darker cyan
  primary: '#0f172a',     // Dark navy
  secondary: '#1e293b',   // Slate
}
```

### Content
- Update personal information in components
- Modify project details in `FeaturedWork.tsx`
- Edit experience in `Experience.tsx`
- Update skills in `Skills.tsx`

### Sections
All main sections are modular components:
- Hero with CTA buttons
- About with highlights
- Featured projects (top 3)
- Experience timeline
- Skills grid (8 categories)
- Achievements/Publications
- Contact section
- Footer

## ⚙️ Configuration Files

### `next.config.js`
Next.js configuration with React strict mode enabled.

### `tailwind.config.js`
Tailwind configuration with custom colors, animations, and utilities:
- `float`: Smooth floating animation
- `glow`: Glowing effect for accents
- `slideIn`: Entrance animation

### `tsconfig.json`
TypeScript configuration with path aliases (`@/*` → `./src/*`)

### `postcss.config.js`
PostCSS with Tailwind and Autoprefixer

## 📊 Performance

- **Lighthouse Score**: Target 90+
- **Core Web Vitals**: Optimized
- **Bundle Size**: Minimal with code-splitting
- **Load Time**: <2 seconds

## 🔍 SEO

- Dynamic metadata with Open Graph tags
- Semantic HTML structure
- Optimized titles and descriptions
- Mobile-friendly responsive design

## 🚢 Deployment Ready

This project is ready for deployment to:
- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- **AWS Amplify**
- **Self-hosted servers**

### For Vercel:
```bash
npm install -g vercel
vercel
```

## 📝 Content Guidelines

### Hero Section
- Strong value proposition: "Engineering Intelligent Systems at Production Scale"
- Clear CTA buttons for engagement
- Social links for quick connection

### Featured Work
- Top 3 projects with detailed descriptions
- Key metrics showing business impact
- Technology stack highlighted
- Links to GitHub repositories

### Experience
- Professional roles with measurable achievements
- Education with GPA and key highlights
- Timeline visualization with icons

### Skills
- Organized in 8 categories
- Focus on AI/ML specialization
- Languages and tools listed

## 🎯 Optimization Tips

1. **Images**: Convert to WebP for faster loading
2. **Fonts**: Using Google Fonts via Next.js (auto-optimized)
3. **Analytics**: Add Vercel Analytics or Google Analytics
4. **SEO**: Update metadata in `layout.tsx` with your information

## 📞 Support & Customization

For questions about customization or feature additions:
- Review Framer Motion docs: https://www.framer.com/motion/
- Tailwind CSS: https://tailwindcss.com/docs
- Next.js: https://nextjs.org/docs

## 📄 License

This portfolio template is provided as-is for personal and professional use.

---

**Build by**: AI-assisted portfolio generator
**Last Updated**: 2026
**Status**: Production Ready ✅
