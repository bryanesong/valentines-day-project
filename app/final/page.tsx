"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

// Redirect old /final route to home page
export default function Final() {
  const router = useRouter()

  useEffect(() => {
    router.replace("/2025/final")
  }, [router])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-pink-100">
      <p className="text-gray-600">Redirecting...</p>
    </main>
  )
}

