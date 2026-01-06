'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function Tomato({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime + position[0]) * 0.3
      ref.current.rotation.z = Math.cos(state.clock.elapsedTime + position[2]) * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <group ref={ref} position={position}>
        <mesh castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.15, 32]} />
          <meshStandardMaterial color="#E53935" roughness={0.3} />
        </mesh>
        {/* Seeds */}
        {[...Array(6)].map((_, i) => (
          <mesh key={i} position={[Math.cos(i) * 0.25, 0.08, Math.sin(i) * 0.25]} scale={0.05}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial color="#FFEB3B" />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

function Lettuce({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.5
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.2
    }
  })

  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={1.5}>
      <mesh ref={ref} position={position} castShadow>
        <torusGeometry args={[0.4, 0.1, 8, 32]} />
        <meshStandardMaterial color="#4CAF50" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
    </Float>
  )
}

function Cheese({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.2
      ref.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.5) * 0.15
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} position={position} rotation={[0.2, 0.3, 0.1]} castShadow>
        <boxGeometry args={[0.8, 0.06, 0.8]} />
        <meshStandardMaterial color="#FFC107" roughness={0.2} metalness={0.1} />
      </mesh>
    </Float>
  )
}

function Patty({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={ref} position={position} castShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.18, 32]} />
        <meshStandardMaterial color="#5D4037" roughness={0.8} />
      </mesh>
    </Float>
  )
}

function Onion({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.PI / 2 + Math.sin(state.clock.elapsedTime) * 0.3
    }
  })

  return (
    <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.2}>
      <mesh ref={ref} position={position} castShadow>
        <torusGeometry args={[0.25, 0.05, 8, 32]} />
        <meshStandardMaterial color="#E8E0F0" roughness={0.4} />
      </mesh>
    </Float>
  )
}

export default function FlyingIngredients() {
  return (
    <group>
      {/* Tomatoes */}
      <Tomato position={[-4, 2, -2]} />
      <Tomato position={[5, 1, 1]} />
      <Tomato position={[3, 3, -3]} />
      
      {/* Lettuce */}
      <Lettuce position={[-3, 0, 2]} />
      <Lettuce position={[4, 2.5, -1]} />
      <Lettuce position={[-5, 1.5, -2]} />
      
      {/* Cheese */}
      <Cheese position={[2, 1, 3]} />
      <Cheese position={[-4, 3, 1]} />
      
      {/* Patties */}
      <Patty position={[-2, 2.5, -3]} />
      <Patty position={[5, 0.5, 2]} />
      
      {/* Onions */}
      <Onion position={[3, 2, 2]} />
      <Onion position={[-3, 1, -1]} />
      <Onion position={[1, 3, -2]} />
    </group>
  )
}
