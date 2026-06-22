import { SectionHeading } from "./section-heading"
import type { Language } from "./types"

const EDUCATION_ES = [
  {
    title: "Ingeniería en Tecnologías de la Información",
    place: "Universidad Tecnológica Indoamérica",
    period: "Graduado",
  },
  {
    title: "Bachillerato",
    place: "Colegio Mayor Galo Miño",
    period: "Completado",
  },
  {
    title: "Educación Básica",
    place: "Escuela Celite",
    period: "Completado",
  },
]

const EDUCATION_EN = [
  {
    title: "Information Technology Engineering",
    place: "Universidad Tecnológica Indoamérica",
    period: "Graduate",
  },
  {
    title: "High School Diploma",
    place: "Colegio Mayor Galo Miño",
    period: "Completed",
  },
  {
    title: "Primary Education",
    place: "Escuela Celite",
    period: "Completed",
  },
]

export function Education({ language }: { language: Language }) {
  const education = language === "es" ? EDUCATION_ES : EDUCATION_EN

  return (
    <section
      id="educacion"
      className="scroll-mt-24"
      aria-label={language === "es" ? "Educación" : "Education"}
    >
      <SectionHeading>{language === "es" ? "Educación" : "Education"}</SectionHeading>
      <ol className="relative border-l border-border pl-6">
        {education.map((item) => (
          <li key={item.title} className="mb-8 last:mb-0">
            <span
              className="absolute -left-[4px] mt-1.5 h-2 w-2 rounded-full bg-muted-foreground"
              aria-hidden="true"
            />
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {item.period}
            </p>
            <h3 className="mt-1 font-medium text-foreground">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.place}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
