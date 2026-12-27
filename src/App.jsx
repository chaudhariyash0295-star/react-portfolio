import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import ProjectsPage from './pages/ProjectsPage'
import ContactPage from './pages/ContactPage'
import GitHubPage from './pages/GitHubPage'

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    )

    document.documentElement.style.colorScheme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) =>
      current === 'dark' ? 'light' : 'dark'
    )
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-800 dark:bg-[#080d1a] dark:text-white">

        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/projects"
              element={<ProjectsPage />}
            />

            <Route
              path="/contact"
              element={<ContactPage />}
            />

            <Route
              path="/github"
              element={<GitHubPage />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App