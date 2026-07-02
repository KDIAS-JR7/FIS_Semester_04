import { QuartzEmitterPlugin } from "../types"
import { write } from "./helpers"
import { FullSlug } from "../../util/path"

export const Nojekyll: QuartzEmitterPlugin = () => ({
  name: "Nojekyll",
  async emit(ctx) {
    const path = await write({
      ctx,
      content: "",
      slug: ".nojekyll" as FullSlug,
      ext: "",
    })
    return [path]
  },
  async *partialEmit() {},
})
