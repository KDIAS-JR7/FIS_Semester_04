import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, SimpleSlug, resolveRelative } from "../util/path"
import style from "./styles/subjectDashboard.scss"

function sluggify(s: string): string {
  return s
    .split("/")
    .map((segment) => segment.replace(/\s/g, "-").replace(/&/g, "-and-"))
    .join("/")
}

interface SubjectInfo {
  slug: SimpleSlug
  title: string
  banner?: string
}

export default (() => {
  const SubjectDashboard: QuartzComponent = ({ allFiles, fileData }: QuartzComponentProps) => {
    const folderCandidates = new Map<string, SubjectInfo[]>()

    for (const page of allFiles) {
      const slug = page.slug
      if (!slug || slug.startsWith("tags/") || !slug.includes("/")) continue

      const topDir = slug.split("/")[0]
      const frontmatter = page.frontmatter as Record<string, unknown> | undefined
      const title =
        (frontmatter?.title as string) ??
        topDir.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
      const banner = frontmatter?.banner as string | undefined

      if (!folderCandidates.has(topDir)) {
        folderCandidates.set(topDir, [])
      }
      folderCandidates.get(topDir)!.push({
        slug: topDir as SimpleSlug,
        title,
        banner,
      })
    }

    const subjects: SubjectInfo[] = []
    for (const [dir, candidates] of folderCandidates) {
      const dirSlug = dir as SimpleSlug

      const nameMatch = candidates.find((c) => {
        const name = dir.replace(/-/g, " ").toLowerCase()
        const candName = c.title.toLowerCase()
        return candName === name || c.title.toLowerCase() === dir.toLowerCase()
      })

      const withBanner = candidates.find((c) => c.banner)
      const best = nameMatch ?? withBanner ?? candidates[0]

      subjects.push({
        slug: dirSlug,
        title: best.title,
        banner: best.banner,
      })
    }

    subjects.sort((a, b) => a.title.localeCompare(b.title))

    if (subjects.length === 0) return null

    return (
      <div class="subject-dashboard">
        <div class="subject-grid">
          {subjects.map((info) => {
            const href = resolveRelative(fileData.slug!, `${info.slug}/` as FullSlug)
            const imgSrc = info.banner
              ? resolveRelative(fileData.slug!, sluggify(info.banner) as FullSlug)
              : undefined

            return (
              <a href={href} class="subject-card">
                <div class="card-image">
                  {imgSrc ? (
                    <img src={imgSrc} alt={info.title} loading="lazy" />
                  ) : (
                    <div class="card-placeholder">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                      </svg>
                    </div>
                  )}
                  <div class="card-overlay" />
                </div>
                <div class="card-title">{info.title}</div>
              </a>
            )
          })}
        </div>
      </div>
    )
  }

  SubjectDashboard.css = style
  return SubjectDashboard
}) satisfies QuartzComponentConstructor
