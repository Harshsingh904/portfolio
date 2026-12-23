import { motion } from 'framer-motion'
import { Github, Linkedin, Download, ArrowDown, ArrowUpRight, Sparkles, MapPin, Code2, BrainCircuit } from 'lucide-react'
import { profileLinks } from '../data.js'

const rise = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: (delay = 0) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

const technologies = ['PYTHON', 'C++', 'MACHINE LEARNING', 'REACT', 'FASTAPI', 'RAG', 'TENSORFLOW', 'SQL', 'COMPUTER VISION']

export default function Hero() {
  return (
    <section id="home" className="relative isolate min-h-[850px] overflow-hidden bg-[#090909] pb-24 pt-28 text-white sm:min-h-[900px]">
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px)', backgroundSize: '54px 54px', maskImage: 'linear-gradient(to bottom, transparent, black 18%, black 85%, transparent)' }} />
      <div className="pointer-events-none absolute left-1/2 top-[22%] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-red-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-5 sm:px-8">
        <motion.div custom={0.05} variants={rise} initial="hidden" animate="visible" className="mb-[-1.2rem] select-none text-center sm:mb-[-2.5rem]">
          <p className="font-mono text-[10px] tracking-[.45em] text-red-300/80 sm:text-xs">DESIGNING • BUILDING • LEARNING</p>
          <h1 className="mt-3 whitespace-nowrap text-[clamp(4.4rem,15.5vw,13.5rem)] font-black leading-[.78] tracking-[-.085em] text-transparent" style={{ WebkitTextStroke: '1.5px rgba(255,90,75,.42)', background: 'linear-gradient(180deg, rgba(255,90,75,.95), rgba(125,20,20,.65))', WebkitBackgroundClip: 'text', filter: 'drop-shadow(0 12px 35px rgba(220,35,25,.18))' }}>
            PORTFOLIO
          </h1>
        </motion.div>

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[.85fr_1.15fr_.85fr] lg:gap-5">
          <motion.div custom={0.28} variants={rise} initial="hidden" animate="visible" className="order-2 space-y-5 lg:order-1">
            <div className="border-l-2 border-red-500 pl-4">
              <p className="font-mono text-[10px] tracking-[.3em] text-red-300">HELLO, WORLD</p>
              <h2 className="mt-2 text-4xl font-black uppercase leading-[.95] tracking-tight sm:text-5xl">Harsh<br /><span className="text-red-500">Raj.</span></h2>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">Software Engineer in the making. Exploring AI, machine learning and building useful things with code.</p>
            </div>
            <div className="space-y-2 border border-white/15 bg-black/50 p-4 backdrop-blur-md">
              <p className="font-mono text-[10px] tracking-[.2em] text-red-300">CURRENTLY</p>
              <p className="text-sm font-semibold">Final-year B.Tech student</p>
              <p className="flex items-center gap-2 text-xs text-white/55"><MapPin size={12} /> Manipal University Jaipur</p>
              <div className="mt-3 flex items-center gap-2 text-xs text-emerald-300"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to opportunities</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={profileLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center border border-white/20 text-white/75 transition hover:border-red-400 hover:text-red-300"><Github size={17} /></a>
              <a href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center border border-white/20 text-white/75 transition hover:border-red-400 hover:text-red-300"><Linkedin size={17} /></a>
              <a href={profileLinks.resume} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-red-500/70 bg-red-600 px-4 text-xs font-bold uppercase tracking-wider transition hover:bg-red-500"><Download size={14} /> Resume</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 55, scale: .94, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.15, delay: .22, ease: [0.22, 1, .36, 1] }} className="relative order-1 mx-auto w-full max-w-[390px] lg:order-2">
            <div className="absolute -inset-7 rounded-[45%] bg-gradient-to-b from-red-500/30 via-orange-500/10 to-transparent blur-3xl" />
            <div className="relative overflow-hidden border border-white/25 bg-gradient-to-b from-white/10 to-black/70 p-2 shadow-[0_25px_100px_rgba(220,38,38,.22)]">
              <div className="absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-red-500/20 to-transparent" />
              <img src="/portfolioimg.jpg" alt="Portrait of Harsh Raj" className="relative aspect-[4/5] w-full object-cover object-center grayscale-[18%]" />
              <div className="absolute inset-x-2 bottom-2 z-10 flex items-end justify-between bg-gradient-to-t from-black/95 via-black/55 to-transparent p-4 pt-16">
                <div><p className="font-mono text-[9px] tracking-[.25em] text-red-300">DEVELOPER / AI ENTHUSIAST</p><p className="mt-1 text-xl font-black uppercase tracking-tight">Build with intent.</p></div>
                <span className="border border-red-400/70 px-2 py-1 font-mono text-[10px] text-red-200">HR_01</span>
              </div>
            </div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="absolute -right-4 top-[18%] border border-red-400/40 bg-black/80 px-3 py-2 font-mono text-[10px] text-red-200 shadow-xl sm:-right-8"><Code2 className="mr-2 inline" size={13} /> CODE / CREATE</motion.div>
            <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }} className="absolute -left-4 bottom-[20%] border border-white/20 bg-black/85 px-3 py-2 font-mono text-[10px] text-white/80 shadow-xl sm:-left-8"><BrainCircuit className="mr-2 inline text-red-300" size={13} /> AI / ML</motion.div>
          </motion.div>

          <motion.div custom={0.42} variants={rise} initial="hidden" animate="visible" className="order-3 space-y-4">
            <div className="border border-white/15 bg-black/55 p-4 backdrop-blur-md">
              <p className="font-mono text-[10px] tracking-[.25em] text-red-300">01 / ABOUT</p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">I turn ideas into practical products through code, experimentation and continuous learning.</p>
              <a href="#about" className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-300 hover:text-white">More about me <ArrowUpRight size={14} /></a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-white/15 bg-white/[.04] p-4"><p className="text-3xl font-black text-red-400">05</p><p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-white/50">Featured projects</p></div>
              <div className="border border-white/15 bg-white/[.04] p-4"><p className="text-3xl font-black text-red-400">250+</p><p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-white/50">LeetCode solved</p></div>
            </div>
            <div className="border border-white/15 bg-black/55 p-4 backdrop-blur-md">
              <p className="font-mono text-[10px] tracking-[.25em] text-red-300">02 / EXPLORE</p>
              <p className="mt-2 text-sm text-white/70">Software engineering · Machine learning · AI systems</p>
              <a href="#projects" className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-300 hover:text-white">View selected work <ArrowUpRight size={14} /></a>
            </div>
          </motion.div>
        </div>

        <motion.div custom={0.65} variants={rise} initial="hidden" animate="visible" className="mt-12 overflow-hidden border-y border-white/15 py-4">
          <div className="flex w-max animate-[ticker_28s_linear_infinite] items-center gap-8">
            {[...technologies, ...technologies].map((tech, index) => <span key={index} className="flex items-center gap-8 whitespace-nowrap font-mono text-xs font-bold tracking-[.22em] text-white/55">{tech}<span className="text-red-500">✦</span></span>)}
          </div>
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll to About section" className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/45 transition hover:text-red-300"><ArrowDown size={18} /></a>
    </section>
  )
}
