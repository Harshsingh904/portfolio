import { Briefcase } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { experience } from '../data.js'

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-white/10 bg-[#0d0b0b]">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">04 — Experience</p>
          <h2 className="font-display font-semibold text-3xl text-ink mb-14">Internship</h2>
        </Reveal>

        <div className="space-y-6">
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.08}>
              <div className="rounded-none border border-white/10 bg-surface p-7 flex flex-col sm:flex-row gap-6">
                <div className="w-11 h-11 rounded-none bg-surface-raised border border-white/10 flex items-center justify-center shrink-0 text-accent">
                  <Briefcase size={20} />
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                    <h3 className="font-display font-semibold text-lg text-ink">{item.role}</h3>
                    <span className="text-sm text-accent">{item.org}</span>
                  </div>
                  <p className="text-sm font-mono text-muted mb-4">{item.period}</p>
                  <ul className="text-sm text-muted space-y-1.5">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-accent">–</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
