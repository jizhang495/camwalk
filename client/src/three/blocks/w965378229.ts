import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archedLights, board, fans, fascia, lamps, posts, shopDoor, soffit } from '../regional/bridgeArcade'
import { deep, eightPosts, nineFrame, ninePosts, sideRail } from '../regional/bridgeArcadePlan'
import { boxDormer, footOf, forecourt, gault, lead, paving, tile, verge } from '../regional/bridgeRow'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { framedSash, stack } from '../regional/magdaleneStreet'
import { downpipe, pierced, type Hole } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// 8 and 9 Bridge Street, Grade II, list entry 1338498. No. 9 is timber framed under
// white plaster with fans combed into sunk panels. Its gable, great stack and long
// rear wing line the way to the Cambridge Union. No. 8 is cream painted brick. Both
// stand on posts over the pavement.
// https://commons.wikimedia.org/wiki/File:8-9_Bridge_Street,_Cambridge.jpg (14 August 2022)
// https://www.geograph.org.uk/photo/4360815 (10 January 2015, gable, stack and wing)
// https://www.geograph.org.uk/photo/6671364 (24 September 2019)
// Roof heights follow the lidar survey. The backs, the doors behind the posts and the
// depth of the covered walk are estimates.
const white = '#eeeae6',
  combed = '#e0dbd6',
  line = '#e4dfda',
  mauve = 'enamel:#c4b0a8',
  cream = 'paintedStock:#f3dfb2',
  sea = 'enamel:#7f9fa0',
  slate = 'enamel:#4d585d',
  black = 'enamel:#292d34',
  gutter = 'enamel:#25282b',
  brown = 'stock:#cdbb9a',
  ivory = '#efede6'
const at = (s: number, h: number, d: number): Point => [s, h, -d]
const split = 5.29,
  nine = { eaves: 8.2, ridge: 11.2, at: 2.7 },
  eight = { eaves: 8.65, ridge: 11.65, at: 2.8 },
  wing = { ridge: 10.5, s: 3 },
  rear = { ridge: 11.3, s: 8.9 },
  valley = 5.6

const model: BuildingDetail = {
  id: 'w965378229',
  name: '8 and 9 Bridge Street',
  view: [78.4, -480, 89.6, -472.6, 5],
  wall: white,
  roof: tile,
  eaves: nine.eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 6) return false
    const { F, left } = nineFrame(p),
      q = p.map(F.local),
      w = F.w,
      [a, b] = [p[5], p[0]],
      base = footOf(k, site, a, b),
      foot = (s: number) => paving(k, site, a, b, s),
      far = q[4][1]
    forecourt(k, a, b, 0, w, 0.7, -deep - 0.1, 'flags:#cdbfae')

    along(k, a, b, () => {
      // No. 9: plaster with two sashes on each floor and combed panels between them.
      plate(k, rect(0, soffit, split, nine.eaves), [], white)
      for (const [y, h] of [
        [4.83, 1.62],
        [7.22, 1.5],
      ]) {
        framedSash(k, 1.57, y, 0.82, h, mauve)
        framedSash(k, 3.4, y, 0.92, h, mauve)
        for (const [l, r] of [
          [0.2, 0.92],
          [2.2, 2.74],
          [4.08, 5.1],
        ])
          fans(k, l, y - h / 2 - 0.12, r, y + h / 2 + 0.06, combed, line)
      }
      for (const [l, r] of [
        [1.08, 2.06],
        [2.88, 3.92],
      ])
        fans(k, l, 5.86, r, 6.28, combed, line)
      k.box(split / 2 - 0.05, nine.eaves - 0.12, 0.07, split + 0.1, 0.26, 0.14, gutter)
      k.box(split / 2 - 0.08, nine.eaves - 0.04, 0.34, split + 0.2, 0.12, 0.14, gutter)

      // No. 8: painted brick, sashes set back, a dark moulded eaves board.
      const holes: Hole[] = [7.2, 9.8].flatMap((x) => [
        { x, sill: 3.95, w: 1.06, h: 1.86 },
        { x, sill: 6.62, w: 1.06, h: 1.62 },
      ])
      pierced(k, rect(split, soffit, w, eight.eaves), holes, cream, 0.12)
      for (const o of holes) {
        sashWindow(k, o.x, o.sill + o.h / 2, -0.13, o.w, o.h, 3, ivory)
        k.box(o.x, o.sill - 0.05, 0.02, o.w + 0.2, 0.1, 0.24, '#efeade')
      }
      const mid = (split + w) / 2,
        run = w - split
      k.box(mid, eight.eaves - 0.2, 0.05, run, 0.14, 0.1, gutter)
      k.box(mid, eight.eaves - 0.06, 0.12, run, 0.14, 0.24, gutter)
      for (let i = 0; i < 28; i++)
        k.box(split + ((i + 0.5) * run) / 28, eight.eaves - 0.16, 0.13, 0.09, 0.07, 0.08, gutter)
      k.box(mid, eight.eaves + 0.03, 0.27, run, 0.07, 0.2, lead)
      downpipe(k, w - 0.1, soffit + 0.7, eight.eaves - 0.1, gutter, 0.1)

      // Covered walk: fascia, posts, ceiling and the shop windows behind.
      fascia(k, -0.02, split, soffit, 3.36, sea)
      fascia(k, split, w, soffit, 3.36, black)
      posts(k, ninePosts, foot, sea, slate)
      posts(k, eightPosts, foot, black, black)
      const ceil = soffit + 0.015
      k.tri([0, ceil, 0], [left(deep), ceil, -deep], [w, ceil, -deep], '#dcd8ce')
      k.tri([0, ceil, 0], [w, ceil, -deep], [w, ceil, 0], '#dcd8ce')
      lamps(k, 0.6, w - 0.4, 6, -1.2)
      const sign = { border: false, weight: 400, height: 0.74, pixelsPerMetre: 300, font: 'Georgia, serif' }
      k.sign(2.62, 2.98, 0.023, 3.3, 0.3, 'CATHERINE JONES of CAMBRIDGE', '#7f9fa0', '#4a2f33', 0, sign)
      for (const s of [0.42, 4.95])
        k.sign(s, 2.98, 0.023, 0.2, 0.26, '9', '#7f9fa0', '#4a2f33', 0, { ...sign, height: 0.8 })
      k.sign(w - 0.85, 2.98, 0.023, 1.0, 0.18, '8 Bridge St', '#292d34', '#e8e6df', 0, {
        border: false,
        weight: 400,
        height: 0.8,
        pixelsPerMetre: 300,
      })
      const z = -deep,
        head = 2.5,
        inner = left(deep)
      board(k, inner, head - 0.02, split, soffit, z + 0.02, sea)
      board(k, split, head - 0.02, w, soffit, z + 0.02, black)
      const g9 = foot(2.4),
        g8 = foot(8.6)
      archedLights(k, inner, 3.62, 3, { foot: g9, sill: g9 + 0.62, head, z, paint: sea, riser: slate })
      necklaces(k, inner + 0.15, 3.5, g9 + 0.68, z - 0.02)
      shopDoor(k, 3.66, 4.66, g9, head, z, sea, 'shopWindow:#8f8467')
      board(k, 4.66, base, split, head, z + 0.03, sea)
      shopDoor(k, split, 6.2, g8, head, z, sea, 'shopWindow:#5a5f66')
      k.box(6.7, (base + head) / 2, z - 0.02, 1.0, head - base, 0.16, 'stock:#8b7059')
      archedLights(k, 7.2, 10.1, 2, {
        foot: g8,
        sill: g8 + 0.55,
        head,
        z,
        paint: black,
        riser: black,
        glow: 'shopWindow:#6d6048',
      })
      shopDoor(k, 10.14, 11.1, g8, head, z, black, 'shopWindow:#6d6048')
      board(k, 11.1, base, w, head, z + 0.03, black)

      // Roof of the street range. The one over No. 8 stands higher.
      for (const [l, r, r0, o] of [
        [-0.16, split, 0, nine],
        [split, w + 0.12, split, eight],
      ] as const) {
        const grade = (o.ridge - o.eaves) / (o.at + 0.32),
          back = o.at + (o.ridge - (valley > 0 ? nine.eaves : 0)) / grade,
          ridgeLeft = r0 ? l : left(o.at) - 0.16
        pitch(
          k,
          [at(l, o.eaves, -0.32), at(r, o.eaves, -0.32), at(r, o.ridge, o.at), at(ridgeLeft, o.ridge, o.at)],
          tile
        )
        pitch(
          k,
          [
            at(ridgeLeft, o.ridge, o.at),
            at(r, o.ridge, o.at),
            at(r, nine.eaves, back),
            at(r0 ? l : left(back) - 0.16, nine.eaves, back),
          ],
          tile
        )
        k.box((ridgeLeft + r) / 2, o.ridge + 0.02, -o.at, r - ridgeLeft, 0.13, 0.22, '#6e5243')
      }
      const drop = (o: typeof nine) => o.at + (o.ridge - nine.eaves) / ((o.ridge - o.eaves) / (o.at + 0.32))
      k.at(split - 0.01, 0, 0, -Math.PI / 2, () =>
        plate(
          k,
          [
            [0.32, nine.eaves - 0.05],
            [0.32, eight.eaves + 0.03],
            [-eight.at, eight.ridge + 0.05],
            [-drop(eight), nine.eaves],
            [-drop(nine), nine.eaves - 0.05],
            [-nine.at, nine.ridge - 0.05],
          ],
          [],
          lead
        )
      )
      // Rear wing of No. 9 and rear range of No. 8, with one valley between them.
      const ends = far + 0.16,
        s1 = (q[4][0] + q[3][0]) / 2
      const join = (o: typeof nine, h: number) => o.at + ((o.ridge - h) * (o.at + 0.32)) / (o.ridge - o.eaves)
      pitch(
        k,
        [
          at(left(drop(nine)) - 0.28, nine.eaves - 0.24, drop(nine)),
          at(left(ends) - 0.28, nine.eaves - 0.24, ends),
          at(s1, wing.ridge, ends),
          at(wing.s, wing.ridge, join(nine, wing.ridge)),
        ],
        tile
      )
      pitch(
        k,
        [
          at(wing.s, wing.ridge, join(nine, wing.ridge)),
          at(s1, wing.ridge, ends),
          at(q[3][0] + 0.22, nine.eaves - 0.18, ends - 0.35),
          at(valley, nine.eaves, q[2][1]),
          at(valley, nine.eaves, drop(nine)),
        ],
        tile
      )
      pitch(
        k,
        [
          at(valley, nine.eaves, drop(nine)),
          at(valley, nine.eaves, q[2][1] + 0.12),
          at(rear.s, rear.ridge, q[2][1] + 0.12),
          at(rear.s, rear.ridge, join(eight, rear.ridge)),
        ],
        tile
      )
      pitch(
        k,
        [
          at(w + 0.12, eight.eaves, join(eight, eight.eaves)),
          at(w + 0.1, eight.eaves, q[1][1] + 0.12),
          at(rear.s, rear.ridge, q[1][1] + 0.12),
          at(rear.s, rear.ridge, join(eight, rear.ridge)),
        ],
        tile
      )
      k.box(rear.s, rear.ridge + 0.02, -7.5, 0.22, 0.12, 8.4, '#6e5243')
      k.rod(...at(wing.s, wing.ridge + 0.03, 3.6), ...at(s1, wing.ridge + 0.03, ends), 0.09, '#6e5243', 6)
      boxDormer(k, 8.55, 9.62, 1.12, 1.02, 0.72, 2.35, 3, ivory)
      stack(k, 7.05, -3.2, 1.35, 0.8, 10.8, 12.75, gault, 4)
      // The great stack rises from the ground behind the gable.
      const great = left(4.45) + 0.56
      k.box(great, 9.9, -4.45, 1.24, 4.6, 2.2, brown)
      k.box(great, 12.35, -4.45, 1.34, 0.12, 2.3, brown)
      k.box(great, 12.75, -4.45, 1.18, 0.7, 2.12, brown)
      stack(k, great, -4.45, 1.2, 2.14, 13.0, 13.35, brown, 5)
      stack(k, s1 - 0.05, -11.6, 0.8, 0.7, 9.9, 11.05, brown, 2)
      verge(
        k,
        at(-0.17, nine.eaves - 0.08, -0.32),
        at(left(nine.at) - 0.17, nine.ridge - 0.08, nine.at),
        gutter
      )
    })

    // The side towards the Round Church, from the far end to the street corner.
    const way = footOf(k, site, p[4], p[5])
    along(k, p[4], p[5], (run) => {
      const X = (d: number) => (run * (far - d)) / far,
        g = (d: number) => paving(k, site, p[4], p[5], X(d))
      plate(k, rect(0, way, X(13.6), nine.eaves), [], gault)
      plate(k, rect(X(13.6), way, X(5.6), nine.eaves), [], white)
      const slope = (d: number) => nine.ridge - (d - nine.at) * 0.993
      plate(
        k,
        [
          [X(5.6), way],
          [X(3.3), way],
          [X(3.3), slope(3.3)],
          [X(5.6), slope(5.6)],
        ],
        [],
        brown
      )
      k.box(X(4.45), (way + 8.6) / 2, 0.03, X(3.35) - X(5.55), 8.6 - way, 0.12, brown)
      plate(
        k,
        [
          [X(3.3), way],
          [X(deep), way],
          [X(deep), soffit],
          [run, soffit],
          [run, nine.eaves],
          [X(nine.at), nine.ridge],
          [X(3.3), slope(3.3)],
        ],
        [],
        white
      )
      // Attic sash under the ridge, and the fascia turning the corner.
      framedSash(k, X(1.95), 9.72, 0.72, 0.8, mauve, 2, 0.07)
      verge(k, [run + 0.32, nine.eaves - 0.08, 0.16], [X(nine.at), nine.ridge - 0.06, 0.16], gutter)
      fascia(k, X(3.3), run + 0.02, soffit, 3.36, sea)
      const g2 = g(2.8)
      archedLights(k, X(3.25), X(deep) - 0.02, 1, {
        foot: g2,
        sill: g2 + 0.62,
        head: 2.5,
        z: 0.02,
        paint: sea,
        riser: slate,
      })
      board(k, X(3.3), 2.48, X(deep), soffit, 0.03, sea)
      downpipe(k, X(5.78), g(5.8), nine.eaves - 0.2, gutter, 0.1)
      downpipe(k, X(0.14), 3.4, nine.eaves - 0.1, gutter, 0.1)
      k.box(X(9.6), nine.eaves - 0.17, 0.24, X(3) - X(16), 0.11, 0.13, gutter)

      // Three tall sashes over the path, smaller ones above, and combed panels between.
      for (const d of [7.6, 9.9, 12.2]) framedSash(k, X(d), g(d) + 2.2, 0.98, 1.72, mauve)
      for (const d of [6.95, 12.2]) {
        framedSash(k, X(d), 4.95, 0.86, 1.36, mauve)
        framedSash(k, X(d), 7.12, 0.86, 1.2, mauve)
      }
      for (const [d, half] of [
        [6.48, 0.32],
        [8.75, 0.34],
        [11.05, 0.34],
        [13.18, 0.26],
      ])
        fans(k, X(d) - half, g(d) + 1.2, X(d) + half, g(d) + 3.25, combed, line)
      for (const [d, half] of [
        [8.35, 0.6],
        [9.75, 0.6],
        [11.05, 0.5],
      ])
        fans(k, X(d) - half, 4.2, X(d) + half, 5.85, combed, line)
      for (const d of [14.9]) {
        framedSash(k, X(d), g(d) + 2.2, 0.8, 1.4, ivory, 2, 0.06)
        framedSash(k, X(d), 5, 0.8, 1.3, ivory, 2, 0.06)
      }
      // Rail along the wall, where cycles are left.
      if (k.scope === 'district') {
        const { from, to, out, high } = sideRail
        k.rod(X(to), g(to) + high, out, X(from), g(from) + high, out, 0.028, black, 6)
        for (let i = 0; i <= 5; i++) {
          const d = from + ((to - from) * i) / 5
          k.rod(X(d), g(d) - 0.05, out, X(d), g(d) + high, out, 0.022, black, 6)
        }
        for (const d of [from, to]) k.rod(X(d), g(d) + high, 0, X(d), g(d) + high, out, 0.022, black, 6)
      }
    })

    // Backs in grey brick.
    const back = (i: number, paint: (run: number, low: number) => void) =>
      along(k, p[i], p[(i + 1) % 6], (run) => paint(run, footOf(k, site, p[i], p[(i + 1) % 6])))
    const sash = (x: number, y: number, h = 1.3) => framedSash(k, x, y, 0.85, h, ivory, 2, 0.06)
    // The covered walk goes on below this side into the next building.
    back(0, (run, low) =>
      plate(
        k,
        [
          [0, soffit],
          [deep, soffit],
          [deep, low],
          [run, low],
          [run, eight.eaves],
          [0, eight.eaves],
        ],
        [],
        gault
      )
    )
    back(1, (run, low) => {
      const apex = q[1][0] - rear.s
      plate(
        k,
        [
          [0, low],
          [run, low],
          [run, nine.eaves],
          [apex, rear.ridge],
          [0, eight.eaves],
        ],
        [],
        gault
      )
      for (const y of [1.9, 4.9, 7.4]) for (const x of [1.6, 4.3]) sash(x, y)
      sash(apex, 9.7, 0.9)
    })
    back(2, (run, low) => {
      plate(k, rect(0, low, run, nine.eaves), [], gault)
      for (const y of [2, 4.9, 7.1]) sash(2.1, y)
    })
    back(3, (run, low) => {
      plate(
        k,
        [
          [0, low],
          [run, low],
          [run, nine.eaves],
          [run / 2, wing.ridge],
          [0, nine.eaves],
        ],
        [],
        gault
      )
      for (const y of [4.9, 7.1]) sash(run / 2, y)
    })
    return true
  },
}

/** Busts and stands of the jeweller, as in the view of August 2022. */
function necklaces(k: Kit, l: number, r: number, y: number, z: number) {
  const tints = ['#e9e4d8', '#d8703a', '#e9e4d8', '#cfc9b9', '#8f959b', '#e9e4d8', '#d8703a']
  const n = tints.length
  k.box((l + r) / 2, y, z - 0.01, r - l, 0.04, 0.06, '#d9d2c2')
  tints.forEach((tint, i) => {
    const x = l + ((i + 0.5) * (r - l)) / n
    if (i % 3 === 0) k.box(x, y + 0.24, z, 0.26, 0.34, 0.015, '#f2efe8', -0.12, 0, 0.12)
    else {
      k.box(x, y + 0.12, z, 0.16, 0.18, 0.03, tint)
      k.box(x, y + 0.27, z, 0.07, 0.14, 0.03, tint)
    }
  })
}
export default model
