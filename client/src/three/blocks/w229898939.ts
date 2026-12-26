import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { board, fascia, lamps, posts, shopDoor, soffit, squareLights } from '../regional/bridgeArcade'
import { deep, pearceFrame, pearcePosts } from '../regional/bridgeArcadePlan'
import { footOf, forecourt, paving } from '../regional/bridgeRow'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { casements } from '../regional/magdaleneStreet'
import { downpipe, outline, pierced, type Hole } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Pearce Hostel of Trinity College over 6 and 7 Bridge Street, early twentieth
// century. A cream brick gable with four round arches on each of two floors and one
// more under the point. A long range of grey brick runs back beside the garden of
// the Cambridge Union and ends in a glazed stair.
// https://www.geograph.org.uk/photo/4360815 (10 January 2015)
// https://www.geograph.org.uk/photo/6939621 (21 August 2021)
// https://www.geograph.org.uk/photo/8272115 (16 March 2026, repainted posts and fascias)
// https://commons.wikimedia.org/wiki/File:The_Orator_garden_-_geograph.org.uk_-_8164116.jpg (2025, garden side)
// Roof heights follow the lidar survey. The rhythm of the garden side beyond its
// last bay, the side to the yard and the shop windows are estimates.
const cream = 'paintedStock:#f2ead0',
  trim = 'plaster:#f3ecd6',
  coping = 'stone:#d9d2bd',
  grey = 'stock:#b8b9ac',
  roof = 'slate:#58606b',
  ridgeTile = '#3c424b',
  dark = 'enamel:#2c3136',
  paint = 'enamel:#e6e2d8',
  foot0 = 'enamel:#85898a',
  white = '#efede6',
  glass = 'glass:#354153'
const eaves = 10.5,
  ridge = 14.8,
  apex = 7.53,
  sides = [-1, 1]

/** White casements under a round head: two leaves, a transom and small panes above. */
function archWindow(k: Kit, o: Hole) {
  const { x, sill, w, h } = o,
    spring = sill + h - w / 2,
    z = -0.17,
    t = 0.075
  plate(k, outline(o), [], glass, z)
  for (const s of sides)
    k.box(x + s * (w / 2 - t / 2), (sill + spring) / 2, z + 0.03, t, spring - sill, 0.09, white)
  for (const y of [sill + t / 2, spring]) k.box(x, y, z + 0.03, w - 0.02, t, 0.09, white)
  k.box(x, sill + (h - 0.04) / 2, z + 0.03, t, h - 0.04, 0.08, white)
  const n = 8,
    r = w / 2 - t / 2
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * (i + 0.5)) / n
    k.box(
      x + r * Math.cos(a),
      spring + r * Math.sin(a),
      z + 0.03,
      t,
      ((Math.PI * w) / 2 / n) * 1.05,
      0.09,
      white,
      0,
      0,
      a
    )
  }
  for (const s of sides) {
    k.box(
      x + (s * w) / 4,
      (sill + spring) / 2 + (w / 2) * 0.35,
      z + 0.02,
      0.028,
      spring - sill + w * 0.35,
      0.05,
      white
    )
    k.box(x + (s * w) / 4, sill + (spring - sill) * 0.5, z + 0.02, w / 2 - t, 0.028, 0.05, white)
  }
  k.box(x, sill - 0.05, 0.03, w + 0.24, 0.1, 0.2, trim)
}

const model: BuildingDetail = {
  id: 'w229898939',
  name: 'Pearce Hostel, 6 and 7 Bridge Street',
  aliases: ['Pearce Hostel'],
  view: [89.6, -461.3, 98.6, -458.7, 6.5],
  tenantUnverified: true,
  wall: grey,
  roof,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 8) return false
    const { F, left, right } = pearceFrame(p),
      q = p.map(F.local),
      w = F.w,
      [a, b] = [p[7], p[0]],
      base = footOf(k, site, a, b),
      foot = (s: number) => paving(k, site, a, b, s)
    const at = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    forecourt(k, a, b, 0, w, 0.7, -deep - 0.1, 'flags:#cdbfae')
    along(k, a, b, () => {
      const holes: Hole[] = [2.25, 5.77, 9.29, 12.81].flatMap((x) => [
        { x, sill: 3.86, w: 1.5, h: 1.94, arch: 0.75 },
        { x, sill: 7.08, w: 1.5, h: 2.36, arch: 0.75 },
      ])
      holes.push({ x: apex, sill: 11, w: 1.3, h: 2.1, arch: 0.65 })
      const top: Vec2[] = [
        [w, soffit],
        [w, eaves + 0.25],
        [w - 0.5, eaves + 0.25],
        [apex, ridge + 0.12],
        [0.5, eaves + 0.25],
        [0, eaves + 0.25],
        [0, soffit],
      ]
      pierced(k, top, holes, cream, 0.2)
      for (const o of holes) archWindow(k, o)
      // Raised bands frame a plain panel below the windows of the second floor and the gable.
      for (const x of [2.25, 5.77, 9.29, 12.81])
        for (const y of [6.2, 6.8]) k.box(x, y, 0.03, 2.0, 0.11, 0.08, trim)
      for (const y of [10.05, 10.72]) k.box(apex, y, 0.03, 3.1, 0.11, 0.08, trim)
      // Coped gable on kneelers, with a pointed finial.
      for (const s of sides) {
        const e = s < 0 ? 0 : w
        strip(k, [e + s * 0.02, eaves + 0.32, -0.14], [apex, ridge + 0.22, -0.14], 0.2, 0.5, coping)
        k.box(e - s * 0.24, eaves + 0.16, -0.13, 0.62, 0.3, 0.56, coping)
        k.box(e - s * 0.18, eaves - 0.08, -0.06, 0.42, 0.2, 0.34, trim)
      }
      k.box(apex, ridge + 0.4, -0.14, 0.34, 0.36, 0.5, coping)
      k.cyl(apex, ridge + 0.98, -0.14, 0.03, 0.2, 0.86, coping, 6)

      // Covered walk.
      fascia(k, 0, w, soffit, 3.42, paint, [5.05, 10.05])
      posts(k, pearcePosts, foot, paint, foot0)
      for (const [i, n] of [
        [1, '7'],
        [2, '6'],
      ] as const) {
        const [l, r] = pearcePosts[i],
          y = foot(l) + 1.5
        for (const h of [-0.15, 0.15]) k.box((l + r) / 2, y + h, -0.02, r - l - 0.04, 0.014, 0.012, dark)
        k.sign((l + r) / 2, y, -0.022, 0.2, 0.2, n, '#e6e2d8', '#2c3136', 0, {
          border: false,
          weight: 400,
          height: 0.9,
          pixelsPerMetre: 500,
          font: 'Georgia, serif',
        })
      }
      const [l, r] = [left(deep), right(deep)]
      const ceil = soffit + 0.015
      k.tri([0, ceil, 0], [l, ceil, -deep], [r, ceil, -deep], '#dedace')
      k.tri([0, ceil, 0], [r, ceil, -deep], [w, ceil, 0], '#dedace')
      lamps(k, 0.6, w - 0.6, 8, -1.2)
      const z = -deep,
        head = 2.45,
        g = foot(7.5)
      board(k, l, head - 0.02, r, soffit, z + 0.02, paint)
      board(k, l, base, 0.85, head, z + 0.03, cream)
      const glow = 'shopWindow:#a89a7d'
      squareLights(k, 0.85, 3.9, 3, { foot: g, sill: g + 0.3, head, z, paint: dark, riser: dark, glow })
      shopDoor(k, 3.9, 5.7, g, head, z, dark, glow)
      squareLights(k, 5.7, 8.1, 2, { foot: g, sill: g + 0.3, head, z, paint: dark, riser: dark, glow })
      board(k, 8.1, base, 8.7, head, z + 0.03, cream)
      squareLights(k, 8.7, 10.9, 2, { foot: g, sill: g + 0.3, head, z, paint: dark, riser: dark, glow })
      shopDoor(k, 10.9, 12.4, g, head, z, dark, glow)
      squareLights(k, 12.4, 14.4, 2, { foot: g, sill: g + 0.3, head, z, paint: dark, riser: dark, glow })
      board(k, 14.4, base, r, head, z + 0.03, cream)
    })

    // Main roof from the gable back to its end above the yard, and the lower wing beyond.
    const s1 = 4.77,
      end = 43.9,
      low = eaves - 0.12,
      over = 0.26
    pitch(
      k,
      [at(-over, low, 0.1), at(left(end) - over, low, end), at(s1, ridge, end), at(apex, ridge, 0.1)],
      roof
    )
    pitch(
      k,
      [at(w + over, low, 0.1), at(right(end) + over, low, end + 0.5), at(s1, ridge, end), at(apex, ridge, 0.1)],
      roof
    )
    const crest = strip
    crest(k, at(apex, ridge + 0.03, 0.1), at(s1, ridge + 0.03, end), 0.12, 0.22, ridgeTile)
    const wing = 12.6,
      mid = 48.3,
      [r0, r1, r2] = [at(0.95, wing, 43.2), at(0.72, wing, mid), at(0.5, wing, 53.05)]
    pitch(k, [at(left(43.2) - over, low, 43.2), at(q[6][0] - over, low, mid + 0.15), r1, r0], roof)
    pitch(k, [at(q[5][0] - over, low, mid), at(q[4][0] - over, low, 52.9), r2, r1], roof)
    pitch(k, [at(q[2][0] + over, low, 43.4), at(q[3][0] + over, low, 53.3), r2, r0], roof)
    k.tri(at(q[6][0] - over, low, mid + 0.14), at(q[5][0] + 0.4, low, mid + 0.14), r1, grey)
    crest(k, at(0.95, wing + 0.03, 43.6), at(0.5, wing + 0.03, 53.05), 0.12, 0.22, ridgeTile)

    // Grey brick walls. Each is drawn from its left end as seen from outside.
    const wall = (m: Vec2, n: Vec2, paintWall: (run: number, foot: number) => void) =>
      along(k, m, n, (run) => paintWall(run, footOf(k, site, m, n)))
    const window = (x: number, y: number, h = 1.5) => {
      k.at(0, 0, 0.01, 0, () => casements(k, x, y, 1.5, h, white, 2, 1, 2))
      k.box(x, y - h / 2 - 0.06, 0.04, 1.72, 0.1, 0.16, 'brick:#5f6068')
      k.box(x, y + h / 2 + 0.11, 0.004, 1.74, 0.22, 0.02, 'stock:#a99c80')
    }
    const gutters = (run: number) => {
      k.box(run / 2, eaves - 0.14, 0.06, run, 0.24, 0.12, dark)
      k.box(run / 2, eaves - 0.06, 0.25, run, 0.11, 0.13, dark)
    }
    wall(p[6], p[7], (run, f) => {
      // The covered walk passes below its front end.
      const way = run - (deep * run) / q[6][1]
      plate(
        k,
        [
          [0, f],
          [way, f],
          [way, soffit],
          [run, soffit],
          [run, eaves],
          [0, eaves],
        ],
        [],
        grey
      )
      gutters(run - 0.6)
      // The front twelve metres stand against No. 8.
      for (let i = 0; i < 9; i++) for (const y of [2.05, 5.3, 8.55]) window(2.5 + i * 3.8, y)
      for (const x of [0.25, 11.95, 23.35, 34.75]) downpipe(k, x, f, eaves - 0.2, dark, 0.1)
    })
    wall(p[0], p[1], (run, f) => {
      plate(k, rect(0, f, run, eaves), [], grey)
      gutters(run)
      for (let i = 0; i < 8; i++) for (const y of [5.3, 8.55]) window(15.5 + i * 3.8, y)
      for (let i = 0; i < 4; i++) window(27 + i * 3.8, 2.05)
      downpipe(k, 25, f, eaves - 0.2, dark, 0.1)
    })
    const gableTop = (s: number) =>
      ridge - ((ridge - eaves) * Math.abs(s - s1)) / (s < s1 ? s1 - left(end) : right(end) - s1)
    wall(p[1], p[2], (run, f) => {
      const cut = q[1][0] - s1
      plate(
        k,
        [
          [0, f],
          [run, f],
          [run, gableTop(q[1][0] - run)],
          ...(cut < run ? [[cut, ridge] as Vec2] : []),
          [0, eaves],
        ],
        [],
        grey
      )
      for (const y of [8.55, 11.1]) window(run - 2.2, y, 1.3)
    })
    // The end of the main roof above the lower wing.
    const [u, v] = [F.map([q[2][0], 43.75]), F.map([left(43.75), 43.75])]
    along(k, u, v, (run) =>
      plate(
        k,
        [
          [0, eaves - 0.3],
          [run, eaves - 0.3],
          [run, eaves],
          [q[2][0] - s1, ridge],
          [0, gableTop(q[2][0])],
        ],
        [],
        grey
      )
    )
    wall(p[2], p[3], (run, f) => {
      plate(k, rect(0, f, run, eaves), [], grey)
      gutters(run)
      for (const x of [2.4, 6.6]) for (const y of [5.3, 8.55]) window(x, y)
    })
    wall(p[3], p[4], (run, f) => {
      plate(
        k,
        [
          [0, f],
          [run, f],
          [run, eaves],
          [run / 2, wing - 0.02],
          [0, eaves],
        ],
        [],
        grey
      )
      window(run / 2, 8.55)
      window(run / 2, 5.3)
    })
    // The glazed stair beside the way in to the Union, between two walls of brick.
    wall(p[4], p[5], (run, f) => {
      const pier = 1.35
      plate(k, rect(0, f, pier, eaves + 0.35), [], grey)
      k.box(pier / 2, eaves + 0.38, -0.2, pier + 0.12, 0.12, 0.6, coping)
      plate(k, rect(pier, 10.05, run, eaves), [], dark, -0.02)
      k.at(pier, 0, 0, Math.PI / 2, () => plate(k, rect(0, f, 0.35, eaves + 0.35), [], grey))
      k.at(run, 0, 0, -Math.PI / 2, () => plate(k, rect(-0.4, f, 0, eaves), [], grey))
      const l = pier,
        z = -0.3,
        n = 3,
        rows = 9
      k.box((l + run) / 2, (f + 10.05) / 2, z - 0.04, run - l, 10.05 - f, 0.03, 'glass:#3d5262')
      for (let i = 0; i <= n; i++)
        k.box(l + ((run - l) * i) / n, (f + 10.05) / 2, z, i % n ? 0.05 : 0.12, 10.05 - f, 0.08, dark)
      for (let i = 0; i <= rows; i++)
        k.box((l + run) / 2, f + ((10.05 - f) * i) / rows, z, run - l, i % 3 ? 0.045 : 0.09, 0.07, dark)
      k.box((l + run) / 2, 10.1, -0.14, run - l, 0.14, 0.36, dark)
    })
    wall(p[5], p[6], (run, f) => {
      plate(k, rect(0, f, run, eaves), [], grey)
    })
    return true
  },
}
export default model
