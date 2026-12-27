import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'

function Home() {
  return (
    <>
      <Hero />

      <About />

      <Skills />

      <section className="px-5 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold text-cyan-400">
          Explore My Work
        </h2>

        <p className="mb-6 text-slate-400">
          Check out my projects and GitHub repositories.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/projects"
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-400"
          >
            View Projects
          </Link>

          <Link
            to="/github"
            className="rounded-xl border border-cyan-400 px-6 py-3 font-bold text-cyan-400"
          >
            GitHub Repositories
          </Link>

          <Link
            to="/contact"
            className="rounded-xl border border-cyan-400 px-6 py-3 font-bold text-cyan-400"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home