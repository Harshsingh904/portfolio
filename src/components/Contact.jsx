import { useState } from 'react'
import { Mail, Github, Linkedin, Code2, Send } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { profileLinks } from '../data.js'

const links = [
  { label: profileLinks.email, href: `mailto:${profileLinks.email}`, icon: Mail },
  { label: 'GitHub', href: profileLinks.github, icon: Github },
  { label: 'LinkedIn', href: profileLinks.linkedin, icon: Linkedin },
  { label: 'LeetCode', href: profileLinks.leetcode, icon: Code2 },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  // Frontend-only for now — wire this up to an email service or backend
  // endpoint (e.g. Formspree, EmailJS, or your own API route) when ready.
  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="py-24 border-t border-border">
      <div className="max-w-content mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-14">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">08 — Contact</p>
          <h2 className="font-display font-semibold text-3xl text-ink mb-6">Let&apos;s talk</h2>
          <p className="text-muted mb-10 max-w-md">
            Open to internship and full-time opportunities in AI/ML and software engineering.
            The fastest way to reach me is email.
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
                  <span className="w-9 h-9 rounded-md border border-border flex items-center justify-center">
                    <Icon size={16} />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted mt-4">
            Replace the LeetCode link above with your actual profile URL.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="space-y-5" aria-label="Contact form">
            <div>
              <label htmlFor="name" className="block text-sm text-muted mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-md bg-surface border border-border px-4 py-3 text-ink text-sm focus:border-accent outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm text-muted mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-md bg-surface border border-border px-4 py-3 text-ink text-sm focus:border-accent outline-none"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-muted mb-2">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-md bg-surface border border-border px-4 py-3 text-ink text-sm focus:border-accent outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-accent text-base font-medium px-5 py-3 text-sm hover:bg-accent/90 transition-colors"
            >
              <Send size={16} /> Send Message
            </button>
            {sent && (
              <p className="text-sm text-accent" role="status">
                Thanks — this form is frontend-only for now, so connect it to an email service to
                actually receive messages.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
