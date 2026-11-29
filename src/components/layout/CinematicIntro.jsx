import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Preloader } from './Preloader.jsx'
import { hasSeenIntro, markIntroSeen } from './introState.js'

const GREETINGS = [
  { language: 'en', text: 'Hello' },
  { language: 'hi', text: 'नमस्ते' },
  { language: 'es', text: 'Hola' },
  { language: 'fr', text: 'Bonjour' },
  { language: 'de', text: 'Hallo' },
  { language: 'it', text: 'Ciao' },
  { language: 'pt', text: 'Olá' },
  { language: 'ja', text: 'こんにちは' },
  { language: 'ko', text: '안녕하세요' },
  { language: 'ar', text: 'مرحباً' },
]

const CURTAIN_DURATION = 1.16
const REVEAL_DURATION = 1.3
const GREETING_HOLD = 0.5
const GREETING_SWAP = 0.22

export function CinematicIntro({ reducedMotion, onComplete }) {
  const [phase, setPhase] = useState(() => (hasSeenIntro() ? 'complete' : 'counting'))
  const [greetingIndex, setGreetingIndex] = useState(0)
  const curtainRef = useRef(null)
  const greetingRef = useRef(null)

  useEffect(() => {
    if (phase === 'complete') return undefined
    document.body.classList.add('is-intro-active')
    return () => document.body.classList.remove('is-intro-active')
  }, [phase])

  const handleCountComplete = useCallback(() => {
    setPhase('curtain')
  }, [])

  useEffect(() => {
    if (phase !== 'curtain') return undefined

    const curtain = curtainRef.current
    if (!curtain) return undefined

    gsap.set(curtain, { autoAlpha: 1, yPercent: 100 })
    const tween = gsap.to(curtain, {
      yPercent: 0,
      duration: reducedMotion ? 0.01 : CURTAIN_DURATION,
      ease: 'power4.inOut',
      onComplete: () => setPhase('greetings'),
    })

    return () => tween.kill()
  }, [phase, reducedMotion])

  useEffect(() => {
    if (phase !== 'greetings') return undefined

    const greeting = greetingRef.current
    if (!greeting) return undefined

    const hold = reducedMotion ? 0.18 : GREETING_HOLD
    const swap = reducedMotion ? 0.06 : GREETING_SWAP
    const timeline = gsap.timeline({
      onComplete: () => {
        if (greetingIndex === GREETINGS.length - 1) {
          setPhase('reveal')
        } else {
          setGreetingIndex((index) => index + 1)
        }
      },
    })

    gsap.set(greeting, { autoAlpha: 0, y: 10, filter: 'blur(9px)' })
    timeline
      .to(greeting, {
        autoAlpha: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: swap,
        ease: 'power3.out',
      })
      .to({}, { duration: hold })
      .to(greeting, {
        autoAlpha: 0,
        y: -9,
        filter: 'blur(8px)',
        duration: swap,
        ease: 'power3.inOut',
      })

    return () => timeline.kill()
  }, [greetingIndex, phase, reducedMotion])

  useEffect(() => {
    if (phase !== 'reveal') return undefined

    const curtain = curtainRef.current
    if (!curtain) return undefined

    gsap.set(curtain, { autoAlpha: 1, yPercent: 0 })
    const tween = gsap.to(curtain, {
      yPercent: -100,
      duration: reducedMotion ? 0.01 : REVEAL_DURATION,
      ease: 'power4.inOut',
      onComplete: () => {
        markIntroSeen()
        setPhase('complete')
        onComplete()
      },
    })

    return () => tween.kill()
  }, [onComplete, phase, reducedMotion])

  if (phase === 'complete') return null

  const greeting = GREETINGS[greetingIndex]
  const showPreloader = phase === 'counting' || phase === 'curtain'

  return (
    <div className={`cinematic-intro cinematic-intro--${phase}`} aria-label="Portfolio introduction">
      {showPreloader && <Preloader reducedMotion={reducedMotion} onComplete={handleCountComplete} />}
      <div ref={curtainRef} className="cinematic-intro__curtain" aria-hidden="true" />
      {phase === 'greetings' && (
        <div className="cinematic-intro__greetings" role="status" aria-live="polite">
          <span ref={greetingRef} className="cinematic-intro__greeting" lang={greeting.language}>
            {greeting.text}
          </span>
        </div>
      )}
    </div>
  )
}
