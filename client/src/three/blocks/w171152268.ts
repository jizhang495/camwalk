import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panes, pipe, plot, rect, side, sides, type Plot } from '../regional/fitzroyParts'
import { cover, level, light, oriel, Roof, type Hole } from '../regional/fitzroySouthParts'
import { mews } from '../regional/paradisePlan'
import { arc, at, black, front, lean, main, masonry, otherWalls, pave, returns, sash, shape, wall, wing } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// 20 to 27 Paradise Street, a mews of about 1985: brick bays with small cross
// gables, and between them rendered first floors on round posts over open car
// ports, with burgundy and white oriels.
// https://www.geograph.org.uk/photo/7638884 (28 October 2023, from the east corner)
// https://www.geograph.org.uk/photo/7783945 (28 May 2024, west end)
// The photographs show the fronts at a sharp angle, so the places of doors and
// posts in the middle are estimates. Eaves and ridges follow the 2019 survey.
const brick = 'gault:#b89c6b',
  render = 'matte:#e3d3a8',
  tile = 'slate:#6f665c',
  red = 'enamel:#6e3236',
  white = 'enamel:#ecebe4',
  concrete = 'matte:#c4bcae',
  glass = 'glass:#54626c'
const { ports, posts, deep, low } = mews
const eave = 6,
  crest = 8.3,
  back = 0.28,
  end = 39.29
const gables: Vec2[] = [[8.5, 11.5], [18.5, 21.5], [28.5, 31.5]]
/** Middle of each oriel over a car port, and whether its frames are burgundy. */
const bays: [number, boolean][] = [[5.5, false], [13.3, true], [16.7, false], [23.3, true], [26.7, false], [33.1, true], [35.9, true]]

const small = (paint: string, cols = 1) => sash({ cols, rows: 1, paint, glass, jamb: brick, sill: red, deep: 0.1, stile: 0.08, bar: 0.06 })

/** Car port under the first floor: its back wall with a front door, its sides, the beam and the round posts. */
function port(k: Kit, p: Plot, [l, r]: Vec2, i: number) {
  const { base } = p,
    y = Math.max(p.grade(l), p.grade(r)),
    doors = i ? [l + 0.75, r - 0.75] : [r - 0.75]
  front(k, p, l, r, low + 0.1, brick, doors.map((x): Hole => at(x, base, 1, y + 2.05 - base, (k, h) => {
    returns(k, rect(h.l, h.b, h.r, h.t), 0.1, brick)
    k.box(x, (h.b + h.t) / 2, -0.09, 0.92, h.t - h.b, 0.05, 'enamel:#6b2427')
    for (const s of sides) k.box(x + s * 0.47, (h.b + h.t) / 2, -0.05, 0.06, h.t - h.b, 0.08, red)
    for (const [m, q] of [[0.55, 0.62], [1.4, 0.8]]) for (const s of sides) k.box(x + s * 0.2, y + m, -0.055, 0.3, q, 0.02, 'enamel:#541c1f')
    k.box(x, y + 1.02, -0.05, 0.24, 0.05, 0.02, 'metal:#b79f63')
  })), deep)
  for (const [a, b] of [[[l, deep], [l, back]], [[r, back], [r, deep]]] as [Vec2, Vec2][]) wall(k, b, a, base, low + 0.1, brick)
  // Bin store between the doors and a meter box.
  if (i) k.box((l + r) / 2, y + 0.7, -deep + 0.05, 1.6, 1.4, 0.08, 'enamel:#5b2a2c')
  level(k, [[l, back], [r, back], [r, deep], [l, deep]], low, 'matte:#c9c0ae')
  pave(k, [[l, 0], [r, 0], [r, deep], [l, deep]], 'pavers:#8d8379')
  k.box((l + r) / 2, low + 0.12, -back - 0.06, r - l, 0.3, 0.3, concrete)
  for (const x of posts.filter((x) => x > l && x < r)) {
    k.cyl(x, (base + low) / 2, -0.42, 0.15, 0.15, low - base, concrete, 14)
    k.cyl(x, low - 0.04, -0.42, 0.2, 0.2, 0.09, concrete, 14)
  }
}

function street(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const { base } = p
  ports.forEach((q, i) => {
    port(k, p, q, i)
    wall(k, [q[0], back], [q[1], back], low + 0.02, (u) => top([u[0], back + 0.05]), render)
  })
  // The render starts at the beam, so its foot is closed by the ceiling. Brick bays stand forward.
  const bricks: [Vec2, Hole[]][] = [
    [[0, 2.6], []],
    ...gables.map(([l, r]): [Vec2, Hole[]] => {
      const x = (l + r) / 2
      return [[l, r], [at(x, 4.35, 0.85, 1.15, small(red)), at(x - 0.6, p.grade(x) + 1.25, 0.55, 0.9, small(red))]]
    }),
    [[37.6, end], [at(38.35, 4.3, 0.55, 1.15, small(red))]],
  ]
  for (const [[l, r], holes] of bricks) {
    front(k, p, l, r, (u) => top([u[0], 0.05]), brick, holes)
    for (const [x, dir] of [[l, 0], [r, 1]] as const)
      if (x > 0.1 && x < end - 0.1) wall(k, dir ? [x, 0] : [x, back], dir ? [x, back] : [x, 0], base, (u) => top([x + (dir ? -0.05 : 0.05), u[1]]), brick)
  }
  // Cream gables over the brick, with timber edges.
  for (const [l, r] of gables) {
    const x = (l + r) / 2
    k.at(x, 0, 0, 0, () => {
      masonry(k, [[-1.36, 6.1], [1.36, 6.1], [0, 7.2]], [], render, 0.02)
      k.box(0, 6.06, 0.03, 2.9, 0.12, 0.07, red)
    })
  }
  for (const [x, dark] of bays) {
    const paint = dark ? red : white
    oriel(k, [[x - 1.2, back], [x + 1.2, back]], 0.5, [3.55, 4.1, 5.55], [3], paint, { glass, tray: dark ? red : 'enamel:#8b5a4c', trayHigh: 0.4, cap: 'metal:#4b4742', bar: 0.09, lip: 0.05 })
  }
  // Large oriel round the east corner.
  oriel(k, [[0, 1.5], [0, 0], [2, 0]], 0.6, [3.55, 5.6], [2, 3], 'enamel:#4a3230', { glass: 'glass:#a3a595', tray: red, trayHigh: 0.24, cap: 'metal:#4b4742', bar: 0.08, lip: 0.06 })
  // Cream cove below it, back to the brick.
  const above: Vec2[] = [[-0.6, 1.5], [-0.6, -0.6], [2, -0.6]],
    below: Vec2[] = [[-0.02, 1.5], [-0.02, -0.02], [2, -0.02]]
  const cove = (a: Vec2, b: Vec2, c: Vec2) => {
    const [p, q, r] = [a, b, c].map(([x, d], i): [number, number, number] => [x, above.includes([a, b, c][i]) ? 3.32 : 2.96, -d])
    k.tri(p, q, r, render)
  }
  // Its two ends.
  k.tri([2, 2.96, 0.02], [2, 3.32, 0.6], [2, 3.32, 0], render)
  k.tri([-0.02, 2.96, -1.5], [-0.6, 3.32, -1.5], [0, 3.32, -1.5], render)
  for (const i of [0, 1]) {
    cove(below[i], below[i + 1], above[i + 1])
    cove(below[i], above[i + 1], above[i])
  }
  for (const [l, r] of [...gables, [37.6, end + 1]]) for (const x of [l - 0.12, r + 0.12]) if (x < end) k.at(0, 0, -back, 0, () => pipe(k, x, low + 0.3, eave - 0.1, 0.08, black))
  for (const [l] of [...gables, [37.6, 0]]) pipe(k, l + 0.12, base, eave - 0.1, 0.07, black)
  pipe(k, 2.48, base, eave - 0.1, 0.07, black)
}

const model: BuildingDetail = {
  id: 'w171152268',
  name: '20–27 Paradise Street',
  view: [1052.5, -162.8, 1044.7, -156.8, 3.4],
  wall: brick,
  roof: tile,
  eaves: eave,
  roofRise: crest - eave,
  mass(k, site) {
    if (site.points.length !== mews.count) return false
    plot(k, site, mews.edge, (p) => {
      const { ring: r, base } = p
      const range = main({ s: [0, end], d: [0, 7.2], e: eave, ridge: crest, at: 3.8, rear: 5.75, tint: tile, ends: [0.15, 0.1], out: 0.3 }),
        sheds = lean([0.03, 34.3], [6.6, 12.25], 5.9, 2.15, tile),
        west = lean([34.3, 39.2], [6.6, 12.25], 5.9, 2.15, tile),
        cross = gables.map(([l, r]) => {
          const e = { h: 6.05, slope: 0.82, out: 0.2 }
          return new Roof([{ a: [l, 0], b: [r, 0], out: 0.3 }, { a: [r, 0], b: [r, 3], ...e }, { a: [r, 3], b: [l, 3], out: 0, bare: true }, { a: [l, 3], b: [l, 0], ...e }], tile)
        }),
        rear = [...gables, [0.6, 3.6] as Vec2, [34.4, 37.4] as Vec2].map(([l, r]) => wing([l, r], [4.6, 9.6], 5.8, 7.05, tile)),
        roofs = [range, sheds, west, ...cross, ...rear],
        top = cover(roofs),
        house = cover([range, ...cross])
      street(k, p, house)
      for (const q of roofs) q.paint(k, 'enamel:#4d3a35', 'matte:#8f7c6c', 0.13)
      const window = light({ cols: 2, paint: red, jamb: brick, sill: red, glass })
      // Gabled wings over the low roofs behind.
      for (const [i, [l, r]] of [...gables, [0.6, 3.6] as Vec2, [34.4, 37.4] as Vec2].entries()) {
        const q = rear[i]
        wall(k, [r, 9.6], [l, 9.6], 3.4, (u) => q.height([u[0], 9.5]) ?? 5.8, brick, [at(1.5, 4.5, 1.3, 1.1, window)])
        wall(k, [r, 6.9], [r, 9.6], 3.4, 5.78, brick)
        wall(k, [l, 9.6], [l, 6.9], 3.4, 5.78, brick)
      }
      const doors = Array.from({ length: 8 }, (_, i) => [at(2.1 + i * 4.28, base, 1.5, 2.05 - base, light({ cols: 2, paint: red, jamb: brick, glass }))]).flat()
      otherWalls(k, p, [0, 1, 2, 3, 6], top, brick, undefined, { 5: doors })
      wall(k, r[1], [39.2, 12.25], base, top, brick)
      // The wall of the yard behind the west house.
      for (const [a, b] of [[r[2], r[3]], [r[3], r[4]], [[39.2, 12.25], r[2]]] as [Vec2, Vec2][]) {
        wall(k, a, b, base, 1.75, brick, [], concrete)
        wall(k, b, a, base, 1.75, brick)
      }
      wall(k, [39.2, 12.25], [34.31, 12.25], base, 2.1, brick, [at(2.4, base, 1.5, 2 - base, light({ cols: 2, paint: red, jamb: brick, glass }))])
      // East end: a tall arched window upstairs and a brick arch with a panel in it.
      const bow = (x: number, b: number, w: number, spring: number, rise: number, paint: Hole['paint']): Hole => ({ l: x - w / 2, r: x + w / 2, b, t: spring + rise, ring: shape(x - w / 2, b, x + w / 2, spring, { rise }), paint })
      const y = p.grade(0)
      wall(k, r[6], r[0], base, top, brick, [
        bow(6.4, 3.75, 0.72, 5.05, 0.25, (k, h) => {
          returns(k, h.ring!, 0.12, brick)
          masonry(k, h.ring!, [], 'glass:#3d474d', -0.11)
          panes(k, 6.4, 4.4, -0.1, 0.72, 1.3, 1, 2, red, { glass, bar: 0.07, stile: 0.07 })
          k.box(6.4, 3.7, 0.02, 0.9, 0.08, 0.16, red)
        }),
        bow(8.6, y + 0.35, 1.9, y + 1.75, 0.42, (k, h) => {
          returns(k, h.ring!, 0.11, brick)
          masonry(k, h.ring!, [], 'gault:#b99a6d', -0.1)
        }),
      ])
      side(k, r[6], r[0], () => {
        // Soldier bricks round the arch.
        const line = arc(8.6, y + 1.75, 1.05, 0.54, 0, Math.PI, 13)
        for (const [x, v] of line) k.box(x, v, 0.01, 0.1, 0.22, 0.04, 'stock:#b98d63', 0, 0, Math.atan2((x - 8.6) * 0.5, 1) * -1)
      })
    })
    return true
  },
}
export default model
