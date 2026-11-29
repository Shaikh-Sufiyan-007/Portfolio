import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

function MainObject({ reducedMotion }) {
  const group = useRef(null)
  const inner = useRef(null)

  useFrame(({ clock, pointer, camera }) => {
    const time = clock.getElapsedTime()
    const movement = reducedMotion ? 0 : 1
    if (group.current) {
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.22 + time * 0.035 * movement, 0.04)
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.26 + time * 0.06 * movement, 0.04)
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, pointer.x * 0.28, 0.035)
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, pointer.y * 0.16, 0.035)
    }
    if (inner.current) inner.current.rotation.z = time * 0.08 * movement
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.14, 0.025)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.1 + 0.2, 0.025)
    camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={group}>
      <mesh castShadow>
        <torusKnotGeometry args={[1.06, 0.22, 160, 28, 2, 3]} />
        <meshStandardMaterial color="#d8bc83" metalness={0.92} roughness={0.18} envMapIntensity={1.4} />
      </mesh>
      <mesh ref={inner} scale={0.82} rotation={[0.3, 0.4, 0.1]}>
        <icosahedronGeometry args={[1.28, 2]} />
        <meshBasicMaterial color="#f0e9dc" wireframe transparent opacity={0.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.65, 0.008, 12, 160]} />
        <meshBasicMaterial color="#c68b43" transparent opacity={0.55} />
      </mesh>
    </group>
  )
}

function ParticleField({ count, reducedMotion }) {
  const ref = useRef(null)
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const radius = 2.8 + Math.random() * 2.6
      const angle = Math.random() * Math.PI * 2
      data[index * 3] = Math.cos(angle) * radius
      data[index * 3 + 1] = (Math.random() - 0.5) * 4.2
      data[index * 3 + 2] = Math.sin(angle) * radius - 1
    }
    return data
  }, [count])

  useFrame(({ clock }) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y = clock.getElapsedTime() * 0.015
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#c68b43" size={0.018} sizeAttenuation transparent opacity={0.42} depthWrite={false} />
    </points>
  )
}

function OrbitLines() {
  return (
    <group rotation={[0.25, -0.2, 0.1]}>
      {[2.1, 2.55, 3].map((radius, index) => (
        <mesh key={radius} rotation={[index * 0.55, index * 0.32, index * 0.2]}>
          <torusGeometry args={[radius, 0.006, 8, 128]} />
          <meshBasicMaterial color={index === 1 ? '#d8bc83' : '#92744c'} transparent opacity={0.24 - index * 0.035} />
        </mesh>
      ))}
    </group>
  )
}

export function Scene({ reducedMotion, quality, particleCount }) {
  return (
    <>
      <color attach="background" args={['#080807']} />
      <fog attach="fog" args={['#080807', 5, 11]} />
      <ambientLight intensity={quality === 'full' ? 0.4 : 0.3} color="#f0e9dc" />
      <pointLight position={[3, 2, 4]} intensity={4.2} distance={8} color="#d8bc83" />
      <pointLight position={[-4, -2, 1]} intensity={2.2} distance={7} color="#c68b43" />
      <spotLight position={[0, 4, 2]} angle={0.38} penumbra={1} intensity={5} color="#fff1d3" />
      <MainObject reducedMotion={reducedMotion} />
      <OrbitLines />
      <ParticleField count={quality === 'full' ? particleCount : Math.round(particleCount * 0.6)} reducedMotion={reducedMotion} />
    </>
  )
}
