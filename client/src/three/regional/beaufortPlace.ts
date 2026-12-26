import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  band,
  buff,
  clear,
  coping,
  cream,
  eave,
  eaveOut,
  flatTop,
  glazing,
  gutter,
  landings,
  lead,
  laneSlope,
  pipe,
  riverBase,
  sill,
  soffit,
  stairBay,
  stairDepth,
  stairReturn,
  stairWidth,
  storeys,
  strip,
  tile,
  twinRoof,
  wing,
  type Wing,
} from './beaufortParts'
import { footing, frame, pitch, plate, rect, wall, type Point } from './magdaleneRiver'

// The three blocks of Beaufort Place. X runs along the river front from north to south, +Z faces the
// river and Y counts from one datum for all three, so that the bands of the river front line up.
// Eaves, ridges, valleys and the flat tops of the lane side follow the 2022 height survey. It lies
// 1.4 m east of the mapped outlines, which are kept.
export const datum = 1.06

type Block = {
  k: Kit
  p: Vec2[]
  /** Paint the mapped wall i. `foot` is where its brick starts, below the ground. */
  side: (i: number, paint: (w: number, foot: number) => void, from?: number, to?: number) => void
  foot: (a: Vec2, b: Vec2) => number
}
/** Frame on the river wall, which is edge `river` of the outline. */
function block(k: Kit, site: Feature, river: number, paint: (b: Block) => void) {
  const n = site.points.length
  const f = frame(site.points[river], site.points[(river + 1) % n]),
    p = site.points.map(f.local),
    lift = datum - foundationLevel(site)
  const foot = (a: Vec2, b: Vec2) => footing(k, site, f, a, b) - lift
  k.at(f.x, lift, f.z, f.yaw, () =>
    paint({
      k,
      p,
      foot,
      // `from` and `to` carry a wall on past its corners.
      side(i, draw, from = 0, to = 0) {
        const [a, b] = [p[i], p[(i + 1) % n]]
        const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
          [x, z] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
        const [c, d]: Vec2[] = [
          [a[0] - x * from, a[1] - z * from],
          [b[0] + x * to, b[1] + z * to],
        ]
        wall(k, c, d, (wide) => draw(wide, foot(a, b)))
      },
    })
  )
  return true
}
/** Plain brick with a level or sloping top. */
const blank = (k: Kit, w: number, foot: number, left: number, right = left) =>
  plate(
    k,
    [
      [-w / 2, foot],
      [w / 2, foot],
      [w / 2, right],
      [-w / 2, left],
    ],
    [],
    buff
  )
/** Beam, soffit and gutter over the river front. */
function riverEave(k: Kit, l: number, r: number, y: number) {
  k.box((l + r) / 2, y - 0.2, -0.12, r - l, 0.3, 0.27, band)
  eave(k, l, r, 0, eaveOut - 0.02, y - 0.02)
}

/** Width of the joints between the blocks, which the map leaves open. */
const gap = 0.64,
  joint = 0.62

/** Flats 1 to 4, beside the alley. */
export function south(k: Kit, site: Feature) {
  return block(k, site, 8, ({ p, side, foot }) => {
    const l = p[8][0] - gap,
      r = p[9][0],
      floors = 2
    const [y0, y1, yv, y2] = [8.62, 10.5, 9.62, 10.35]
    const base = foot(p[8], p[9])
    riverBase(k, l, r, base, [
      { kind: 'pier', l: r - 1.6, r },
      { kind: 'void', l: 4.6, r: r - 1.6 },
      { kind: 'pier', l: 3.4, r: 4.6 },
      { kind: 'void', l: 2.2, r: 3.4 },
      { kind: 'panel', l: -4.4, r: 2.2 },
      { kind: 'void', l: -6.6, r: -4.4 },
      { kind: 'pier', l: -7.1, r: -6.6 },
      { kind: 'window', l, r: -7.1 },
    ])
    storeys(
      k,
      [
        { kind: 'pier', l: r - 0.14, r: r - 0.02 },
        { kind: 'balcony', l: 5.75, r: r - 0.14, slant: ['left'] },
        { kind: 'window', l: 3.5, r: 5.75 },
        { kind: 'pier', l: 1.3, r: 3.5 },
        { kind: 'oriel', l: -1.2, r: 1.3 },
        { kind: 'balcony', l: -5.1, r: -1.2 },
        { kind: 'pier', l: -5.85, r: -5.1 },
        { kind: 'window', l: -7.9, r: -5.85 },
        { kind: 'balcony', l, r: -7.9 },
      ],
      floors,
      1
    )
    riverEave(k, l, r, y0)
    for (const x of [2.4, -5.45]) pipe(k, x, soffit, y0 - 0.3, 0.07, false)

    // The blank end wall rises over the roof as a parapet. It turns the corner behind the balconies.
    const top = 9.95,
      back = -1.7
    side(9, (w, at) => {
      plate(
        k,
        [
          [-w / 2, at],
          [w / 2, at],
          [w / 2, top],
          [-w / 2 - back, top],
          [-w / 2 - back, y0 - 0.05],
          [-w / 2, y0 - 0.05],
        ],
        [],
        buff
      )
      coping(k, -back / 2, top, w + back)
      eave(k, -w / 2, -w / 2 - back, 0, 0.28, y0 - 0.02)
      k.box(-w / 2 + 3.1, 8.6, 0.01, 0.26, 0.26, 0.04, '#b8ad97')
    })
    k.at(r, 0, 0, Math.PI / 2, () => {
      // Back of the parapet, seen from the roofs around it.
      k.box(-back + 5.9, (top + 8.4) / 2, -0.2, 11.7, top - 8.4, 0.3, buff)
    })

    // Towards the lane, from the alley.
    const e = [p[0], p[2], p[4], p[6]].map((q) => q[1])
    const eaves = [e[0] - 0.45, e[1] - 0.45, e[3] - 0.45]
    const at = (z: number) => laneSlope(y2, z) - 0.04
    side(0, (w, base) => {
      wing(
        k,
        w,
        base,
        {
          floors,
          top: [at(e[0]), at(e[0])],
          windows: [
            [1.5, 1.05],
            [3.6, 0.95],
          ],
          oriel: 5.6,
        },
        2
      )
      eave(k, -w / 2, w / 2, 0, 0.45, at(eaves[0]) + 0.02)
    })
    side(1, (w, base) => blank(k, w, base, at(e[0]), at(e[1])))
    side(2, (w, base) => {
      landings(k, -w / 2, w / 2, floors, base, [at(e[1]), at(e[1])], { open: true })
      eave(k, -w / 2, w / 2, 0, 0.45, at(eaves[1]) + 0.02)
    })
    side(3, (w, base) => stairReturn(k, w, floors, base))
    const stair = 10.6
    side(4, (w, base) => stairBay(k, w, floors, base, stair))
    const flat = 10,
      turn = 3.45
    side(5, (w, base) => {
      blank(k, w, base, flat)
      coping(k, 0, flat, w)
    })
    side(6, (w, base) => {
      wing(k, w, base, { floors, top: [flat, at(e[3])], windows: [[2.55, 1]], oriel: 4.6, drop: turn }, 5)
      coping(k, (turn - w) / 2, flat, turn)
      eave(k, turn - w / 2, w / 2, 0, 0.45, at(eaves[2]) + 0.02)
    })
    // End of the wing over the first landing of the next block.
    side(7, (w, base) => {
      const deep = 3.1
      plate(
        k,
        [
          [-w / 2, base],
          [deep - w / 2, base],
          [deep - w / 2, at(e[3] + deep)],
          [-w / 2, at(e[3])],
        ],
        [],
        buff
      )
    })
    const x0 = p[4][0],
      x1 = p[6][0] - turn
    flatTop(k, x0 - 4.95, x0 - 0.05, e[2] + stairDepth, -8.8, 8, stair)
    flatTop(k, x1, p[6][0], e[3], -10, 8, flat)
    twinRoof(k, {
      l: l - 0.1,
      r: r + 0.34,
      heights: [y0, y1, yv, y2],
      ranges: [
        { l: p[1][0], r: r + 0.34, edge: eaves[0] },
        { l: p[6][0], r: p[1][0], edge: eaves[1] },
        { l: x1, r: p[6][0], edge: -10.6 },
        { l: p[7][0] - 0.3, r: x1, edge: eaves[2] },
      ],
    })
  })
}

/** Flats 5 to 16, one floor higher. */
export function middle(k: Kit, site: Feature) {
  return block(k, site, 8, ({ p, side, foot }) => {
    const l = p[8][0] - 0.58,
      r = p[9][0],
      floors = 3
    const [y0, y1, yv, y2] = [11.38, 13.55, 12.6, 13.3]
    const base = foot(p[8], p[9])
    riverBase(k, l, r, base, [
      { kind: 'window', l: 8.6, r },
      { kind: 'pier', l: 8.1, r: 8.6 },
      { kind: 'window', l: 3, r: 8.1 },
      { kind: 'pier', l: 1.7, r: 3 },
      { kind: 'void', l: -7.1, r: 1.7 },
      { kind: 'pier', l: -8.3, r: -7.1 },
      { kind: 'void', l, r: -8.3 },
    ])
    storeys(
      k,
      [
        { kind: 'pier', l: 11.75, r },
        { kind: 'oriel', l: 9.3, r: 11.75 },
        { kind: 'balcony', l: 2.8, r: 9.3, screen: true },
        { kind: 'pier', l: 1.9, r: 2.8 },
        { kind: 'oriel', l: -0.55, r: 1.9 },
        { kind: 'balcony', l: -4.9, r: -0.55, slant: ['left', 'right'] },
        { kind: 'window', l: -7.2, r: -4.9 },
        { kind: 'pier', l: -8.4, r: -7.2 },
        { kind: 'balcony', l: -11.8, r: -8.4 },
        { kind: 'pier', l, r: -11.8 },
      ],
      floors,
      3
    )
    riverEave(k, l, r, y0)
    for (const x of [2.35, -7.8]) pipe(k, x, soffit, y0 - 0.3, 0.07, false)
    // Short return at the north end, where the next block stands back.
    k.box(l + 0.06, (base + y0) / 2, -0.55, 0.12, y0 - base - 0.1, 0.9, buff)

    // South wall over the roof of the lower block, under a hip.
    side(9, (w) => {
      // It ends at the open gallery, whose own side stands further out.
      const end = w / 2 - 1.62
      plate(k, rect(-w / 2, 7.4, end, y0 - 0.05), [], buff)
      k.box((end - w / 2) / 2, y0 - 0.2, 0.01, end + w / 2, 0.3, 0.1, band)
      eave(k, -w / 2, end + 1.1, 0, 0.36, y0 - 0.02)
      k.box(end + 0.76, (y0 + 7.2) / 2, gap + 0.02, 1.56, y0 - 7.4, 0.06, buff)
      k.box(end + 0.76, y0 - 0.12, gap / 2 + 0.02, 1.56, 0.05, gap, lead)
      k.box(end + 0.01, (y0 + 7.2) / 2, gap / 2, 0.06, y0 - 7.4, gap, buff)
    })

    const e = [p[0], p[2], p[4], p[6]].map((q) => q[1])
    const eaves = [e[0] - 0.45, e[1] - 0.45, e[2] - 0.45]
    const at = (z: number) => laneSlope(y2, z) - 0.04
    const drop = (at(eaves[0]) + 0.04 - y0) / 0.44
    side(
      0,
      (w, base) => {
        landings(k, -w / 2, w / 2, floors, base, [y0 - 0.05, at(e[0])], { open: true, cut: drop + gap - 0.35 })
        eave(k, drop + gap - 0.35 - w / 2, w / 2, 0, 0.45, at(eaves[0]) + 0.02)
      },
      gap
    )
    side(1, (w, base) => stairReturn(k, w, floors, base))
    const stair = 13.4
    side(2, (w, base) => {
      k.at((stairWidth - w) / 2, 0, 0, 0, () => stairBay(k, stairWidth, floors, base, stair))
      const rest = w - stairWidth
      k.at(stairWidth / 2, 0, 0, 0, () => {
        wing(k, rest, base, { floors, top: [at(e[1]), at(e[1])], windows: [[1.35, 0.95]], oriel: 3.2 }, 1)
        eave(k, -rest / 2, rest / 2, 0, 0.45, at(eaves[1]) + 0.02)
      })
    })
    side(3, (w, base) => blank(k, w, base, at(e[1]), at(e[2])))
    side(4, (w, base) => {
      landings(k, -w / 2, w / 2, floors, base, [at(e[2]), at(e[2])])
      eave(k, -w / 2, w / 2, 0, 0.45, at(eaves[2]) + 0.02)
    })
    const flat = 12.75
    side(5, (w, base) => {
      blank(k, w, base, flat)
      coping(k, 0, flat, w)
    })
    side(6, (w, base) => {
      wing(k, w, base, { floors, top: [flat, flat], windows: [[4.98, 0.55]], oriel: 3.45 }, 4)
      coping(k, 0, flat, w)
      pipe(k, w / 2 - 0.08, base, flat - 1)
    })
    const x0 = p[2][0]
    flatTop(k, x0 - 4.95, x0 - 0.05, e[1] + stairDepth, -9.2, 11, stair)
    flatTop(k, p[7][0], p[6][0], e[3], -10.9, 11, flat)
    const bay = x0 - stairWidth
    twinRoof(k, {
      l,
      r: r + 0.4,
      heights: [y0, y1, yv, y2],
      ranges: [
        { l: p[1][0], r: r + 0.4, edge: eaves[0] },
        { l: bay, r: p[1][0], edge: e[1] + stairDepth - 0.25 },
        { l: p[3][0], r: bay, edge: eaves[1] },
        { l: p[5][0], r: p[3][0], edge: eaves[2] },
        { l, r: p[5][0], edge: -11.2 },
      ],
    })
    // The higher block hides most of this end. Its front corner stands clear of the ledge there.
    wall(k, [l, -3.4], [l, eaveOut], (w) =>
      plate(
        k,
        [
          [-w / 2, 10.9],
          [w / 2, 10.9],
          [w / 2, y0],
          [-w / 2, y0 + 0.44 * w],
        ],
        [],
        cream
      )
    )
  })
}

/** Flats 17 to 33: three floors with the fourth set back above the river. */
export function north(k: Kit, site: Feature) {
  return block(k, site, 10, ({ p, side, foot }) => {
    const l = p[10][0],
      r = p[11][0],
      far = r + 0.32,
      floors = 3
    const ledge = 11.38,
      deck = 11.95,
      top = 14.15,
      ridge = 16.2
    const base = foot(p[10], p[11])
    riverBase(k, l, far, base, [
      { kind: 'pier', l: 15.6, r: far },
      { kind: 'panel', l: 9.2, r: 15.6 },
      { kind: 'pier', l: 8.2, r: 9.2 },
      { kind: 'window', l: 2.2, r: 8.2 },
      { kind: 'pier', l: 1, r: 2.2 },
      { kind: 'void', l: -7.2, r: 1 },
      { kind: 'pier', l: -8.4, r: -7.2 },
      { kind: 'window', l: -14.9, r: -8.4 },
      { kind: 'pier', l, r: -14.9 },
    ])
    storeys(
      k,
      [
        { kind: 'oriel', l: 13.95, r: far },
        { kind: 'balcony', l: 8.4, r: 13.95, screen: true },
        { kind: 'pier', l: 7.5, r: 8.4 },
        { kind: 'oriel', l: 5.05, r: 7.5 },
        { kind: 'balcony', l: 0.6, r: 5.05, slant: ['left', 'right'] },
        { kind: 'window', l: -1.7, r: 0.6 },
        { kind: 'pier', l: -3.1, r: -1.7 },
        { kind: 'oriel', l: -5.55, r: -3.1 },
        { kind: 'balcony', l: -9.4, r: -5.55 },
        { kind: 'pier', l: -10.2, r: -9.4 },
        { kind: 'window', l: -12.3, r: -10.2 },
        { kind: 'balcony', l: l + 0.14, r: -12.3, slant: ['right'] },
        { kind: 'pier', l: l + 0.02, r: l + 0.14 },
      ],
      floors,
      6
    )
    riverEave(k, l, far, ledge)
    for (const x of [7.95, -2.4, -9.8]) pipe(k, x, soffit, ledge - 0.3, 0.07, false)
    // Tiled ledge in front of the set-back floor.
    const set = -2.1
    pitch(
      k,
      [
        [l - 0.3, ledge, eaveOut],
        [far, ledge, eaveOut],
        [far, deck, set],
        [l - 0.3, deck, set],
      ],
      tile
    )
    wall(k, [l, set], [far, set], (w) => strip(k, w, deck, top, 2))

    // South wall over the roof of the middle block. It closes the joint between the two as well.
    const [q0, q1] = [p[0], p[1]],
      run = Math.hypot(q1[0] - q0[0], q1[1] - q0[1])
    const end: Vec2 = [q0[0] - ((q1[0] - q0[0]) * joint) / run, q0[1] - ((q1[1] - q0[1]) * joint) / run]
    wall(k, p[11], end, (w) => {
      plate(
        k,
        [
          [-w / 2, 10.6],
          [w / 2, 10.6],
          [w / 2, top],
          [-w / 2 - set, top],
          [-w / 2 - set, deck],
          [-w / 2, ledge - 0.05],
        ],
        [],
        cream
      )
      plate(k, rect(w / 2 - 1.4, foot(p[0], p[1]), w / 2, 10.6), [], buff)
      eave(k, -w / 2 - set - 0.6, w / 2, 0, 0.36, top - 0.02)
    })
    // North end towards Jesus Green.
    side(9, (w, base) => {
      const edge = w / 2 + set
      const holes = [-4.6, -1.5, 2.1].flatMap((x) =>
        [0, 1, 2].map((i) => rect(x - 0.75, sill(i), x + 0.75, sill(i) + clear))
      )
      plate(
        k,
        [
          [-w / 2, base],
          [w / 2, base],
          [w / 2, ledge - 0.05],
          [edge, deck],
          [-w / 2, deck],
        ],
        holes,
        buff
      )
      for (const [j, h] of holes.entries()) {
        const x = h[0][0] + 0.75,
          y = h[0][1]
        k.box(x, y - 0.125, -0.06, 1.62, 0.25, 0.2, band)
        k.box(x, y + clear + 0.075, -0.06, 1.62, 0.15, 0.19, band)
        glazing(k, x, y, 1.5, clear, { transom: 0.62, seed: j })
      }
      plate(k, rect(-w / 2, deck, edge, top), [], cream)
      k.box((edge - w / 2) / 2, deck + 0.1, 0.02, edge + w / 2, 0.2, 0.14, band)
      for (const [j, x] of [-4.8, -1.5, 1.8].entries())
        glazing(k, x, top - 1.62, 1.8, 1.4, { z: 0.02, transom: 0.42, seed: j + 7 })
      eave(k, -w / 2, edge + 0.6, 0, 0.5, top - 0.02)
    })

    // Towards the lane, from the middle block.
    const e = [p[0], p[2], p[4], p[6], p[8]].map((q) => q[1])
    const crown = deck - 0.45
    const upper = (w: number, seed: number) => strip(k, w, crown, top, seed)
    side(
      0,
      (w, base) => {
        const wide: Wing = { floors, top: [crown, crown], windows: [[3.5, 1]], oriel: 5.7 }
        wing(k, w, base, wide, 3)
        upper(w, 1)
        eave(k, -w / 2, w / 2, 0, 0.55, top - 0.02)
        pipe(k, 1.1 - w / 2, base, crown - 0.5)
      },
      joint
    )
    side(1, (w, base) => {
      blank(k, w, base, crown)
      plate(k, rect(-w / 2, crown, w / 2, top), [], cream)
      eave(k, -w / 2 + 0.06, w / 2 - 0.06, 0, 0.4, top - 0.02)
    })
    const set2 = (i: number, open: boolean, seed: number) =>
      side(i, (w, base) => {
        landings(k, -w / 2, w / 2, floors, base, [crown, crown], { open })
        upper(w, seed)
        eave(k, -w / 2, w / 2, 0, 0.5, top - 0.02)
      })
    set2(2, true, 3)
    side(3, (w, base) => {
      stairReturn(k, w, floors, base)
      // Over the landing window the wall of the stair goes on up, set back like the stair itself.
      plate(k, rect(-w / 2, sill(2) + 2.12, w / 2 - stairDepth, 14.9), [], buff)
    })
    const stair = 15,
      flat = 14.85
    side(4, (w, base) => {
      k.at((stairWidth - w) / 2, 0, 0, 0, () => stairBay(k, stairWidth, floors, base, stair, true))
      const rest = w - stairWidth
      k.at(stairWidth / 2, 0, 0, 0, () => {
        wing(
          k,
          rest,
          base,
          {
            floors: 4,
            top: [flat, flat],
            windows: [
              [0.95, 0.95],
              [2.5, 0.95],
            ],
          },
          2
        )
        coping(k, 0, flat, rest)
      })
    })
    side(5, (w, base) => {
      blank(k, w, base, flat)
      coping(k, 0, flat, w)
    })
    set2(6, false, 5)
    side(7, (w, base) => {
      blank(k, w, base, crown)
      plate(k, rect(-w / 2, crown, w / 2, top), [], cream)
      eave(k, -w / 2 + 0.06, w / 2 - 0.06, 0, 0.4, top - 0.02)
    })
    side(8, (w, base) => {
      wing(
        k,
        w,
        base,
        {
          floors,
          top: [crown, crown],
          windows: [
            [2.2, 1],
            [3.7, 1],
          ],
          oriel: 5.75,
        },
        2
      )
      upper(w, 6)
      eave(k, -w / 2, w / 2, 0, 0.55, top - 0.02)
    })

    // Flat roofs of the stair and the wing beside it.
    const x0 = p[4][0],
      bay = x0 - stairWidth
    flatTop(k, x0 - 4.95, x0 - 0.05, e[2] + stairDepth, -8.6, 11.2, stair)
    flatTop(k, p[5][0], bay, e[2] - 0.1, -8.6, 11.2, flat)

    // One hipped roof, with a lower hipped wing over each end of the lane front.
    const rise = 0.46,
      middle = -6,
      reach = (ridge - top) / rise
    const [ra, la] = [r + 0.38, l - 0.5]
    const [front, back] = [middle + reach, middle - reach]
    const [a, b]: Point[] = [
      [ra - reach, ridge, middle],
      [la + reach, ridge, middle],
    ]
    pitch(k, [[la, top, front], [ra, top, front], a, b], tile)
    pitch(k, [[la, top, back], [ra, top, back], a, b], tile)
    pitch(k, [[ra, top, front], [ra, top, back], a], tile)
    pitch(k, [[la, top, front], [la, top, back], b], tile)
    k.rod(...a, ...b, 0.09, tile, 6)
    for (const [q, x] of [
      [a, ra],
      [b, la],
    ] as [Point, number][])
      for (const z of [front, back]) k.rod(x, top, z, ...q, 0.08, tile, 6)
    const crest = 15.55
    for (const [x, u, z] of [
      [p[1][0] - 0.4, ra, e[0] - 0.55],
      [la, p[8][0] + 0.4, e[4] - 0.55],
    ]) {
      const m = (x + u) / 2,
        tip: Point = [m, crest, z + (u - x) / 2],
        inner: Point = [m, crest, middle - (ridge - crest) / rise]
      pitch(k, [[x, top, z], [u, top, z], tip], tile)
      pitch(k, [[x, top, z], tip, inner, [x, top, back]], tile)
      pitch(k, [[u, top, z], tip, inner, [u, top, back]], tile)
      k.rod(...tip, ...inner, 0.08, tile, 6)
      for (const e of [x, u]) k.rod(e, top, z, ...tip, 0.075, tile, 6)
    }
    // Two brick stacks over the river front.
    for (const x of [11.4, 1.2]) {
      const y = 15.65
      k.box(x, (deck + y) / 2, set - 0.2, 0.78, y - deck, 0.72, buff)
      k.box(x, y - 0.32, set - 0.2, 0.86, 0.12, 0.8, buff)
      k.box(x, y + 0.05, set - 0.2, 0.9, 0.1, 0.84, band)
      k.cyl(x, y + 0.3, set - 0.2, 0.12, 0.14, 0.42, '#a5644a', 8)
    }
    k.box((ra + la) / 2, top - 0.05, front - 0.04, ra - la, 0.13, 0.12, gutter)
    k.box((ra + la) / 2, top - 0.045, (front + set) / 2, ra - la, 0.05, front - set, '#30261f')
  })
}
