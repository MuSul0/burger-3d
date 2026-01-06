'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { 
  OrbitControls, 
  Environment, 
  ContactShadows,
  PerspectiveCamera,
  Sparkles
} from '@react-three/drei'
import Burger3D from './Burger3D'

function Lights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <spotLight 
        position={[10, 10, 10]} 
        angle={0.3} 
        penumbra={1} 
        intensity={1}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <spotLight 
        position={[-10, 10, -10]} 
        angle={0.3} 
        penumbra={1} 
        intensity={0.5}
        color="#FFA726"
      />
      <pointLight position={[0, -5, 0]} intensity={0.3} color="#FF5722" />
    </>
  )
}

function FloatingParticles() {
  return (
    <Sparkles 
      count={50}
      scale={[10, 10, 10]}
      size={3}
      speed={0.3}
      opacity={0.5}
      color="#FFC107"
    />
  )
}

interface SceneProps {
  burgerScale?: number
  showControls?: boolean
  exploded?: boolean
  className?: string
}

export default function Scene({ 
  burgerScale = 1.5, 
  showControls = true,
  exploded = false,
  className = ""
}: SceneProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 2, 6]} fov={45} />
        
        <color attach="background" args={['transparent']} />
        
        <Suspense fallback={null}>
          <Lights />
          <FloatingParticles />
          
          <Burger3D scale={burgerScale} exploded={exploded} />
          
          <ContactShadows 
            position={[0, -1.5, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
          />
          
          <Environment preset="city" />
        </Suspense>
        
        {showControls && (
          <OrbitControls 
            makeDefault
            enablePan={false}
            enableZoom={true}
            minDistance={3}
            maxDistance={12}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
            autoRotate
            autoRotateSpeed={0.5}
          />
        )}
      </Canvas>
    </div>
  )
}
