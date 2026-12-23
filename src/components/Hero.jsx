import { motion } from 'framer-motion'
import { Github, Linkedin, Download, ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { profileLinks } from '../data.js'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-grid bg-grid-cell">
      <div className="pointer-events-none absolute -top-40 right-[-8rem] h-[32rem] w-[32rem] rounded-full bg-accent/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-8rem] h-80 w-80 rounded-full bg-signal/10 blur-[100px]" />

      <div className="max-w-content mx-auto w-full px-6 md:px-8 relative grid lg:grid-cols-[1.25fr_0.75fr] gap-14 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-4 py-2 text-xs font-mono text-accent mb-7">
            <Sparkles size={14} /> OPEN TO SOFTWARE & AI/ML OPPORTUNITIES
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.05 }}
            className="font-mono text-muted text-sm mb-4">Hi, I&apos;m Harsh Raj <span className="text-accent">—</span></motion.p>

          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }}
            className="font-display font-semibold text-5xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-ink mb-7">
            Building useful<br />
            <span className="gradient-text">things with code.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted text-lg leading-relaxed max-w-xl mb-9">
            B.Tech IT student exploring software engineering and applied AI. I turn ideas into practical products with Python, machine learning, APIs, and thoughtful user experiences.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.28 }}
            className="flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-accent text-base font-semibold px-5 py-3.5 text-sm hover:brightness-110 hover:-translate-y-0.5 transition-all">
              Explore projects <ArrowUpRight size={16} />
            </a>
            <a href={profileLinks.resume} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/70 text-ink font-medium px-5 py-3.5 text-sm hover:border-accent/60 transition-colors">
              <Download size={16} /> View resume
            </a>
            <a href={profileLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-surface/70 w-12 h-12 text-muted hover:text-accent hover:border-accent/60 transition-colors"><Github size={18} /></a>
            <a href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-surface/70 w-12 h-12 text-muted hover:text-accent hover:border-accent/60 transition-colors"><Linkedin size={18} /></a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs font-mono text-muted">
            <span><span className="text-accent">●</span> Python & C++</span>
            <span><span className="text-accent">●</span> Machine Learning</span>
            <span><span className="text-accent">●</span> API Development</span>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.92, x: 18 }} animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }} className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-signal/20 blur-2xl" />
          <div className="relative rounded-[2rem] border border-border bg-surface/80 p-3 shadow-2xl">
            <img src="/portfolioimg.jpg" alt="Portrait of Harsh Raj" className="w-full aspect-[4/5] object-cover rounded-[1.4rem]" />
            <div className="absolute bottom-7 left-7 right-7 rounded-xl border border-white/10 bg-base/85 backdrop-blur-xl px-4 py-3">
              <p className="text-xs font-mono text-accent mb-1">CURRENTLY BUILDING</p>
              <p className="text-sm font-medium text-ink">YouTube RAG Assistant</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a href="#about" aria-label="Scroll to About section" className="absolute bottom-7 left-1/2 -translate-x-1/2 text-muted hover:text-accent transition-colors"
        animate={{ y: [0, 7, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
        <ArrowDown size={19} />
      </motion.a>
    </section>
  )
}
