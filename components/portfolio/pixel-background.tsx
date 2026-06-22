"use client"

import { useEffect, useRef } from "react"

type Pixel = {
  x: number
  y: number
  size: number
  alpha: number
  phase: number
  speed: number
}

export function PixelBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    if (!canvas || !context || reduceMotion.matches) return

    let width = 0
    let height = 0
    let pixels: Pixel[] = []
    let animationFrame = 0
    let lastFrame = 0

    const createPixels = () => {
      const amount = Math.max(
        42,
        Math.min(100, Math.floor((width * height) / 18_000)),
      )

      pixels = Array.from({ length: amount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() > 0.45 ? 2 : 1,
        alpha: 0.26 + Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.2,
      }))
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      createPixels()
    }

    const draw = (time: number) => {
      animationFrame = requestAnimationFrame(draw)

      if (time - lastFrame < 50) return
      lastFrame = time

      context.clearRect(0, 0, width, height)

      for (const pixel of pixels) {
        const drift = Math.sin(time * 0.00008 * pixel.speed + pixel.phase) * 9
        const pulse =
          0.86 + Math.sin(time * 0.0007 * pixel.speed + pixel.phase) * 0.14

        context.fillStyle = `rgba(255, 255, 255, ${pixel.alpha * pulse})`
        context.fillRect(
          Math.round(pixel.x + drift),
          Math.round(pixel.y + drift * 0.35),
          pixel.size,
          pixel.size,
        )
      }
    }

    resize()
    window.addEventListener("resize", resize, { passive: true })
    animationFrame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}
