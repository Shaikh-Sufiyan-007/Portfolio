import { useEffect, useState } from 'react'

function getCapability() {
  const cores = navigator.hardwareConcurrency || 4
  const memory = navigator.deviceMemory || 4
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const smallViewport = window.innerWidth < 760
  const low = cores <= 4 || memory <= 4 || coarse || smallViewport
  return {
    quality: low ? 'lite' : 'full',
    particleCount: low ? 220 : 520,
    pixelRatio: low ? 1 : Math.min(window.devicePixelRatio || 1, 1.6),
    isTouch: coarse,
  }
}

export function useDeviceCapability() {
  const [capability, setCapability] = useState(() => ({ quality: 'full', particleCount: 520, pixelRatio: 1, isTouch: false }))

  useEffect(() => {
    const update = () => setCapability(getCapability())
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return capability
}
