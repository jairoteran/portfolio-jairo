import { SectionHeading } from "./section-heading"
import {
  CertificateViewer,
  type Certificate,
} from "./certificate-viewer"
import type { Language } from "./types"

const GROUPS_ES: { title: string; items: string[] }[] = [
  {
    title: "Lenguajes y Tecnologías",
    items: ["Java", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Desarrollo y Herramientas",
    items: ["Git y GitHub", "Visual Studio Code", "Firebase", "Google Cloud"],
  },
  {
    title: "Diseño y Análisis",
    items: ["Diseño Responsive", "UX/UI", "Figma", "Power BI"],
  },
  {
    title: "Otras Competencias",
    items: ["Aplicaciones web", "Integración de IA", "Trabajo colaborativo"],
  },
]

const GROUPS_EN: { title: string; items: string[] }[] = [
  {
    title: "Languages and Technologies",
    items: ["Java", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Development and Tools",
    items: ["Git and GitHub", "Visual Studio Code", "Firebase", "Google Cloud"],
  },
  {
    title: "Design and Analysis",
    items: ["Responsive Design", "UX/UI", "Figma", "Power BI"],
  },
  {
    title: "Other Skills",
    items: ["Web applications", "AI integration", "Teamwork"],
  },
]

const CERTS: Certificate[] = [
  {
    id: "ccna-introduction-networks",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    image: "/certificates/ccna-introduction-networks.webp",
    pdf: "/certificates/ccna-introduction-networks.pdf",
  },
  {
    id: "data-science-essentials-python",
    title: "Data Science Essentials with Python",
    issuer: "Cisco Networking Academy",
    image: "/certificates/data-science-essentials-python.webp",
    pdf: "/certificates/data-science-essentials-python.pdf",
  },
]

const LANGS = {
  es: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Intermedio" },
  ],
  en: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Intermediate" },
  ],
} satisfies Record<Language, { name: string; level: string }[]>

export function Skills({ language }: { language: Language }) {
  const groups = language === "es" ? GROUPS_ES : GROUPS_EN

  return (
    <section
      id="habilidades"
      className="scroll-mt-24"
      aria-label={language === "es" ? "Habilidades" : "Skills"}
    >
      <SectionHeading>
        {language === "es" ? "Habilidades técnicas" : "Technical skills"}
      </SectionHeading>
      <div className="grid gap-8 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-3 text-sm font-medium text-foreground">
              {group.title}
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-medium text-foreground">
            {language === "es" ? "Certificados" : "Certificates"}
          </h3>
          <CertificateViewer certificates={CERTS} language={language} />
        </div>
        <div>
          <h3 className="mb-3 text-sm font-medium text-foreground">
            {language === "es" ? "Idiomas" : "Languages"}
          </h3>
          <ul className="flex flex-col gap-1.5">
            {LANGS[language].map((lang) => (
              <li
                key={lang.name}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-foreground">{lang.name}</span>
                <span className="text-xs text-muted-foreground">
                  {lang.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
