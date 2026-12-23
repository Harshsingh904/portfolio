import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ChevronLeft, ChevronRight, Youtube, Search, BrainCircuit, Clock3 } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { projects } from '../data.js'

function RagPreview() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-accent/20 bg-[#0c1420] p-5 sm:p-6 mb-7">
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono text-[10px] tracking-[0.2em] text-accent">HOW IT WORKS</span>
        <span className="flex items-center gap-2 text-[10px] font-mono text-emerald-300"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> RAG PIPELINE</span>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[
          { icon: Youtube, title: 'YouTube', note: 'Lecture transcript' },
          { icon: Search, title: 'Retrieve', note: 'Relevant chunks' },
          { icon: BrainCircuit, title: 'AI answer', note: 'Grounded response' },
        ].map(({ icon: Icon, title, note }, index) => (
          <div key={title} className="relative rounded-lg border border-white/10 bg-white/[0.03] p-3 text-center">
            <div className="mx-auto mb-2 grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent">
              <Icon size={17} />
            </div>
            <p className="text-xs font-semibold text-slate-100">{title}</p>
            <p className="mt-1 text-[10px] leading-snug text-slate-400">{note}</p>
            {index < 2 && <span className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-accent sm:block">›</span>}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2 text-[10px] font-mono text-slate-400">
        <Clock3 size={12} className="text-accent" /> Answers link back to useful video timestamps
      </div>
    </div>
  )
}

function ProjectCard({ project, direction }) {
  const isRag = project.id === 'youtube-rag-assistant'
  return (
    <motion.article
      initial={{ opacity: 0, x: direction > 0 ? 90 : -90 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: direction > 0 ? -90 : 90 }}
      transition={{ duration: 0.32, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8 min-h-[440px] flex flex-col"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/[0.06] blur-3xl" />
      <div className="relative flex items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-mono text-xs tracking-wider text-accent">
            {project.featured ? '✦ FEATURED PROJECT' : 'SELECTED PROJECT'}
          </p>
          {project.status && <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-amber-300">{project.status}</span>}
        </div>
        <span className="font-mono text-[10px] text-muted">{project.tech.slice(0, 2).join(' · ')}</span>
      </div>

      <div className="relative">
        <h3 className="font-display font-semibold text-2xl sm:text-3xl text-ink leading-tight mb-4">
          {project.title}
        </h3>
        <p className="text-muted text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
          {project.description}
        </p>
        {isRag && <RagPreview />}
      </div>

      <ul className="relative text-sm text-muted space-y-2 mb-7">
        {project.details.slice(0, 3).map((detail) => (
          <li key={detail} className="flex gap-3">
            <span className="text-accent shrink-0">↳</span>
            <span>{detail}</span>
          </li>
        ))}
      </ul>

      <div className="relative flex flex-wrap gap-2 mb-7 mt-auto">
        {project.tech.map((tech) => (
          <span key={tech} className="text-xs font-mono px-3 py-1.5 rounded-full border border-border text-muted">
            {tech}
          </span>
        ))}
      </div>

      <div className="relative flex flex-wrap items-center gap-5 pt-5 border-t border-border">
        <a href={project.github} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors">
          <Github size={16} /> Source code
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline transition-colors">
            <ExternalLink size={16} /> Live demo
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const activeProject = projects[activeIndex]
  const previous = () => { setDirection(-1); setActiveIndex((index) => (index - 1 + projects.length) % projects.length) }
  const next = () => { setDirection(1); setActiveIndex((index) => (index + 1) % projects.length) }
  const selectProject = (index) => { setDirection(index > activeIndex ? 1 : -1); setActiveIndex(index) }

  return (
    <section id="projects" className="relative overflow-hidden py-24 border-t border-border">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-accent/[0.025] to-transparent" />
      <div className="relative max-w-content mx-auto px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">03 — Projects</p>
          <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
            <div>
              <h2 className="font-display font-semibold text-3xl text-ink mb-3">Selected work</h2>
              <p className="text-muted max-w-xl">
                Building practical experiences with AI, machine learning, and software.
              </p>
            </div>
            <p className="font-mono text-xs text-muted tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} <span className="text-border">/</span> {String(projects.length).padStart(2, '0')}
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-5 items-center">
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <ProjectCard project={activeProject} direction={direction} key={activeProject.id} />
            </AnimatePresence>
          </div>
          <div className="flex lg:flex-col items-center justify-between lg:justify-center gap-3">
            <button onClick={previous} aria-label="Previous project"
              className="w-11 h-11 rounded-full border border-border bg-surface text-ink hover:text-accent hover:border-accent transition-colors grid place-items-center">
              <ChevronLeft size={19} />
            </button>
            <div className="flex lg:flex-col gap-2" aria-label="Choose project">
              {projects.map((project, index) => (
                <button key={project.id} onClick={() => selectProject(index)}
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-7 bg-accent' : 'w-2 bg-border hover:bg-muted'}`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next project"
              className="w-11 h-11 rounded-full border border-border bg-surface text-ink hover:text-accent hover:border-accent transition-colors grid place-items-center">
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
