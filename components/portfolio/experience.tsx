import { SectionHeading } from "./section-heading"
import type { Language } from "./types"

type Job = {
  role: string
  company: string
  period: string
  description: string
  tags: string[]
}

const JOBS_ES: Job[] = [
  {
    role: "Pasante — Departamento de TI",
    company: "Curtiduría Tungurahua",
    period: "Pasantías",
    description:
      "Desarrollo y mantenimiento de páginas web, soporte técnico de equipos y maquinaria, gestión y respaldo de información, toma de requerimientos y digitalización de documentación técnica junto al área de sistemas.",
    tags: ["HTML", "CSS", "JavaScript", "Soporte TI"],
  },
  {
    role: "Desarrollador Web",
    company: "MetalMecánica TEAL",
    period: "Proyectos",
    description:
      "Sistema inteligente de monitoreo de video para supervisión y control visual, además de la landing page corporativa con diseño responsive enfocada en la presentación de servicios y el contacto con clientes.",
    tags: ["Monitoreo", "Landing Page", "Responsive"],
  },
  {
    role: "Desarrollador Web",
    company: "Curtiduría Tungurahua",
    period: "Proyecto",
    description:
      "Aplicación web para la gestión y consulta de fichas de seguridad químicas, con una interfaz responsive que organiza y visualiza información técnica para el entorno industrial.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    role: "Desarrollador Web Freelance",
    company: "CASS — Fábrica de suelas",
    period: "Proyecto",
    description:
      "Página web corporativa con catálogo de productos y formulario de contacto para clientes, enfocada en el diseño y la experiencia de usuario.",
    tags: ["Catálogo", "UX/UI", "JavaScript"],
  },
]

const JOBS_EN: Job[] = [
  {
    role: "IT Department Intern",
    company: "Curtiduría Tungurahua",
    period: "Internship",
    description:
      "Developed and maintained websites, provided technical support for equipment and machinery, managed information backups, gathered requirements, and digitized technical documentation alongside the systems team.",
    tags: ["HTML", "CSS", "JavaScript", "IT Support"],
  },
  {
    role: "Web Developer",
    company: "Metalmecánica TEAL",
    period: "Projects",
    description:
      "Built an intelligent video monitoring system for visual supervision and control, along with a responsive corporate landing page focused on service presentation and customer contact.",
    tags: ["Monitoring", "Landing Page", "Responsive"],
  },
  {
    role: "Web Developer",
    company: "Curtiduría Tungurahua",
    period: "Project",
    description:
      "Built a web application to manage and consult chemical safety data sheets through a responsive interface for organizing industrial technical information.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    role: "Freelance Web Developer",
    company: "CASS — Sole manufacturer",
    period: "Project",
    description:
      "Created a corporate website with a product catalog and customer contact form, focused on design and user experience.",
    tags: ["Catalog", "UX/UI", "JavaScript"],
  },
]

export function Experience({ language }: { language: Language }) {
  const jobs = language === "es" ? JOBS_ES : JOBS_EN

  return (
    <section
      id="experiencia"
      className="scroll-mt-24"
      aria-label={language === "es" ? "Experiencia" : "Experience"}
    >
      <SectionHeading>
        {language === "es" ? "Experiencia" : "Experience"}
      </SectionHeading>
      <ol className="group/list space-y-10">
        {jobs.map((job) => (
          <li key={job.role + job.company}>
            <div className="grid transition-opacity sm:grid-cols-[140px_1fr] sm:gap-6 lg:group-hover/list:opacity-40 lg:hover:!opacity-100">
              <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground sm:mb-0 sm:pt-1">
                {job.period}
              </p>
              <div>
                <h3 className="font-medium text-foreground">
                  {job.role}{" "}
                  <span className="text-muted-foreground">· {job.company}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {job.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
