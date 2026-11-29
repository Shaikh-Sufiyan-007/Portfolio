import { useEffect, useRef } from 'react'

const MAX_POINTS = 48
const MAX_PARTICLES = 42

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function lerp(start, end, amount) {
  return start + (end - start) * amount
}

export function CustomCursor({ reducedMotion, active = true }) {
  const canvasRef = useRef(null)
  const coreRef = useRef(null)
  const cursorRef = useRef(null)

  useEffect(() => {
    if (!active || reducedMotion || window.matchMedia('(pointer: fine)').matches === false) return undefined

    const canvas = canvasRef.current
    const core = coreRef.current
    const cursor = cursorRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !core || !cursor || !context) return undefined

    const points = []
    const particles = []
    const ripples = []
    let frame = 0
    let visible = document.visibilityState === 'visible'
    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = 1
    let lastMove = performance.now()
    let target = { x: width / 2, y: height / 2 }
    let current = { ...target }
    let speed = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const spawnSpark = (x, y, amount = 2) => {
      for (let index = 0; index < amount && particles.length < MAX_PARTICLES; index += 1) {
        const angle = Math.random() * Math.PI * 2
        const velocity = 0.45 + Math.random() * 1.8
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,
          life: 1,
          size: 0.8 + Math.random() * 1.8,
        })
      }
    }

    const updateMode = (event) => {
      const element = event.target instanceof Element ? event.target : null
      const project = element?.closest('.project-card')
      const navigation = element?.closest('.site-nav a')
      const interactive = element?.closest('button, a, .magnetic-button, .project-link, [role="button"]')
      const mode = project ? 'project' : navigation ? 'navigation' : interactive ? 'button' : 'default'
      const hovering = Boolean(project || interactive)
      cursor.dataset.mode = mode
      cursor.classList.toggle('is-hovering', hovering)
      if (project) {
        const rect = project.getBoundingClientRect()
        project.style.setProperty('--ink-pointer-x', `${event.clientX - rect.left}px`)
        project.style.setProperty('--ink-pointer-y', `${event.clientY - rect.top}px`)
      }
    }

    const move = (event) => {
      const now = performance.now()
      const elapsed = Math.max(now - lastMove, 8)
      const dx = event.clientX - target.x
      const dy = event.clientY - target.y
      const distance = Math.hypot(dx, dy)
      const measuredSpeed = distance / elapsed
      speed = speed * 0.78 + measuredSpeed * 0.22
      target = { x: event.clientX, y: event.clientY }
      lastMove = now
      updateMode(event)
      if (speed > 0.9 && Math.random() < clamp(speed * 0.08, 0.04, 0.26)) {
        spawnSpark(event.clientX, event.clientY, speed > 1.8 ? 2 : 1)
      }
    }

    const click = (event) => {
      ripples.unshift({ x: event.clientX, y: event.clientY, radius: 3, life: 1 })
      spawnSpark(event.clientX, event.clientY, 7)
    }

    const drawTrail = () => {
      if (points.length < 2) return

      context.save()
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.globalCompositeOperation = 'lighter'

      for (let index = 0; index < points.length - 1; index += 1) {
        const point = points[index]
        const next = points[index + 1]
        const middleX = (point.x + next.x) / 2
        const middleY = (point.y + next.y) / 2
        const fade = Math.pow(1 - index / points.length, 1.55) * point.life
        const speedBoost = clamp(point.speed * 2.1, 0, 3.2)
        const modeScale = cursor.dataset.mode === 'navigation' ? 0.76 : cursor.dataset.mode === 'project' ? 1.12 : 1
        const outerWidth = clamp((11 + speedBoost * 2.8) * fade * modeScale, 1.2, 17)
        const innerWidth = clamp(outerWidth * 0.35, 0.65, 5.5)

        const glow = context.createLinearGradient(point.x, point.y, next.x, next.y)
        glow.addColorStop(0, `rgba(83, 109, 255, ${fade * 0.36})`)
        glow.addColorStop(0.52, `rgba(83, 109, 255, ${fade * 0.76})`)
        glow.addColorStop(1, 'rgba(83, 109, 255, 0)')
        context.beginPath()
        context.moveTo(point.x, point.y)
        context.quadraticCurveTo(point.x, point.y, middleX, middleY)
        context.strokeStyle = glow
        context.lineWidth = outerWidth
        context.stroke()

        const silver = context.createLinearGradient(point.x, point.y, next.x, next.y)
        silver.addColorStop(0, `rgba(233, 233, 228, ${fade * 0.3})`)
        silver.addColorStop(0.58, `rgba(233, 233, 228, ${fade * 0.82})`)
        silver.addColorStop(1, 'rgba(233, 233, 228, 0)')
        context.beginPath()
        context.moveTo(point.x, point.y)
        context.quadraticCurveTo(point.x, point.y, middleX, middleY)
        context.strokeStyle = silver
        context.lineWidth = innerWidth
        context.stroke()
      }

      context.restore()
    }

    const render = () => {
      if (!visible) return

      const follow = clamp(0.16 + speed * 0.045, 0.16, 0.34)
      current.x = lerp(current.x, target.x, follow)
      current.y = lerp(current.y, target.y, follow)
      const distance = Math.hypot(current.x - (points[0]?.x ?? current.x), current.y - (points[0]?.y ?? current.y))
      speed *= 0.965

      if (distance > 0.18) {
        points.unshift({ x: current.x, y: current.y, life: 1, speed, width: clamp(7 + speed * 7, 7, 18) })
        if (points.length > MAX_POINTS) points.pop()
      }

      context.clearRect(0, 0, width, height)
      drawTrail()

      for (let index = points.length - 1; index >= 0; index -= 1) {
        points[index].life *= 0.91
        if (points[index].life < 0.035) points.splice(index, 1)
      }

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index]
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vx *= 0.985
        particle.vy = particle.vy * 0.985 + 0.018
        particle.life *= 0.935
        if (particle.life < 0.035) {
          particles.splice(index, 1)
          continue
        }
        context.fillStyle = `rgba(214, 255, 63, ${particle.life * 0.9})`
        context.beginPath()
        context.arc(particle.x, particle.y, particle.size * particle.life, 0, Math.PI * 2)
        context.fill()
      }

      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index]
        ripple.radius += 4.4
        ripple.life *= 0.91
        if (ripple.life < 0.04) {
          ripples.splice(index, 1)
          continue
        }
        context.strokeStyle = `rgba(214, 255, 63, ${ripple.life * 0.72})`
        context.lineWidth = Math.max(0.5, ripple.life * 2)
        context.beginPath()
        context.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2)
        context.stroke()
      }

      const scale = cursor.classList.contains('is-hovering') ? 1.28 : 1
      core.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) scale(${scale})`
      frame = requestAnimationFrame(render)
    }

    const visibility = () => {
      visible = document.visibilityState === 'visible'
      cancelAnimationFrame(frame)
      if (visible) frame = requestAnimationFrame(render)
    }

    const leave = () => cursor.classList.add('is-hidden')
    const enter = () => cursor.classList.remove('is-hidden')

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', click, { passive: true })
    window.addEventListener('pointerleave', leave, { passive: true })
    window.addEventListener('pointerenter', enter, { passive: true })
    document.addEventListener('visibilitychange', visibility)
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', click)
      window.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerenter', enter)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [active, reducedMotion])

  if (!active || reducedMotion) return null

  return (
    <div ref={cursorRef} className="electric-ink-cursor" aria-hidden="true">
      <canvas ref={canvasRef} className="electric-ink-cursor__trail" />
      <span ref={coreRef} className="electric-ink-cursor__core" />
    </div>
  )
}
