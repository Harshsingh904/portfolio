import { motion } from 'framer-motion'

// Small reusable wrapper: fades a section's content up into place once,
// the first time it scrolls into view. Kept in one place so every
// section reveals the same way instead of six slightly different ones.
export default function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
