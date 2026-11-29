import { useEffect, useState } from 'react'

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span className="scroll-progress__label">Scroll / story</span>
      <span className="scroll-progress__track"><span style={{ transform: `scaleY(${progress})` }} /></span>
      <span className="scroll-progress__value">{String(Math.round(progress * 100)).padStart(2, '0')}</span>
    </div>
  )
}
