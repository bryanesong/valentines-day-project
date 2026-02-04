"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Confetti from "react-confetti"
import { FaHeart, FaArrowLeft, FaGamepad } from "react-icons/fa"
import Image from "next/image"
import Link from "next/link"

export default function Final2026() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight })
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-purple-100 via-pink-100 to-purple-100 relative overflow-hidden">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={true}
          numberOfPieces={200}
          colors={["#9B59B6", "#E91E63", "#FF6B9D", "#F06292", "#BA68C8"]}
        />
      )}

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

      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-purple-200/40"
            initial={{
              x: `${Math.random() * 100}%`,
              y: "110%",
              scale: 0.5 + Math.random() * 1,
            }}
            animate={{
              y: "-10%",
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 8 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          >
            <FaHeart size={20 + Math.random() * 40} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full text-center relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden bg-purple-200 shadow-lg"
        >
          <Image
            src="/images/valentines/cat-oiiaoiia-cat.gif"
            alt="Celebration Cat"
            width={96}
            height={96}
            className="object-cover w-full h-full"
          />
        </motion.div>

        <div className="inline-flex items-center gap-2 bg-purple-100 px-4 py-1 rounded-full mb-4">
          <FaGamepad className="text-purple-500" />
          <span className="text-purple-600 font-semibold">2026 Edition</span>
        </div>

        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Happy Valentine's Day!
        </h2>

        <div className="relative w-full h-64 mb-6 rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/images/valentines/rat-chef.jpg"
            alt="Final Surprise"
            fill
            className="object-contain bg-purple-50"
          />
        </div>

        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
          You completed the Memory World Adventure! 🎮
          <br /><br />
          Another year of amazing memories together. I love making new adventures with you, whether they're in games or in real life!
          <br /><br />
          Here's to many more! 💕
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          onClick={() => setShowConfetti(true)}
        >
          Celebrate! <FaHeart className="inline-block ml-2" />
        </motion.button>

        {showConfetti && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-purple-500 font-semibold"
          >
            I love you! 💜
          </motion.p>
        )}
      </motion.div>
    </main>
  )
}
