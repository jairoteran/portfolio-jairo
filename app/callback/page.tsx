import fs from "node:fs"
import path from "node:path"
import { headers } from "next/headers"

const SPOTIFY_TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token"
const SPOTIFY_SCOPES = "user-read-currently-playing user-read-recently-played"

type CallbackPageProps = {
  searchParams: Promise<{
    code?: string
    error?: string
  }>
}

type SpotifyTokenResponse = {
  refresh_token?: string
  error?: string
  error_description?: string
}

function updateEnvLocal(refreshToken: string) {
  const envPath = path.join(process.cwd(), ".env.local")
  const line = `SPOTIFY_REFRESH_TOKEN=${refreshToken}`
  const current = fs.existsSync(envPath) ? fs.readFileSync(envPath, "utf8") : ""
  const next = current.match(/^SPOTIFY_REFRESH_TOKEN=.*$/m)
    ? current.replace(/^SPOTIFY_REFRESH_TOKEN=.*$/m, line)
    : `${current}${current.endsWith("\n") || current.length === 0 ? "" : "\n"}${line}\n`

  fs.writeFileSync(envPath, next)
}

async function exchangeCode(code: string, redirectUri: string) {
  const clientId = process.env.SPOTIFY_CLIENT_ID
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    return {
      ok: false,
      message: "Missing SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET in .env.local.",
    }
  }

  const response = await fetch(SPOTIFY_TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
    }),
    cache: "no-store",
  })

  const data = (await response.json().catch(() => ({}))) as SpotifyTokenResponse

  if (!response.ok || !data.refresh_token) {
    return {
      ok: false,
      message: `${data.error ?? "Spotify error"}${data.error_description ? `: ${data.error_description}` : ""}`,
    }
  }

  updateEnvLocal(data.refresh_token)

  return { ok: true, message: "Refresh token saved to .env.local." }
}

export default async function CallbackPage({ searchParams }: CallbackPageProps) {
  const { code, error } = await searchParams
  const requestHeaders = await headers()
  const host = requestHeaders.get("host") ?? "127.0.0.1:3000"
  const isLocal = host.startsWith("127.0.0.1") || host.startsWith("localhost")
  const protocol = isLocal ? "http" : "https"
  const redirectUri = `${protocol}://${host}/callback`
  const authUrl = process.env.SPOTIFY_CLIENT_ID
    ? `https://accounts.spotify.com/authorize?${new URLSearchParams({
        client_id: process.env.SPOTIFY_CLIENT_ID,
        response_type: "code",
        redirect_uri: redirectUri,
        scope: SPOTIFY_SCOPES,
      })}`
    : null
  const result = code && isLocal ? await exchangeCode(code, redirectUri) : null

  return (
    <main className="grid min-h-dvh place-items-center bg-background px-6 text-foreground">
      <section className="w-full max-w-2xl border border-border p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Spotify callback
        </p>
        <h1 className="mt-4 text-2xl font-bold">Authorization result</h1>

        {error ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Spotify returned an error: <span className="text-foreground">{error}</span>
          </p>
        ) : result ? (
          <>
            <p className="mt-4 text-sm text-muted-foreground">
              {result.ok
                ? "Refresh token saved. Restart npm run dev and reload the portfolio."
                : "Could not exchange the authorization code."}
            </p>
            <p className="mt-3 border border-border bg-foreground/[0.03] p-4 text-sm text-foreground">
              {result.message}
            </p>
          </>
        ) : authUrl ? (
          <>
            <p className="mt-4 text-sm text-muted-foreground">
              Open this link to authorize Spotify. The callback will save the refresh token locally.
            </p>
            <a
              href={authUrl}
              className="mt-5 inline-flex border border-border px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:border-muted-foreground hover:text-foreground"
            >
              Authorize Spotify
            </a>
          </>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to .env.local, then restart npm run dev.
          </p>
        )}
      </section>
    </main>
  )
}
