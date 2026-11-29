import { useEffect, useState } from 'react'

export function Preloader({ reducedMotion, onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = reducedMotion ? 550 : 1650
    const started = performance.now()
    let frame

    const tick = (now) => {
      const ratio = Math.min((now - started) / duration, 1)
      const eased = 1 - Math.pow(1 - ratio, 3)
      setProgress(Math.round(eased * 100))
      if (ratio < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        window.setTimeout(onComplete, reducedMotion ? 40 : 180)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [onComplete, reducedMotion])

  return (
    <div className="preloader" role="status" aria-live="polite" aria-label={`Loading portfolio ${progress}%`}>
      <div className="preloader__topline">
        <span className="wordmark wordmark--small">S/</span>
        <span>Portfolio / 2026</span>
      </div>
      <div className="preloader__center">
        <span className="preloader__label">Composing a digital identity</span>
        <strong>{String(progress).padStart(3, '0')}<small>%</small></strong>
      </div>
      <div className="preloader__line" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </div>
  )
}
