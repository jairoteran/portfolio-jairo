import type { Language } from "./types"

const SPOTIFY_TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token"
const SPOTIFY_CURRENTLY_PLAYING_ENDPOINT =
  "https://api.spotify.com/v1/me/player/currently-playing"
const SPOTIFY_RECENTLY_PLAYED_ENDPOINT =
  "https://api.spotify.com/v1/me/player/recently-played?limit=1"

type SpotifyArtist = {
  name: string
}

type SpotifyImage = {
  url: string
}

type SpotifyTrackItem = {
  name: string
  external_urls?: {
    spotify?: string
  }
  artists?: SpotifyArtist[]
  album?: {
    name: string
    images?: SpotifyImage[]
  }
}

type SpotifyTokenResponse = {
  access_token?: string
}

type SpotifyCurrentlyPlayingResponse = {
  is_playing?: boolean
  currently_playing_type?: string
  item?: SpotifyTrackItem
}

type SpotifyRecentlyPlayedResponse = {
  items?: {
    played_at?: string
    track?: SpotifyTrackItem
  }[]
}

type SpotifyTrack = {
  title: string
  artist: string
  album: string
  url: string
  imageUrl?: string
  isPlaying: boolean
}

function getSpotifyCredentials() {
  const clientId = process.env.SPOTIFY_CLIENT_ID
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN

  if (!clientId || !clientSecret || !refreshToken) return null

  return { clientId, clientSecret, refreshToken }
}

async function getAccessToken() {
  const credentials = getSpotifyCredentials()
  if (!credentials) return null

  const response = await fetch(SPOTIFY_TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(
        `${credentials.clientId}:${credentials.clientSecret}`,
      ).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: credentials.refreshToken,
    }),
    cache: "no-store",
  })

  if (!response.ok) return null

  const data = (await response.json()) as SpotifyTokenResponse
  return data.access_token ?? null
}

function toTrack(item: SpotifyTrackItem, isPlaying: boolean): SpotifyTrack {
  return {
    title: item.name,
    artist: item.artists?.map((artist) => artist.name).join(", ") ?? "Spotify",
    album: item.album?.name ?? "",
    url: item.external_urls?.spotify ?? "https://open.spotify.com/",
    imageUrl: item.album?.images?.[0]?.url,
    isPlaying,
  }
}

async function getCurrentTrack(accessToken: string) {
  const response = await fetch(SPOTIFY_CURRENTLY_PLAYING_ENDPOINT, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  })

  if (response.status === 204 || !response.ok) return null

  const data = (await response.json()) as SpotifyCurrentlyPlayingResponse

  if (data.currently_playing_type !== "track" || !data.item) return null

  return toTrack(data.item, Boolean(data.is_playing))
}

async function getRecentTrack(accessToken: string) {
  const response = await fetch(SPOTIFY_RECENTLY_PLAYED_ENDPOINT, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  })

  if (!response.ok) return null

  const data = (await response.json()) as SpotifyRecentlyPlayedResponse
  const track = data.items?.[0]?.track

  return track ? toTrack(track, false) : null
}

async function getSpotifyTrack() {
  try {
    const accessToken = await getAccessToken()
    if (!accessToken) return null

    return (await getCurrentTrack(accessToken)) ?? (await getRecentTrack(accessToken))
  } catch {
    return null
  }
}

export async function SpotifySidebarPlayer({
  language,
}: {
  language: Language
}) {
  const track = await getSpotifyTrack()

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
