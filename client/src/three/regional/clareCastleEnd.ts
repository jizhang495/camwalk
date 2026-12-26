import type { Kit } from '../kit'
import { room, type Opening } from './gwydirParts'
import { coat, sheet } from './homeFinish'
import type { Item } from './catharineParts'

// Yellow brick, grey window frames and copper of Castle End, David Roberts, 1957-58, and
// of the activity rooms at its north end.
export const buff = coat('gault:#bfa070'),
  steel = '#3d4752',
  copper = '#86bba8',
  copperRoof = 'metal:#96c4b3',
  panelWhite = '#e6e6e0'

/** Lights one above the other in a grey frame. The lowest one is obscured. */
export function stackLights(k: Kit, o: Opening, rows: number[], { parts = 1, veil = true } = {}) {
  const { x, w, low, top, deep } = o,
    z = -deep,
    f = 0.07,
    total = rows.reduce((a, b) => a + b, 0)
  let y = low
  rows.forEach((share, i) => {
    const h = ((top - low) * share) / total
    sheet(k, x - w / 2 + 0.03, x + w / 2 - 0.03, y + 0.02, y + h - 0.02, z + 0.012, veil && i === 0 ? 'glass:#59616b' : room(x * 5 + y * 3)) // prettier-ignore
    if (i) k.box(x, y, z + 0.045, w, 0.075, 0.075, steel)
    y += h
  })
  for (const t of [-1, 1]) {
    k.box(x + t * (w / 2 - f / 2), (low + top) / 2, z + 0.045, f, top - low, 0.09, steel)
    k.box(x, (low + top) / 2 + t * ((top - low) / 2 - f / 2), z + 0.045, w, f, 0.09, steel)
  }
  for (let i = 1; i < parts; i++) k.box(x - w / 2 + (i * w) / parts, (low + top) / 2, z + 0.045, 0.07, top - low, 0.08, steel) // prettier-ignore
}
export const steelLight = (
  at: number,
  w: number,
  low: number,
  top: number,
  rows = [0.8, 0.75, 0.5],
  parts = 1
): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.09,
  paint: (k, o) => stackLights(k, o, rows, { parts }),
})
/** Glazed door in a grey frame, with a light over it. */
export const glassDoor = (at: number, w: number, top: number, parts = 1): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top,
  deep: 0.12,
  paint: (k, o) => {
    stackLights(k, o, [1], { parts, veil: false })
    k.box(o.x, o.low + 0.08, -0.06, o.w - 0.1, 0.16, 0.06, steel)
    for (let i = 0; i < parts; i++)
      k.box(o.x - o.w / 2 + (i + 0.86) * (o.w / parts), o.low + 1.05, -0.01, 0.03, 0.22, 0.04, '#c9ccce')
  },
})
