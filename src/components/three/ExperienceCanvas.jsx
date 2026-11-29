import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'
import { useDeviceCapability } from '../../hooks/useDeviceCapability.js'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'
import { useWebGLSupport } from '../../hooks/useWebGLSupport.js'
import { Scene } from './Scene.jsx'
import { WebGLFallback } from './WebGLFallback.jsx'

export function ExperienceCanvas() {
  const [ready, setReady] = useState(false)
  const supported = useWebGLSupport()
  const reducedMotion = useReducedMotion()
  const capability = useDeviceCapability()

  useEffect(() => {
    const target = document.getElementById('world')
    if (!target) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true)
        observer.disconnect()
      }
    }, { rootMargin: '420px 0px' })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="experience-canvas" aria-hidden="true">
      {!ready && <div className="scene-skeleton"><span>Preparing the atmosphere</span></div>}
      {ready && !supported && <WebGLFallback />}
      {ready && supported && (
        <Canvas
          camera={{ position: [0, 0.2, 6.2], fov: 38 }}
          dpr={[1, capability.pixelRatio]}
          gl={{ antialias: capability.quality === 'full', alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => gl.setClearColor('#080807', 0)}
        >
          <Scene reducedMotion={reducedMotion} quality={capability.quality} particleCount={capability.particleCount} />
          <Preload all />
        </Canvas>
      )}
    </div>
  )
}
