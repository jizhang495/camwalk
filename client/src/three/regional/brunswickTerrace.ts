import type { Feature } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { soldiers } from './brunswickParts'
import { door as doorAt, each, homes, long, out } from './brunswickTerracePlan'
import { brick, downpipe, gable, onFront, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// 12 to 24 Brunswick Terrace, seven houses of the 1970s which step down to the river. Their upper
// floor stands 25 cm forward over a white board. Seen in https://search.savills.com/ie/en/property-detail/gbcarscas250302
// (2025) and https://www.onthemarket.com/details/16519872 (2026 or earlier): light orange brick with a course on end over the board and under the
// gutter, two white windows above, a kitchen window, a meter box and a white door below, one ramped
// wall at each party line and brown concrete tiles, with solar panels on some roofs. Party walls,
// eaves and steps follow the 2022 height survey of the Environment Agency. The back is an estimate.
const bricks = 'stock:#ffdcba',
  ends = 'stock:#f5d0ae',
  tiles = 'slate:#8d8577',
  frame = '#eeefec',
  jetty = 0.25,
  E = 5.72,
  R = 8.05,
  mid = 5.5,
  deep = 10.68,
  rear = 5.5
/** Houses from the north, No 24 first, by the height of their roof. */
const groups = [
  [0, 1],
  [1, 3],
  [3, 5],
  [5, 7],
]
const doors = ['#e8e9e6', '#e8e9e6', '#ecedea', '#e8e9e6', '#24272a', '#ecedea', '#e6e7e3']

/** Window with a fixed light at the foot and one opening light above. */
function casement(k: Kit, o: Opening, bar = 0.24) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    y = (sill + head) / 2,
    z = 0.02 - depth,
    cut = sill + h * bar
  panel(k, x, y, z, w, h, 'glass:#41505c', 0.95, 0.7)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.035), y, z + 0.03, 0.07, h, 0.08, frame)
    k.box(x, y + s * (h / 2 - 0.035), z + 0.03, w, 0.07, 0.08, frame)
    k.box(x + s * (w / 2 - 0.085), (cut + head) / 2, z + 0.045, 0.045, head - cut - 0.1, 0.05, frame)
  }
  k.box(x, cut, z + 0.034, w - 0.1, 0.08, 0.085, frame)
  k.box(x, head - 0.085, z + 0.045, w - 0.14, 0.045, 0.05, frame)
  k.box(x, sill - 0.03, 0.03 - depth / 2, w + 0.1, 0.05, depth + 0.12, frame)
}
function home(k: Kit, i: number, g: number, base: number, grade: Grade) {
  const l = i * each,
    r = l + each,
    f = Math.max(g, grade(l + doorAt, 0.5)) + 0.12,
    split = g + 2.5,
    x = l + doorAt
  brick(k, [l, 0], [r, 0], base, split, bricks, [
    opening(1.3, 1.3, f + 0.62, f + 2.22, 0.09),
    opening(doorAt, 0.98, f, f + 2.16, 0.09),
  ], (o) => {
    if (o.w > 1) return casement(k, o)
    k.box(o.x, (o.sill + o.head) / 2, -0.05, 0.86, 2.12, 0.05, 'enamel:' + doors[i])
    for (const s of [-1, 1]) k.box(o.x + s * 0.46, (o.sill + o.head) / 2, -0.03, 0.07, 2.16, 0.1, frame)
    k.box(o.x, o.head - 0.03, -0.03, 0.98, 0.07, 0.1, frame)
    // A tall pane, or two small ones at the top.
    if (i === 5) for (const s of [-1, 1]) panel(k, o.x + s * 0.17, o.head - 0.42, -0.02, 0.24, 0.42, 'glass:#59656d', 1, 0.8)
    else {
      panel(k, o.x, o.head - 0.72, -0.02, 0.5, 1, 'glass:#59656d', 1, 0.8)
      k.box(o.x, o.head - 1.24, -0.018, 0.56, 0.04, 0.03, 'enamel:' + doors[i])
    }
    k.box(o.x, o.sill + 0.86, -0.015, 0.26, 0.05, 0.03, '#33363a')
    k.box(o.x + 0.36, o.sill + 1.02, -0.005, 0.03, 0.2, 0.04, '#c9cbc9')
  }) // prettier-ignore
  k.box(x, f - 0.09, 0.42, 1.1, 0.16, 0.86, 'stone:#a7a49b')
  // Meter box, lamp, bell and the vent of the boiler.
  k.box(l + 2.52, f + 1.12, 0.03, 0.44, 0.6, 0.1, i === 5 ? '#a9c4d6' : '#e9eae7')
  k.box(l + 2.52, f + 1.12, 0.082, 0.4, 0.56, 0.006, i === 5 ? '#b4cddd' : '#f0f1ee')
  k.box(l + 2.98, f + 2.02, 0.06, 0.1, 0.17, 0.1, '#e4e3da')
  k.box(l + each - 0.5, f + 2.12, 0.02, 0.2, 0.16, 0.05, '#3a3532')
  // The upper floor on its white board.
  k.box((l + r) / 2, split - 0.02, jetty / 2, each, 0.05, jetty + 0.02, '#e4e4df')
  k.box((l + r) / 2, split + 0.02, jetty + 0.012, each, 0.09, 0.03, '#eeefec')
  k.at(0, 0, jetty, 0, () => {
    brick(k, [l, 0], [r, 0], split, g + E, bricks, [1, 3.8].map((u) => opening(u, 1.08, g + 3.44, g + 5.2, 0.08)), (o) => casement(k, o)) // prettier-ignore
    soldiers(k, l, r, split + 0.07)
    soldiers(k, l, r, g + E - 0.24)
  })
}

/** Wall between two front gardens: high under the jetty, then down a slope to the dwarf wall. */
function fin(k: Kit, x: number, g: number, base: number, grade: Grade) {
  const end = out(x) + 0.02,
    foot = grade(x, end) + 0.74,
    top = g + 2.44,
    t = 0.11,
    turn = jetty + 0.04
  gable(k, [x + t, end], [x + t, 0], base, [[0, foot], [end - turn, top - 0.25], [end, top]], bricks) // prettier-ignore
  gable(k, [x - t, 0], [x - t, end], base, [[0, top], [turn, top - 0.25], [end, foot]], bricks) // prettier-ignore
  brick(k, [x - t, end], [x + t, end], base, foot, bricks)
  const [a, b] = [Math.hypot(end - turn, top - 0.25 - foot), Math.atan2(top - 0.25 - foot, end - turn)]
  k.box(x, (foot + top - 0.25) / 2 + 0.03, (end + turn) / 2, 0.24, 0.07, a + 0.04, 'stock:#ecc6a2', b)
}

export function brunswickTerrace(k: Kit, site: Feature) {
  onFront(k, site, 3, (_, base, grade) => {
    const heights = groups.map(([a, b]) => grade(((a + b) / 2) * each, 0.6))
    groups.forEach(([a, b], j) => {
      const g = heights[j],
        l = a * each,
        r = b * each,
        P = (x: number, y: number, z: number): Point => [x, y, z]
      for (let i = a; i < b; i++) home(k, i, g, base, grade)
      // Tiles, then the gable of each step over the lower roof beside it.
      const [e, h] = [g + E, g + R],
        O = jetty + 0.22,
        fall = (h - e) / (mid + jetty),
        back = (h - g - rear) / (deep - mid)
      slope(k, tiles, P(l, e - 0.22 * fall, O), P(r, e - 0.22 * fall, O), P(r, h, -mid), P(l, h, -mid))
      slope(k, tiles, P(r, g + rear - 0.2 * back, -deep - 0.2), P(l, g + rear - 0.2 * back, -deep - 0.2), P(l, h, -mid), P(r, h, -mid)) // prettier-ignore
      k.box((l + r) / 2, h + 0.03, -mid, r - l, 0.09, 0.22, 'slate:#7d766a')
      const line = (m: number, n: number): [number, number][] => [
        [0, m],
        [mid + jetty, h - 0.05],
        [mid + jetty + deep - mid, n],
      ]
      gable(k, [r, jetty], [r, -deep], j < 3 ? Math.min(g, heights[j + 1]) + 2.3 : base, line(e - 0.05, g + rear - 0.05), ends)
      gable(k, [l, -deep], [l, jetty], j ? Math.min(g, heights[j - 1]) + 2.3 : base, [[0, g + rear - 0.05], [deep - mid, h - 0.05], [deep + jetty, e - 0.05]], ends) // prettier-ignore
      // Pale edge of the tiles where the roof steps.
      for (const x of [l, r]) for (const [p, q] of [[P(x, e - 0.22 * fall, O), P(x, h, -mid)], [P(x, g + rear - 0.2 * back, -deep - 0.2), P(x, h, -mid)]]) k.rod(p[0], p[1] - 0.03, p[2], q[0], q[1] - 0.03, q[2], 0.04, '#b3b1a8', 4) // prettier-ignore
      k.box((l + r) / 2, e - 0.1, O - 0.02, r - l, 0.1, 0.12, '#8b8d8c')
      k.box((l + r) / 2, g + rear - 0.12, -deep - 0.2, r - l, 0.1, 0.12, '#8b8d8c')
      for (let i = a; i < b; i++) {
        const m = i * each
        brick(k, [m + each, -deep], [m, -deep], base, g + rear, bricks, [
          opening(1.7, 2.3, g + 0.16, g + 2.3, 0.09),
          opening(4.4, 1.3, g + 1, g + 2.3, 0.09),
          opening(1.4, 1.5, g + 3.5, g + 5, 0.09),
          opening(4.2, 1.5, g + 3.5, g + 5, 0.09),
        ], (o) => {
          casement(k, o, o.w > 2 ? 0.02 : 0.24)
          k.box(o.x, (o.sill + o.head) / 2, -0.03, 0.09, o.head - o.sill, 0.08, frame)
        }) // prettier-ignore
      }
      // Solar panels as in the photographs of Nos 22 and 18.
      if (j === 1 || j === 2) {
        const u = l + (j === 1 ? 2.9 : 3.4),
          pitch = Math.atan2(h - e, mid + jetty)
        for (let n = 0; n < 4; n++)
          k.at(u + (n - 1.5) * 1.03, e + (h - e) * 0.62 + 0.09, jetty - (mid + jetty) * 0.62, 0, () => {
            k.box(0, 0, 0, 1, 0.04, 1.7, '#2a3444', pitch)
            k.box(0, 0.022, 0, 0.94, 0.006, 1.62, 'glass:#27364c', pitch)
          })
      }
    })
    for (let i = 1; i < homes; i++) {
      const x = i * each,
        j = groups.findIndex(([a, b]) => i > a && i <= b)
      fin(k, x, heights[j], base, grade)
      downpipe(k, x, jetty, heights[j] + 2.62, heights[j] + E - 0.1, '#e3e4e0')
      downpipe(k, x - 0.2, 0, grade(x - 0.2, 0.2), heights[j] + 2.5, '#e3e4e0')
    }
    downpipe(k, long - 0.12, jetty, heights[3] + 2.62, heights[3] + E - 0.1, '#e3e4e0')
  })
  return true
}
