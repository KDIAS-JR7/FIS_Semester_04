import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

import style from "../styles/listPage.scss"
import { PageList, SortFn } from "../PageList"
import { Root } from "hast"
import { htmlToJsx } from "../../util/jsx"
import { i18n } from "../../i18n"
import { QuartzPluginData } from "../../plugins/vfile"
import { ComponentChildren } from "preact"
import { concatenateResources } from "../../util/resources"
import { trieFromAllFiles } from "../../util/ctx"
import { FullSlug, resolveRelative } from "../../util/path"
// @ts-ignore
import sortScript from "../scripts/sort.inline"

function sluggify(s: string): string {
  return s
    .split("/")
    .map((segment) => segment.replace(/\s/g, "-").replace(/&/g, "-and-"))
    .join("/")
}

interface FolderContentOptions {
  showFolderCount: boolean
  showSubfolders: boolean
  sort?: SortFn
}

const defaultOptions: FolderContentOptions = {
  showFolderCount: true,
  showSubfolders: true,
}

export default ((opts?: Partial<FolderContentOptions>) => {
  const options: FolderContentOptions = { ...defaultOptions, ...opts }

  const FolderContent: QuartzComponent = (props: QuartzComponentProps) => {
    const { tree, fileData, allFiles, cfg } = props

    const trie = (props.ctx.trie ??= trieFromAllFiles(allFiles))
    const folder = trie.findNode(fileData.slug!.split("/"))
    if (!folder) {
      return null
    }

    const folderSegment = folder.slugSegment
    const folderFrontmatter = fileData.frontmatter as Record<string, unknown> | undefined
    const banner = folderFrontmatter?.banner as string | undefined

    const subfolderNodes = folder.children.filter((child) => child.isFolder)

    const allPagesInFolder: QuartzPluginData[] =
      folder.children
        .map((node) => {
          if (node.data) {
            return node.data
          }

          if (node.isFolder && options.showSubfolders) {
            const getMostRecentDates = (): QuartzPluginData["dates"] => {
              let maybeDates: QuartzPluginData["dates"] | undefined = undefined
              for (const child of node.children) {
                if (child.data?.dates) {
                  if (!maybeDates) {
                    maybeDates = { ...child.data.dates }
                  } else {
                    if (child.data.dates.created > maybeDates.created) {
                      maybeDates.created = child.data.dates.created
                    }
                    if (child.data.dates.modified > maybeDates.modified) {
                      maybeDates.modified = child.data.dates.modified
                    }
                    if (child.data.dates.published > maybeDates.published) {
                      maybeDates.published = child.data.dates.published
                    }
                  }
                }
              }
              return (
                maybeDates ?? {
                  created: new Date(),
                  modified: new Date(),
                  published: new Date(),
                }
              )
            }

            return {
              slug: node.slug,
              dates: getMostRecentDates(),
              frontmatter: {
                title: node.displayName,
                tags: [],
              },
            }
          }
        })
        .filter((page) => page !== undefined) ?? []

    const cssClasses: string[] = fileData.frontmatter?.cssclasses ?? []
    const classes = cssClasses.join(" ")

    const filePages = allPagesInFolder.filter((p) => {
      const slug = p.slug ?? ""
      return !slug.endsWith(`/${folderSegment}`) && !slug.endsWith("/index")
    })

    const titleAscSort: SortFn = (f1, f2) => {
      const f1Title = f1.frontmatter?.title.toLowerCase() ?? ""
      const f2Title = f2.frontmatter?.title.toLowerCase() ?? ""
      return f1Title.localeCompare(f2Title, undefined, { numeric: true })
    }

    const listProps = {
      ...props,
      sort: options.sort ?? titleAscSort,
      allFiles: filePages,
      enableSort: true,
    }

    const content = (
      (tree as Root).children.length === 0
        ? fileData.description
        : htmlToJsx(fileData.filePath!, tree)
    ) as ComponentChildren

    const bannerUrl = banner
      ? resolveRelative(fileData.slug!, sluggify(banner) as FullSlug)
      : undefined

    return (
      <div class="popover-hint">
        {bannerUrl && (
          <div class="folder-hero">
            <img src={bannerUrl} alt="" class="folder-hero-image" />
            <div class="folder-hero-overlay" />
          </div>
        )}
        <article class={classes}>{content}</article>

        {subfolderNodes.length > 0 && (
          <div class="folder-subfolder-grid">
            {subfolderNodes.map((node) => {
              const subBanner = (() => {
                for (const child of node.children) {
                  if (child.data) {
                    const fm = child.data.frontmatter as Record<string, unknown> | undefined
                    if (fm?.banner) return fm.banner as string
                  }
                }
                return undefined
              })()

              const subHref = resolveRelative(fileData.slug!, `${node.slug}` as FullSlug)

              return (
                <a href={subHref} class="folder-subfolder-card">
                  <div class="subfolder-card-image">
                    {subBanner ? (
                      <img
                        src={resolveRelative(fileData.slug!, sluggify(subBanner) as FullSlug)}
                        alt=""
                        loading="lazy"
                      />
                    ) : (
                      <div class="subfolder-card-placeholder">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="1.5"
                        >
                          <path d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
                        </svg>
                      </div>
                    )}
                    <div class="subfolder-card-overlay" />
                  </div>
                  <div class="subfolder-card-title">{node.displayName}</div>
                </a>
              )
            })}
          </div>
        )}

        {filePages.length > 0 && (
          <div class="page-listing">
            {options.showFolderCount && (
              <p>
                {i18n(cfg.locale).pages.folderContent.itemsUnderFolder({
                  count: filePages.length,
                })}
              </p>
            )}
            <div>
              <PageList {...listProps} />
            </div>
          </div>
        )}
      </div>
    )
  }

  FolderContent.css = concatenateResources(style, PageList.css)
  FolderContent.afterDOMLoaded = sortScript as string
  return FolderContent
}) satisfies QuartzComponentConstructor
