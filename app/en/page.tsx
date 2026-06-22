import type { Metadata } from "next"
import { Portfolio } from "@/components/portfolio/portfolio"

export const metadata: Metadata = {
  title: "Jairo Teran — Information Technology Engineer",
  description:
    "Portfolio of Jairo Teran, Information Technology Engineer and web developer based in Ambato, Ecuador.",
  alternates: {
    languages: {
      es: "/",
      en: "/en",
    },
  },
}

export default function EnglishPage() {
  return <Portfolio language="en" />
}
