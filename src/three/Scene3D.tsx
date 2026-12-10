import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Hero WebGL scene — a rotating "core" of orbiting rings + particle field.
 * Lightweight by design (few meshes, capped DPR, adaptive particle count,
 * lazy-loaded chunk) so it stays smooth on mobile.
 */

function makeDotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.85)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

function ParticleField({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null)
  const texture = useMemo(makeDotTexture, [])

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // Shell well away from the camera so no point looms huge in frame
      const r = 3.6 + Math.random() * 4.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7
      arr[i * 3 + 2] = r * Math.cos(phi) - 2.6
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!points.current) return
    points.current.rotation.y += delta * 0.03
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.05
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        map={texture}
        color="#9a9a9a"
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Core() {
  const group = useRef<THREE.Group>(null)
  const wire = useRef<THREE.Mesh>(null)
  const ringA = useRef<THREE.Group>(null)
  const ringB = useRef<THREE.Group>(null)
  const viewport = useThree((s) => s.viewport)
  const narrow = viewport.width < 9

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.4, 2.5, delta)
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.28, 2.5, delta)
      group.current.position.y = (narrow ? 1.35 : 0) + Math.sin(t * 0.6) * 0.08
    }
    if (wire.current) {
      wire.current.rotation.y += delta * 0.22
      wire.current.rotation.x += delta * 0.13
    }
    if (ringA.current) {
      ringA.current.rotation.z += delta * 0.55
      ringA.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.15
    }
    if (ringB.current) {
      ringB.current.rotation.z -= delta * 0.38
      ringB.current.rotation.x = Math.PI / 1.8 + Math.cos(t * 0.3) * 0.15
    }
  })

  return (
    <group
      ref={group}
      position={[narrow ? 0 : 2.3, narrow ? 1.35 : 0, narrow ? -1.6 : 0]}
      scale={narrow ? 0.62 : 1}
    >
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial color="#151310" roughness={0.35} metalness={0.85} flatShading />
        </mesh>
        <mesh ref={wire}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshBasicMaterial color="#9a9a9a" wireframe transparent opacity={0.32} />
        </mesh>
        <group ref={ringA}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.15, 0.012, 8, 120]} />
            <meshBasicMaterial color="#9a9a9a" transparent opacity={0.55} />
          </mesh>
          <mesh position={[2.15, 0, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshBasicMaterial color="#e8e8e8" />
          </mesh>
        </group>
        <group ref={ringB}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.55, 0.01, 8, 120]} />
            <meshBasicMaterial color="#666666" transparent opacity={0.4} />
          </mesh>
          <mesh position={[-2.55, 0, 0]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#e8e8e8" />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

export default function Scene3D() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  return (
    <Canvas
      dpr={[1, isMobile ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={12} color="#9a9a9a" />
      <Core />
      <ParticleField count={isMobile ? 700 : 1700} />
    </Canvas>
  )
}
