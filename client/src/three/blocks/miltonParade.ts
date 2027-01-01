import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { on } from '../regional/groveParts'
import { deck, flat, rect, wall } from '../regional/hillsVillas'
import { backDoor, white } from './miltonShopfronts'

// The three-light red brick bays follow the bend north from 119. At
// street level the shops have individual fascias and recessed displays.
// https://www.geograph.org.uk/photo/6835259
// https://www.greatercambridge.org.uk/news/milton-road-update-february-2024
// https://www.cambridgecyrenians.org.uk/articles/free-compost
export const band = 3.591
const trim = 'paintedStock:#f7f2e0',
  concrete = 'castConcrete:#c4b599'
export const felt = '#585555'

export function flats(k: Kit, w: number, top: number, brick: string) {
  const mid = w / 2
  const pitch = Math.min(w * 0.309, 2.791)
  const breaks = [0, mid - 0.943, mid + 0.943, w]
  for (let i = 0; i < 3; i++) {
    const x = mid + pitch * (i - 1)
    const y = 3.974,
      h = Math.min(1.826, top - y - 0.299)
    wall(k, [breaks[i], breaks[i + 1], band, top], i === 1 ? trim : brick, [
      {
        ring: rect(x, y, 1.263, h),
        deep: 0.153,
        frame: white,
        glass: i === 1 ? 'glass:#45525b' : 'glass:#545c65',
        rows: [0.702],
        bar: 0.053,
        blind: [0.179, 0.659, 0.098][i],
        sill: concrete,
      },
    ])
    k.box(x, y + h * 0.351, -0.094, 0.056, h * 0.702, 0.067, white)
  }
  k.box(mid, band - 0.047, 0.097, w, 0.159, 0.245, concrete)
  k.box(mid, band + 0.018, 0.131, w, 0.062, 0.203, white)
  k.box(mid, top - 0.137, 0.052, w, 0.127, 0.162, concrete)
  if (top > 6.45) {
    k.box(mid, top - 0.156, 0.083, 1.423, 0.617, 0.233, 'castConcrete:#b7ad99')
    k.box(mid, top + 0.149, 0.078, 1.482, 0.087, 0.283, concrete)
  }
  for (const x of [0.087, w - 0.081]) {
    k.box(x, 1.743, 0.097, 0.151, 3.612, 0.208, white)
    k.box(x, band - 0.167, 0.09, 0.234, 0.173, 0.281, concrete)
  }
}

// The corner shop has a lower white extension at its left. Its upper
// wall starts farther back along the splayed side of the footprint.
export function parade(
  k: Kit,
  points: Vec2[],
  left: number,
  right: number,
  back: number,
  brick: string,
  top: number,
  front: (width: number) => void,
  { extension = 0, sideBay = 0 }: { extension?: number; sideBay?: number } = {}
) {
  const base = k.scope === 'building' ? -0.124 : -0.481
  const a = points[left],
    b = points[right],
    width = length(a, b)
  on(k, a, b, (w) => {
    flat(k, 0, w, base, -0.014, 0, brick)
    front(w)
    // The garden shop has a wider left display, with a separate light
    // above. Keep its central pier and the three main panes aligned.
    if (sideBay) {
      wall(k, [0, sideBay, band, top], brick, [
        {
          ring: rect(sideBay * 0.487, 3.972, 1.255, 1.833),
          frame: white,
          rows: [0.708],
          cols: [0.5],
          glass: 'glass:#59606a',
          blind: 0.342,
          sill: concrete,
        },
      ])
      for (const y of [band, top - 0.139]) k.box(sideBay / 2, y, 0.073, sideBay, 0.139, 0.177, concrete)
    }
    const offset = extension + sideBay
    k.at(offset, 0, 0, 0, () => flats(k, w - offset, top, brick))
  })
  const outline = points.filter((_, i) => i <= left || i >= right)
  for (const [i, p] of points.entries()) {
    if (i >= left && i < right) continue
    on(k, p, points[(i + 1) % points.length], (w) => {
      const end = extension > 0 && i === points.length - 1
      if (end) {
        flat(k, 0, w, base, band, 0, trim)
        flat(k, 0, w * 0.328, band, top, 0, brick)
      } else if (i === back) {
        flat(k, 0, w, base, band, 0, brick)
        if (w > 2.873) backDoor(k, w * 0.49)
        const n = Math.max(1, Math.floor(w / 2.941))
        wall(
          k,
          [0, w, band, top],
          brick,
          Array.from({ length: n }, (_, j) => ({
            ring: rect((w * (j + 0.5)) / n, 4.239, 1.141, 1.317),
            frame: white,
            sill: concrete,
            cols: [0.5],
            glass: 'glass:#47525a',
            blind: j % 2 ? 0.26 : 0.73,
          }))
        )
        k.cyl(0.176, top / 2, 0.079, 0.047, 0.047, top, 'metal:#4e4341', 7)
      } else flat(k, 0, w, base, top, 0, brick)
      k.box(w / 2, (end ? band : top) - 0.076, 0.021, w, 0.148, 0.158, end ? white : felt)
    })
  }
  if (extension) {
    const along = (p: Vec2, t: number): Vec2 => [a[0] + t * (p[0] - a[0]), a[1] + t * (p[1] - a[1])]
    const start = along(b, extension / width),
      side = along(points[points.length - 1], 0.672)
    outline[0] = start
    outline.push(side)
    on(k, side, start, (w) => {
      flat(k, 0, w, band, top, 0, brick)
      k.box(w / 2, top - 0.068, 0.044, w, 0.131, 0.173, concrete)
      for (const x of [0.235, w - 1.14]) k.box(x, top - 1.448, 0.04, 0.919, 2.412, 0.065, 'brick:#b15d3e')
    })
    deck(k, [a, start, side], band, felt)
  }
  deck(k, outline, top, felt)
}
