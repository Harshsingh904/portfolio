import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { projects } from '../data.js'

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 0.1}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="group rounded-xl border border-border bg-surface p-7 h-full flex flex-col hover:border-accent/50 hover:shadow-[0_12px_40px_-16px_rgba(94,234,212,0.25)] transition-colors"
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 className="font-display font-semibold text-xl text-ink leading-snug">
            {project.title}
          </h3>
        </div>

        <p className="text-muted text-sm leading-relaxed mb-5">{project.description}</p>

        <div className="rounded-lg bg-surface-raised border border-border px-4 py-3 mb-5">
          <p className="text-xs text-muted uppercase tracking-wide mb-1">{project.metricLabel}</p>
          <p className="font-mono text-accent text-lg font-medium">{project.metricValue}</p>
        </div>

        <ul className="text-sm text-muted space-y-1.5 mb-5 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 overflow-hidden transition-all duration-300">
          {project.details.map((d) => (
            <li key={d} className="flex gap-2">
              <span className="text-accent">–</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-mono px-2.5 py-1 rounded border border-border text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-border">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors"
          >
            <ExternalLink size={16} /> Live Demo
          </a>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-border">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">03 — Projects</p>
          <h2 className="font-display font-semibold text-3xl text-ink mb-4">Selected work</h2>
          <p className="text-muted max-w-2xl mb-14">
            Three projects covering computer vision, tabular deep learning, and recommendation
            systems — each shipped as a working app, not just a notebook.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <p className="text-xs text-muted mt-8">
          GitHub links above point to the profile placeholder — replace each with the project&apos;s
          actual repository URL. Live Demo links are placeholders until you deploy each app.
        </p>
      </div>
    </section>
  )
}
