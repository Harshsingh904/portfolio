import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { skillGroups } from '../data.js'

const logos = {
  Python: 'python', SQL: 'mysql', 'C/C++': 'cplusplus', 'C++': 'cplusplus',
  TensorFlow: 'tensorflow', Keras: 'keras', 'Scikit-learn': 'scikitlearn',
  OpenCV: 'opencv', Pandas: 'pandas', NumPy: 'numpy', Streamlit: 'streamlit',
  FastAPI: 'fastapi', 'Node.js': 'nodedotjs', MySQL: 'mysql', Docker: 'docker',
  'Git/GitHub': 'github', 'Google Colab': 'googlecolab', 'REST API': 'fastapi',
}

function SkillBadge({ skill, index }) {
  const logo = logos[skill]
  const src = logo ? `https://cdn.simpleicons.org/${logo}/ffffff` : null
  return (
    <motion.span
      custom={index}
      initial={{ opacity: 0, y: 18, scale: .94, filter: 'blur(5px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: .2 }}
      transition={{ duration: .45, delay: index * .035, ease: [0.22, 1, .36, 1] }}
      whileHover={{ y: -4, borderColor: 'rgba(248,80,68,.8)', backgroundColor: 'rgba(220,38,38,.09)' }}
      className="group inline-flex min-h-11 items-center gap-2.5 border border-white/10 bg-black/25 px-3 py-2 font-mono text-xs text-white/80 shadow-[0_8px_24px_rgba(0,0,0,.12)] transition-colors hover:text-white"
    >
      {logo ? <img src={src} alt="" loading="lazy" className="h-4 w-4 object-contain opacity-80 transition group-hover:opacity-100" onError={(event) => { event.currentTarget.style.display = 'none' }} /> :
        <span className="grid h-4 w-4 place-items-center text-[10px] text-red-300">✦</span>}
      {skill}
    </motion.span>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden border-t border-white/10 bg-[#0d0b0b] py-24">
      <div className="pointer-events-none absolute -right-32 top-12 h-80 w-80 rounded-full bg-red-600/[.07] blur-[100px]" />
      <div className="relative mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <p className="mb-3 font-mono text-sm text-accent">02 — Skills</p>
          <h2 className="mb-4 font-display text-3xl font-semibold text-ink">Tools I reach for</h2>
          <p className="mb-14 max-w-xl text-sm leading-relaxed text-muted">A practical toolkit for building, experimenting, and shipping ideas.</p>
        </Reveal>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * .08}>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-6 bg-accent" />
                <h3 className="text-xs font-bold uppercase tracking-[.16em] text-white/55">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, i) => <SkillBadge key={skill} skill={skill} index={i} />)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
