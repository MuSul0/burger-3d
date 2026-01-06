'use client'

import { motion } from 'framer-motion'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, Environment, Text3D, Center } from '@react-three/drei'

function FloatingEmoji() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} intensity={1} />
      <Environment preset="city" />
      <Suspense fallback={null}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <mesh scale={2}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#FFA726" metalness={0.3} roughness={0.4} />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.35, 0.3, 0.85]} scale={0.2}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshBasicMaterial color="black" />
          </mesh>
          <mesh position={[0.35, 0.3, 0.85]} scale={0.2}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshBasicMaterial color="black" />
          </mesh>
          {/* Smile */}
          <mesh position={[0, -0.2, 0.9]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.4, 0.08, 8, 16, Math.PI]} />
            <meshBasicMaterial color="black" />
          </mesh>
        </Float>
      </Suspense>
    </Canvas>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-gradient-to-b from-black to-zinc-900 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Element */}
          <motion.div 
            className="h-[400px] order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <FloatingEmoji />
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-orange-500 font-medium">GET IN TOUCH</span>
            <h2 className="text-5xl md:text-6xl font-black text-white mt-2 mb-8">
              Let&apos;s
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500"> Talk</span>
            </h2>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/60 mb-2 text-sm">Name</label>
                  <input 
                    type="text"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-white/60 mb-2 text-sm">Email</label>
                  <input 
                    type="email"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-white/60 mb-2 text-sm">Subject</label>
                <input 
                  type="text"
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="How can we help?"
                />
              </div>
              
              <div>
                <label className="block text-white/60 mb-2 text-sm">Message</label>
                <textarea 
                  rows={5}
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                  placeholder="Tell us more..."
                />
              </div>

              <motion.button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl text-white font-bold text-lg shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>

            {/* Contact Info */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                { label: 'Address', value: '123 Burger Street, NYC' },
                { label: 'Phone', value: '+1 (555) 123-4567' },
                { label: 'Hours', value: '11AM - 11PM Daily' },
              ].map((item) => (
                <div key={item.label} className="text-center md:text-left">
                  <div className="text-orange-500 text-sm font-medium">{item.label}</div>
                  <div className="text-white mt-1">{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
