"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaHeart, FaArrowLeft, FaTimes } from "react-icons/fa"
import Image from "next/image"
import Link from "next/link"

// Game constants
const TILE_SIZE = 48
const PLAYER_SIZE = 40
const GAME_WIDTH = 800
const GAME_HEIGHT = 600

// Memory orb data - customize with your actual memories!
const memories = [
  {
    id: "1",
    x: 150,
    y: 120,
    title: "Memory 1",
    description: "Add your first memory description here! What made this moment special?",
    image: "/images/valentines/silly-photo.jpg",
    color: "#FF6B9D",
  },
  {
    id: "2",
    x: 600,
    y: 150,
    title: "Memory 2",
    description: "Add your second memory description here!",
    image: "/images/valentines/japan-shopping.jpg",
    color: "#9B59B6",
  },
  {
    id: "3",
    x: 350,
    y: 300,
    title: "Memory 3",
    description: "Add your third memory description here!",
    image: "/images/valentines/ryokan-photo.jpg",
    color: "#3498DB",
  },
  {
    id: "4",
    x: 100,
    y: 450,
    title: "Memory 4",
    description: "Add your fourth memory description here!",
    image: "/images/valentines/picnic.jpg",
    color: "#E74C3C",
  },
  {
    id: "5",
    x: 650,
    y: 400,
    title: "Memory 5",
    description: "Add your fifth memory description here!",
    image: "/images/valentines/park-photo.jpg",
    color: "#2ECC71",
  },
  {
    id: "6",
    x: 400,
    y: 500,
    title: "Memory 6",
    description: "Add your sixth memory description here!",
    image: "/images/valentines/christmas-heart.jpg",
    color: "#F39C12",
  },
]

// Decorative elements for the game world
const decorations = [
  { type: "tree", x: 50, y: 50 },
  { type: "tree", x: 720, y: 80 },
  { type: "flower", x: 200, y: 250 },
  { type: "flower", x: 550, y: 350 },
  { type: "tree", x: 680, y: 520 },
  { type: "flower", x: 80, y: 350 },
  { type: "tree", x: 300, y: 100 },
  { type: "flower", x: 500, y: 200 },
]

interface MemoryGameProps {
  onBack: () => void
}

export default function MemoryGame({ onBack }: MemoryGameProps) {
  const [playerPos, setPlayerPos] = useState({ x: GAME_WIDTH / 2, y: GAME_HEIGHT / 2 })
  const [playerDirection, setPlayerDirection] = useState<"left" | "right">("right")
  const [collectedMemories, setCollectedMemories] = useState<string[]>([])
  const [activeMemory, setActiveMemory] = useState<typeof memories[0] | null>(null)
  const [gameCompleted, setGameCompleted] = useState(false)
  const [isMoving, setIsMoving] = useState(false)
  const keysPressed = useRef<Set<string>>(new Set())
  const gameRef = useRef<HTMLDivElement>(null)

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
        e.preventDefault()
        keysPressed.current.add(key)
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      keysPressed.current.delete(key)
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [])

  // Game loop for movement
  useEffect(() => {
    if (activeMemory) return // Pause movement when viewing a memory

    const movePlayer = () => {
      const keys = keysPressed.current
      let dx = 0
      let dy = 0
      const speed = 5

      if (keys.has("w") || keys.has("arrowup")) dy -= speed
      if (keys.has("s") || keys.has("arrowdown")) dy += speed
      if (keys.has("a") || keys.has("arrowleft")) {
        dx -= speed
        setPlayerDirection("left")
      }
      if (keys.has("d") || keys.has("arrowright")) {
        dx += speed
        setPlayerDirection("right")
      }

      setIsMoving(dx !== 0 || dy !== 0)

      if (dx !== 0 || dy !== 0) {
        setPlayerPos((prev) => ({
          x: Math.max(PLAYER_SIZE / 2, Math.min(GAME_WIDTH - PLAYER_SIZE / 2, prev.x + dx)),
          y: Math.max(PLAYER_SIZE / 2, Math.min(GAME_HEIGHT - PLAYER_SIZE / 2, prev.y + dy)),
        }))
      }
    }

    const interval = setInterval(movePlayer, 1000 / 60)
    return () => clearInterval(interval)
  }, [activeMemory])

  // Check for memory collisions
  useEffect(() => {
    if (activeMemory) return

    for (const memory of memories) {
      if (collectedMemories.includes(memory.id)) continue

      const dist = Math.sqrt(
        Math.pow(playerPos.x - memory.x, 2) + Math.pow(playerPos.y - memory.y, 2)
      )

      if (dist < 40) {
        setActiveMemory(memory)
        setCollectedMemories((prev) => [...prev, memory.id])
        break
      }
    }
  }, [playerPos, collectedMemories, activeMemory])

  // Check for game completion
  useEffect(() => {
    if (collectedMemories.length === memories.length && !gameCompleted) {
      setGameCompleted(true)
    }
  }, [collectedMemories, gameCompleted])

  const closeMemory = () => {
    setActiveMemory(null)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 relative p-4">
      {/* Back button */}
      <button onClick={onBack} className="absolute top-4 left-4 z-50">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full shadow-md text-white hover:bg-white/30 transition-colors"
        >
          <FaArrowLeft />
          <span>Back</span>
        </motion.div>
      </button>

      {/* Progress indicator */}
      <div className="absolute top-4 right-4 z-50 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
        <span className="text-white font-semibold">
          Memories: {collectedMemories.length}/{memories.length}
        </span>
      </div>

      {/* Game title */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-white mb-4 text-center"
      >
        Memory World Adventure
        <span className="block text-sm font-normal text-purple-200 mt-1">
          Use Arrow Keys or WASD to move • Collect all the glowing memories!
        </span>
      </motion.h1>

      {/* Game container */}
      <motion.div
        ref={gameRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-purple-400/30"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
        tabIndex={0}
      >
        {/* Game background - grassy field */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 30% 20%, rgba(144, 238, 144, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 70% 80%, rgba(144, 238, 144, 0.2) 0%, transparent 50%),
              linear-gradient(180deg, #7CB342 0%, #558B2F 50%, #33691E 100%)
            `,
          }}
        />

        {/* Decorative path */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
          <path
            d="M 0 300 Q 200 250 400 300 Q 600 350 800 300"
            fill="none"
            stroke="#8D6E63"
            strokeWidth="40"
            strokeLinecap="round"
          />
          <path
            d="M 400 0 Q 350 150 400 300 Q 450 450 400 600"
            fill="none"
            stroke="#8D6E63"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>

        {/* Decorations */}
        {decorations.map((dec, i) => (
          <div
            key={i}
            className="absolute pointer-events-none"
            style={{ left: dec.x, top: dec.y }}
          >
            {dec.type === "tree" ? (
              <div className="text-4xl">🌳</div>
            ) : (
              <div className="text-2xl">🌸</div>
            )}
          </div>
        ))}

        {/* Memory orbs */}
        {memories.map((memory) => {
          const isCollected = collectedMemories.includes(memory.id)
          return (
            <motion.div
              key={memory.id}
              className="absolute"
              style={{
                left: memory.x - 20,
                top: memory.y - 20,
                width: 40,
                height: 40,
              }}
              initial={{ scale: 0 }}
              animate={{
                scale: isCollected ? 0 : 1,
                opacity: isCollected ? 0 : 1,
              }}
            >
              <motion.div
                className="w-full h-full rounded-full flex items-center justify-center"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${memory.color}, ${memory.color}88)`,
                  boxShadow: `0 0 20px ${memory.color}, 0 0 40px ${memory.color}66`,
                }}
                animate={{
                  y: [0, -8, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <FaHeart className="text-white text-lg" />
              </motion.div>
            </motion.div>
          )
        })}

        {/* Player character */}
        <motion.div
          className="absolute z-10"
          style={{
            left: playerPos.x - PLAYER_SIZE / 2,
            top: playerPos.y - PLAYER_SIZE / 2,
            width: PLAYER_SIZE,
            height: PLAYER_SIZE,
          }}
          animate={{
            scaleX: playerDirection === "left" ? -1 : 1,
          }}
        >
          <motion.div
            className="w-full h-full rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center shadow-lg border-3 border-white"
            animate={
              isMoving
                ? {
                    y: [0, -4, 0],
                    rotate: [-5, 5, -5],
                  }
                : {}
            }
            transition={{
              duration: 0.3,
              repeat: isMoving ? Infinity : 0,
            }}
          >
            <span className="text-2xl" style={{ transform: playerDirection === "left" ? "scaleX(-1)" : "scaleX(1)" }}>
              😺
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Progress bar */}
      <div className="w-full max-w-[800px] mt-4">
        <div className="bg-white/20 rounded-full h-3 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${(collectedMemories.length / memories.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Memory popup */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={closeMemory}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeMemory}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <FaTimes size={20} />
              </button>

              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${activeMemory.color}, ${activeMemory.color}88)`,
                }}
              >
                <FaHeart className="text-white text-2xl" />
              </div>

              <h2 className="text-2xl font-bold text-center mb-4" style={{ color: activeMemory.color }}>
                {activeMemory.title}
              </h2>

              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src={activeMemory.image}
                  alt={activeMemory.title}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="text-gray-600 text-center mb-4">{activeMemory.description}</p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={closeMemory}
                className="w-full py-3 rounded-full text-white font-semibold"
                style={{ backgroundColor: activeMemory.color }}
              >
                Continue Exploring
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game completed modal */}
      <AnimatePresence>
        {gameCompleted && !activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl text-center"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
                className="text-6xl mb-4"
              >
                🎉
              </motion.div>

              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                You Found Them All!
              </h2>

              <p className="text-gray-600 mb-6">
                You've discovered all our special memories from this year!
                Ready to see your special surprise?
              </p>

              <Link href="/2026/final">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
                >
                  See Your Surprise <FaHeart className="inline ml-2" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
