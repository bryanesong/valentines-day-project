import "./globals.css"
import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Our Valentine's Journey",
  icons: {
    icon: [
      {url: "/favicon.ico"},
      {url: "/favicon-32x32.png", sizes: "32x32", type: "image/png"},
      {url: "/favicon-16x16.png", sizes: "16x16", type: "image/png"},
      {url: "/favicon-180x180.png", sizes: "180x180", type: "image/png"},
      {url: "/favicon-192x192.png", sizes: "192x192", type: "image/png"},
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  description: "A collection of our memories and adventures together",
  generator: 'valentines day adventure'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
      <link rel="icon" href="/images/valentines/rat-chef.jpg" type="image/jpeg" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}