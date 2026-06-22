"use client"

import { useEffect, useRef, useState } from "react"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const position = useRef({ x: -40, y: -40 })
  const target = useRef({ x: -40, y: -40 })
  const [isInteractive, setIsInteractive] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const canUseCustomCursor = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    )

    if (!canUseCustomCursor.matches) return

    document.documentElement.classList.add("custom-cursor-active")

    let animationFrame = 0

    const animate = () => {
      position.current.x += (target.current.x - position.current.x) * 0.2
      position.current.y += (target.current.y - position.current.y) * 0.2

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${position.current.x}px, ${position.current.y}px, 0)`
      }

      animationFrame = requestAnimationFrame(animate)
    }

    const handleMove = (event: PointerEvent) => {
      target.current = { x: event.clientX, y: event.clientY }
      setIsVisible(true)
    }

    const handleOver = (event: PointerEvent) => {
      const element = event.target as Element | null
      setIsInteractive(
        Boolean(
          element?.closest(
            'a, button, input, textarea, select, summary, [role="button"], [data-cursor="interactive"]',
          ),
        ),
      )
    }

    const handleLeave = () => setIsVisible(false)
    const handleDown = () => setIsPressed(true)
    const handleUp = () => setIsPressed(false)

    animationFrame = requestAnimationFrame(animate)
    window.addEventListener("pointermove", handleMove, { passive: true })
    window.addEventListener("pointerover", handleOver, { passive: true })
    window.addEventListener("pointerdown", handleDown, { passive: true })
    window.addEventListener("pointerup", handleUp, { passive: true })
    document.documentElement.addEventListener("mouseleave", handleLeave)

    return () => {
      cancelAnimationFrame(animationFrame)
      document.documentElement.classList.remove("custom-cursor-active")
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerover", handleOver)
      window.removeEventListener("pointerdown", handleDown)
      window.removeEventListener("pointerup", handleUp)
      document.documentElement.removeEventListener("mouseleave", handleLeave)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`custom-cursor ${isVisible ? "is-visible" : ""} ${
        isInteractive ? "is-interactive" : ""
      } ${isPressed ? "is-pressed" : ""}`}
    />
  )
}
