import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-white/10">
      <div className="max-w-content mx-auto px-6 md:px-8 grid md:grid-cols-[0.9fr_1.1fr] gap-12">
        <Reveal>
          <p className="font-mono text-accent text-sm mb-3">01 — About</p>
          <h2 className="font-display font-semibold text-3xl text-ink">
            Building a track record in applied AI/ML
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="text-muted text-base leading-relaxed space-y-4">
          <p>
            I&apos;m a B.Tech Information Technology student at Manipal University Jaipur, expecting
            to graduate in June 2027. Most of my project work sits at the intersection of machine
            learning and deep learning — taking a model from a trained checkpoint to an interface
            someone can actually use.
          </p>
          <p>
            That's shown up across a few different problem types: image classification for crop
            disease detection, a regression-and-classification pipeline for household energy
            usage, and a content-based recommendation engine. Each project follows the same
            discipline — proper preprocessing, evaluation against real metrics, and a working
            Streamlit interface at the end of it.
          </p>
          <p>
            I also keep a consistent problem-solving practice on LeetCode, and spent May–June 2026
            in an AI/ML training and internship program at CDAC Patna, working through the full
            ML workflow on real-world problem statements.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
