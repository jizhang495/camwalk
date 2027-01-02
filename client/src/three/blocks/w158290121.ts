import type { Kit } from '../kit'
import { archBand, cheek, on, pierced, sash, type Hole } from '../regional/groveParts'
import { sheet } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Chapel of St Titus, dedicated 1977. Ben Harris, 8 June 2008:
// https://www.geograph.org.uk/photo/836621. Confirmed access from Westfield
// Lane: https://lutheranchurch.org.uk/directory/cambridge/. The window
// proportions, door colours, step heights and garden planting are estimates.
// The later Environment Agency survey separates a high hall at the left
// from the low meeting rooms and the recessed entrance, see w108508527.
const block = 'concreteBlock:#dcdad6'
const cast = 'castConcrete:#bbb5aa'
const bronze = '#392e2a'
const glass = 'glass:#46535b'
const cap = 'metal:#9b9da0'

/** A returned outer leaf, with the windows recessed behind precast surrounds. */
function wall(k: Kit, width: number, high: number, holes: Hole[] = []) {
  pierced(k, [0, width], [-0.22, high], block, holes, 0.145)
  for (const x of [0, width]) cheek(k, x, -0.22, high, 0, 0.145, cast, x ? 1 : -1)
  k.box(width / 2, high, 0.075, width + 0.015, 0.105, 0.17, cap)
}

function meetingRoom(k: Kit, width: number) {
  const windows = [0.21, 0.495, 0.78].map((at) => ({
    x: at * width,
    y: 1.17,
    h: 1.01,
    w: 0.78,
    rise: 0.39,
    back: glass,
    lining: cast,
    deep: 0.112,
  }))
  wall(k, width, 3.35, windows)
  for (const o of windows) {
    const { x, y, w, h } = o
    pierced(
      k,
      [x - w / 2 - 0.13, x + w / 2 + 0.13],
      [y, y + h + 0.55],
      cast,
      [{ x, w, y, h, rise: o.rise, deep: 0.015 }],
      0.16
    )
    archBand(k, { ...o, w: 0.69, rise: 0.345 }, 0.045, bronze, 0.052)
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 2 - 0.024), y + h / 2, 0.059, 0.048, h, 0.04, bronze)
    }
    k.box(x, y + h, 0.062, w, 0.064, 0.05, bronze)
    k.box(x, y + 0.03, 0.062, w, 0.055, 0.056, bronze)
    k.box(x, y - 0.04, 0.106, w + 0.1, 0.084, 0.19, cast)
  }
}

function entrance(k: Kit, width: number) {
  const y = 0.52
  wall(k, width, 2.94, [{ x: 1.03, w: 1.94, y, h: 2.09, back: bronze }])
  // Red herringbone leaves with small oblique windows on either side of the centre line.
  for (const s of [-1, 1]) {
    const x = 0.67 + s * 0.284
    k.box(x, 1.548, 0.072, 0.555, 2.028, 0.045, '#8c3a31')
    for (let i = 0; i < 8; i++) {
      const low = 0.57 + i * 0.21
      const a = x - s * 0.245,
        b = x + s * 0.245
      const l = Math.min(a, b),
        r = Math.max(a, b)
      const h = s > 0 ? low + 0.25 : low,
        H = s > 0 ? low : low + 0.25
      sheet(
        k,
        [
          [l, h, 0.097],
          [r, H, 0.097],
          [r, H + 0.011, 0.097],
          [l, h + 0.011, 0.097],
        ],
        '#522921'
      )
    }
    const left = x - 0.131,
      right = x + 0.131
    const base = s > 0 ? 1.69 : 1.49,
      top = s > 0 ? 1.49 : 1.69
    sheet(
      k,
      [
        [left, base, 0.102],
        [right, top, 0.102],
        [right, top + 0.17, 0.102],
        [left, base + 0.17, 0.102],
      ],
      glass
    )
  }
  k.rod(0.76, 1.34, 0.156, 1.05, 1.13, 0.156, 0.026, '#9e5950', 6)
  k.box(0.2, 1.05, 0.117, 0.065, 0.235, 0.04, 'metal:#a09d87')
  sash(k, 1.61, 0.546, 0.75, 2.03, 0.06, {
    cols: 3,
    rows: 1,
    rail: false,
    paint: bronze,
    glass: 'glass:#849394',
    frame: 0.047,
  })
  const stone = 'honedStone:#ad9e7e'
  k.box(2.39, 1.5, 0.173, 0.175, 2.05, 0.057, stone)
  k.box(2.39, 1.89, 0.18, 0.73, 0.174, 0.057, stone)
  k.box(1.61, 2.735, 0.72, 3.4, 0.236, 1.46, '#dad9d3')
  k.box(1.61, 2.855, 1.438, 3.43, 0.071, 0.053, cap)
  for (const x of [0.47, 2.71]) k.box(x, 2.61, 0.7, 0.245, 0.041, 0.238, '#e1dece')
}

export default {
  id: 'w158290121',
  name: 'Resurrection Lutheran Church',
  view: [-553.12, -1266.8, -552, -1259.6, 1.8],
  extra(k, { points: P }) {
    on(k, P[9], P[10], (w) => wall(k, w, 6.77))
    on(k, P[10], P[11], (w) => {
      wall(k, w, 6.77, [{ x: 0.91, w: 1.22, y: 4.14, h: 1.18, back: glass, lining: bronze }])
      k.box(w / 2, 4.01, 0.146, w, 0.26, 0.067, cast)
    })
    on(k, P[12], P[13], (w) => meetingRoom(k, w))
    on(k, P[13], P[14], (w) => {
      wall(k, w, 3.35, [{ x: 2.02, w: 0.51, y: 1.72, h: 0.69, back: glass, lining: bronze }])
      sash(k, 2.02, 1.72, 0.51, 0.69, 0.054, { cols: 1, rows: 2, paint: bronze, glass, frame: 0.049 })
      k.box(2.02, 1.676, 0.1, 0.55, 0.09, 0.196, cast)
    })
    on(k, P[14], P[15], (w) => entrance(k, w))
    on(k, P[15], P[16], (w) => wall(k, w, 2.94))
  },
} satisfies BuildingDetail
