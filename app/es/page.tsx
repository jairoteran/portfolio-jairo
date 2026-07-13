import type { Metadata } from "next"
import { Portfolio } from "@/components/portfolio/portfolio"

export const metadata: Metadata = {
  title: "Jairo Teran — Ingeniero en Tecnologías de la Información",
  description:
    "Portafolio de Jairo Teran, Ingeniero en Tecnologías de la Información y desarrollador web en Ambato, Ecuador.",
  alternates: {
    languages: {
      en: "/",
      es: "/es",
    },
  },
}

export default function SpanishPage() {
  return <Portfolio language="es" />
}
