import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { projects } from '../data.js'

function ProjectCard({ project }) {
  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, x: 42 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -42 }}
      transition={{ duration: 0.38, ease: 'easeOut' }}
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8 min-h-[390px] flex flex-col"
    >
      <div className="flex items-center justify-between gap-3 mb-5">
        <p className="font-mono text-xs tracking-wider text-accent">
          {project.featured ? 'FEATURED PROJECT' : 'SELECTED PROJECT'}
        </p>
        <span className="font-mono text-xs text-muted">
          {project.tech.slice(0, 2).join(' · ')}
        </span>
      </div>

      <h3 className="font-display font-semibold text-2xl sm:text-3xl text-ink leading-tight mb-4">
        {project.title}
      </h3>
      <p className="text-muted text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
        {project.description}
      </p>

      <ul className="text-sm text-muted space-y-2 mb-7">
        {project.details.slice(0, 2).map((detail) => (
          <li key={detail} className="flex gap-3">
            <span className="text-accent shrink-0">↳</span>
            <span>{detail}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 mb-7 mt-auto">
        {project.tech.map((tech) => (
          <span key={tech} className="text-xs font-mono px-3 py-1.5 rounded-full border border-border text-muted">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-5 pt-5 border-t border-border">
        <a href={project.github} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors">
          <Github size={16} /> Source code
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors">
            <ExternalLink size={16} /> Live demo
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = projects[activeIndex]

  const previous = () => setActiveIndex((index) => (index - 1 + projects.length) % projects.length)
  const next = () => setActiveIndex((index) => (index + 1) % projects.length)

  return (
    <section id="projects" className="py-24 border-t border-border">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">03 — Projects</p>
          <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
            <div>
              <h2 className="font-display font-semibold text-3xl text-ink mb-3">Selected work</h2>
              <p className="text-muted max-w-xl">
                A few things I’ve built with machine learning, APIs and Python.
              </p>
            </div>
            <p className="font-mono text-xs text-muted">{String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-5 items-center">
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <ProjectCard project={activeProject} key={activeProject.id} />
            </AnimatePresence>
          </div>
          <div className="flex lg:flex-col items-center justify-between lg:justify-center gap-3">
            <button onClick={previous} aria-label="Previous project"
              className="w-11 h-11 rounded-full border border-border text-ink hover:text-accent hover:border-accent transition-colors grid place-items-center">
              <ChevronLeft size={19} />
            </button>
            <div className="flex lg:flex-col gap-2" aria-label="Choose project">
              {projects.map((project, index) => (
                <button key={project.id} onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-7 bg-accent' : 'w-2 bg-border hover:bg-muted'}`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next project"
              className="w-11 h-11 rounded-full border border-border text-ink hover:text-accent hover:border-accent transition-colors grid place-items-center">
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
