import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { CinematicIntro } from './components/layout/CinematicIntro.jsx'
import { CustomCursor } from './components/layout/CustomCursor.jsx'
import { Footer } from './components/layout/Footer.jsx'
import { Navbar } from './components/layout/Navbar.jsx'
import { ScrollProgress } from './components/layout/ScrollProgress.jsx'
import { hasSeenIntro } from './components/layout/introState.js'
import { About } from './components/sections/About.jsx'
import { Contact } from './components/sections/Contact.jsx'
import { DigitalWorld } from './components/sections/DigitalWorld.jsx'
import { Hero } from './components/sections/Hero.jsx'
import { Journey } from './components/sections/Journey.jsx'
import { Projects } from './components/sections/Projects.jsx'
import { Skills } from './components/sections/Skills.jsx'
import { useLenis } from './hooks/useLenis.js'
import { useReducedMotion } from './hooks/useReducedMotion.js'

const LazyExperienceCanvas = lazy(() => import('./components/three/ExperienceCanvas.jsx').then((module) => ({ default: module.ExperienceCanvas })))

function SceneGate() {
  const [sceneReady, setSceneReady] = useState(false)

  useEffect(() => {
    const target = document.getElementById('world')
    if (!target) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSceneReady(true)
        observer.disconnect()
      }
    }, { rootMargin: '520px 0px' })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  if (!sceneReady) {
    return <div className="experience-canvas" aria-hidden="true"><div className="scene-skeleton"><span>Preparing the atmosphere</span></div></div>
  }

  return (
    <Suspense fallback={<div className="experience-canvas" aria-hidden="true"><div className="scene-skeleton"><span>Preparing the atmosphere</span></div></div>}>
      <LazyExperienceCanvas />
    </Suspense>
  )
}

function App() {
  const reducedMotion = useReducedMotion()
  const [loading, setLoading] = useState(() => !hasSeenIntro())
  useLenis(!reducedMotion && !loading)
  const finishLoading = useCallback(() => setLoading(false), [])

  return (
    <div className="app-shell">
      <CinematicIntro reducedMotion={reducedMotion} onComplete={finishLoading} />
      <SceneGate />
      <Navbar />
      <ScrollProgress />
      <CustomCursor active={!loading} reducedMotion={reducedMotion} />
      <main>
        <Hero reducedMotion={reducedMotion} />
        <DigitalWorld reducedMotion={reducedMotion} />
        <About reducedMotion={reducedMotion} />
        <Projects reducedMotion={reducedMotion} />
        <Skills reducedMotion={reducedMotion} />
        <Journey reducedMotion={reducedMotion} />
        <Contact reducedMotion={reducedMotion} />
      </main>
      <Footer />
    </div>
  )
}

export default App
