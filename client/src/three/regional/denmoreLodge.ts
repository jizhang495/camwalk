import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { both } from './brunswickParts'
import { extra } from './denmoreLodgePlan'
import { back } from './dollsVillas'
import { eavesLine, sash, slate } from './dollsCloseParts'
import { chimney, ridgeTiles } from './earlStreetParts'
import { brick, downpipe, gable, onFront, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// Denmore Lodge, Brunswick Gardens, a Victorian house altered and extended about 2012. The front is in
// https://www.rightmove.co.uk/properties/88156830 (listing without a date): yellow gault with
// a red course, a canted bay of pale stone through both floors at each end, and between two slated
// wings a recess under battlements with a pair of small round-headed lights and a navy door. The
// height survey of 2022 has the roof 4 m further north than the mapped outline, so the north
// bay stands beyond it. Estimates: its sizes, the ends and the back. The listing shows a low modern
// range with large oak windows there.
const gault = 'stock:#d6d3b6',
  side = 'stock:#c4c3ae',
  stone = 'portland:#e8d9b2',
  red = 'brick:#b0614a',
  oak = '#a9713c',
  E = 5.5,
  R = 7.45,
  mid = 2.9,
  deep = 5.8,
  wide = 13.2
type Hole = Opening & { kind?: 'slit' | 'door' | 'pair' }

function plain(k: Kit, o: Opening, i: number) {
  sash(k, o, i, 1, 1)
  k.box(o.x, o.head + 0.11, 0.012, o.w + 0.3, 0.22, 0.04, stone)
  k.box(o.x, o.sill - 0.07, 0.04, o.w + 0.24, 0.13, 0.16, stone)
}

/** Canted bay of stone through both floors. */
function bay(k: Kit, x: number, base: number, g: number) {
  const half = 1.32,
    out = 0.92,
    cut = 0.72,
    top = g + E + 0.02
  const ring: Vec2[] = [[x - half, 0], [x - half + cut, out], [x + half - cut, out], [x + half, 0]] // prettier-ignore
  for (let i = 0; i < 3; i++) {
    const [a, b] = [ring[i], ring[i + 1]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      s = i === 1 ? 0.86 : 0.7
    brick(k, a, b, base, top, stone, [
      opening(w / 2, s, g + 0.95, g + 2.62, 0.1),
      opening(w / 2, s, g + 3.62, g + 5.08, 0.1),
    ], (o) => sash(k, o, i, 1, 1)) // prettier-ignore
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      for (const [y, h, z] of [[0.55, 0.16, 0.05], [2.86, 0.12, 0.06], [3.4, 0.12, 0.05], [5.3, 0.1, 0.05], [5.52, 0.16, 0.12]]) k.box(0, g + y, z / 2, w + z * 0.8, h, z + 0.02, stone) // prettier-ignore
      k.box(0, g + 3.13, 0.012, w - 0.24, 0.3, 0.02, 'portland:#d6c69c')
    })
  }
  const P = ([u, v]: Vec2, y: number): Point => [u, y, v]
  for (const [a, b, c] of [[0, 1, 2], [0, 2, 3]]) k.tri(P(ring[a], top + 0.09), P(ring[b], top + 0.09), P(ring[c], top + 0.09), 'matte:#85898c') // prettier-ignore
}

export function denmoreLodge(k: Kit, site: Feature) {
  onFront(k, site, 3, (_, base, grade: Grade) => {
    const g = grade(4.5, 0.6)
    k.at(-extra, 0, 0, 0, () => {
      const wings: Vec2[] = [[0, 5.45], [7.75, wide]] // prettier-ignore
      for (const [i, [l, r]] of wings.entries()) {
        const u = i ? 1.3 : r - 1.3
        brick(k, [l, 0], [r, 0], base, g + E, gault, [
          opening(u, 1.06, g + 0.95, g + 2.6, 0.11),
          opening(u, 1.06, g + 3.6, g + 5.05, 0.11),
        ], (o) => plain(k, o, i)) // prettier-ignore
        bay(k, i ? wide - 1.55 : 1.55, base, g)
        k.box((l + r) / 2, g + 3.12, 0.006, r - l, 0.15, 0.03, red)
        const P = (x: number, y: number, z: number): Point => [x, y, z],
          O = 0.2,
          fall = (R - E) / mid,
          e = g + E - fall * O,
          [a, b] = [i ? l - 0.12 : l - 0.2, i ? r + 0.2 : r + 0.12]
        slope(k, slate, P(a, e, O), P(b, e, O), P(b, g + R, -mid), P(a, g + R, -mid))
        slope(k, slate, P(b, e, -deep - O), P(a, e, -deep - O), P(a, g + R, -mid), P(b, g + R, -mid))
        ridgeTiles(k, a, b, mid, g + R)
        eavesLine(k, l, r, g + E)
        const line: Vec2[] = [[0, g + E - 0.04], [mid, g + R - 0.05], [deep, g + E - 0.04]] // prettier-ignore
        gable(k, [r, 0], [r, -deep], base, line, i ? side : gault)
        gable(k, [l, -deep], [l, 0], base, line, i ? gault : side)
        for (const x of [a, b]) for (const v of [0, -2 * mid]) k.rod(x, e - 0.06, v ? -deep - O : O, x, g + R - 0.06, -mid, 0.045, '#4b4d50', 4) // prettier-ignore
        back(k, [l, r], -deep, base, g + E, side, [opening(1.6, 1, g + 3.6, g + 4.9, 0.1), opening(3.7, 1, g + 3.6, g + 4.9, 0.1)]) // prettier-ignore
        downpipe(k, i ? l + 0.12 : r - 0.12, 0, grade(i ? 4 : 1, 0.2), g + E - 0.1)
      }
      // The recess with its battlements.
      const [l, r] = [5.45, 7.75],
        z = -0.4
      const holes: Hole[] = [
        { ...opening(1.15, 0.98, g + 0.16, g + 2.42, 0.14), kind: 'door' },
        { ...opening(0.3, 0.24, g + 1.02, g + 1.98, 0.12), kind: 'slit' },
        { ...opening(2, 0.24, g + 1.02, g + 1.98, 0.12), kind: 'slit' },
        { ...opening(1.15, 0.92, g + 3.42, g + 4.72, 0.12), kind: 'pair' },
      ]
      brick(k, [l, z], [r, z], base, g + 5.55, gault, holes, (o) => {
        const { kind } = o as Hole,
          y = (o.sill + o.head) / 2,
          h = o.head - o.sill
        if (kind === 'door') {
          k.box(o.x, y, -0.09, 0.9, h, 0.06, 'enamel:#1f2a3c')
          for (const s of both) for (const v of [0.24, 0.66]) k.box(o.x + s * 0.2, o.sill + h * v, -0.055, 0.28, h * 0.32, 0.014, 'enamel:#263349') // prettier-ignore
          k.box(o.x, o.sill + 1.05, -0.05, 0.24, 0.06, 0.02, 'metal:#c9cbca')
          k.box(o.x, o.head + 0.1, 0.012, o.w + 0.34, 0.2, 0.05, stone)
          return k.box(o.x, o.sill - 0.09, 0.3, 1.5, 0.18, 0.66, 'stone:#b3ab99')
        }
        panel(k, o.x, y, 0.02 - o.depth, o.w, h, 'glass:#3a4550', 0.95, 0.7)
        const lights = kind === 'pair' ? both.map((s) => o.x + s * 0.24) : [o.x]
        for (const u of lights) {
          const w = kind === 'pair' ? 0.4 : 0.24
          for (const s of both) k.box(u + s * (w / 2 - 0.02), y, 0.06 - o.depth, 0.05, h, 0.08, '#eeebe0')
          // A stone head with a round arch cut into it.
          for (let i = 0; i < 6; i++) {
            const t = ((i + 0.5) / 6) * Math.PI,
              a = w / 2 + 0.02
            k.box(u + a * Math.cos(t), o.head - w / 2 + a * Math.sin(t), -0.02, 0.1, (a * Math.PI) / 6 + 0.05, 0.12, stone, 0, 0, t) // prettier-ignore
          }
          if (kind === 'pair') for (const v of [0.33, 0.62]) k.box(u, o.sill + h * v, 0.05 - o.depth, 0.32, 0.03, 0.05, '#eeebe0') // prettier-ignore
        }
        if (kind === 'pair') k.box(o.x, y, 0, 0.1, h, 0.1, stone)
        k.box(o.x, o.sill - 0.06, 0.03, o.w + 0.2, 0.12, 0.14, stone)
      })
      k.box((l + r) / 2, g + 3.12, z + 0.006, r - l, 0.15, 0.03, red)
      k.box((l + r) / 2, g + 5.36, z + 0.03, r - l, 0.12, 0.1, stone)
      for (let i = 0; i < 5; i++) {
        const x = l + 0.24 + (i * (r - l - 0.48)) / 4
        k.box(x, g + 5.72, z - 0.1, 0.27, 0.36, 0.24, gault)
        k.box(x, g + 5.92, z - 0.1, 0.33, 0.06, 0.3, stone)
      }
      k.box((l + r) / 2, g + 5.35, (z - deep) / 2, r - l - 0.08, 0.1, deep + z - 0.08, 'matte:#6f7376')
      back(k, [l, r], -deep, base, g + 5.45, side, [opening(1.15, 1, g + 3.6, g + 4.9, 0.1)])
      chimney(k, wide - 0.9, 3.1, [0.9, 0.62], g + 6.4, g + 9, ['#cfc3a8', '#cfc3a8', '#4a423c'], gault, 0.5)
      k.box(wide - 0.9, g + 8.3, -3.1, 0.93, 0.12, 0.65, red)
      k.box(wide - 0.9, g + 8.62, -3.1, 0.93, 0.08, 0.65, red)
    })
    // The low range behind, inside the mapped outline.
    const [w, far] = [9.35, -9.2],
      high = g + 3.05,
      oakWindow = (o: Opening) => {
        const y = (o.sill + o.head) / 2,
          n = Math.max(1, Math.round(o.w / 1.4))
        panel(k, o.x, y, -0.08, o.w, o.head - o.sill, 'glass:#43525c', 0.95, 0.75)
        for (let i = 0; i <= n; i++) k.box(o.x + (i / n - 0.5) * (o.w - 0.14), y, -0.03, 0.1, o.head - o.sill - 0.03, 0.12, oak)
        for (const v of [o.sill + 0.05, o.head - 0.05]) k.box(o.x, v, -0.035, o.w - 0.03, 0.08, 0.12, oak)
      }
    brick(k, [w, -deep], [w, far], base, high, gault, [opening(1.7, 1.9, g + 0.9, g + 2.3, 0.1)], oakWindow)
    brick(k, [w, far], [0, far], base, high, gault, [opening(3.4, 4.4, g + 0.1, g + 2.5, 0.1), opening(7.6, 1.6, g + 0.9, g + 2.3, 0.1)], oakWindow) // prettier-ignore
    brick(k, [0, far], [0, -deep], base, high, gault)
    k.box(w / 2, high + 0.02, (far - deep) / 2, w + 0.2, 0.1, -far - deep + 0.2, 'matte:#6f7376')
    k.box(w / 2, high - 0.02, far - 0.06, w + 0.3, 0.2, 0.1, '#5e6265')
    k.box(w / 2, high + 0.1, -7.6, 1.6, 0.14, 0.9, 'glass:#9fb0ba')
  })
  return true
}
