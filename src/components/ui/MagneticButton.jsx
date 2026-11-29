import { useRef } from 'react'

export function MagneticButton({ children, href, variant = 'primary', reducedMotion = false, onClick, type = 'button', ...props }) {
  const ref = useRef(null)

  const handleMove = (event) => {
    if (reducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.12
    const y = (event.clientY - rect.top - rect.height / 2) * 0.12
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }
  const reset = () => { if (ref.current) ref.current.style.transform = '' }
  const className = `magnetic-button magnetic-button--${variant}`

  if (href) {
    return <a ref={ref} className={className} href={href} onPointerMove={handleMove} onPointerLeave={reset} {...props}>{children}</a>
  }
  return <button ref={ref} className={className} type={type} onPointerMove={handleMove} onPointerLeave={reset} onClick={onClick} {...props}>{children}</button>
}
