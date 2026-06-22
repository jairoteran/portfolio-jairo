import { SectionHeading } from "./section-heading"
import type { Language } from "./types"

export function About({ language }: { language: Language }) {
  if (language === "en") {
    return (
      <section id="sobre-mi" className="scroll-mt-24" aria-label="About me">
        <SectionHeading>About me</SectionHeading>
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <p>
            I am an{" "}
            <span className="font-medium text-foreground">
              Information Technology Engineer
            </span>{" "}
            with experience in web development and building technology solutions
            for business projects in Ambato, Ecuador.
          </p>
          <p>
            I am interested in software development, web interfaces, and cloud
            technologies. I have built monitoring systems, management
            applications, and corporate websites for industrial companies,
            always focused on solving practical problems through technology.
          </p>
          <p>
            My strengths include{" "}
            <span className="font-medium text-foreground">fast learning</span>,
            problem-solving, and adapting to new technology environments.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="sobre-mi" className="scroll-mt-24" aria-label="Sobre mí">
      <SectionHeading>Sobre mí</SectionHeading>
      <div className="space-y-4 leading-relaxed text-muted-foreground">
        <p>
          Soy{" "}
          <span className="font-medium text-foreground">
            Ingeniero en Tecnologías de la Información
          </span>{" "}
          con experiencia en desarrollo web y en la creación de soluciones
          tecnológicas para proyectos empresariales en Ambato, Ecuador.
        </p>
        <p>
          Me interesa el desarrollo de software, las interfaces web y las
          tecnologías cloud. He construido sistemas de monitoreo, aplicaciones
          de gestión y sitios corporativos para empresas del sector industrial,
          siempre buscando que la tecnología resuelva problemas concretos.
        </p>
        <p>
          Destaco por mi capacidad de{" "}
          <span className="font-medium text-foreground">aprendizaje rápido</span>
          , la resolución de problemas y la adaptación a nuevos entornos
          tecnológicos.
        </p>
      </div>
    </section>
  )
}
