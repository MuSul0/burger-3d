'use client'

import { motion } from 'framer-motion'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'
import * as THREE from 'three'

function FeatureIcon3D({ type }: { type: 'fresh' | 'fire' | 'clock' | 'heart' }) {
  const colors = {
    fresh: '#4CAF50',
    fire: '#FF5722',
    clock: '#2196F3',
    heart: '#E91E63',
  }

  return (
    <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <spotLight position={[5, 5, 5]} intensity={1} />
      <Environment preset="city" />
      <Suspense fallback={null}>
        <Float speed={4} rotationIntensity={1} floatIntensity={2}>
          {type === 'fresh' && (
            <mesh>
              <icosahedronGeometry args={[0.8, 1]} />
              <meshStandardMaterial color={colors.fresh} metalness={0.3} roughness={0.4} />
            </mesh>
          )}
          {type === 'fire' && (
            <mesh>
              <coneGeometry args={[0.6, 1.2, 8]} />
              <meshStandardMaterial color={colors.fire} metalness={0.2} roughness={0.3} />
            </mesh>
          )}
          {type === 'clock' && (
            <mesh>
              <torusGeometry args={[0.6, 0.2, 16, 32]} />
              <meshStandardMaterial color={colors.clock} metalness={0.4} roughness={0.2} />
            </mesh>
          )}
          {type === 'heart' && (
            <mesh>
              <sphereGeometry args={[0.7, 32, 32]} />
              <meshStandardMaterial color={colors.heart} metalness={0.3} roughness={0.4} />
            </mesh>
          )}
        </Float>
      </Suspense>
    </Canvas>
  )
}

const features = [
  {
    icon: 'fresh' as const,
    title: 'Fresh Ingredients',
    description: 'We source our ingredients daily from local farms. No frozen patties, ever.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: 'fire' as const,
    title: 'Flame Grilled',
    description: 'Every burger is flame-grilled to perfection, giving it that authentic smoky taste.',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: 'clock' as const,
    title: 'Fast Delivery',
    description: 'Hot and fresh to your door in 30 minutes or less. Guaranteed.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: 'heart' as const,
    title: 'Made with Love',
    description: 'Every burger is handcrafted by our passionate chefs who love what they do.',
    color: 'from-pink-500 to-rose-500',
  },
]

export default function Features() {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-orange-500 font-medium">WHY CHOOSE US</span>
          <h2 className="text-5xl md:text-6xl font-black text-white mt-2">
            The
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500"> Difference</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-gradient-to-br from-zinc-800/50 to-zinc-900/50 rounded-3xl p-8 border border-white/10 hover:border-orange-500/50 transition-all h-full">
                {/* 3D Icon */}
                <div className="h-32 mb-6">
                  <FeatureIcon3D type={feature.icon} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-white/60">
                  {feature.description}
                </p>

                {/* Gradient line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-b-3xl`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
