import { SectionHeading } from "./section-heading"
import type { Language } from "./types"

type Project = {
  title: string
  description: string
  tags: string[]
}

const PROJECTS_ES: Project[] = [
  {
    title: "Sistema de Monitoreo de Video",
    description:
      "Sistema inteligente para MetalMecánica TEAL orientado a la supervisión y el control visual, integrando componentes de software para el monitoreo en tiempo real.",
    tags: ["JavaScript", "Monitoreo", "Integración"],
  },
  {
    title: "Sistema de Fichas de Seguridad",
    description:
      "Aplicación web para Curtiduría Tungurahua que gestiona y consulta fichas de seguridad químicas, con visualización clara de información técnica industrial.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive"],
  },
  {
    title: "Gestión de Inventario",
    description:
      "Proyecto universitario desarrollado en Java con interfaz gráfica y base de datos, con funciones de registro, búsqueda y actualización de productos.",
    tags: ["Java", "Base de datos", "GUI"],
  },
  {
    title: "Landing Page Corporativa",
    description:
      "Sitios web corporativos para MetalMecánica TEAL y CASS con catálogo de productos, diseño responsive y optimización de la experiencia de usuario.",
    tags: ["HTML5", "CSS3", "UX/UI"],
  },
]

const PROJECTS_EN: Project[] = [
  {
    title: "Video Monitoring System",
    description:
      "Intelligent system for Metalmecánica TEAL focused on visual supervision and control, integrating software components for real-time monitoring.",
    tags: ["JavaScript", "Monitoring", "Integration"],
  },
  {
    title: "Safety Data Sheet System",
    description:
      "Web application for Curtiduría Tungurahua to manage and consult chemical safety data sheets with a clear presentation of industrial technical information.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive"],
  },
  {
    title: "Inventory Management",
    description:
      "University project developed in Java with a graphical interface and database, including product registration, search, and update features.",
    tags: ["Java", "Database", "GUI"],
  },
  {
    title: "Corporate Landing Pages",
    description:
      "Corporate websites for Metalmecánica TEAL and CASS featuring product catalogs, responsive design, and an optimized user experience.",
    tags: ["HTML5", "CSS3", "UX/UI"],
  },
]

export function Projects({ language }: { language: Language }) {
  const projects = language === "es" ? PROJECTS_ES : PROJECTS_EN

  return (
    <section
      id="proyectos"
      className="scroll-mt-24"
      aria-label={language === "es" ? "Proyectos" : "Projects"}
    >
      <SectionHeading>{language === "es" ? "Proyectos" : "Projects"}</SectionHeading>
      <ul className="group/list flex flex-col">
        {projects.map((project) => (
          <li key={project.title}>
            <article className="group flex flex-col border-t border-border py-6 transition-opacity last:border-b lg:group-hover/list:opacity-40 lg:hover:!opacity-100">
              <h3 className="font-medium text-foreground">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
