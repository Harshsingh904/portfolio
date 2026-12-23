import { useState } from 'react'
import { Mail, Github, Linkedin, Send } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { profileLinks } from '../data.js'

const links = [
  { label: profileLinks.email, href: `mailto:${profileLinks.email}`, icon: Mail },
  { label: 'GitHub', href: profileLinks.github, icon: Github },
  { label: 'LinkedIn', href: profileLinks.linkedin, icon: Linkedin },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [opened, setOpened] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.location.href = `mailto:${profileLinks.email}?subject=${subject}&body=${body}`
    setOpened(true)
  }

  return (
    <section id="contact" className="py-24 border-t border-white/10">
      <div className="max-w-content mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-14">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">08 — Contact</p>
          <h2 className="font-display font-semibold text-3xl text-ink mb-6">Let&apos;s talk</h2>
          <p className="text-muted mb-10 max-w-md">
            Open to internship opportunities and entry-level roles in software engineering and
            AI/ML. The fastest way to reach me is email.
          </p>

          <ul className="space-y-4">
            {links.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-3 text-ink hover:text-accent transition-colors"
                >
                  <span className="w-9 h-9 rounded-none border border-white/10 flex items-center justify-center">
                    <Icon size={16} />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="space-y-5" aria-label="Contact form">
            <div>
              <label htmlFor="contact-name" className="block text-sm text-muted mb-2">Name</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="w-full rounded-none bg-surface border border-white/10 px-4 py-3 text-ink text-sm focus:border-accent outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm text-muted mb-2">Email</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="w-full rounded-none bg-surface border border-white/10 px-4 py-3 text-ink text-sm focus:border-accent outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm text-muted mb-2">Message</label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                className="w-full rounded-none bg-surface border border-white/10 px-4 py-3 text-ink text-sm focus:border-accent outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-none bg-accent text-base font-medium px-5 py-3 text-sm hover:bg-accent/90 transition-colors"
            >
              <Send size={16} /> Open email app
            </button>
            {opened && (
              <p className="text-sm text-muted" role="status">
                Your email app should open with the message filled in. If it doesn&apos;t, email me
                directly using the address on this page.
              </p>
            )}
            <p className="text-xs text-muted">
              This form opens your default email app; it does not send messages through the website.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
