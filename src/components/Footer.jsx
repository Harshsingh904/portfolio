export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="max-w-content mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} Harsh Raj. All rights reserved.</p>
        <p className="font-mono text-xs">Built with React, Vite, Tailwind CSS &amp; Framer Motion.</p>
      </div>
    </footer>
  )
}
