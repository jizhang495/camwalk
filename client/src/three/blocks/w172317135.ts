import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  brick,
  casement,
  dark,
  drain,
  eave,
  frontEaves,
  lead,
  main as attic,
  roofs,
  shade,
  sides,
  slate,
  white,
} from '../regional/cromwellCourt'
import { coat } from '../regional/homeFinish'
import { arcade, piers, rampHigh, rampWall, shopBack, shopFront } from '../regional/kingStreetNorthPlan'
import { door, pierced, type Hole } from '../regional/kingStreetSouth'
import { plate } from '../regional/magdaleneRiver'
import { leaf, paveWay } from '../regional/quaysideParts'
import { cover } from '../regional/wallFrame'
import { elevation, mix, sheet, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 91 to 101 King Street, the shops under Cromwell Court. Brick piers carry one storey of
// brick with loggias, a slate pent roof, and a white attic that steps in and out.
// https://www.geograph.org.uk/photo/1084995 (29 October 2008, west end)
// https://www.geograph.org.uk/photo/3957388 (19 February 2014, east end)
// https://www.geograph.org.uk/photo/4161835 (21 June 2014, corner of Belmont Place)
// https://www.geograph.org.uk/photo/7651104 (3 March 2023, whole front)
// Colours of the fascias are those of 2023. Only the name of the cycle shop is legible then.
const { bays, pier, deep, head } = arcade
/** Loggias stand at both ends and in the fourth and ninth bay. */
const open = [0, 3, 8, 11]
/** The attic stands back by one of three depths, a pattern that comes twice. */
const back = [1.95, 1.55, 1.55, 1.15, 1.15, 1.15, 1.15, 1.95, 1.95, 1.55, 1.55, 1.15],
  ends = 0.62
const pent = { y: 5.96, out: 0.55, slope: 0.3 }
const fascias = [
  '#8f2b31',
  '#8f2b31',
  '#33688f',
  '#33688f',
  '#3b3d3f',
  '#3b3d3f',
  '#2b6a96',
  '#2e3032',
  '#191a19',
  '#191a19',
  '#1b1b1b',
  '#1b1b1b',
]

/** One shop window behind the arcade, at z = 0. */
function shop(k: Kit, i: number, x: number, w: number, foot: number) {
  const paint = ['#e4e2da', '#e4e2da', '#3a3f41', '#3a3f41', '#2d3032', '#2d3032'][i >> 1],
    l = x - w / 2,
    top = 2.44
  k.box(x, (foot + head) / 2, -0.42, w, head - foot, 0.02, 'shopWindow:#7a7468')
  k.box(x, (top + head) / 2, -0.03, w, head - top, 0.1, brick)
  const brickwork = (from: number, to: number, high = head) =>
    k.box(l + (from + to) / 2, (foot - 0.1 + high) / 2, -0.05, to - from, high - foot + 0.1, 0.2, brick)
  const pane = (from: number, to: number, sill: number, lights: number) => {
    brickwork(from, to, foot + sill)
    k.box(l + (from + to) / 2, foot + sill + 0.02, 0, to - from, 0.05, 0.26, paint)
    const each = (to - from) / lights
    for (let j = 0; j < lights; j++) {
      const u = l + from + each * (j + 0.5),
        y = (foot + sill + top) / 2,
        h = top - foot - sill
      k.box(u, y, -0.06, each, h, 0.012, 'plateGlass:#697c87')
      for (const s of sides) k.box(u + s * (each / 2 - 0.025), y, -0.04, 0.05, h, 0.08, paint)
      for (const s of sides) k.box(u, y + s * (h / 2 - 0.025), -0.04, each, 0.05, 0.08, paint)
    }
  }
  const entry = (from: number, to: number, tint: string) => {
    door(k, l + (from + to) / 2, foot, to - from, foot + 2.12, tint, { glazed: true, z: -0.08, frame: paint })
    const high = top - foot - 2.12
    k.box(l + (from + to) / 2, top - high / 2, -0.08, to - from, high, 0.03, 'glass:#46525e')
  }
  if (i === 0) {
    // The iron gate of the way to the court, beside the first window.
    brickwork(0, 0.25)
    k.box(l + 0.8, (foot + top) / 2, -0.2, 1.1, top - foot, 0.03, '#23211f')
    for (let j = 0; j <= 9; j++) k.box(l + 0.3 + j * 0.11, foot + 1.16, -0.05, 0.022, 2.2, 0.022, dark)
    for (const y of [0.12, 1.1, 2.24]) k.box(l + 0.8, foot + y, -0.05, 1.1, 0.05, 0.03, dark)
    brickwork(1.35, 1.7)
    pane(1.7, w, 0.62, 2)
  } else if (i % 2) {
    brickwork(0, 0.32)
    pane(0.32, w - 1.35, 0.55, 2)
    entry(w - 1.35, w - 0.42, i === 1 ? '#7c2d2c' : '#3a2b24')
    brickwork(w - 0.42, w)
  } else {
    pane(0.02, 0.62, 0.72, 1)
    brickwork(0.62, 1.05)
    pane(1.05, w - 0.02, 0.55, 2)
  }
}

export default {
  id: 'w172317135',
  name: '91 to 101 King Street',
  partOf: 'r2298535',
  aliases: ['Flat Planet Cycles', '99 King Street'],
  view: [540.5, -369.8, 540.6, -376.3, 4],
  wall: brick,
  roof: slate,
  mass(k, site) {
    const [a, b] = shopFront
    elevation(k, site, a, b, (w, base, grade) => {
      paveWay(k, -w / 2, w / 2, deep, 'flags:#b9b4a9', 0.12)
      const mid = (i: number) => (piers[i] + piers[i + 1]) / 2,
        clear = piers[1] - piers[0] - pier
      for (const u of piers) {
        const foot = grade(u)
        k.box(u, (foot + 0.38 + head) / 2, -pier / 2, pier, head - foot - 0.36, pier, brick)
        k.box(u, foot + 0.14, -pier / 2, pier + 0.05, 0.52, pier + 0.05, 'portland:#d8d1c2')
      }
      // Shop windows, fascias and the pale ceiling between them.
      k.at(0, 0, -deep, 0, () => {
        for (let i = 0; i < bays; i++) shop(k, i, mid(i), piers[1] - piers[0], grade(mid(i)))
      })
      k.box(0, head - 0.02, -deep / 2 - 0.02, w - 0.04, 0.03, deep, shade)
      for (let i = 0; i < bays; i++) {
        k.box(mid(i), 2.57, -0.12, clear, 0.46, 0.08, fascias[i])
        k.box(mid(i), 2.33, -0.1, clear, 0.03, 0.12, white)
      }
      k.sign(mid(8), 2.57, -0.074, clear - 0.2, 0.36, 'FLAT PLANET CYCLES', 'transparent', '#d6cf4a', 0, {
        border: false,
        font: 'Impact,"Arial Narrow",sans-serif',
        weight: 500,
        height: 0.86,
        pixelsPerMetre: 340,
      })
      // The striped pole of the barber between the sixth and seventh bay.
      const pole = piers[6]
      k.box(pole, 2.3, 0.1, 0.05, 0.05, 0.22, dark)
      for (let i = 0; i < 5; i++)
        k.cyl(pole, 2.05 + i * 0.11, 0.2, 0.06, 0.06, 0.11, ['#b5333a', '#efeee9', '#2f4f9a'][i % 3], 10)
      for (const y of [1.97, 2.62]) k.ball(pole, y, 0.2, 0.07, 0.06, 0.07, '#dcdad2')

      // First floor.
      const sill = 4.2,
        lintel = 5.62,
        flat = piers.slice(1).map((_, i) => i),
        windows = flat
          .filter((i) => !open.includes(i))
          .map((i): Hole => ({ x: mid(i), sill, w: 1.52, h: lintel - sill })),
        loggias = open.map((i): Hole => ({ x: mid(i), sill, w: clear - 0.12, h: 5.78 - sill }))
      k.at(0, 0, 0, 0, () => {
        const top = 5.78,
          ring: Vec2[] = [
            [-w / 2, head],
            [w / 2, head],
          ]
        // The loggias are open up to the eaves, so the wall ends in steps.
        for (const o of [...loggias].reverse())
          ring.push([o.x + o.w / 2, top], [o.x + o.w / 2, sill], [o.x - o.w / 2, sill], [o.x - o.w / 2, top])
        ring.splice(2, 0, [w / 2, top])
        ring.push([-w / 2, top])
        pierced(k, ring, windows, brick, 0.14)
      })
      for (const o of windows) casement(k, o.x, sill, lintel, o.w)
      for (const o of loggias) {
        const inner = -0.95,
          [l, r] = [o.x - o.w / 2, o.x + o.w / 2],
          top = 5.78
        for (const [x, s] of [
          [l, 1],
          [r, -1],
        ])
          k.at(x, 0, inner / 2, (s * Math.PI) / 2, () =>
            plate(
              k,
              [
                [inner / 2, sill],
                [-inner / 2, sill],
                [-inner / 2, top],
                [inner / 2, top],
              ],
              [],
              brick
            )
          )
        sheet(k, [l, sill, 0], [r, sill, 0], [r, sill, inner], [l, sill, inner], '#b9b4a8')
        k.box(o.x, sill - 0.02, -0.06, o.w + 0.24, 0.06, 0.24, white)
        k.at(0, 0, inner, 0, () => {
          k.box(o.x, (sill + top) / 2, -0.06, o.w, top - sill, 0.06, white)
          const first = o === loggias[0],
            lights = first ? [0.75, 0.75] : [0.42, 0.72, 0.72, 0.42]
          let x = l + (o.w - lights.reduce((s, n) => s + n + 0.09, -0.09)) / 2
          for (const each of lights) {
            leaf(k, x + each / 2, 4.93, -0.02, each, 1.36, 1, 1, white, 0.06)
            x += each + 0.09
          }
        })
      }
      // Vents along the foot of the wall.
      for (let i = 0; i < 24; i++) k.box(-w / 2 + 0.9 + i * 1.68, 3.3, 0.004, 0.02, 0.09, 0.012, '#4c4338')

      // Slate pent roof, hipped round both ends.
      const { y, out, slope } = pent,
        depth = 4.5,
        roof = coat(slate),
        far = 2.1,
        e = w / 2 + out,
        up = (run: number) => y + slope * run
      const corner = (s: number, run: number): Point => [s * (e - run), up(run), out - run]
      cover(k, [corner(-1, 0), corner(1, 0), corner(1, ends + out), corner(-1, ends + out)], roof)
      const strips: Point[] = [
        [-(w / 2 - ends), up(ends + out), -ends],
        [w / 2 - ends, up(ends + out), -ends],
        [w / 2 - ends, up(far + out), -far],
        [-(w / 2 - ends), up(far + out), -far],
      ]
      cover(k, strips, roof)
      for (const s of sides) {
        const ring: Point[] = [
          [s * e, y, -depth],
          [s * e, y, out],
          [s * (w / 2 - ends), up(ends + out), -ends],
          [s * (w / 2 - ends), up(ends + out), -depth],
        ]
        cover(k, ring, roof)
        // White soffit and board round the end.
        k.box(s * (w / 2 + out / 2), y - 0.18, (out - depth) / 2, out, 0.03, depth + out, white)
        k.box(s * (e - 0.03), y - 0.1, (out - depth) / 2, 0.06, 0.17, depth + out, white)
        k.box(s * (e + 0.04), y - 0.02, (out - depth) / 2, 0.1, 0.09, depth + out + 0.1, dark)
      }
      k.box(0, y - 0.18, out / 2 - 0.5, w, 0.03, out + 1, white)
      k.box(0, y - 0.1, out - 0.03, 2 * e, 0.17, 0.06, white)
      k.box(0, y - 0.02, out + 0.04, 2 * e + 0.1, 0.09, 0.1, dark)
      drain(k, piers[6], 0.1, 5.8, 0.1)

      // White attic in steps.
      const left = (i: number) => (i ? piers[i] : -w / 2 + ends),
        right = (i: number) => (i < bays - 1 ? piers[i + 1] : w / 2 - ends),
        soffit = attic.y - 0.2
      for (let i = 0; i < bays; i++) {
        const z = -back[i],
          [l, r] = [left(i), right(i)],
          low = up(back[i] + out) - 0.05,
          x = (l + r) / 2,
          o: Hole = { x: Math.max(l + 1, Math.min(r - 1, mid(i))), sill: 6.78, w: 1.42, h: 1.2 }
        k.at(0, 0, z, 0, () => {
          pierced(
            k,
            [
              [l, low],
              [r, low],
              [r, soffit],
              [l, soffit],
            ],
            [o],
            white,
            0.09
          )
          casement(k, o.x, 6.78, 7.98, o.w, 2, { z: -0.07 })
          // Joints between the boards.
          for (const u of [l + 0.03, o.x - 0.78, o.x + 0.78, r - 0.03])
            k.box(u, (low + soffit) / 2, 0.004, 0.025, soffit - low, 0.02, shade)
          k.box(x, low + 0.07, 0.03, r - l, 0.12, 0.05, lead)
          k.box(x, low + 0.15, 0.02, r - l, 0.04, 0.06, white)
        })
        const next = back[i + 1]
        if (i < bays - 1 && next !== back[i]) {
          const [near, further] = [Math.min(next, back[i]), Math.max(next, back[i])],
            s = next > back[i] ? 1 : -1
          k.at(r, 0, -(near + further) / 2, (s * Math.PI) / 2, () => {
            const d = (further - near) / 2
            plate(
              k,
              [
                [-d, 6.3],
                [d, 6.3],
                [d, soffit],
                [-d, soffit],
              ],
              [],
              white
            )
          })
        }
      }
      for (const u of [piers[3], piers[10]]) drain(k, u, 6.35, 8.25, -1.05)
      // Ends of the attic.
      for (const s of sides) {
        const front = back[s < 0 ? 0 : bays - 1],
          d = (depth - front) / 2
        k.at(s * (w / 2 - ends), 0, -(front + depth) / 2, (s * Math.PI) / 2, () =>
          plate(
            k,
            [
              [-d, 6],
              [d, 6],
              [d, soffit],
              [-d, soffit],
            ],
            [],
            white
          )
        )
      }
      k.box(0, soffit, -(back[0] + 0.66) / 2, w - 2 * ends - 0.02, 0.03, back[0] - 0.66, white)
    })
    // The end walls below the pent roof.
    for (const [p, q, east] of [
      [b, shopBack[1], true],
      [shopBack[0], a, false],
    ] as const)
      elevation(k, site, p, q, (w, base) => {
        // The arcade is open at both ends.
        const near = east ? -w / 2 + deep : w / 2 - deep,
          ring: Vec2[] = east
            ? [
                [near, base],
                [w / 2, base],
                [w / 2, 5.85],
                [-w / 2, 5.85],
                [-w / 2, head],
                [near, head],
              ]
            : [
                [-w / 2, base],
                [near, base],
                [near, head],
                [w / 2, head],
                [w / 2, 5.85],
                [-w / 2, 5.85],
              ]
        plate(k, ring, [], brick)
        drain(k, east ? -w / 2 + 0.1 : w / 2 - 0.1, 2.9, 5.8)
      })
    // The front slope of the roof, up to the wall between the two models.
    roofs(k, shopBack)
    const [sw, se, ne, nw] = frontEaves,
      part = (p: Vec2, q: Vec2) => mix(p, q, 4.4 / Math.hypot(q[0] - p[0], q[1] - p[1]))
    eave(k, sw, se, attic.y, 0)
    eave(k, se, part(se, ne), attic.y, attic.over)
    eave(k, part(sw, nw), sw, attic.y, attic.over)
    // Ramp to the court beside Belmont Place, behind a low wall.
    elevation(k, site, rampWall[1], rampWall[0], (w, base, grade) => {
      const top = grade(0) + rampHigh
      k.box(0, (base + top) / 2, 0, w, top - base, 0.24, brick)
      k.box(0, top + 0.03, 0, w + 0.06, 0.07, 0.3, 'stock:#d9b78c')
    })
    return true
  },
} satisfies BuildingDetail
