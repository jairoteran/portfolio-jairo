"use client"

import { useEffect, useState } from "react"
import { ExternalLink, FileText, X } from "lucide-react"
import Image from "next/image"
import type { Language } from "./types"

export type Certificate = {
  id: string
  title: string
  issuer: string
  image: string
  pdf: string
}

export function CertificateViewer({
  certificates,
  language,
}: {
  certificates: Certificate[]
  language: Language
}) {
  const [active, setActive] = useState<Certificate | null>(null)

  useEffect(() => {
    if (!active) return

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [active])

  return (
    <>
      <ul className="flex flex-col gap-2">
        {certificates.map((certificate) => (
          <li key={certificate.id}>
            <button
              type="button"
              onClick={() => setActive(certificate)}
              className="group flex w-full items-start gap-2 text-left text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                {certificate.title}
                <span className="block text-xs opacity-70">
                  {certificate.issuer}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(null)
          }}
        >
          <div className="flex h-[92dvh] w-full max-w-5xl flex-col overflow-hidden border border-border bg-background">
            <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
              <div className="min-w-0">
                <h3 className="truncate text-sm text-foreground">
                  {active.title}
                </h3>
                <p className="text-xs text-muted-foreground">{active.issuer}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <a
                  href={active.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={
                    language === "es"
                      ? "Abrir certificado en una pestaña nueva"
                      : "Open certificate in a new tab"
                  }
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={
                    language === "es" ? "Cerrar certificado" : "Close certificate"
                  }
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-white p-2 sm:p-4">
              <Image
                src={active.image}
                alt={
                  language === "es"
                    ? `Certificado ${active.title} otorgado a Jairo Teran`
                    : `${active.title} certificate awarded to Jairo Teran`
                }
                width={2325}
                height={1575}
                className="h-auto max-h-full w-auto max-w-full object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
