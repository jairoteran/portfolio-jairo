"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Download, Mail, MapPin } from "lucide-react"
import type { Language } from "./types"

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.33-1.73-1.33-1.73-1.09-.73.08-.72.08-.72 1.2.08 1.83 1.21 1.83 1.21 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 3-.39c1.02 0 2.05.13 3 .39 2.28-1.53 3.29-1.21 3.29-1.21.66 1.66.24 2.88.12 3.18.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.36.81 1.08.81 2.18 0 1.58-.01 2.85-.01 3.24 0 .31.21.68.83.56A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.41a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.1 20.45H3.54V8.98H7.1v11.47Z" />
    </svg>
  )
}

const NAV = {
  es: [
    { id: "sobre-mi", label: "Sobre mí" },
    { id: "experiencia", label: "Experiencia" },
    { id: "proyectos", label: "Proyectos" },
    { id: "contribuciones", label: "GitHub" },
    { id: "habilidades", label: "Habilidades" },
    { id: "educacion", label: "Educación" },
  ],
  en: [
    { id: "sobre-mi", label: "About" },
    { id: "experiencia", label: "Experience" },
    { id: "proyectos", label: "Projects" },
    { id: "contribuciones", label: "GitHub" },
    { id: "habilidades", label: "Skills" },
    { id: "educacion", label: "Education" },
  ],
} satisfies Record<Language, { id: string; label: string }[]>

export function Sidebar({
  language,
  spotify,
}: {
  language: Language
  spotify?: React.ReactNode
}) {
  const [active, setActive] = useState("sobre-mi")
  const nav = NAV[language]

  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(
      Boolean,
    ) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [nav])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="portfolio-reveal lg:sticky lg:top-0 lg:grid lg:h-dvh lg:max-h-dvh lg:w-[44%] lg:grid-rows-[auto_minmax(0,1fr)_auto] lg:overflow-y-auto lg:py-[clamp(2.5rem,8vh,6rem)] lg:pr-2">
      <div>
        <h1 className="font-mono text-balance text-5xl font-bold leading-none tracking-tight text-foreground sm:text-6xl">
          Jairo Teran
        </h1>
        <h2 className="mt-3 text-lg font-normal text-muted-foreground">
          {language === "es"
            ? "Ingeniero en Tecnologías de la Información"
            : "Information Technology Engineer"}
        </h2>
        <p className="mt-4 max-w-xs text-pretty leading-relaxed text-muted-foreground">
          {language === "es"
            ? "Desarrollo soluciones web y aplicaciones pensadas para el mundo real."
            : "I build web solutions and applications designed for the real world."}
        </p>
        <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-foreground" />
          {language === "es"
            ? "Disponible para oportunidades"
            : "Available for opportunities"}
        </p>
        <div className="mt-5 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          <Link
            href="/es"
            className={language === "es" ? "text-foreground" : "hover:text-foreground"}
          >
            ES
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/"
            className={language === "en" ? "text-foreground" : "hover:text-foreground"}
          >
            EN
          </Link>
        </div>
        {spotify}
      </div>

      <nav
        className="hidden self-center py-[clamp(2rem,6vh,4.5rem)] lg:block"
        aria-label="Navegación principal"
      >
        <ul className="flex flex-col gap-[clamp(0.75rem,2vh,1.25rem)]">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className="group flex items-center gap-4 py-1"
                >
                  <span
                    className={`h-[2px] bg-repeat-x transition-all duration-300 [background-image:repeating-linear-gradient(to_right,currentColor_0_0.28rem,transparent_0.28rem_0.5rem)] ${
                      isActive
                        ? "w-16 text-primary"
                        : "w-8 text-muted-foreground/35 group-hover:w-12 group-hover:text-foreground"
                    }`}
                  />
                  <span
                    className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-10 flex flex-col gap-3 lg:mt-0">
        <ContactLink
          href="mailto:jteran0901@gmail.com"
          icon={<Mail className="h-4 w-4" />}
          label="jteran0901@gmail.com"
        />
        <ContactLink
          href="https://github.com/jairoteran"
          icon={<GithubIcon className="h-4 w-4" />}
          label="github.com/jairoteran"
          external
        />
        <ContactLink
          href="https://www.linkedin.com/in/jairo-ter%C3%A1n-3818802b2/"
          icon={<LinkedinIcon className="h-4 w-4" />}
          label="linkedin.com/in/jairo-terán"
          external
        />
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0" />
          <span>Ambato, Ecuador</span>
        </div>

        <a
          href="/cv-jairo-teran.pdf"
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Download className="h-4 w-4" />
          {language === "es" ? "Descargar CV" : "Download résumé"}
        </a>
      </div>
    </header>
  )
}

function ContactLink({
  href,
  icon,
  label,
  external,
}: {
  href: string
  icon: React.ReactNode
  label: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <span className="shrink-0">{icon}</span>
      <span className="truncate">{label}</span>
    </a>
  )
}
