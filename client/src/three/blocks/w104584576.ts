import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { storeLamp } from '../regional/kingStreetEastPlan'
import { box, iron, type Face } from '../regional/kingStreetSouth'
import { coat } from '../regional/homeFinish'
import { plate } from '../regional/magdaleneRiver'
import { cover, strip } from '../regional/wallFrame'
import { elevation, mix, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The black weatherboarded store of the park keepers beside Milton's Walk, with its lamp.
// Two photographs of 1 June 2023 show the doors, the boards and the felt roof.
// https://www.geograph.org.uk/photo/7662523
// https://www.geograph.org.uk/photo/7662524
// Heights follow the 2022 surface. The two sides towards the playground are estimates.
const sides = [-1, 1],
  tar = 'matte:#29292c',
  tones = ['matte:#29292c', 'matte:#27272a', 'matte:#2b2b2e'],
  felt = coat('felt:#5d605a'),
  eaves = 2.3,
  ridge = 4.02,
  course = 0.155
// Corners as seen from the path: the doors are on the south-west side.
const a: Vec2 = [459.8, -312.6],
  b: Vec2 = [465.9, -309.8],
  c: Vec2 = [468.5, -315.4],
  d: Vec2 = [462.3, -318.2]

/** Lapped boards between the foot and the eaves, following a gable where there is one. */
function boards(k: Kit, { w, base }: Face, gabled: boolean, gap?: Vec2) {
  plate(
    k,
    gabled
      ? [
          [-w / 2, base],
          [w / 2, base],
          [w / 2, eaves],
          [0, ridge],
          [-w / 2, eaves],
        ]
      : box(w, base, eaves),
    [],
    tar
  )
  const n = Math.floor(((gabled ? ridge : eaves) - 0.06) / course)
  for (let i = 0; i < n; i++) {
    const y = 0.1 + i * course,
      half = y < eaves ? w / 2 : (w / 2) * ((ridge - y - 0.17) / (ridge - eaves))
    if (half < 0.15) break
    const runs: Vec2[] =
      gap && y < 2.12
        ? [
            [-half, gap[0]],
            [gap[1], half],
          ]
        : [[-half, half]]
    for (const [l, r] of runs)
      k.box((l + r) / 2, y, 0.018, r - l, course + 0.02, 0.022, tones[(i * 5 + (gabled ? 1 : 0)) % 3], -0.09)
  }
  for (const s of sides) k.box(s * (w / 2 - 0.03), (base + eaves) / 2, 0.025, 0.09, eaves - base, 0.05, tar)
}

function doors(k: Kit, f: Face) {
  const { base, grade } = f,
    l = 0.05,
    r = 2.15,
    foot = grade(1),
    head = 2.12,
    split = foot + 1.02,
    mid = (l + r) / 2
  boards(k, f, false, [l - 0.02, r + 0.02])
  k.box(mid, (base + head) / 2, 0.01, r - l, head - base, 0.03, tar)
  for (const s of sides) {
    const x = mid + (s * (r - l)) / 4,
      w = (r - l) / 2 - 0.02
    for (let i = 0; i < 7; i++)
      for (const [y, h] of [
        [(foot + 0.05 + split) / 2, split - foot - 0.07],
        [(split + head) / 2, head - split - 0.05],
      ])
        k.box(
          x + ((i + 0.5) / 7 - 0.5) * w,
          y,
          0.034,
          w / 7 - 0.008,
          h,
          0.024,
          tones[(i + (s > 0 ? 1 : 0)) % 3]
        )
    for (const y of [foot + 0.24, split - 0.16, split + 0.18, head - 0.18])
      k.box(x, y, 0.052, w - 0.04, 0.1, 0.018, tar)
    // Strap hinges.
    for (const y of [foot + 0.24, head - 0.18])
      k.box(mid + s * ((r - l) / 2 - 0.24), y, 0.064, 0.46, 0.045, 0.012, iron)
  }
  k.box(mid + 0.02, split + 0.42, 0.075, 0.3, 0.05, 0.03, 'metal:#77787a')
  k.box(mid + 0.02, split - 0.3, 0.075, 0.26, 0.05, 0.03, 'metal:#77787a')
  k.box(r + 0.36, 1.68, 0.045, 0.21, 0.3, 0.012, '#dedcd4')
}

/** Lamp column with a glazed lantern. */
function lamp(k: Kit) {
  const [x, z] = storeLamp,
    paint = 'enamel:#1c1e1d'
  k.at(x, 0, z, 0.42, () => {
    k.cyl(0, 0.35, 0, 0.09, 0.12, 0.8, paint, 10)
    k.cyl(0, 0.78, 0, 0.115, 0.115, 0.06, paint, 10)
    k.cyl(0, 2.05, 0, 0.045, 0.07, 2.6, paint, 8)
    k.cyl(0, 3.3, 0, 0.075, 0.045, 0.08, paint, 8)
    k.box(0, 3.12, 0, 0.62, 0.035, 0.035, paint)
    k.cyl(0, 3.4, 0, 0.13, 0.06, 0.12, paint, 4)
    k.cyl(0, 3.7, 0, 0.27, 0.15, 0.5, 'glass:#dfe3dc', 4)
    for (let i = 0; i < 4; i++) {
      const t = (i * Math.PI) / 2,
        [u, v] = [Math.sin(t), Math.cos(t)]
      k.rod(0.15 * u, 3.45, 0.15 * v, 0.275 * u, 3.95, 0.275 * v, 0.014, paint, 5)
    }
    k.cyl(0, 3.97, 0, 0.29, 0.29, 0.04, paint, 4)
    k.cyl(0, 4.09, 0, 0.09, 0.27, 0.2, paint, 4)
    k.cyl(0, 4.24, 0, 0.07, 0.07, 0.12, paint, 8)
    k.ball(0, 4.35, 0, 0.04, 0.08, 0.04, paint)
  })
}

export default {
  id: 'w104584576',
  name: 'Christ’s Pieces Park Store',
  view: [457.6, -302.2, 462.6, -311.3, 2],
  wall: tar,
  roof: 'matte:#5d605a',
  mass(k, site) {
    elevation(k, site, a, b, (w, base, grade) => doors(k, { w, base, grade }))
    elevation(k, site, b, c, (w, base, grade) => boards(k, { w, base, grade }, true))
    elevation(k, site, c, d, (w, base, grade) => boards(k, { w, base, grade }, false))
    elevation(k, site, d, a, (w, base, grade) => boards(k, { w, base, grade }, true))
    // Felt runs a hand's breadth past the boards on every side.
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      deep = Math.hypot(d[0] - a[0], d[1] - a[1]),
      o = 0.14,
      spot = (u: number, v: number, y: number): Point => {
        const [x, z] = mix(mix(a, b, u / long), mix(d, c, u / long), v / deep)
        return [x, y, z]
      },
      low = eaves - (o * (ridge - eaves)) / (deep / 2)
    for (const v of [-o, deep + o]) {
      const near = [spot(-o, v, low), spot(long + o, v, low)],
        far = [spot(long + o, deep / 2, ridge), spot(-o, deep / 2, ridge)]
      cover(k, [...near, ...far], felt)
      // The same slope from below, seen under the edge.
      const under = [...near, ...far].map(([x, y, z]): Point => [x, y - 0.05, z])
      const [p, q, r, s] = v < 0 ? under : [under[1], under[0], under[3], under[2]]
      k.tri(p, r, q, tar)
      k.tri(p, s, r, tar)
      strip(
        k,
        [near[0][0], low - 0.03, near[0][2]],
        [near[1][0], low - 0.03, near[1][2]],
        0.13,
        0.03,
        '#77796f'
      )
      // Barge boards just clear of the felt.
      for (const u of [-o - 0.02, long + o + 0.02])
        strip(k, spot(u, v, low - 0.08), spot(u, deep / 2, ridge - 0.08), 0.12, 0.03, tar)
    }
    strip(k, spot(-o, deep / 2, ridge + 0.02), spot(long + o, deep / 2, ridge + 0.02), 0.05, 0.3, '#555850')
    if (k.scope === 'district') lamp(k)
    return true
  },
} satisfies BuildingDetail
