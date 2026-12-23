import Reveal from './Reveal.jsx'
import { achievements } from '../data.js'

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 border-t border-white/10 bg-[#0d0b0b]">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">07 — Achievements</p>
          <h2 className="font-display font-semibold text-3xl text-ink mb-14">
            Consistency, on and off the leaderboard
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((a, i) => (
            <Reveal key={a.label} delay={i * 0.08}>
              <div className="rounded-none border border-white/10 bg-surface p-6 h-full">
                <p className="font-mono text-accent text-2xl font-medium mb-2">{a.value}</p>
                <p className="text-sm text-muted">{a.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
