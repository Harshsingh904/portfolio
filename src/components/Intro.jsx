import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function Intro() {
  const [visible, setVisible] = useState(true)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false)
      return
    }
    const timer = window.setTimeout(() => setVisible(false), 3200)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#050505] text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.025, filter: 'blur(12px)' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          aria-label="Portfolio introduction"
        >
          <div className="intro-grid pointer-events-none absolute inset-0 opacity-30" />
          <motion.div className="absolute h-[34rem] w-[34rem] rounded-full bg-red-700/20 blur-[130px]"
            initial={{ scale: .35, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }} />
          <div className="relative flex flex-col items-center px-6 text-center">
            <motion.div initial={{ opacity: 0, y: 28, scale: .92, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: .9, ease: [0.22, 1, .36, 1] }}
              className="relative mb-7 h-28 w-28 overflow-hidden border border-red-400/60 p-1 shadow-[0_0_70px_rgba(220,38,38,.3)] sm:h-36 sm:w-36">
              <img src="/portfolioimg.jpg" alt="" className="h-full w-full object-cover" />
            </motion.div>
            <motion.p initial={{ opacity: 0, letterSpacing: '0.8em' }} animate={{ opacity: 1, letterSpacing: '0.34em' }}
              transition={{ delay: .25, duration: .8 }} className="font-mono text-[9px] uppercase text-red-300 sm:text-xs">
              Designing · Building · Learning
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: .42, duration: .9, ease: [0.22, 1, .36, 1] }}
              className="mt-4 text-5xl font-black uppercase tracking-[-.07em] sm:text-7xl">
              HARSH <span className="text-red-500">RAJ.</span>
            </motion.h1>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: .75, duration: 1.25, ease: 'easeInOut' }}
              className="mt-8 h-px w-48 origin-left bg-gradient-to-r from-red-500 via-red-300 to-transparent sm:w-64" />
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }}
              className="mt-4 font-mono text-[9px] tracking-[.28em] text-white/45">PORTFOLIO / 2026</motion.p>
          </div>
          <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: .3, duration: 2.4, ease: 'linear' }}
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-red-500" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
