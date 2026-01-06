'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface BurgerLayerProps {
  position: [number, number, number]
  color: string
  scale?: [number, number, number]
  type: 'bun-top' | 'bun-bottom' | 'patty' | 'lettuce' | 'tomato' | 'cheese' | 'onion'
}

function BurgerLayer({ position, color, scale = [1, 1, 1], type }: BurgerLayerProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  const geometry = useMemo(() => {
    switch (type) {
      case 'bun-top':
        return new THREE.SphereGeometry(1.2, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2)
      case 'bun-bottom':
        return new THREE.CylinderGeometry(1.2, 1.1, 0.3, 32)
      case 'patty':
        return new THREE.CylinderGeometry(1.1, 1.1, 0.25, 32)
      case 'lettuce':
        return new THREE.TorusGeometry(0.9, 0.15, 8, 32)
      case 'tomato':
        return new THREE.CylinderGeometry(1.0, 1.0, 0.1, 32)
      case 'cheese':
        return new THREE.BoxGeometry(1.8, 0.08, 1.8)
      case 'onion':
        return new THREE.TorusGeometry(0.6, 0.08, 8, 32)
      default:
        return new THREE.CylinderGeometry(1, 1, 0.2, 32)
    }
  }, [type])

  return (
    <mesh ref={meshRef} position={position} scale={scale} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial 
        color={color} 
        roughness={type === 'cheese' ? 0.2 : 0.6}
        metalness={type === 'cheese' ? 0.1 : 0}
      />
    </mesh>
  )
}

interface Burger3DProps {
  scale?: number
  autoRotate?: boolean
  exploded?: boolean
}

export default function Burger3D({ scale = 1, autoRotate = true, exploded = false }: Burger3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame((state, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.3
    }
  })

  const explosionOffset = exploded ? 0.5 : 0

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={0.5}
      floatingRange={[-0.1, 0.1]}
    >
      <group ref={groupRef} scale={scale}>
        {/* Sesame seeds on top bun */}
        <group position={[0, 1.1 + explosionOffset * 6, 0]}>
          <BurgerLayer 
            position={[0, 0, 0]} 
            color="#D4A056" 
            type="bun-top"
          />
          {/* Sesame seeds */}
          {[...Array(12)].map((_, i) => (
            <mesh 
              key={i} 
              position={[
                Math.cos(i * 0.5) * 0.6 + Math.random() * 0.3,
                0.4 + Math.random() * 0.2,
                Math.sin(i * 0.5) * 0.6 + Math.random() * 0.3
              ]}
              scale={[0.08, 0.04, 0.04]}
            >
              <sphereGeometry args={[1, 8, 8]} />
              <meshStandardMaterial color="#F5E6C8" />
            </mesh>
          ))}
        </group>

        {/* Lettuce */}
        <group position={[0, 0.7 + explosionOffset * 5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <BurgerLayer position={[0, 0, 0]} color="#4CAF50" type="lettuce" />
          <BurgerLayer position={[0.2, 0.05, 0]} color="#66BB6A" type="lettuce" scale={[0.9, 0.9, 0.9]} />
        </group>

        {/* Tomato */}
        <BurgerLayer 
          position={[0, 0.5 + explosionOffset * 4, 0]} 
          color="#E53935" 
          type="tomato"
        />

        {/* Cheese - melting effect */}
        <group position={[0, 0.35 + explosionOffset * 3, 0]} rotation={[0, 0.3, 0.05]}>
          <BurgerLayer position={[0, 0, 0]} color="#FFC107" type="cheese" />
        </group>

        {/* Patty */}
        <BurgerLayer 
          position={[0, 0.1 + explosionOffset * 2, 0]} 
          color="#5D4037" 
          type="patty"
        />

        {/* Onion rings */}
        <group position={[0, -0.1 + explosionOffset, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <BurgerLayer position={[0, 0, 0]} color="#E8E0F0" type="onion" />
          <BurgerLayer position={[0.3, 0.05, 0]} color="#E8E0F0" type="onion" scale={[0.8, 0.8, 0.8]} />
        </group>

        {/* Bottom bun */}
        <BurgerLayer 
          position={[0, -0.35, 0]} 
          color="#D4A056" 
          type="bun-bottom"
        />
      </group>
    </Float>
  )
}
