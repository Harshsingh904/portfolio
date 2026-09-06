import { motion } from 'framer-motion'
import { Github, Linkedin, Download, ArrowDown } from 'lucide-react'
import { profileLinks } from '../data.js'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 bg-grid bg-grid-cell overflow-hidden"
      style={{ backgroundPosition: 'center' }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(94,234,212,0.08),transparent_60%)]" />

      <div className="max-w-content mx-auto px-6 md:px-8 grid md:grid-cols-[1.3fr_1fr] gap-12 items-center relative">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-accent text-sm mb-4"
          >
            Hi, I&apos;m Harsh Raj
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-tight text-ink mb-6"
          >
            AI/ML Developer &amp;<br />B.Tech IT Student
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted text-lg max-w-xl mb-10"
          >
            I build intelligent solutions using Python, Machine Learning and Deep Learning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-accent text-base font-medium px-5 py-3 text-sm hover:bg-accent/90 transition-colors"
            >
              View Projects
            </a>
            <a
              href={profileLinks.resume}
              download
              className="inline-flex items-center gap-2 rounded-md border border-border text-ink font-medium px-5 py-3 text-sm hover:border-accent hover:text-accent transition-colors"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href={profileLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center justify-center rounded-md border border-border w-11 h-11 text-muted hover:text-ink hover:border-accent transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={profileLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center rounded-md border border-border w-11 h-11 text-muted hover:text-ink hover:border-accent transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="hidden md:flex justify-center"
        >
          <div className="relative w-72 h-72">
            <div className="absolute inset-0 rounded-full bg-accent/20 blur-2xl" />
            <img
              src="/portfolioimg.jpg"
              alt="Illustrated portrait of Harsh Raj"
              className="relative w-72 h-72 rounded-full object-cover border-2 border-accent/60"
            />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-accent transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  )
}