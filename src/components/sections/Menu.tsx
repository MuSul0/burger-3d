'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'

const Scene = dynamic(() => import('../3d/Scene'), { ssr: false })

const menuItems = [
  {
    id: 1,
    name: 'Classic Smash',
    description: 'Double beef patty, american cheese, pickles, onions, special sauce',
    price: 12.99,
    category: 'signature',
    spicy: false,
    popular: true,
  },
  {
    id: 2,
    name: 'Bacon Inferno',
    description: 'Crispy bacon, jalapeños, pepper jack cheese, chipotle mayo',
    price: 14.99,
    category: 'signature',
    spicy: true,
    popular: true,
  },
  {
    id: 3,
    name: 'Mushroom Swiss',
    description: 'Sautéed mushrooms, swiss cheese, garlic aioli, caramelized onions',
    price: 13.99,
    category: 'signature',
    spicy: false,
    popular: false,
  },
  {
    id: 4,
    name: 'BBQ Ranch',
    description: 'Smoky BBQ sauce, crispy onion rings, ranch, cheddar cheese',
    price: 13.99,
    category: 'classic',
    spicy: false,
    popular: true,
  },
  {
    id: 5,
    name: 'Veggie Delight',
    description: 'Plant-based patty, avocado, sprouts, tomato, vegan mayo',
    price: 14.99,
    category: 'veggie',
    spicy: false,
    popular: false,
  },
  {
    id: 6,
    name: 'Truffle Royale',
    description: 'Truffle aioli, brie cheese, arugula, caramelized onions',
    price: 18.99,
    category: 'premium',
    spicy: false,
    popular: true,
  },
]

const categories = [
  { id: 'all', name: 'All Burgers' },
  { id: 'signature', name: 'Signature' },
  { id: 'classic', name: 'Classic' },
  { id: 'premium', name: 'Premium' },
  { id: 'veggie', name: 'Veggie' },
]

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedBurger, setSelectedBurger] = useState<number | null>(null)

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <section id="menu" className="relative py-24 bg-gradient-to-b from-zinc-900 to-black overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-orange-500 font-medium">OUR MENU</span>
          <h2 className="text-5xl md:text-6xl font-black text-white mt-2">
            Choose Your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500"> Favorite</span>
          </h2>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-gradient-to-br from-zinc-800/50 to-zinc-900/50 rounded-3xl overflow-hidden border border-white/10 hover:border-orange-500/50 transition-all"
                onMouseEnter={() => setSelectedBurger(item.id)}
                onMouseLeave={() => setSelectedBurger(null)}
              >
                {/* 3D Preview on hover */}
                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20" />
                  <Scene burgerScale={1} showControls={false} />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    {item.popular && (
                      <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                        POPULAR
                      </span>
                    )}
                    {item.spicy && (
                      <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                        🌶️ SPICY
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-2xl font-black text-orange-500">
                      ${item.price}
                    </span>
                  </div>
                  <p className="text-white/60 text-sm mb-4">
                    {item.description}
                  </p>
                  <motion.button
                    className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
