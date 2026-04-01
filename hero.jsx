import { useRef, useState, Suspense } from 'react'
import { useFrame, useGLTF } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

export default function Hero() {
  const [hovered, setHovered] = useState(false)
  const modelRef = useRef()
  const { scene } = useGLTF('/models/portfolio.glb') // Download a 3D model

  useFrame((state, delta) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += delta * 0.1
      modelRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2
    }
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Floating Particles */}
      <Particles />
      
      {/* Main 3D Model */}
      <group 
        ref={modelRef}
        scale={1.5}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <primitive object={scene} />
        <pointLight position={[10, 10, 10]} intensity={1} />
      </group>

      {/* Post Processing */}
      <EffectComposer>
        <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} height={300} />
      </EffectComposer>

      {/* Content Overlay */}
      <HeroContent hovered={hovered} />
    </group>
  )
}

function Particles() {
  const points = useRef()
  const count = 1000

  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 20
    positions[i + 1] = (Math.random() - 0.5) * 20
    positions[i + 2] = (Math.random() - 0.5) * 20
  }

  useFrame((state) => {
    points.current.rotation.y += 0.001
    const positions = points.current.geometry.attributes.position.array
    for (let i = 0; i < count * 3; i += 3) {
      positions[i + 1] -= 0.02
      if (positions[i + 1] < -10) positions[i + 1] = 10
    }
    points.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#3b82f6"
        size={0.05}
        transparent
        opacity={0.6}
      />
    </points>
  )
}

function HeroContent({ hovered }) {
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 1, -3]}>
        <planeGeometry args={[4, 2.5]} />
        <meshBasicMaterial 
          transparent 
          opacity={0.9}
          color="#ffffff"
          side={THREE.DoubleSide}
        />
        <htmlContent />
      </mesh>
    </group>
  )
}