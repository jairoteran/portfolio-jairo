import { About } from "./about"
import { BackToTop } from "./back-to-top"
import { CustomCursor } from "./custom-cursor"
import { Education } from "./education"
import { DocumentLanguage } from "./document-language"
import { Experience } from "./experience"
import { GithubContributions } from "./github-contributions"
import { PixelBackground } from "./pixel-background"
import { Projects } from "./projects"
import { ScrollProgress } from "./scroll-progress"
import { Sidebar } from "./sidebar"
import { Skills } from "./skills"
import { SpotifySidebarPlayer } from "./spotify-now-playing"
import type { Language } from "./types"

export function Portfolio({ language }: { language: Language }) {
  const contentId = language === "es" ? "contenido" : "content"

  return (
    <div className="relative mx-auto min-h-screen max-w-6xl px-6 md:px-12 lg:px-20">
      <DocumentLanguage language={language} />
      <PixelBackground />
      <CustomCursor />
      <ScrollProgress />
      <BackToTop language={language} />
      <div className="relative z-10 lg:flex lg:justify-between lg:gap-12">
        <Sidebar
          language={language}
          spotify={<SpotifySidebarPlayer language={language} />}
        />
        <main
          className="py-16 lg:w-[56%] lg:py-24"
          id={contentId}
        >
          <div className="portfolio-sections flex flex-col gap-20">
            <About language={language} />
            <Experience language={language} />
            <Projects language={language} />
            <GithubContributions language={language} />
            <Skills language={language} />
            <Education language={language} />
          </div>
          <footer className="portfolio-reveal mt-20 border-t border-border pt-8 [--reveal-delay:1520ms]">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {language === "es" ? "Diseñado y construido por" : "Designed and built by"}{" "}
              <span className="font-medium text-foreground">Jairo Teran</span>.
            </p>
            <p className="mt-2 font-mono text-xs text-muted-foreground/70">
              © {new Date().getFullYear()} · Ambato, Ecuador
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}
