import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { skillGroups } from '../data.js'

const badgeVariants = {
  hidden: { opacity: 0, y: 8 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: i * 0.03 },
  }),
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-white/10 bg-[#0d0b0b]">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">02 — Skills</p>
          <h2 className="font-display font-semibold text-3xl text-ink mb-14">
            Tools I reach for
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    custom={i}
                    variants={badgeVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="text-sm font-mono px-3 py-1.5 rounded-none border border-white/10 text-ink/90 hover:border-accent hover:text-accent transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
