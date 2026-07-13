"use client"

import { useEffect, useState } from "react"
import type { Language } from "./types"

const REFRESH_INTERVAL = 10_000

type SpotifyTrack = {
  title: string
  artist: string
  album: string
  url: string
  imageUrl?: string
  isPlaying: boolean
}

type SpotifyResponse = {
  track: SpotifyTrack | null
}

export function SpotifySidebarPlayer({ language }: { language: Language }) {
  const [track, setTrack] = useState<SpotifyTrack | null>(null)

  useEffect(() => {
    let isMounted = true

    async function loadTrack() {
      try {
        const response = await fetch("/api/spotify", { cache: "no-store" })
        if (!response.ok) return

        const data = (await response.json()) as SpotifyResponse
        if (isMounted) setTrack(data.track)
      } catch {
        // Keep the last known track if a refresh fails.
      }
    }

    loadTrack()
    const interval = window.setInterval(loadTrack, REFRESH_INTERVAL)

    return () => {
      isMounted = false
      window.clearInterval(interval)
    }
  }, [])

  if (!track) return null

  return (
    <a
      href={track.url}
      target="_blank"
      rel="noreferrer"
      className="mt-6 flex max-w-xs gap-3 border border-border bg-foreground/[0.02] p-3 text-left transition-colors hover:border-foreground/35"
      aria-label={
        track.isPlaying
          ? language === "es"
            ? `Sonando ahora en Spotify: ${track.title} de ${track.artist}`
            : `Playing now on Spotify: ${track.title} by ${track.artist}`
          : language === "es"
            ? `Última escucha en Spotify: ${track.title} de ${track.artist}`
            : `Recently played on Spotify: ${track.title} by ${track.artist}`
      }
    >
      <div
        className="h-10 w-10 shrink-0 bg-foreground/[0.04] bg-cover bg-center"
        style={
          track.imageUrl
            ? { backgroundImage: `url(${JSON.stringify(track.imageUrl)})` }
            : undefined
        }
        aria-hidden="true"
      />
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              track.isPlaying ? "animate-pulse bg-foreground" : "bg-muted-foreground/50"
            }`}
          />
          {track.isPlaying
            ? language === "es"
              ? "Spotify ahora"
              : "Spotify now"
            : language === "es"
              ? "Última escucha"
              : "Last played"}
        </p>
        <p className="mt-1 truncate text-sm font-medium text-foreground">
          {track.title}
        </p>
        <p className="truncate text-xs text-muted-foreground">{track.artist}</p>
      </div>
    </a>
  )
}
