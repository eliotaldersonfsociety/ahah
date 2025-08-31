"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function ConstructionPage() {
  const [dots, setDots] = useState("")
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Fecha objetivo: Viernes 5 de septiembre de 2025 a las 7:00 PM
    const targetDate = new Date("2025-09-05T19:00:00").getTime()
    const startDate = new Date("2025-08-31T00:00:00").getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        setTimeLeft({ days, hours, minutes, seconds })

        // ⏳ Calcular progreso basado en minutos transcurridos
        const totalMinutes = Math.floor((targetDate - startDate) / (1000 * 60))
        const minutesElapsed = (now - startDate) / (1000 * 60) // ← ahora en decimales
        const progressPercent = Math.min(Math.max((minutesElapsed / totalMinutes) * 100, 0), 100)

        setProgress(progressPercent) // mostramos con decimales para que arranque > 0
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        setProgress(100)
      }
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000) // actualiza cada segundo

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev === "...") return ""
        return prev + "."
      })
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-md mx-auto">
        {/* Logo */}
        <div className="relative w-64 h-64 mx-auto animate-pulse">
          <Image
            src="/4fantasticos.png"
            alt="Los 4 Fantásticos de la Rifa"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Loading Text */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-800 font-sans">Loading{dots}</h1>
          <p className="text-lg text-gray-600 font-sans">Estamos preparando algo fantástico para ti</p>
        </div>

        {/* Barra de progreso */}
        <div className="space-y-2">
          <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-500 via-orange-500 via-green-500 via-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 font-sans">{progress.toFixed(2)}%</p>
        </div>

        {/* Cuenta regresiva */}
        <div className="space-y-2">
          <p className="text-lg font-semibold text-gray-700 font-sans">
            🎉 Se estrena en: {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
          </p>
          <p className="text-sm text-gray-500 font-sans">Sitio web en construcción • Próximamente</p>
        </div>
      </div>
    </div>
  )
}
