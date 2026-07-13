import { SectionHeading } from "./section-heading"
import type { Language } from "./types"

const GITHUB_USERNAME = process.env.GITHUB_USERNAME ?? "jairoteran"

type ContributionDay = {
  date: string
  count: number
  level: number
}

type ContributionData = {
  days: ContributionDay[]
  total: number
}

type GithubCalendarResponse = {
  data?: {
    user?: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number
          weeks: {
            contributionDays: {
              contributionCount: number
              contributionLevel:
                | "NONE"
                | "FIRST_QUARTILE"
                | "SECOND_QUARTILE"
                | "THIRD_QUARTILE"
                | "FOURTH_QUARTILE"
              date: string
            }[]
          }[]
        }
      }
    }
  }
}

const LEVEL_STYLES = [
  "bg-foreground/[0.035]",
  "bg-muted-foreground/25",
  "bg-muted-foreground/45",
  "bg-muted-foreground/70",
  "bg-foreground",
]

const CONTRIBUTION_LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const

function readAttribute(tag: string, attribute: string) {
  return tag.match(new RegExp(`${attribute}="([^"]*)"`))?.[1]
}

async function getAuthenticatedContributions(
  token: string,
): Promise<ContributionData | null> {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "portfolio-jairo",
    },
    body: JSON.stringify({
      query: `
        query Contributions($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    contributionCount
                    contributionLevel
                    date
                  }
                }
              }
            }
          }
        }
      `,
      variables: { login: GITHUB_USERNAME },
    }),
    next: { revalidate: 60 },
  })

  if (!response.ok) return null

  const result = (await response.json()) as GithubCalendarResponse
  const calendar =
    result.data?.user?.contributionsCollection.contributionCalendar

  if (!calendar) return null

  return {
    total: calendar.totalContributions,
    days: calendar.weeks.flatMap((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: CONTRIBUTION_LEVELS[day.contributionLevel],
      })),
    ),
  }
}

async function getPublicContributions(): Promise<ContributionData | null> {
  const response = await fetch(
    `https://github.com/users/${GITHUB_USERNAME}/contributions`,
    {
      headers: { "User-Agent": "portfolio-jairo" },
      next: { revalidate: 60 },
    },
  )

  if (!response.ok) return null

  const html = await response.text()
  const totalMatch = html.match(
    /<h2[^>]*id="js-contribution-activity-description"[^>]*>\s*([\d,]+)/,
  )
  const dayTags =
    html.match(/<td[^>]*ContributionCalendar-day[^>]*>/g) ?? []
  const countsById = new Map(
    Array.from(
      html.matchAll(
        /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g,
      ),
      ([, id, label]) => [
        id,
        Number(label.match(/(\d+)\s+contribution/)?.[1] ?? 0),
      ],
    ),
  )

  const days = dayTags
    .flatMap((tag) => {
      const date = readAttribute(tag, "data-date")
      const id = readAttribute(tag, "id") ?? ""
      const level = Number(readAttribute(tag, "data-level"))
      const count = countsById.get(id) ?? 0

      return date ? [{ date, level, count }] : []
    })
    .sort((a, b) => a.date.localeCompare(b.date))

  if (days.length === 0) return null

  return {
    days,
    total: Number(totalMatch?.[1].replaceAll(",", "") ?? 0),
  }
}

async function getContributions(): Promise<ContributionData | null> {
  try {
    const token = process.env.GITHUB_TOKEN
    const authenticated = token
      ? await getAuthenticatedContributions(token)
      : null

    return authenticated ?? (await getPublicContributions())
  } catch {
    return null
  }
}

export async function GithubContributions({
  language,
}: {
  language: Language
}) {
  const contributions = await getContributions()

  return (
    <section
      id="contribuciones"
      className="scroll-mt-24"
      aria-label={
        language === "es" ? "Contribuciones en GitHub" : "GitHub contributions"
      }
    >
      <div className="flex items-baseline justify-between gap-4">
        <SectionHeading>
          {language === "es" ? "Contribuciones" : "Contributions"}
        </SectionHeading>
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          @{GITHUB_USERNAME}
        </a>
      </div>

      {contributions ? (
        <>
          <div className="w-full pb-2">
            <div
              className="grid w-full grid-flow-col grid-rows-7 gap-[3px] [grid-template-columns:repeat(53,minmax(0,1fr))]"
              role="img"
              aria-label={
                language === "es"
                  ? `${contributions.total} contribuciones en GitHub durante el último año`
                  : `${contributions.total} GitHub contributions in the last year`
              }
            >
              {contributions.days.map((day) => (
                <span
                  key={day.date}
                  className={`aspect-square w-full min-w-0 ${LEVEL_STYLES[day.level] ?? LEVEL_STYLES[0]}`}
                  title={
                    language === "es"
                      ? `${day.count} contribuciones · ${day.date}`
                      : `${day.count} contributions · ${day.date}`
                  }
                />
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>
              {language === "es"
                ? `${contributions.total} contribuciones en el último año`
                : `${contributions.total} contributions in the last year`}
            </p>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="mr-1">
                {language === "es" ? "menos" : "less"}
              </span>
              {LEVEL_STYLES.map((style) => (
                <span key={style} className={`h-2 w-2 ${style}`} />
              ))}
              <span className="ml-1">
                {language === "es" ? "más" : "more"}
              </span>
            </div>
          </div>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          {language === "es"
            ? "Las contribuciones no están disponibles en este momento. Puedes verlas directamente en GitHub."
            : "Contributions are unavailable right now. You can view them directly on GitHub."}
        </p>
      )}
    </section>
  )
}
