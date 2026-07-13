"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

const PIXELS = Array.from({ length: 28 }, (_, index) => index)

export function PixelLoader() {
  const pathname = usePathname()
  const isSpanish = pathname.startsWith("/es")
  const [isLeaving, setIsLeaving] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const minimumDuration = 900
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = "hidden"
    document.documentElement.classList.add("portfolio-animating")

    const leaveTimer = window.setTimeout(() => {
      setIsLeaving(true)
    }, minimumDuration)

    const removeTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow
      setIsVisible(false)
    }, minimumDuration + 450)

    const animationTimer = window.setTimeout(() => {
      document.documentElement.classList.remove("portfolio-animating")
    }, 2_100)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(removeTimer)
      window.clearTimeout(animationTimer)
      document.body.style.overflow = previousOverflow
      document.documentElement.classList.remove("portfolio-animating")
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-[200] grid min-h-dvh w-screen place-items-center bg-background transition-[opacity,visibility] duration-[400ms] ${
        isLeaving ? "invisible opacity-0" : "visible opacity-100"
      }`}
      role="status"
      aria-live="polite"
      aria-label={isSpanish ? "Cargando portafolio" : "Loading portfolio"}
    >
      <div className="flex flex-col items-center gap-5">
        <div
          className="grid grid-cols-7 gap-[0.3rem]"
          aria-hidden="true"
        >
          {PIXELS.map((pixel) => (
            <span
              key={pixel}
              className="pixel-loader__pixel"
              style={{ "--pixel-index": pixel } as React.CSSProperties}
            />
          ))}
        </div>
        <p className="pixel-loader__label">
          {isSpanish ? "Cargando" : "Loading"}
          <span className="pixel-loader__ellipsis">...</span>
        </p>
      </div>
    </div>
  )
}
