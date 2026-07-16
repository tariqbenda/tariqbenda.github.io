import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Expertise from './components/Expertise'
import Stack from './components/Stack'
import Contact from './components/Contact'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen overflow-x-hidden bg-bg font-sans text-text transition-colors duration-500">
      <Nav isDark={isDark} onToggleTheme={toggleTheme} />
      <Hero />
      <Marquee />
      <Projects />
      <Experience />
      <Expertise />
      <Stack />
      <Contact />
    </div>
  )
}
