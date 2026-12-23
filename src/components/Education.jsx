import { GraduationCap } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { education, certifications } from '../data.js'

export default function Education() {
  return (
    <section id="education" className="py-24 border-t border-border">
      <div className="max-w-content mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-10">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">05 — Education</p>
          <div className="rounded-xl border border-border bg-surface p-7 flex gap-5">
            <div className="w-11 h-11 rounded-lg bg-surface-raised border border-border flex items-center justify-center shrink-0 text-accent">
              <GraduationCap size={20} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-ink mb-1">
                {education.degree}
              </h3>
              <p className="text-sm text-muted mb-3">{education.university}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-mono text-muted">
                <span>{education.graduation}</span>
                <span>{education.cgpa}</span>
              </div>
            </div>
          </div>
        </Reveal>

        {certifications.length > 0 && (
          <Reveal delay={0.1}>
            <p className="font-mono text-accent text-sm mb-3">06 — Certifications</p>
            <ul className="rounded-xl border border-border bg-surface divide-y divide-border">
              {certifications.map((c) => (
                <li key={c.name} className="p-5 flex items-center justify-between gap-4">
                  <span className="text-sm text-ink">{c.name}</span>
                  <span className="text-xs font-mono text-muted">{c.issuer}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  )
}
