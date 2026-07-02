import { isFolderPath, resolveRelative } from "../util/path"
import { QuartzPluginData } from "../plugins/vfile"
import { Date, getDate } from "./Date"
import { QuartzComponent, QuartzComponentProps } from "./types"
import { GlobalConfiguration } from "../cfg"

export type SortFn = (f1: QuartzPluginData, f2: QuartzPluginData) => number

export function byDateAndAlphabetical(cfg: GlobalConfiguration): SortFn {
  return (f1, f2) => {
    if (f1.dates && f2.dates) {
      return getDate(cfg, f2)!.getTime() - getDate(cfg, f1)!.getTime()
    } else if (f1.dates && !f2.dates) {
      return -1
    } else if (!f1.dates && f2.dates) {
      return 1
    }

    const f1Title = f1.frontmatter?.title.toLowerCase() ?? ""
    const f2Title = f2.frontmatter?.title.toLowerCase() ?? ""
    return f1Title.localeCompare(f2Title)
  }
}

export function byDateAndAlphabeticalFolderFirst(cfg: GlobalConfiguration): SortFn {
  return (f1, f2) => {
    const f1IsFolder = isFolderPath(f1.slug ?? "")
    const f2IsFolder = isFolderPath(f2.slug ?? "")
    if (f1IsFolder && !f2IsFolder) return -1
    if (!f1IsFolder && f2IsFolder) return 1

    if (f1.dates && f2.dates) {
      return getDate(cfg, f2)!.getTime() - getDate(cfg, f1)!.getTime()
    } else if (f1.dates && !f2.dates) {
      return -1
    } else if (!f1.dates && f2.dates) {
      return 1
    }

    const f1Title = f1.frontmatter?.title.toLowerCase() ?? ""
    const f2Title = f2.frontmatter?.title.toLowerCase() ?? ""
    return f1Title.localeCompare(f2Title)
  }
}

type Props = {
  limit?: number
  sort?: SortFn
  enableSort?: boolean
} & QuartzComponentProps

export const PageList: QuartzComponent = ({
  cfg,
  fileData,
  allFiles,
  limit,
  sort,
  enableSort,
}: Props) => {
  const sorter = sort ?? byDateAndAlphabeticalFolderFirst(cfg)
  let list = allFiles.sort(sorter)
  if (limit) {
    list = list.slice(0, limit)
  }

  return (
    <>
      {enableSort && (
        <div class="sort-controls">
          <span class="sort-label">Sort by</span>
          <div class="sort-buttons">
            <button type="button" class="sort-btn active" data-sort-field="title">
              Name <span class="sort-arrow">↑</span>
            </button>
            <button type="button" class="sort-btn" data-sort-field="created">
              Created <span class="sort-arrow"></span>
            </button>
            <button type="button" class="sort-btn" data-sort-field="modified">
              Modified <span class="sort-arrow"></span>
            </button>
          </div>
        </div>
      )}
      <table class="file-table">
        <thead>
          <tr>
            <th class="col-date">Date</th>
            <th class="col-title">Lesson</th>
          </tr>
        </thead>
        <tbody>
          {list.map((page) => {
            const title = page.frontmatter?.title
            const created = page.dates?.created?.toISOString() ?? ""
            const modified = page.dates?.modified?.toISOString() ?? ""

            return (
              <tr
                class="file-row"
                data-sort-title={title ?? ""}
                data-sort-created={created}
                data-sort-modified={modified}
              >
                <td class="col-date">
                  {page.dates && <Date date={getDate(cfg, page)!} locale={cfg.locale} />}
                </td>
                <td class="col-title">
                  <a href={resolveRelative(fileData.slug!, page.slug!)} class="internal">
                    {title}
                  </a>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </>
  )
}
