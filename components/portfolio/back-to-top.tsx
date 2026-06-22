"use client"

import { useEffect, useState } from "react"
import type { Language } from "./types"

export function BackToTop({ language }: { language: Language }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 520)
    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    return () => window.removeEventListener("scroll", updateVisibility)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`font-mono fixed bottom-5 right-5 z-40 grid h-9 w-9 place-items-center border border-border bg-background/90 text-lg text-muted-foreground backdrop-blur-sm transition-all hover:border-muted-foreground hover:text-foreground ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
      aria-label={language === "es" ? "Volver arriba" : "Back to top"}
      title={language === "es" ? "Volver arriba" : "Back to top"}
    >
      ↑
    </button>
  )
}
