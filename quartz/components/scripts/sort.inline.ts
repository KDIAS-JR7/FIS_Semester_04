type SortField = "title" | "created" | "modified"
type SortDir = "asc" | "desc"

function getTimestamp(item: HTMLElement, field: SortField): number {
  if (field === "title") return 0
  const val = item.getAttribute(`data-sort-${field}`)
  return val ? new Date(val).getTime() : 0
}

function compareItems(a: HTMLElement, b: HTMLElement, field: SortField, dir: SortDir): number {
  const aTitle = (a.getAttribute("data-sort-title") ?? "").toLowerCase()
  const bTitle = (b.getAttribute("data-sort-title") ?? "").toLowerCase()

  const cmp = aTitle.localeCompare(bTitle, undefined, { numeric: true })

  if (field === "title") {
    return dir === "asc" ? cmp : -cmp
  }

  const aTime = getTimestamp(a, field)
  const bTime = getTimestamp(b, field)

  if (aTime === bTime) {
    return dir === "asc" ? cmp : -cmp
  }

  return dir === "asc" ? aTime - bTime : bTime - aTime
}

document.addEventListener("nav", () => {
  const bars = document.querySelectorAll<HTMLElement>(".sort-controls")
  if (!bars.length) return

  bars.forEach((bar) => {
    const parent = bar.parentElement
    if (!parent) return
    const tbody = parent.querySelector<HTMLElement>("table.file-table > tbody")
    if (!tbody) return

    const buttons = bar.querySelectorAll<HTMLButtonElement>("[data-sort-field]")
    const items = Array.from(tbody.querySelectorAll<HTMLElement>(".file-row"))

    let field: SortField = "title"
    let dir: SortDir = "asc"

    function render() {
      items.sort((a, b) => compareItems(a, b, field, dir))
      items.forEach((item) => tbody!.appendChild(item))

      buttons.forEach((btn) => {
        const f = btn.getAttribute("data-sort-field") as SortField
        const isActive = f === field
        btn.classList.toggle("active", isActive)
        const span = btn.querySelector(".sort-arrow")
        if (span) {
          span.textContent = isActive ? (dir === "asc" ? "↑" : "↓") : ""
        }
      })
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.getAttribute("data-sort-field") as SortField
        if (f === field) {
          dir = dir === "asc" ? "desc" : "asc"
        } else {
          field = f
          dir = "asc"
        }
        render()
      })
    })

    render()
  })
})
