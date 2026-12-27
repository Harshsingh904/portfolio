import Reveal from './Reveal.jsx'
import { achievements } from '../data.js'
import { ExternalLink, Flame } from 'lucide-react'

const leetcodeProfile = 'https://leetcode.com/u/Harshhsingh10/'
const leetcodeCard = 'https://leetcard.jacoblin.cool/Harshhsingh10?theme=dark&font=Baloo+Bhai+2&ext=heatmap'

export default function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden border-t border-white/10 bg-[#0d0b0b] py-24">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-red-700/[.06] blur-[120px]" />
      <div className="relative mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <p className="mb-3 font-mono text-sm text-accent">07 — Achievements</p>
          <h2 className="mb-14 font-display text-3xl font-semibold text-ink">Consistency, on and off the leaderboard</h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <Reveal key={a.label} delay={i * .08}>
              <MotionCard value={a.value} label={a.label} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={.18} className="mt-12">
          <div className="overflow-hidden border border-white/10 bg-black/45 p-4 shadow-[0_25px_80px_rgba(0,0,0,.25)] sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 font-mono text-xs tracking-[.2em] text-red-300"><Flame size={14} /> LEETCODE / ACTIVITY</p>
                <h3 className="mt-2 text-xl font-bold text-white">Problem-solving consistency</h3>
              </div>
              <a href={leetcodeProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-red-500/40 px-3 py-2 text-xs font-bold uppercase tracking-wider text-red-200 transition hover:bg-red-500/10">
                View profile <ExternalLink size={13} />
              </a>
            </div>
            <a href={leetcodeProfile} target="_blank" rel="noopener noreferrer" className="block">
              <img src={leetcodeCard} alt="LeetCode statistics and submission heatmap for Harshhsingh10" loading="lazy"
                className="mx-auto w-full max-w-[850px] object-contain"
                onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling?.classList.remove('hidden') }} />
              <div className="hidden border border-white/10 bg-white/[.03] p-8 text-center text-sm text-white/60">
                LeetCode activity card could not load. Open the live profile to view current statistics and submission history.
              </div>
            </a>
            <p className="mt-4 text-center font-mono text-[10px] tracking-wider text-white/35">LIVE PROFILE CARD · HARSHHSINGH10</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function MotionCard({ value, label }) {
  return (
    <div className="group h-full border border-white/10 bg-black/30 p-6 transition duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:bg-red-500/[.04]">
      <p className="mb-2 font-mono text-2xl font-medium text-accent">{value}</p>
      <p className="text-sm text-muted">{label}</p>
    </div>
  )
}
