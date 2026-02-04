"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { FaHeart, FaArrowLeft, FaGamepad } from "react-icons/fa"
import Image from "next/image"
import Link from "next/link"
import MemoryGame from "./components/MemoryGame"

export default function Valentine2026() {
  const [gameStarted, setGameStarted] = useState(false)

  if (!gameStarted) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-purple-100 relative overflow-hidden">
        {/* Back button */}
        <Link href="/" className="absolute top-4 left-4 z-50">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md text-gray-600 hover:text-purple-500 transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Home</span>
          </motion.div>
        </Link>

        {/* Floating decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-purple-200/30"
              initial={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
                scale: 0.5 + Math.random() * 0.5,
              }}
              animate={{
                y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
                rotate: [0, 360],
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              <FaHeart size={20 + Math.random() * 20} />
            </motion.div>
          ))}
        </div>

        {/* Main content */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 px-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden bg-purple-200 flex items-center justify-center shadow-xl"
          >
            <Image
              src="/images/valentines/cat-oiiaoiia-cat.gif"
              alt="Valentine's Cat"
              width={192}
              height={192}
              className="object-cover w-full h-full"
              priority
            />
          </motion.div>

          <div className="inline-block bg-purple-500/20 backdrop-blur-sm px-4 py-1 rounded-full mb-4">
            <span className="text-purple-600 font-semibold">2026 Edition</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Memory World Adventure
          </h1>

          <p className="text-xl text-gray-600 max-w-lg mx-auto mb-8">
            Explore our memories from this year in a fun 2D adventure game!
            Navigate through different zones and discover all our special moments.
          </p>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto mb-8 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center justify-center gap-2">
              <FaGamepad className="text-purple-500" />
              How to Play
            </h3>
            <ul className="text-left text-gray-600 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-purple-500">→</span>
                <span>Use <strong>Arrow Keys</strong> or <strong>WASD</strong> to move your character</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">→</span>
                <span>Walk into <strong>memory orbs</strong> to discover our memories</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500">→</span>
                <span>Find all the memories to unlock the surprise!</span>
              </li>
            </ul>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setGameStarted(true)}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full text-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Start Adventure <FaHeart className="inline ml-2" />
          </motion.button>
        </motion.div>
      </main>
    )
  }

  return <MemoryGame onBack={() => setGameStarted(false)} />
}
