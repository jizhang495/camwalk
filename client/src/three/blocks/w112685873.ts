import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { tiles } from '../regional/selwynRange'
import { fill, hood, light, pierced, rake, type Light, type Line } from '../regional/selwynStone'
import { facing } from '../regional/westRoadMusic'
import { walkHeight } from '../walkHeight'
import type { Point } from './botolphMasonry'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// 17 West Road, a large red brick house behind the Faculty of Music, now in
// University use. Two undated views from the air on the Selwyn College site,
// one of them from 2017 by its file name, show the west gable, the north
// slope with two white dormers, the tall stacks and the canted porch. The
// 2022 surface gives every ridge. The windows of the north, east and south
// fronts are estimates. No source for the architect or the date was found.
// https://www.sel.cam.ac.uk/node/5626
const red = 'brick:#d2a591',
  moulded = 'brick:#8f6f63',
  tile = 'slate:#a08d86',
  ridgeTile = 'brick:#a5705e',
  white = 'enamel:#efece2',
  lead = 'metal:#6d7780',
  iron = 'metal:#252725',
  reveal = 'brick:#b08a7a'

// The plan stands 6.6 degrees off the map. U runs east and V south.
const centre: Vec2 = [-691, 243],
  turn = 0.115
const eave = 5.97,
  ridge = 11.85,
  crest = -1
const north = { v: -6.2, tan: (ridge - eave) / 5.2 },
  south = { v: 5, tan: (ridge - eave) / 6 }
const cross = { u: 0.7, half: 3.73, top: 11 },
  crossTan = (cross.top - eave) / cross.half
const wing = { v: -7.4, top: 9.4, eave: 5.6, end: 10.9, tan: (9.4 - 5.6) / 3.1 }
const strings = [3.15, 5.62]

type Pane = { x: number; w: number; sill: number; head: number; lights?: 1 | 2 | 3 }
const ground = (x: number, w = 1.15, lights: 1 | 2 | 3 = 2): Pane => ({ x, w, sill: 0.75, head: 2.6, lights }),
  first = (x: number, w = 1.05, lights: 1 | 2 | 3 = 2): Pane => ({ x, w, sill: 3.75, head: 5.4, lights })

/** One wall with real openings, white sashes and moulded brick strings. */
function wall(k: Kit, w: number, low: number, top: Line, panes: Pane[], more: Light[] = [], bands = strings) {
  const holes = panes.map((o) => light(o.x, o.w, o.sill, o.head, 0, 0.13, reveal))
  pierced(k, -w / 2, w / 2, low, top, red, [...holes, ...more])
  for (const { x, w: wide, sill, head, lights = 2 } of panes) {
    // The frame runs a little way into the brick.
    sashWindow(k, x, (sill + head) / 2, -0.13, wide + 0.014, head - sill, lights, white)
    k.box(x, sill - 0.036, 0.03, wide + 0.18, 0.088, 0.16, moulded)
    k.box(x, head + 0.12, 0.012, wide + 0.24, 0.24, 0.03, moulded)
  }
  // A string in a gable stops at the tiles on both sides.
  const wide = (y: number): Vec2 => {
    if (typeof top === 'number' || top.length < 3 || y <= top[0][1]) return [-w / 2, w / 2]
    const [[l, foot], [x, apex], [r]] = top,
      t = (y + 0.06 - foot) / (apex - foot)
    return [l + (x - l) * t, r + (x - r) * t]
  }
  for (const y of bands) {
    const [l, r] = wide(y)
    k.box((l + r) / 2, y, 0.025, r - l + 0.05, 0.11, 0.08, moulded)
  }
  k.box(0, (low + 0.42) / 2, 0.025, w + 0.05, 0.42 - low, 0.07, red)
  k.box(0, 0.45, 0.03, w + 0.05, 0.07, 0.09, moulded)
}

const gable = (w: number, foot: number, apex: number, x = 0): Vec2[] => [
  [-w / 2, foot],
  [x, apex],
  [w / 2, foot],
]
/** Moulded brick under the tiles on both rakes. */
function verge(k: Kit, w: number, foot: number, apex: number, x = 0) {
  for (const s of [-1, 1]) rake(k, (s * (w + 0.3)) / 2, foot - 0.22, x, apex - 0.09, 0.2, 0.07, 0.16, moulded)
}

/** Tall ribbed stack with oversailing courses and a row of pots. */
function stack(k: Kit, u: number, v: number, low: number, top: number, w: number, d: number, pots: number) {
  k.at(u, 0, v, 0, () => {
    k.box(0, (low + top) / 2, 0, w, top - low, d, red)
    for (const s of [-1, 1]) {
      for (const t of [-1, 0, 1])
        k.box(t * (w / 2 - 0.13), (low + top) / 2 - 0.2, (s * d) / 2, 0.2, top - low - 0.4, 0.12, red)
      k.box((s * w) / 2, (low + top) / 2 - 0.2, 0, 0.12, top - low - 0.4, 0.24, red)
    }
    for (const [y, by] of [
      [top - 0.62, 0.1],
      [top - 0.3, 0.16],
      [top - 0.17, 0.26],
      [top - 0.04, 0.18],
    ])
      k.box(0, y, 0, w + by, 0.12, d + by, moulded)
    for (let i = 0; i < pots; i++)
      k.cyl(((i + 0.5) / pots - 0.5) * (w - 0.1), top + 0.2, 0, 0.1, 0.13, 0.44, '#a86044', 8)
    // Lead flashing along the tiles.
    k.box(0, low + 0.3, 0, w + 0.06, 0.12, d + 0.06, lead)
  })
}

function dormer(k: Kit, u: number) {
  const v = -4.35,
    foot = ridge - (crest - v) * north.tan,
    head = foot + 1.18,
    w = 1.25
  const back = (y: number) => crest - (ridge - y) / north.tan
  k.at(u, 0, v, Math.PI, () => {
    k.box(0, (foot + head) / 2, -0.06, w, head - foot + 0.1, 0.12, white)
    for (const s of [-1, 1]) sashWindow(k, s * 0.27, (foot + head) / 2 + 0.02, 0.0, 0.5, 0.96, 1, white)
    k.box(0, head + 0.05, 0.04, w + 0.22, 0.11, 0.3, white)
    k.box(0, foot - 0.03, 0.06, w + 0.1, 0.07, 0.24, lead)
  })
  const l = u - w / 2,
    r = u + w / 2
  // Boarded cheeks run back into the tiles.
  k.tri([l, foot, v], [l, head, v], [l, head, back(head)], white)
  k.tri([r, foot, v], [r, head, back(head)], [r, head, v], white)
  const e = 0.14,
    peak = head + 0.72,
    y = head + 0.1
  const front = v - e - 0.06
  const a: Point = [l - e, y, front],
    b: Point = [r + e, y, front],
    hip: Point = [u, peak, front + 0.75],
    end: Point = [u, peak, back(peak)]
  tiles(k, [a, b, hip], tile)
  tiles(k, [a, hip, end, [l - e, y, back(y)]], tile)
  tiles(k, [b, hip, end, [r + e, y, back(y)]], tile)
}

const model: BuildingDetail = {
  id: 'w112685873',
  name: '17 West Road',
  view: [-706.5, 233.6, -701.5, 238.4, 4.5],
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const p = site.points,
      level = foundationLevel(site),
      street = k.scope === 'district'
    const base = (a: Vec2, b: Vec2) => (street ? wallProfile(a, b, level, -0.12).base : -0.12)

    k.at(centre[0], 0, centre[1], turn, () => {
      const over = 0.24
      const mainN = (v: number) => ridge - (crest - v) * north.tan,
        mainS = (v: number) => ridge - (v - crest) * south.tan
      const at = (u: number, v: number, y: number): Point => [u, y, v]
      const W = -9.12 - over,
        E = 9.55 + over,
        n = north.v - over,
        s = south.v + over
      tiles(k, [at(W, n, mainN(n)), at(E, n, mainN(n)), at(E, crest, ridge), at(W, crest, ridge)], tile)
      // The south gable meets the main slope in two valleys.
      const reach = (cross.top - mainS(s)) / crossTan,
        meet = crest + (ridge - cross.top) / south.tan
      const [l, r] = [cross.u - reach, cross.u + reach]
      tiles(
        k,
        [
          at(W, s, mainS(s)),
          at(l, s, mainS(s)),
          at(cross.u, meet, cross.top),
          at(cross.u, crest, ridge),
          at(W, crest, ridge),
        ],
        tile
      )
      tiles(
        k,
        [
          at(r, s, mainS(s)),
          at(E, s, mainS(s)),
          at(E, crest, ridge),
          at(cross.u, crest, ridge),
          at(cross.u, meet, cross.top),
        ],
        tile
      )
      const out = 7.9 + over
      for (const u of [l, r])
        tiles(
          k,
          [at(u, out, mainS(s)), at(u, s, mainS(s)), at(cross.u, meet, cross.top), at(cross.u, out, cross.top)],
          tile
        )

      // North wing, hipped towards the east, and the low rooms beyond it.
      const slope = (v: number) => wing.top - Math.abs(v - wing.v) * wing.tan
      const [a, b] = [-10.5 - over, -4.3 + over],
        w0 = -over,
        w1 = wing.end + over,
        hip = 7.9
      tiles(
        k,
        [at(w0, a, slope(a)), at(w1, a, slope(a)), at(hip, wing.v, wing.top), at(w0, wing.v, wing.top)],
        tile
      )
      tiles(
        k,
        [at(w0, b, slope(b)), at(w1, b, slope(b)), at(hip, wing.v, wing.top), at(w0, wing.v, wing.top)],
        tile
      )
      tiles(k, [at(w1, a, slope(a)), at(w1, b, slope(b)), at(hip, wing.v, wing.top)], tile)
      tiles(
        k,
        [at(wing.end, -10.85, 3.05), at(17.3, -10.85, 2.42), at(17.3, -4.1, 2.42), at(wing.end, -4.1, 3.05)],
        tile
      )

      for (const [c, d] of [
        [at(W, crest, ridge), at(E, crest, ridge)],
        [at(cross.u, meet, cross.top), at(cross.u, out, cross.top)],
        [at(w0, wing.v, wing.top), at(hip, wing.v, wing.top)],
        [at(hip, wing.v, wing.top), at(w1, a, slope(a))],
        [at(hip, wing.v, wing.top), at(w1, b, slope(b))],
      ])
        k.rod(...c, ...d, 0.09, ridgeTile, 6)
      // Black gutters under the level eaves.
      const gutter = (u: number, U: number, v: number, y: number) =>
        k.box((u + U) / 2, y - 0.05, v, U - u, 0.11, 0.12, iron)
      gutter(-8.2, 0, n, mainN(n))
      gutter(W + 0.2, l, s, mainS(s))
      gutter(r, E - 0.2, s, mainS(s))
      gutter(0, w1, a, slope(a))
      for (const x of [-7.7, -0.35]) k.rod(x, 0, north.v - 0.09, x, 5.85, north.v - 0.09, 0.045, iron, 6)

      // The upper walls that stand clear of the mapped outline: both end gables.
      facing(k, [-9.12, north.v], [-9.12, south.v], (w) => {
        const x = crest - (north.v + south.v) / 2
        wall(
          k,
          w,
          -0.3,
          gable(w, eave, ridge, x),
          [{ x: x + 0.05, w: 1.1, sill: 7.95, head: 9.1 }],
          [],
          [...strings, 7.5]
        )
        verge(k, w, eave, ridge, x)
        // The stringcourse at the attic floor returns along the gable foot.
        k.box(0, 5.5, 0.045, w, 0.07, 0.11, moulded)
      })
      facing(k, [9.55, south.v], [9.55, north.v], (w) => {
        const x = (north.v + south.v) / 2 - crest
        wall(
          k,
          w,
          -0.3,
          gable(w, eave, ridge, x),
          [ground(-3.4), ground(-0.6, 1.7, 3), first(-3.4), first(-0.6), { x, w: 1.1, sill: 7.95, head: 9.1 }],
          [],
          [...strings, 7.5]
        )
        verge(k, w, eave, ridge, x)
      })
      // Short return to the south wall, which stands a little further out
      facing(k, [9.66, 5.25], [9.55, 4.98], (w) => pierced(k, -w / 2, w / 2, -0.3, 5.7, red, []))
      facing(k, [0, -10.5], [0, -4.3], (w) => {
        wall(k, w, -0.3, gable(w, wing.eave, wing.top), [ground(-1.1, 0.95), first(-1.1, 0.95)])
        verge(k, w, wing.eave, wing.top)
      })
      facing(k, [wing.end, -4.3], [wing.end, -10.5], (w) => wall(k, w, -0.3, wing.eave, [first(0.9)]))
      facing(k, [9.55, -4.3], [wing.end, -4.3], (w) => wall(k, w, -0.3, wing.eave, []))

      stack(k, -6.9, -2.6, 9.4, 13.5, 1.15, 0.72, 3)
      stack(k, 2.1, crest, 11, 13.6, 1.5, 0.8, 4)
      stack(k, 1.1, -9.1, 6.8, 11.9, 0.75, 1.05, 2)
      for (const u of [-2.4, 0.75]) dormer(k, u)
    })

    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length],
        low = base(a, b)
      // Both end gables and the west end of the wing are painted above.
      if (i === 0 || i === 6 || i === 10) return
      facing(k, a, b, (w) => {
        if (i === 1) wall(k, w, low, eave, [ground(-1.5, 1.7, 3), ground(1.6), first(-1.5), first(1.6)])
        else if (i === 2 || i === 4) wall(k, w, low, eave, i === 4 ? [first(0, 0.9)] : [])
        else if (i === 3) {
          wall(
            k,
            w,
            low,
            gable(w, eave, cross.top),
            [
              ground(-1.25, 1.1),
              ground(0, 1.1),
              ground(1.25, 1.1),
              first(-1.7),
              first(1.7),
              { x: 0, w: 1.6, sill: 7.35, head: 8.6, lights: 3 },
            ],
            [],
            [...strings, 6.95]
          )
          verge(k, w, eave, cross.top)
        } else if (i === 5) wall(k, w, low, eave, [ground(0, 1.7, 3), first(-1.2), first(1.2)])
        else if (i === 7) {
          const x = -w / 2 + 1.4
          k.at((x + w / 2) / 2, 0, 0, 0, () =>
            wall(
              k,
              w / 2 - x,
              low,
              [
                [-(w / 2 - x) / 2, 3.03],
                [(w / 2 - x) / 2, 2.42],
              ],
              [{ x: 0.6, w: 1.1, sill: 0.95, head: 2.05 }],
              [],
              []
            )
          )
        } else if (i === 8) wall(k, w, low, 2.42, [{ x: -1.3, w: 1.1, sill: 0.95, head: 2.05 }], [], [])
        else if (i === 9) {
          // The low rooms end where the wing rises. Left is east.
          const turnX = -w / 2 + 5.95,
            o = (turnX - w / 2) / 2,
            m = (turnX + w / 2) / 2
          k.at(o, 0, 0, 0, () =>
            wall(
              k,
              5.95,
              low,
              [
                [-2.975, 2.42],
                [2.975, 3.03],
              ],
              [{ x: -1.2, w: 1.1, sill: 0.95, head: 2.05 }],
              [],
              []
            )
          )
          k.at(m, 0, 0, 0, () => {
            const r = w / 2 - turnX
            wall(k, r, low, wing.eave, [
              ground(-3.6),
              ground(-0.9),
              ground(2.2),
              first(-3.6),
              first(-0.9),
              first(2.2),
            ])
          })
        } else if (i === 11)
          wall(k, w, low, eave, [ground(-2.6), ground(0.2), first(-2.6), first(0.2), first(2.6, 0.8, 1)])
        else porch(k, a, b, w, low, i, level)
      })
    })

    // Lead flat and white cornice over the canted porch.
    const [b, c, d, e] = [p[12], p[13], p[14], p[0]]
    k.tri([b[0], 5.98, b[1]], [c[0], 5.98, c[1]], [d[0], 5.98, d[1]], lead)
    k.tri([b[0], 5.98, b[1]], [d[0], 5.98, d[1]], [e[0], 5.98, e[1]], lead)
    return true
  },
}
export default model

/** The north-west corner is cut off by a narrow bay with the front door. */
function porch(k: Kit, a: Vec2, b: Vec2, w: number, low: number, i: number, level: number) {
  if (i === 13) {
    const floor =
      k.scope === 'district' ? walkHeight((a[0] + b[0]) / 2 - 0.35, (a[1] + b[1]) / 2 - 0.3) - level : 0
    const door = light(0, 1.15, Math.max(low, floor - 0.05), 1.95, 0.575, 0.5, reveal)
    wall(k, w, low, 5.72, [first(0, 0.95)], [door])
    hood(k, door, 0.03, 0.22, 0.1, moulded)
    fill(k, door, -0.5, 'enamel:#20262a')
    k.box(0, (door.sill + 1.95) / 2, -0.47, 0.98, 1.95 - door.sill, 0.06, 'enamel:#20262a')
    for (const s of [-1, 1])
      for (const y of [0.62, 1.42]) k.box(s * 0.22, floor + y, -0.43, 0.32, 0.62, 0.03, 'enamel:#30383c')
    k.box(0, 1.98, -0.45, 1.1, 0.07, 0.08, white)
    k.ball(0.38, floor + 1.02, -0.4, 0.035, 0.035, 0.035, 'metal:#b9a46a')
    k.box(0, floor - 0.02, -0.18, 1.15, 0.08, 0.7, 'stone:#b9b2a4')
  } else wall(k, w, low, 5.72, i === 14 ? [first(0, 0.7, 1)] : [])
  k.box(0, 5.84, 0.05, w + 0.2, 0.2, 0.3, white)
  k.box(0, 5.98, 0.09, w + 0.34, 0.08, 0.42, white)
}
