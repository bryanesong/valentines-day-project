"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { FaHeart } from "react-icons/fa"
import Image from "next/image"
import Link from "next/link"

const yearProjects = [
  {
    year: 2025,
    title: "Memory Map Scavenger Hunt",
    description: "An interactive map journey through our favorite memories from 2024-2025",
    emoji: "🗺️",
    gradient: "from-pink-400 to-red-400",
    href: "/2025",
  },
  {
    year: 2026,
    title: "Memory World Adventure",
    description: "A 2D exploration game to discover our memories from 2025-2026",
    emoji: "🎮",
    gradient: "from-purple-400 to-pink-400",
    href: "/2026",
  },
]

export default function Home() {
  const [hoveredYear, setHoveredYear] = useState<number | null>(null)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-red-50 to-pink-100 relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/40"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: -50,
              rotate: Math.random() * 360,
              scale: 0.5 + Math.random() * 1,
            }}
            animate={{
              y: typeof window !== 'undefined' ? window.innerHeight + 100 : 1000,
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          >
            <FaHeart size={20 + Math.random() * 30} />
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-pink-200 flex items-center justify-center shadow-lg"
        >
          <Image
            src="/images/valentines/cat-oiiaoiia-cat.gif"
            alt="Valentine's Cat"
            width={128}
            height={128}
            className="object-cover w-full h-full"
            priority
          />
        </motion.div>

        <h1 className="text-5xl font-bold mb-4 text-red-600 drop-shadow-sm">
          Our Valentine's Journey
        </h1>
        <p className="text-xl text-gray-600 max-w-md mx-auto">
          A collection of our memories and adventures together 💕
        </p>
      </motion.div>

      {/* Year Selection Cards */}
      <div className="flex flex-wrap justify-center gap-8 z-10 px-4 max-w-4xl">
        {yearProjects.map((project, index) => (
          <Link href={project.href} key={project.year}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.98 }}
              onHoverStart={() => setHoveredYear(project.year)}
              onHoverEnd={() => setHoveredYear(null)}
              className={`relative bg-white rounded-3xl p-8 shadow-xl cursor-pointer w-80 overflow-hidden transition-shadow duration-300 ${
                hoveredYear === project.year ? "shadow-2xl" : ""
              }`}
            >
              {/* Gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-300 ${
                  hoveredYear === project.year ? "opacity-10" : ""
                }`}
              />

              {/* Content */}
              <div className="relative z-10">
                <div className="text-6xl mb-4">{project.emoji}</div>
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className={`text-3xl font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                    {project.year}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {project.title}
                </h2>
                <p className="text-gray-500 text-sm">
                  {project.description}
                </p>

                {/* Arrow indicator */}
                <motion.div
                  className="mt-4 flex items-center justify-center text-pink-500"
                  animate={{ x: hoveredYear === project.year ? 5 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-sm font-medium">Explore</span>
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </motion.div>
              </div>

              {/* Decorative hearts */}
              <motion.div
                className="absolute -top-2 -right-2 text-pink-200"
                animate={{ rotate: hoveredYear === project.year ? 15 : 0 }}
              >
                <FaHeart size={40} />
              </motion.div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Footer decoration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 text-center text-gray-400 text-sm"
      >
        Made with <FaHeart className="inline text-red-400" /> for you
      </motion.div>
    </main>
  )
}
