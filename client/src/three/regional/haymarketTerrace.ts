import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { both, paintedSash, slope, stage, type Hole, type P2, type Stage, type V3 } from './laneStage'

// Terrace on the south side of Haymarket Road, late Victorian by its style. Each
// house has a door between two tall windows under round red arches and plain
// sashes above. The slates run on over all of them, with a deep stack on every
// party wall and rear wings that share a ridge in pairs.
// https://www.geograph.org.uk/photo/4434740 (18 April 2015), end wall and fronts
// https://www.geograph.org.uk/photo/4434751 (18 April 2015), hipped end from the north
//
// Heights follow the Environment Agency 1 m survey. Openings were read from an
// oblique view, to about 0.2 m. The backs were not seen and are an estimate, and so
// are the colours of the doors.
//
// The frame runs along the road from the left end, with z towards the road. Houses
// farther along can use the same function.
export type HaymarketHouse = {
  /** Edge of the outline along the road. */
  front: number
  /** Side of the party wall whose far side has the other half of the rear wing, seen from the road. */
  wing: 'L' | 'R'
  /** The free end with the broad stack, on the left as seen from the road. */
  end?: true
  door: string
  /** Metres to raise the roof so that it meets the next house. */
  lift?: number
  /** Another front, drawn in the frame of the terrace. */
  face?: (s: Stage, w: number) => void
  /** No chimney on the right party wall. */
  bare?: true
}

export const wall = coat('gault:#a08f6e').tint,
  pale = coat('gault:#c9b88e').tint,
  slates = coat('slate:#62666c').tint
const red = coat('brick:#b9694c').tint,
  trim = '#eceae2',
  ledge = 'portland:#b0a997',
  black = 'metal:#26282a',
  crest = 'slate:#8b7f78',
  clay = '#c08a5e'

export const eaves = 6.1,
  ridge = 9.25,
  axis = -4.05
const pitch = (ridge - eaves) / -axis,
  hip = 2.7,
  wingEaves = 5.4,
  wingRidge = 7,
  over = 0.22

/** Round arch of headers over an opening, whose head is a white-framed light. */
function arch(k: Kit, x: number, spring: number, r: number, ring = 0.23) {
  const n = 10,
    z = 0.024
  for (const [wide, out, tint] of [
    [r - 0.02, 0.008, trim],
    [r - 0.1, 0.016, 'glass:#4b5963'],
  ] as const)
    for (let i = 0; i < n; i++) {
      const rim = (t: number): V3 => [x + wide * Math.cos(t), spring + 0.02 + wide * Math.sin(t), out]
      k.tri([x, spring + 0.02, out], rim((Math.PI * i) / n), rim((Math.PI * (i + 1)) / n), tint)
    }
  for (let i = 0; i < n; i++) {
    const [a, b] = [i / n, (i + 1) / n].map((t) => Math.PI * (1 - t))
    const at = (t: number, d: number): V3 => [x + d * Math.cos(t), spring + d * Math.sin(t), z]
    const [p, q, s, t] = [at(a, r), at(b, r), at(b, r + ring), at(a, r + ring)]
    const u = (t: number) => (Math.PI - t) * (r + ring / 2)
    // Stand the courses on end, so that every brick points at the middle
    const uv: P2[] = [
      [0, u(a)],
      [0, u(b)],
      [ring, u(b)],
      [ring, u(a)],
    ]
    k.tri(p, q, s, red, [uv[0], uv[1], uv[2]])
    k.tri(p, s, t, red, [uv[0], uv[2], uv[3]])
    // Edge of the ring, which stands 14 mm out
    const back = ([X, Y]: V3): V3 => [X, Y, 0]
    k.tri(t, s, back(s), red)
    k.tri(t, back(s), back(t), red)
  }
}

function pots(k: Kit, x: number, y: number, z: number, n: number) {
  for (let i = 0; i < n; i++) k.cyl(x, y + 0.17, z + (i - (n - 1) / 2) * 0.42, 0.1, 0.13, 0.36, i % 3 ? clay : '#a9643f', 8)
}

/** Stack astride the ridge, long from front to back, with red courses at its head. */
function stack(k: Kit, x: number, wide: number, deep: number, from: number, top: number, tint: string) {
  k.box(x, (from + top) / 2, axis, wide, top - from, deep, tint)
  k.box(x, top - 0.42, axis, wide + 0.07, 0.08, deep + 0.07, red)
  k.box(x, top - 0.14, axis, wide + 0.11, 0.2, deep + 0.11, red)
  k.box(x, top + 0.02, axis, wide - 0.04, 0.05, deep - 0.04, '#8f8778')
  pots(k, x, top + 0.02, axis, Math.max(3, Math.round(deep / 0.5)))
}

function facade(s: Stage, o: HaymarketHouse, w: number) {
  const { k } = s
  const xs = [0.98, w / 2, w - 0.98],
    floor = s.ground(w / 2, 0.3) + 0.16,
    head = 2.98
  const tall: Hole[] = [xs[0], xs[2]].map((x) => ({ x, y: 1.12, w: 0.86, h: head - 1.12 }))
  const upper: Hole[] = [
    { x: o.end ? 1.2 : xs[0], y: 4.12, w: o.end ? 1.6 : 0.86, h: 1.55 },
    { x: xs[2], y: 4.12, w: 0.86, h: 1.55 },
  ]
  const door = { x: xs[1], y: floor, w: 0.98, h: head - floor, deep: 0.2 }
  s.wall({ a: [0, 0], b: [w, 0], top: eaves + 0.02, tint: wall, holes: [...tall, ...upper, door] }, () => {
    k.at(-w / 2, 0, 0, 0, () => {
      for (const h of [...tall, ...upper]) {
        const twin = h.w > 1.2
        for (const t of twin ? both : [0]) {
          const part = { ...h, x: h.x + (t * h.w) / 4, w: twin ? h.w / 2 : h.w }
          paintedSash(k, part, trim, { cols: 1, sill: false, net: h.y > 3 ? 0 : 0.42, edge: 0.06 })
        }
        k.box(h.x, h.y - 0.05, 0.03, h.w + 0.2, 0.1, 0.2, ledge)
      }
      for (const h of tall) arch(k, h.x, head, 0.47)
      arch(k, door.x, head, 0.55)
      // Flat heads of the same brick above the upper windows are hidden by the red
      // course under the gutter.
      k.box(w / 2, eaves - 0.13, 0.02, w, 0.16, 0.05, red)
      // The free corner is dressed in red brick
      if (o.end) k.box(0.11, (eaves - 0.2 + s.foot) / 2, 0.004, 0.23, eaves - 0.2 - s.foot, 0.03, red)
      // Four panels under a fanlight, white frame
      const { x, w: wide } = door,
        light = 0.42,
        leaf = head - light - floor
      for (const t of both) k.box(x + t * (wide / 2 - 0.035), floor + door.h / 2, -0.12, 0.07, door.h, 0.12, trim)
      k.box(x, head - 0.03, -0.12, wide - 0.14, 0.06, 0.12, trim)
      k.box(x, head - light, -0.12, wide - 0.14, 0.07, 0.12, trim)
      k.box(x, head - light / 2, -0.15, wide - 0.14, light - 0.1, 0.012, 'glass:#4b5963')
      k.box(x, floor + leaf / 2 - 0.02, -0.15, wide - 0.14, leaf - 0.04, 0.05, o.door)
      for (const t of both) {
        k.box(x + t * 0.2, floor + 0.5, -0.122, 0.28, 0.62, 0.012, shade(o.door, 0.86))
        k.box(x + t * 0.2, floor + 1.45, -0.122, 0.28, 0.9, 0.012, shade(o.door, 0.86))
      }
      k.box(x, floor + 0.95, -0.118, 0.26, 0.06, 0.02, '#b8a468')
      k.box(x, floor - 0.1, 0.02, wide + 0.12, 0.2, 0.44, ledge)
      // Gutter, and a downpipe at the party wall
      k.rod(0, eaves - 0.02, 0.17, w, eaves - 0.02, 0.17, 0.055, black, 6)
      k.rod(w - 0.06, eaves - 0.05, 0.1, w - 0.06, s.ground(w, 0.2), 0.06, 0.04, '#d9d9d4', 6)
    })
  })
}

const shade = (hex: string, by: number) =>
  '#' +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(hex.slice(i, i + 2), 16) * by)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')

/** Pale free end: the wall climbs through the hip to a broad stack flush with it. */
function endWall(s: Stage, deep: number) {
  const { k } = s
  const mid = deep + axis,
    top = 10.35,
    half = 1.05,
    shoulder = 7.5,
    foot = 2.4
  const crown: P2[] = [
    [0, eaves],
    [mid - foot, eaves],
    [mid - half, shoulder],
    [mid + half, shoulder],
    [mid + foot, eaves],
    [deep, eaves],
  ]
  s.wall({ a: [0, -deep], b: [0, 0], top: crown, tint: pale }, (w) => {
    const u = (v: number) => v - w / 2
    // Branches of a climber trained along wires, bare in the view of April 2015
    const bark = '#6a5743',
      root = u(deep - 0.3)
    k.rod(root, s.ground(0, -0.3) - 0.05, 0.1, root + 0.05, 3.1, 0.07, 0.035, bark, 6)
    for (let i = 0; i < 4; i++) {
      const y = 1.15 + i * 0.62,
        reach = 1.9 - (i % 2) * 0.35
      for (let j = 0; j < 4; j++) {
        const at = (t: number): V3 => [root - reach * t, y + 0.05 * Math.sin(t * 9 + i), 0.09]
        k.rod(...at(j / 4), ...at((j + 1) / 4), 0.024 - j * 0.003, bark, 5)
      }
      k.rod(root, y, 0.09, root + 0.25, y + 0.1, 0.09, 0.02, bark, 5)
    }
    // Broad breast on the wall, a hand deep
    k.box(u(mid), 2.9, 0.03, 2.8, 7.4, 0.06, pale)
    for (const [l, r] of [
      [0, mid - foot],
      [mid + foot, deep],
    ])
      k.box(u((l + r) / 2), eaves - 0.13, 0.02, r - l, 0.16, 0.05, red)
    // Shoulders stand up in front of the slates
    for (const t of both) {
      const a: P2 = [u(mid + t * half), shoulder],
        b: P2 = [u(mid + t * foot), eaves],
        d = 0.34
      const quad = (p: V3, q: V3, m: V3, n: V3, tint: string) => {
        k.tri(p, q, m, tint)
        k.tri(p, m, n, tint)
      }
      quad([a[0], a[1], 0.03], [b[0], b[1], 0.03], [b[0], b[1], -d], [a[0], a[1], -d], red)
      k.tri([a[0], a[1], -d], [b[0], b[1], -d], [a[0], eaves, -d], pale)
    }
  })
  k.box(0.37, (6.4 + top) / 2, axis, 0.76, top - 6.4, 2 * half, pale)
  k.box(0.37, top - 0.42, axis, 0.83, 0.08, 2 * half + 0.07, red)
  k.box(0.37, top - 0.14, axis, 0.88, 0.2, 2 * half + 0.11, red)
  k.box(0.37, top + 0.02, axis, 0.7, 0.05, 2 * half - 0.04, '#8f8778')
  pots(k, 0.37, top + 0.02, axis, 5)
}

/** Two-storey half of a wing with its ridge on the party wall, then a lean-to behind it. */
function rear(s: Stage, o: HaymarketHouse, w: number, deep: number, out: P2, corner: P2, line: (z: number) => number, far: (z: number) => number) {
  const { k } = s
  const right = o.wing === 'R',
    party = right ? w : 0,
    at = (z: number): P2 => [line(z), z],
    [side] = corner,
    end = -11.5,
    last = out[1]
  const wide = Math.abs(party - side)
  // Walls run left to right as seen from outside, so the two hands swap ends.
  const face = (from: P2, to: P2) => (right ? { a: from, b: to } : { a: to, b: from })
  const back: Hole[] = [
    { x: wide / 2, y: 3.55, w: 0.86, h: 1.4 },
    { x: wide / 2, y: 1.1, w: 1.1, h: 1.2 },
  ]
  // Back of the main house beside the wing, with the door to the yard
  const free = w - wide
  s.wall({ ...(right ? { a: [side, -deep] as P2, b: [far(-deep), -deep] as P2 } : { a: [far(-deep), -deep] as P2, b: [side, -deep] as P2 }), top: eaves, tint: wall, holes: [{ x: free / 2, y: 3.7, w: 0.6, h: 1.35 }] }, (l) =>
    paintedSash(k, { x: free / 2 - l / 2, y: 3.7, w: 0.6, h: 1.35 }, trim, { cols: 1 })
  )
  // Long side of the wing
  const run = -end - deep
  const flank: Hole[] = [{ x: run * 0.5, y: 3.6, w: 0.8, h: 1.35 }]
  const entry = { x: right ? run - 0.75 : 0.75, y: s.ground(side, -9) + 0.12, w: 0.86, h: 2.05 }
  s.wall({ ...face([side, end], [side, -deep]), top: wingEaves, tint: wall, holes: [...flank, entry] }, (l) => {
    for (const h of flank) paintedSash(k, { ...h, x: h.x - l / 2 }, trim, { cols: 1 })
    const x = entry.x - l / 2
    k.box(x, entry.y + entry.h / 2, -0.08, entry.w, entry.h, 0.05, o.door)
    k.box(x, entry.y + 1.5, -0.052, entry.w - 0.3, 0.8, 0.012, 'glass:#4b5963')
  })
  // End of the wing, under a hip
  s.wall({ ...face(at(end), [side, end]), top: wingEaves, tint: wall, holes: [back[0]] }, (l) => paintedSash(k, { ...back[0], x: back[0].x - l / 2 }, trim, { cols: 1 }))
  // The party side closes the half roof where the neighbour is lower
  const tip = end + 1.5,
    into = axis - (ridge - wingRidge) / pitch
  s.wall({
    ...face(at(0), at(end)),
    from: 3,
    top: right
      ? [
          [0, eaves],
          [-axis, ridge],
          [-into, wingRidge],
          [-tip, wingRidge],
          [-end, wingEaves],
        ]
      : [
          [0, wingEaves],
          [tip - end, wingRidge],
          [into - end, wingRidge],
          [axis - end, ridge],
          [-end, eaves],
        ],
    tint: wall,
  })
  const rise = (wingRidge - wingEaves) / wide,
    sign = right ? -1 : 1,
    lip = side + sign * over,
    low = wingEaves - over * rise
  slope(k, [[lip, low, end - over], [line(tip), wingRidge, tip], [line(into), wingRidge, into], [lip, low, into]], slates)
  slope(k, [[lip, low, end - over], [line(end), low, end - over], [line(tip), wingRidge, tip]], slates)
  k.rod(line(tip), wingRidge, tip, line(-deep), wingRidge, -deep, 0.07, crest, 6)
  k.rod(lip, low, end - over, lip, low, -deep, 0.05, black, 6)
  // Lean-to
  const high = 3.15,
    sill = 2.45,
    outer = out[0]
  if (last < end - 0.4) {
    const l = end - last
    s.wall({ ...face([outer, last], [outer, end]), top: right ? [[0, sill], [l, high]] : [[0, high], [l, sill]], tint: wall })
    s.wall({ ...face(at(last), [outer, last]), top: sill, tint: wall, holes: [{ x: wide / 2, y: 1.05, w: 0.95, h: 1.1 }] }, (m) =>
      paintedSash(k, { x: wide / 2 - m / 2, y: 1.05, w: 0.95, h: 1.1 }, trim, { cols: 2 })
    )
    s.wall({ ...face(at(end), at(last)), top: right ? [[0, high], [l, sill]] : [[0, sill], [l, high]], tint: wall })
    const fall = (high - sill) / l
    slope(k, [[outer + sign * 0.1, sill - 0.12 * fall, last - 0.12], [line(last), sill - 0.12 * fall, last - 0.12], [line(end), high, end], [outer + sign * 0.1, high, end]], slates)
  }
}

export function haymarketHouse(k: Kit, site: Feature, o: HaymarketHouse) {
  const n = site.points.length,
    pts = site.points,
    a = pts[o.front],
    b = pts[(o.front + 1) % n],
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  stage(k, site, o.front, w / 2, (raw) => {
    // The roof is one level from end to end, whatever the pavement does.
    const lift = k.scope === 'district' ? (o.lift ?? 0) : 0
    k.at(0, lift, 0, 0, () => {
      const s: Stage = { ...raw, foot: raw.foot - lift, ground: (x, z) => raw.ground(x, z) - lift }
      const plan = pts.map(raw.local),
        right = o.wing === 'R'
      const deep = 8.05
      // The wing starts at the inner corner, at the depth of the main house.
      const inner = plan.filter(([x, z]) => z < -deep + 0.6 && z > -deep - 0.6 && x > 0.5 && x < w - 0.5)[0]
      const outer = plan.reduce((p, q) => (q[1] < p[1] - 0.2 || (Math.abs(q[1] - p[1]) <= 0.2 && (right ? q[0] < p[0] : q[0] > p[0])) ? q : p))
      // Party lines are not quite square to the front. Fronts of their own follow them, so that no gap opens behind.
      const before = plan[(o.front + n - 1) % n],
        after = plan[(o.front + 2) % n]
      const left = (z: number) => (o.face ? (before[0] / before[1]) * z : 0),
        rightOf = (z: number) => w + (o.face ? ((after[0] - w) / after[1]) * z : 0)
      if (o.face) o.face(s, w)
      else facade(s, o, w)
      if (o.end) endWall(s, deep)
      else {
        const l: P2[] = [
          [0, eaves],
          [deep + axis, ridge],
          [deep, eaves],
        ]
        // Left party wall. The right one belongs to the wing or to the next house.
        s.wall({ a: [left(-deep), -deep], b: [0, 0], from: 3, top: l, tint: wall })
      }
      if (!right) s.wall({ a: [w, 0], b: [rightOf(-deep), -deep], from: 3, top: [[0, eaves], [-axis, ridge], [deep, eaves]], tint: wall })
      rear(s, o, w, deep, outer, inner, right ? rightOf : left, right ? left : rightOf)
      // Main slates, hipped at the free end
      const drop = eaves - over * pitch,
        back = -deep - over,
        far = w
      if (o.end) {
        slope(k, [[-over, drop, over], [far, drop, over], [far, ridge, axis], [hip, ridge, axis]], slates)
        slope(k, [[far, drop, back], [-over, drop, back], [hip, ridge, axis], [far, ridge, axis]], slates)
        // The hip lies in two parts beside the stack
        const lean = (ridge - drop) / (hip + over),
          at = (x: number, z: number): V3 => [x, drop + (x + over) * lean, z]
        for (const t of both) {
          const edge = axis + t * (-axis + over),
            foot = axis + t * 2.4,
            neck = axis + t * 1.05
          slope(k, [at(-over, edge), at(-over, foot), at(0.02, foot), at(0.02, neck), at(0.75, neck), at(0.75, axis), at(hip, axis)], slates)
          k.rod(-over, drop + 0.02, edge, hip, ridge + 0.02, axis, 0.06, crest, 6)
          k.rod(-over, drop, edge, -over, drop, foot, 0.05, black, 6)
        }
        k.rod(hip, ridge + 0.02, axis, far, ridge + 0.02, axis, 0.075, crest, 6)
      } else {
        const [l, r] = [left, rightOf]
        slope(k, [[l(over), drop, over], [r(over), drop, over], [r(axis), ridge, axis], [l(axis), ridge, axis]], slates)
        slope(k, [[r(back), drop, back], [l(back), drop, back], [l(axis), ridge, axis], [r(axis), ridge, axis]], slates)
        k.rod(l(axis), ridge + 0.02, axis, r(axis), ridge + 0.02, axis, 0.075, crest, 6)
      }
      // Each house draws the stack on its right party wall.
      if (!o.bare) stack(k, w - 0.02, 0.72, 1.75, 7.9, 10.3, wall)
    })
  })
}
