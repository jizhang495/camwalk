import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { porch, rampWalls, synagogueFits, synagogueFront, synagogueId } from '../regional/quaysideLanePlan'
import { deck, lining, pane, sides } from '../regional/quaysideLaneParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Cambridge Synagogue and Jewish Student Centre, 3 Thompson's Lane, by C. J. Eprile and
// R. J. Hersh, 1937, with a front of the 1980s: red brick with a brown glazed porch under a
// barrel vault, and the pyramid roof of the hall behind.
// https://cambridge2000.com/cambridge2000/html/2024/P6078293o.html (7 June 2024)
// The same page says that permission was given in 2026 to replace it. The model shows it as
// it stood in June 2024. The brass plates carry no lettering. Heights follow the 2022 lidar
// surface. The other walls have not been photographed and are estimates.
const red = 'stock:#e6a09c',
  old = 'stock:#bf948c',
  coping = 'portland:#b9b3a5',
  brown = 'enamel:#5b3a33',
  tile = 'slate:#c98a63',
  roofing = 'matte:#5e6365'
const low = 3.35,
  eaves = 5.2,
  apex = 7.5
/** The hall, in metres along the front and in from it. */
const hall = { l: 1.9, r: 9.8, near: 9.6, far: 18.4 }

function glazedPorch(k: Kit) {
  const { l, r } = porch,
    w = r - l,
    x = (l + r) / 2,
    z = -0.42,
    spring = 3.05,
    R = w / 2 - 0.02,
    deep = 4.2
  k.box(x, spring / 2, z - 0.04, w, spring, 0.02, 'shopWindow:#584d45')
  const posts = [l + 0.05, l + 0.68, x, r - 0.68, r - 0.05]
  for (const u of posts) k.box(u, spring / 2, z, u === x ? 0.09 : 0.1, spring, 0.1, brown)
  k.box(x, spring - 0.2, z + 0.02, w, 0.5, 0.12, brown)
  k.box(x, 0.06, z + 0.01, w, 0.14, 0.12, brown)
  for (const s of sides) {
    k.box(x + s * 0.11, 1.3, z + 0.06, 0.12, 2.6, 0.04, brown)
    k.rod(x + s * 0.18, 0.85, z + 0.12, x + s * 0.18, 1.5, z + 0.12, 0.018, 'metal:#a9a59b', 6)
  }
  // Barrel vault with a fan light at its front.
  const n = 12,
    on = (i: number, rr = R): Vec2 => [
      x - rr * Math.cos((i * Math.PI) / n),
      spring + rr * Math.sin((i * Math.PI) / n),
    ]
  for (let i = 0; i < n; i++) {
    const [a, b] = [on(i), on(i + 1)]
    k.tri([x, spring, z], [b[0], b[1], z], [a[0], a[1], z], 'glass:#8b979b')
    k.tri([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z - deep], 'glass:#9fa9a8')
    k.tri([a[0], a[1], z], [b[0], b[1], z - deep], [a[0], a[1], z - deep], 'glass:#9fa9a8')
    k.tri([x, spring, z - deep], [a[0], a[1], z - deep], [b[0], b[1], z - deep], roofing)
    for (const [t, thick] of [
      [z + 0.02, 0.16],
      [z - deep / 3, 0.06],
      [z - (2 * deep) / 3, 0.06],
      [z - deep + 0.03, 0.08],
    ]) {
      const [u, v] = [b[0] - a[0], b[1] - a[1]]
      k.box(
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2,
        t,
        Math.hypot(u, v) + 0.03,
        0.09,
        thick,
        brown,
        0,
        0,
        Math.atan2(v, u)
      )
    }
  }
  for (const i of [2, 4, 6, 8, 10]) {
    const [u, v] = on(i),
      [p, q] = on(i, 0.36)
    k.rod(p, q, z + 0.03, u, v, z + 0.03, 0.035, brown, 6)
    k.rod(u, v + 0.02, z, u, v + 0.02, z - deep, 0.025, brown, 6)
  }
  for (let i = 0; i < n; i += 2) {
    const [a, b] = [on(i, 0.36), on(i + 2, 0.36)]
    k.rod(a[0], a[1], z + 0.03, b[0], b[1], z + 0.03, 0.035, brown, 6)
  }
}

function lantern(k: Kit, x: number) {
  k.box(x, 2.62, 0.08, 0.05, 0.05, 0.18, '#1d1d1f')
  k.cyl(x, 2.36, 0.17, 0.11, 0.07, 0.3, 'glass:#c9c2a6', 6)
  k.cyl(x, 2.55, 0.17, 0.03, 0.14, 0.11, '#1d1d1f', 6)
  k.cyl(x, 2.19, 0.17, 0.07, 0.03, 0.06, '#1d1d1f', 6)
}

const model: BuildingDetail = {
  id: synagogueId,
  name: 'Cambridge Synagogue',
  view: [32.4, -616.8, 40.4, -613, 2.8],
  aliases: ['Cambridge Jewish Student Centre'],
  wall: red,
  roof: tile,
  eaves: low,
  mass(k, site) {
    const p = site.points
    if (!synagogueFits || p.length !== 6) return false
    const base = k.scope === 'building' ? -0.12 : -0.5,
      at = (s: number, d: number) => synagogueFront.map([s, d]),
      { l, r } = porch
    along(k, p[4], p[5], (w) => {
      pane(k, 0, base, l, low, 0, red)
      pane(k, r, base, w, low, 0, red)
      lining(k, l, base, r, low, 0, -0.44, red)
      glazedPorch(k)
      for (const [a, b] of [
        [0, l],
        [r, w],
      ])
        k.box((a + b) / 2, low + 0.04, -0.12, b - a + 0.06, 0.1, 0.34, coping)
      lantern(k, 1.55)
      lantern(k, 7.75)
      k.box(2.2, 1.75, 0.02, 0.72, 0.6, 0.03, 'metal:#b99a4e')
      k.box(6.75, 1.95, 0.02, 0.78, 0.44, 0.03, 'metal:#b99a4e')
      for (const x of [0.6, 9.2]) {
        k.box(x, 2.95, 0.12, 0.26, 0.14, 0.2, '#23211f')
        k.box(x, 2.93, 0.23, 0.2, 0.1, 0.02, '#c9c6ba')
      }
      // The hall and its pyramid roof stand behind, in the same frame.
      const { l: a, r: b, near, far } = hall,
        [cx, cz] = [(a + b) / 2, -(near + far) / 2]
      const ring: Vec2[] = [
        [a, -near],
        [b, -near],
        [b, -far],
        [a, -far],
      ]
      ring.forEach((q, i) => {
        const v = ring[(i + 1) % 4]
        along(k, q, v, (n) => {
          const lights = [0.22, 0.5, 0.78].map((t) => t * n)
          plate(
            k,
            rect(0, low - 0.2, n, eaves),
            lights.map((x) => rect(x - 0.5, 3.75, x + 0.5, 4.7)),
            old
          )
          for (const x of lights) {
            lining(k, x - 0.5, 3.75, x + 0.5, 4.7, 0, -0.1, old)
            k.box(x, 4.22, -0.08, 1, 0.95, 0.03, 'glass:#4a5660')
            for (const u of [-0.47, 0, 0.47]) k.box(x + u, 4.22, -0.05, 0.06, 0.95, 0.05, '#dcd8cc')
          }
          for (const [y, o] of [
            [eaves - 0.3, 0.05],
            [eaves - 0.16, 0.1],
          ])
            k.box(n / 2, y, o / 2, n + 2 * o, 0.09, o + 0.06, old)
        })
        const o = 0.32,
          grow = ([x, z]: Vec2): Point => [x + Math.sign(x - cx) * o, eaves - 0.08, z + Math.sign(z - cz) * o]
        const [A, B] = [grow(q), grow(v)]
        pitch(k, [A, B, [cx, apex, cz]], tile)
        k.box(
          (A[0] + B[0]) / 2,
          eaves - 0.12,
          (A[2] + B[2]) / 2,
          Math.abs(B[0] - A[0]) + 0.08,
          0.1,
          Math.abs(B[2] - A[2]) + 0.08,
          '#4a4038'
        )
        k.rod(...A, cx, apex + 0.03, cz, 0.1, 'matte:#a56d4e', 6)
      })
      // Square stack beside the hall.
      k.box(1.05, 5.6, -11.2, 0.95, 5.2, 0.95, old)
      k.box(1.05, 8.1, -11.2, 1.05, 0.16, 1.05, old)
      k.rod(1.05, 8.2, -11.2, 1.05, 10.4, -11.2, 0.02, 'metal:#a9aeb1', 5)
      k.box(1.05, 10.2, -11.2, 1.1, 0.02, 0.02, 'metal:#a9aeb1')
    })
    // Plain walls to the yard and the gardens.
    const plain = (a: Vec2, b: Vec2, tint: string, xs: number[]) =>
      along(k, a, b, (w) => {
        plate(
          k,
          rect(0, base, w, low),
          xs.map((x) => rect(x - 0.6, 1.15, x + 0.6, 2.45)),
          tint
        )
        for (const x of xs) {
          lining(k, x - 0.6, 1.15, x + 0.6, 2.45, 0, -0.1, tint)
          k.box(x, 1.8, -0.09, 1.2, 1.3, 0.02, 'glass:#4a5660')
          for (const u of [-0.57, 0, 0.57]) k.box(x + u, 1.8, -0.05, 0.06, 1.3, 0.06, '#dcd8cc')
          for (const y of [1.18, 2.42]) k.box(x, y, -0.052, 1.2, 0.06, 0.06, '#dcd8cc')
          k.box(x, 1.11, 0.02, 1.34, 0.08, 0.14, coping)
        }
        k.box(w / 2, low + 0.04, -0.12, w + 0.06, 0.1, 0.34, coping)
      })
    plain(p[5], p[0], red, [3.4, 7.2, 11, 14.8, 18.4])
    plain(p[0], p[1], old, [2.6, 6, 9.6, 13.2, 17])
    plain(p[1], p[2], old, [2.4, 5.2, 7.9])
    plain(p[2], p[3], old, [2.6, 7.2])
    plain(p[3], p[4], red, [3, 7])
    deck(k, [p[0], p[1], p[2], p[3], p[4], p[5]], low - 0.08, roofing)
    if (k.scope === 'building') return true
    terrain(k, () => {
      const [a, b] = rampWalls
      k.convexGround([at(2.75, 0), at(6.3, 0), at(6.3, -2.7), at(2.75, -2.7)], 0.03, 'herringbone:#b9826a')
      for (const line of [a, b])
        along(k, line[0], line[1], (w) => {
          k.box(w / 2, 0.36, 0, w, 0.82, 0.22, 'stock:#c9b3a6')
          k.box(w / 2, 0.81, 0, w + 0.06, 0.09, 0.32, coping)
        })
    })
    return true
  },
}
export default model
