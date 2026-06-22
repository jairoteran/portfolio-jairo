"use client"

import { useEffect } from "react"
import type { Language } from "./types"

export function DocumentLanguage({ language }: { language: Language }) {
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return null
}
