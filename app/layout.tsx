import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Meteorito HOBA - El Meteorito Más Grande del Mundo",
  description:
    "Descubre la fascinante historia del meteorito HOBA, el meteorito más grande encontrado en la Tierra. Información científica verificada por NASA y fuentes oficiales.",
  generator: "v0.app",
  keywords: "meteorito HOBA, NASA, Namibia, meteorito más grande, ciencia espacial, astronomía",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
