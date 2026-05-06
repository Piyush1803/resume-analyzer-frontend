import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useMemo, Suspense } from 'react'
import * as THREE from 'three'

function Particles({ count = 2000 }) {
  const mesh = useRef()
  const { viewport } = useThree()

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const colorOptions = [
      new THREE.Color('#a78bfa'), // violet
      new THREE.Color('#38bdf8'), // cyan
      new THREE.Color('#34d399'), // emerald
      new THREE.Color('#818cf8'), // indigo
    ]

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 25
      positions[i * 3 + 1] = (Math.random() - 0.5) * 25
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15

      const c = colorOptions[Math.floor(Math.random() * colorOptions.length)]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    return [positions, colors]
  }, [count])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    mesh.current.rotation.x = Math.sin(t * 0.05) * 0.1
    mesh.current.rotation.y = t * 0.03
    // Gentle breathing
    mesh.current.scale.setScalar(1 + Math.sin(t * 0.4) * 0.02)
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function FloatingOrb({ position, color, size = 0.4, speed = 1 }) {
  const mesh = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed
    mesh.current.position.y = position[1] + Math.sin(t) * 0.5
    mesh.current.position.x = position[0] + Math.cos(t * 0.7) * 0.3
    mesh.current.rotation.x = t * 0.3
    mesh.current.rotation.y = t * 0.5
  })

  return (
    <mesh ref={mesh} position={position}>
      <icosahedronGeometry args={[size, 1]} />
      <meshPhongMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        wireframe
        transparent
        opacity={0.35}
      />
    </mesh>
  )
}

function ConnectionLines() {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.05
    meshRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.1) * 0.1
  })

  const geometry = useMemo(() => {
    const geo = new THREE.TorusGeometry(5, 0.005, 4, 80)
    return geo
  }, [])

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshBasicMaterial color="#a78bfa" transparent opacity={0.12} />
    </mesh>
  )
}

export default function ParticleField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ position: 'absolute', inset: 0 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#a78bfa" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#38bdf8" />

      <Suspense fallback={null}>
        <Particles count={2500} />

        <FloatingOrb position={[-3, 1.5, -2]} color="#a78bfa" size={0.5} speed={0.6} />
        <FloatingOrb position={[3.5, -1, -1]} color="#38bdf8" size={0.35} speed={0.9} />
        <FloatingOrb position={[1, 2.5, -3]} color="#34d399" size={0.28} speed={1.2} />
        <FloatingOrb position={[-2, -2, -1]} color="#818cf8" size={0.4} speed={0.75} />

        <ConnectionLines />
      </Suspense>
    </Canvas>
  )
}
