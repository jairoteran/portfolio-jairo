import Link from "next/link"
import { CustomCursor } from "@/components/portfolio/custom-cursor"
import { PixelBackground } from "@/components/portfolio/pixel-background"

export default function NotFound() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-6">
      <PixelBackground />
      <CustomCursor />
      <div className="portfolio-reveal relative z-10 text-center [--reveal-delay:980ms]">
        <p className="font-mono text-8xl font-bold leading-none text-foreground sm:text-9xl">
          404
        </p>
        <h1 className="mt-5 text-sm uppercase tracking-[0.25em] text-muted-foreground">
          Página no encontrada
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Parece que estos píxeles terminaron fuera de lugar.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex border border-border px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:border-muted-foreground hover:text-foreground"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  )
}
