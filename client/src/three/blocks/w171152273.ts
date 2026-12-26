import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panes, pipe, plot, rect, side, sides, type Plot } from '../regional/fitzroyParts'
import { cover, facing, level, otherWalls, Roof, wall, type Hole } from '../regional/fitzroySouthParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { columns } from '../regional/paradisePlan'
import { arc, at, clay, front, hips, hood, pale, returns, sash, shape, sooty } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// Guthrie Court, Paradise Street: flats of the 1990s behind six square columns
// with round-shouldered capitals, turquoise discs and pipes, a door carved with
// two pairs of wings and a set-back metal storey.
// https://www.rightmove.co.uk/properties/172530473 (2025, square view of the whole front)
// https://www.rightmove.co.uk/properties/164846372 (2025, front from the east and the garden)
// https://www.geograph.org.uk/photo/7783945 (28 May 2024)
// Widths and heights of the front are measured in the square view, the roof
// heights in the 2019 survey. The walls towards the garden are partly estimates.
const render = 'plaster:#dd9f88',
  deep = 'plaster:#c98870',
  cream = 'plaster:#e8e4da',
  teal = 'enamel:#6fb3a6',
  white = 'enamel:#eef0ee',
  coping = 'metal:#c9ccca',
  metal = 'metal:#7c8386',
  dark = 'metal:#3f4749',
  glass = 'glass:#46545e'
const back = 0.22,
  mid = 9.555,
  top = 9.3,
  high = 9.83,
  under = 8.24
const [e, bed] = [11.55, 8.6]

/** White window of three lights, one above the other. */
const lights = (cols = 1, rows = 3) => sash({ cols, rows, meet: [], paint: white, glass, jamb: render, sill: white, deep: 0.08, bar: 0.05 })

/** Two leaves in light timber with carved petals, and a dark panel at each side. */
function wings(k: Kit, x: number, y: number) {
  const [w, h, z] = [2.53, 2.12, -0.12]
  returns(k, rect(x - w / 2, y - 0.3, x + w / 2, y + h), 0.16, deep)
  k.box(x, y + h / 2, z, w, h, 0.05, 'wood:#6f4a2c')
  for (const s of sides) {
    k.at(x, y, z + 0.03, 0, () => {
      const turn = (ring: Vec2[]) => (s > 0 ? ring : ring.map(([u, v]): Vec2 => [-u, v]).reverse())
      plate(k, turn(rect(0.012, 0.03, 0.9, h - 0.04)), [], 'wood:#b98048')
      // Petals open from the foot of the middle joint.
      for (let i = 0; i < 4; i++) {
        const a = 1.42 - i * 0.29,
          long = [1.62, 1.6, 1.36, 1.05][i],
          petal = (l: number, half: number): Vec2[] =>
            [[0.12, 0], [0.45, -half * 0.8], [0.78, -half], [0.95, -half * 0.5], [1, 0], [0.95, half * 0.5], [0.78, half], [0.45, half * 0.8]].map(([u, v]): Vec2 => [
              0.05 + l * u * Math.cos(a) - v * Math.sin(a),
              0.12 + l * u * Math.sin(a) + v * Math.cos(a),
            ])
        plate(k, turn(petal(long, 0.135)), [], 'wood:#7a4c28', 0.008)
        plate(k, turn(petal(long * 0.965, 0.1)), [], 'wood:#dba765', 0.018)
      }
      for (const v of [0.35, 1.75]) plate(k, turn(arc(0.62, v, 0.1, 0.05, 0, 2 * Math.PI, 10).slice(1)), [], 'wood:#7a4c28', 0.008)
      // Small ovals and squares down the side panel.
      for (let i = 0; i < 5; i++) {
        const v = 0.25 + i * 0.4
        plate(k, turn(i % 2 ? rect(0.99, v - 0.1, 1.17, v + 0.1) : arc(1.08, v, 0.1, 0.14, 0, 2 * Math.PI, 10).slice(1)), [], 'wood:#a8743f', 0.008)
      }
      k.box(s * 0.94, h / 2, 0.02, 0.07, h, 0.05, 'wood:#5b3b22')
    })
    k.cyl(x + s * 0.1, y + 1.95, z + 0.05, 0.07, 0.07, 0.02, 'wood:#3f2a1b', 12, Math.PI / 2)
  }
  k.box(x, y + 1.02, z + 0.035, 0.02, 2, 0.02, 'wood:#3f2a1b')
  k.box(x, y - 0.14, -0.06, w - 0.02, 0.28, 0.3, 'stone:#a9a296')
}

/** The window over the door: a band of lights across an ellipse. */
function eye(k: Kit, x: number) {
  const y = 3.95,
    ring = [...arc(x, y, 1.24, 0.91, 0.53, Math.PI - 0.53, 12), [x - 1.27, y + 0.46], [x - 1.27, y - 0.46], ...arc(x, y, 1.24, 0.91, Math.PI + 0.53, 2 * Math.PI - 0.53, 12), [x + 1.27, y - 0.46], [x + 1.27, y + 0.46]] as Vec2[]
  const hole: Hole = {
    l: x - 1.27,
    r: x + 1.27,
    b: y - 0.91,
    t: y + 0.91,
    ring,
    paint(k) {
      returns(k, ring, 0.09, render)
      plate(k, ring, [], glass, -0.07)
      panes(k, x, y, -0.065, 2.54, 0.94, 2, 2, white, { stile: 0.07, bar: 0.06, glass })
      for (const s of sides) {
        const line = arc(x, y, 1.2, 0.87, s * 0.53, s * (Math.PI - 0.53), 12)
        line.slice(1).forEach((q, i) => {
          const p = line[i]
          k.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, -0.045, Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.02, 0.07, 0.05, white, 0, 0, Math.atan2(q[1] - p[1], q[0] - p[0]))
        })
        k.box(x, y + s * 0.66, -0.05, 0.05, 0.42, 0.04, white)
      }
    },
  }
  return hole
}

/** Square shaft under a capital that curves in to it. The outer pair has one shoulder and no disc. */
function column(k: Kit, x: number, foot: number, end: -1 | 0 | 1) {
  const [w, z0, z1] = [columns.w, -back, columns.out],
    zc = (z0 + z1) / 2,
    neck = 7.18
  k.box(x, (foot + neck) / 2, zc, w, neck - foot, z1 - z0, cream)
  k.box(x, foot + 0.3, zc + 0.02, w + 0.1, 0.3, z1 - z0 + 0.06, 'plaster:#b9b6a6')
  // Half of the capital: a quarter round below an upright side.
  const lip = 0.3,
    half = (s: number): Vec2[] =>
      end === s ? [[w / 2, 0], [w / 2, under - neck]] : [[w / 2, 0], ...arc(w / 2, 0.34, lip, 0.34, -Math.PI / 2, 0, 6).slice(1), [w / 2 + lip, under - neck]]
  const r = half(1),
    l = half(-1).map(([u, v]): Vec2 => [-u, v]).reverse()
  k.at(x, neck, 0, 0, () => {
    const ring = [...r, ...l],
      z = z1 + 0.07
    plate(k, ring, [], cream, z)
    returns(k, ring, z - z0, cream, z)
    if (!end) {
      k.cyl(0, 0.63, z + 0.012, 0.235, 0.235, 0.03, teal, 24, Math.PI / 2)
      k.cyl(0, 0.63, z + 0.004, 0.265, 0.265, 0.02, 'plaster:#cfcabc', 24, Math.PI / 2)
    }
  })
}

function street(k: Kit, p: Plot) {
  const { w, base, grade } = p,
    floors = [0.82, 3.6, 6.32],
    x = mid,
    y = grade(x)
  const bays = [3.12, 5.42, 7.86]
  const holes: Hole[] = [
    ...floors.flatMap((b) => sides.flatMap((s) => bays.map((u) => at(mid + s * u, b, 1.17, 1.38, lights())))),
    at(x, 6.8, 2.53, 0.88, lights(2, 2)),
    eye(k, x),
    { l: x - 1.265, r: x + 1.265, b: y - 0.3, t: y + 2.12, paint: (q) => wings(q, x, y) },
  ]
  front(k, p, 0, w, under + 0.4, render, holes, back)
  // Black foot of the render.
  for (const [l, r] of [[0, x - 1.3], [x + 1.3, w]]) k.box((l + r) / 2, (base + grade((l + r) / 2) + 0.12) / 2, -back, r - l, grade((l + r) / 2) + 0.12 - base, 0.03, 'matte:#4a4744')
  columns.at.forEach((u, i) => column(k, u, grade(u) - 0.35, i === 0 ? -1 : i === 5 ? 1 : 0))
  // Pipes in boxes from the soffit to the pavement.
  for (const s of sides) k.box(x + s * 2.3, (grade(x + s * 2.3) + under) / 2, -back + 0.1, 0.19, under - grade(x + s * 2.3), 0.18, teal)

  // White arch over the door, with a level lip at each end.
  const [spring, z] = [2.42, -back]
  k.at(x, y, 0, 0, () => {
    const low = arc(0, spring - 0.05, 1.22, 0.52, 0, Math.PI, 14),
      up = arc(0, spring - 0.05, 1.4, 0.7, 0.24, Math.PI - 0.24, 14),
      ring: Vec2[] = [[1.8, spring - 0.05], [1.8, spring + 0.13], ...up, [-1.8, spring + 0.13], [-1.8, spring - 0.05], ...low.slice().reverse()]
    plate(k, ring, [], white, z + 0.55)
    returns(k, ring, 0.55, white, z + 0.55)
    // A plaque of timber with an oval at each side.
    for (const s of sides) {
      k.box(s * 1.75, 1.45, z + 0.03, 0.55, 0.44, 0.05, 'wood:#8a5c35')
      plate(k, arc(s * 1.75, 1.45, 0.25, 0.18, 0, 2 * Math.PI, 18).slice(1), [], 'enamel:#f1ede0', z + 0.062)
      k.sign(s * 1.75, 1.49, z + 0.075, 0.3, 0.2, 'GC', 'transparent', '#3a3a36', 0, { border: false, height: 0.95, weight: 400, font: 'Georgia,serif', pixelsPerMetre: 500 })
      k.sign(s * 1.75, 1.355, z + 0.075, 0.34, 0.05, 'Guthrie Court', 'transparent', '#3a3a36', 0, { border: false, height: 0.9, weight: 600, font: 'Georgia,serif', pixelsPerMetre: 700 })
      k.box(s * 1.72, 3.05 + (s > 0 ? 0 : 0.02), z + 0.05, 0.13, 0.13, 0.1, 'enamel:#6b4d42')
    }
  })

  // Beam over the capitals, a drip, then the parapet with its raised middle.
  const o = columns.out + 0.1
  const beam = (l: number, r: number, b: number, t: number, z1: number, z0: number, tint: string) => {
    k.box((l + r) / 2, (b + t) / 2, (z0 + z1) / 2, r - l, t - b, z1 - z0, tint)
  }
  beam(0, w, under, 8.62, o - 0.04, -back - 0.1, deep)
  beam(-0.05, w + 0.05, 8.62, 8.78, o + 0.12, -back - 0.1, deep)
  beam(0, w, 8.78, top, o + 0.02, -back - 0.1, render)
  const [a, b] = [mid - 5.1, mid + 5.1]
  beam(a, b, top, high, o + 0.02, -back - 0.1, render)
  for (const [l, r, h] of [[-0.03, a, top], [b, w + 0.03, top], [a - 0.03, b + 0.03, high]]) beam(l, r, h, h + 0.05, o + 0.06, -back - 0.14, coping)
  for (const [u, s] of [[a - 0.03, -1], [b + 0.03, 1]] as const) {
    const ring = [[0, 0], ...arc(0, 0, 0.38, 0.38, 0, Math.PI / 2, 6)].map(([m, n]): Vec2 => [u + s * m, top + 0.05 + n])
    const q = s > 0 ? ring : ring.reverse()
    plate(k, q, [], teal, o - 0.02)
    returns(k, q, 0.12, teal, o - 0.02)
    plate(k, q.map(([m, n]): Vec2 => [m, n]), [], teal, o - 0.14)
  }
}

/** The storey behind the parapets: metal walls, bands of glass and a thin roof that stands out all round. */
function penthouse(k: Kit) {
  const ring: Vec2[] = [[2.9, 3], [16.7, 3], [16.6, 14.6], [2.8, 14.6]],
    lid = hips(ring, e, 0.13, 'metal:#8f9496', 0.75)
  ring.forEach((a, i) =>
    side(k, a, ring[(i + 1) % 4], (w) => {
      plate(k, rect(0, bed - 0.1, w, e), [], metal)
      for (let x = 0.6; x < w - 0.3; x += 0.6) k.box(x, (bed + e) / 2, 0.01, 0.03, e - bed, 0.04, dark)
      const n = Math.floor(w / 3)
      for (let j = 0; j < n; j++) panes(k, (w * (j + 0.5)) / n, 10.2, 0.03, 1.7, i === 2 ? 2.1 : 1.3, 2, 1, dark, { glass, bar: 0.05 })
    })
  )
  lid.paint(k, dark, white, 0.22)
}

/** Glass rail on a flat roof. */
function rail(k: Kit, a: Vec2, b: Vec2) {
  side(k, a, b, (w) => {
    k.box(w / 2, bed + 0.72, -0.1, w - 0.1, 0.9, 0.02, 'glass:#b9cbcc')
    k.box(w / 2, bed + 1.2, -0.1, w, 0.05, 0.05, 'metal:#b9bdbd')
    const n = Math.max(1, Math.round(w / 1.4))
    for (let i = 0; i <= n; i++) k.box(0.05 + ((w - 0.1) * i) / n, bed + 0.65, -0.1, 0.05, 1.1, 0.05, 'metal:#b9bdbd')
  })
}

const model: BuildingDetail = {
  id: 'w171152273',
  name: 'Guthrie Court',
  view: [1002.9, -190.9, 998, -179.8, 4.6],
  wall: 'plaster:#dd9f88',
  roof: clay,
  eaves: top,
  roofRise: 3.4,
  mass(k, site) {
    if (site.points.length !== 10) return false
    plot(k, site, 7, (p) => {
      const { ring: r, base } = p
      // The hall on Grafton Street runs on into the south-east corner.
      const hall = new Roof(
        [
          { a: [0.07, 18.5], b: [9.51, 18.5], out: 0.05 },
          { a: [9.51, 18.5], b: r[7], h: 7.6, slope: 0.62, out: 0.15 },
          { a: r[7], b: r[8], out: 0, bare: true },
          { a: r[8], b: [0.07, 18.5], h: 7.6, slope: 0.62, out: 0.15 },
        ],
        clay
      )
      const flat = [{ ring: [r[0], r[1], r[2], r[3], r[4], r[5], [13.8, 21.2], r[7], [9.51, 18.5], [0.07, 18.5], r[9]] as Vec2[], h: bed }],
        roof = cover([hall], flat)
      street(k, p)
      penthouse(k)
      hall.paint(k, 'enamel:#e9e6dc', 'matte:#b5a999', 0.12)
      wall(k, [9.51, 18.52], [0.07, 18.52], bed - 0.3, (q) => hall.height([q[0], 18.6]) ?? bed, sooty)
      wall(k, [0.07, 18.48], [9.51, 18.48], bed - 0.3, (q) => hall.height([q[0], 18.6]) ?? bed, sooty)
      for (const ring of [
        [r[0], r[1], r[2], r[3], r[4], r[5], [13.85, 18.5], [0.07, 18.5], r[9]],
        [[9.51, 18.5], [13.84, 18.5], r[6], r[7]],
      ] as Vec2[][])
        facing(k, ring.map(([s, d]): Point => [s, bed - 0.05, -d]), 'matte:#77797a', 1)
      const window = lights(1, 3),
        wide = lights(2, 3),
        rear = (x: number, w = 1.5) => [0.95, 3.65, 6.35].map((b) => at(x, b, w, 1.25, w > 1.3 ? wide : window))
      // The parapets at the ends rise to the roof storey.
      otherWalls(k, p, [0], (q) => Math.max(roof(q), Number.isFinite(roof(q)) ? 0 : bed) + (q[1] < 18.4 || q[0] > 9.6 ? 0.35 : 0), pale, undefined, {
        2: rear(0.9, 1.1),
        3: rear(1.25, 1.1),
        4: rear(1.5),
        5: [6.35, 3.65].map((b) => at(2.6, b, 0.9, 1.1, window)),
        6: [
          {
            ...at(3.45, base, 1.15, 2.3 - base, (q, h) => {
              returns(q, shape(h.l, h.b, h.r, h.t), 0.5, 'plaster:#c4614e')
              q.box((h.l + h.r) / 2, (h.b + h.t) / 2, -0.5, h.r - h.l, h.t - h.b, 0.03, 'matte:#2b2826')
            }),
          },
        ],
      })
      side(k, r[6], r[7], (w) => {
        k.box(w / 2, bed + 0.36, -0.12, w, 0.06, 0.32, coping)
        pipe(k, 0.6, base, bed + 0.1)
      })
      rail(k, r[6], r[7])
      rail(k, [r[5][0] - 0.1, 16.4], [r[6][0] - 0.1, r[6][1]])
      level(k, [[16.94, 14.6], [16.94, 16.1], [13.9, 16.1], [13.9, 14.6]], e - 0.24, white)
    })
    return true
  },
}
export default model
