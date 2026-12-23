import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data.js'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((link) => document.querySelector(link.href)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive('#' + entry.target.id)
      })
    }, { rootMargin: '-45% 0px -50% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
      scrolled ? 'border-white/10 bg-[#090909]/90 shadow-[0_8px_35px_rgba(0,0,0,.35)] backdrop-blur-xl' : 'border-transparent bg-gradient-to-b from-black/65 to-transparent'
    }`}>
      <nav className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-2 font-display font-black uppercase tracking-tight text-white">
          <span className="grid h-8 w-8 place-items-center border border-red-500/70 bg-red-600/15 text-sm text-red-300">H</span>
          HARSH RAJ<span className="text-red-500">.</span>
        </a>
        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={`relative py-2 text-[11px] font-bold uppercase tracking-[.16em] transition-colors ${
                active === link.href ? 'text-red-300' : 'text-white/55 hover:text-white'
              }`}>
                {link.label}
                {active === link.href && <motion.span layoutId="nav-active" className="absolute inset-x-0 -bottom-1 h-px bg-red-500" />}
              </a>
            </li>
          ))}
        </ul>
        <button className="grid h-10 w-10 place-items-center border border-white/15 text-white transition hover:border-red-400 hover:text-red-300 lg:hidden"
          aria-label="Toggle navigation menu" aria-expanded={isOpen} onClick={() => setIsOpen((value) => !value)}>
          {isOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      <AnimatePresence>
        {isOpen && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: .25 }} className="overflow-hidden border-t border-white/10 bg-[#0b0b0b]/98 px-5 backdrop-blur-xl lg:hidden">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setIsOpen(false)}
                  className={`block border-b border-white/[.06] py-4 text-xs font-bold uppercase tracking-[.18em] transition ${
                    active === link.href ? 'text-red-300' : 'text-white/65 hover:text-white'
                  }`}>{link.label}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
