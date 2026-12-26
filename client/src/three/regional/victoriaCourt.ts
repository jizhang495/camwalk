import type { Feature } from '../../geo'
import { terrain, type Kit } from '../kit'
import { elevation, masonry, opening, panel, sheet, type Opening } from '../blocks/botolphMasonry'
import { yawOf } from '../streetPlan'
import { archRing, flatArch, roundHead } from './jesusLaneHouses'
import { bow, court, courtColumns, courtRails } from './victoriaPlan'
import { both, downpipe, leaf, pane, saddle, stack, type Light } from './victoriaParts'
import { slope } from './wesleyCourt'

// Christ's Court, flats on the site of a taxi garage, standing by the time of the
// Kite Conservation Area Appraisal of 2014. Year and architect were not found.
// https://www.rightmove.co.uk/properties/169194344 (undated views of 2025 or later,
// the street front and the court) gives the bays, doors, columns, gate and railings.
// The plan of the court, the heights and the lower rear wings follow the 2022
// height survey. Rear windows and the roofs round the court are estimates.
// New smooth bricks: the relief of the scan without its burnt faces.
const buff = 'paintedStock:#cfb998',
  rubbed = 'paintedStock:#dac5a4',
  dressed = 'portland:#dcc9a0',
  steel = 'metal:#8b9196',
  black = 'metal:#24262a',
  navy = 'enamel:#232c42',
  pale = '#e9e4d6'

type Spot = [s: number, d: number]

function french(k: Kit, o: Opening) {
  const { x, w, sill, head, depth } = o,
    y = (sill + head) / 2,
    h = head - sill,
    z = 0.03 - depth
  panel(k, x, y, z - 0.03, w, h, 'glass:#75838d', 1, 0.75)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.045), y, z, 0.09, h, 0.08, pale)
    k.box(x + s * 0.045, y, z, 0.085, h, 0.08, pale)
    for (const t of [0.25, 0.5, 0.75])
      k.box(x + s * w * 0.25, sill + t * h, z - 0.01, w / 2 - 0.12, 0.03, 0.04, pale)
  }
  for (const v of [sill + 0.09, head - 0.05]) k.box(x, v, z, w, v < y ? 0.18 : 0.1, 0.07, pale)
}

/** Grey steel bars in front of a pair of glazed doors. */
function balconet(k: Kit, x: number, w: number, y: number) {
  const out = 0.2,
    h = 1.08
  for (const v of [y + 0.06, y + h]) {
    k.box(x, v, out, w, 0.035, 0.035, steel)
    for (const s of both) k.box(x + (s * w) / 2, v, out / 2, 0.035, 0.035, out, steel)
  }
  const n = Math.round(w / 0.115)
  for (let i = 0; i <= n; i++)
    k.box(x + (i / n - 0.5) * w, y + h / 2 + 0.03, out, 0.017, h - 0.06, 0.017, steel)
}

/** One elevation between two spots of the plan, left to right as it is seen. */
function wall(k: Kit, W: number, [s, d]: Spot, [t, e]: Spot, paint: (w: number) => void) {
  const a: [number, number] = [s - W / 2, -d],
    b: [number, number] = [t - W / 2, -e]
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => paint(Math.hypot(b[0] - a[0], b[1] - a[1])))
}

function face(k: Kit, w: number, base: number, high: number, lights: Light[], doors: Opening[] = []) {
  const holes = lights.map((l) => opening(l.x, l.w, l.sill, l.head, 0.1))
  masonry(k, w, base, high, buff, [...holes, ...doors], buff)
  lights.forEach((l, i) => {
    pane(k, holes[i], l.glaze ?? 'four', l.glass)
    k.box(l.x, l.sill - 0.1, 0.03, l.w + 0.3, 0.1, 0.16, rubbed)
    flatArch(k, holes[i], 0.24, 0.07, rubbed)
  })
}

/** Carriage arch on a flat curve, with its stone ring and soffit. */
function segment(k: Kit, x: number, spring: number, half: number, rise: number, depth: number) {
  const r = (half * half + rise * rise) / (2 * rise),
    foot = spring + rise - r,
    top = spring + rise,
    n = 18
  const y = (u: number, e = r) => foot + Math.sqrt(e * e - u * u)
  for (let i = 0; i < n; i++) {
    const [u, v] = [i, i + 1].map((j) => (j / n - 0.5) * 2 * half)
    sheet(k, [x + u, y(u), 0], [x + v, y(v), 0], [x + v, top, 0], [x + u, top, 0], buff)
    sheet(
      k,
      [x + u, y(u), -depth],
      [x + v, y(v), -depth],
      [x + v, y(v), 0],
      [x + u, y(u), 0],
      dressed,
      0.6,
      0.85
    )
    // Stones of the ring point to the centre of the curve.
    const [p, q] = [u, v].map((e) => [(e * (r + 0.32)) / r, y((e * (r + 0.32)) / r, r + 0.32)])
    sheet(
      k,
      [x + u, y(u), 0.014],
      [x + v, y(v), 0.014],
      [x + q[0], q[1], 0.014],
      [x + p[0], p[1], 0.014],
      dressed
    )
  }
}

function streetFront(k: Kit, W: number, base: number, grade: (u: number) => number) {
  const eaves = 9.95
  const [mid, edge] = [
    [5.32, 10.72],
    [0, W],
  ]
  const at = (s: number) => s - W / 2
  const upper = (x: number): Light => ({ x, w: 1, sill: 7.65, head: 9.3 })
  const window = (x: number): Light => ({ x, w: 1, sill: 1.55, head: 3.22 })
  const basement = (x: number) => opening(x, 0.98, 0.08, 0.5, 0.08)
  // Two outer bays of two windows each, half a brick in front of the middle.
  for (const [from, to, columns] of [
    [edge[0], mid[0], [1.58, 3.72]],
    [mid[1], edge[1], [12.24, 14.38]],
  ] as [number, number, number[]][]) {
    const c = (from + to) / 2,
      w = to - from
    k.at(at(c), 0, 0, 0, () => {
      const xs = columns.map((s) => s - c)
      const tall = xs.map((x) => opening(x, 1.02, 4.2, 6.35, 0.1)),
        low = xs.map(basement)
      face(k, w, base, eaves, [...xs.map(window), ...xs.map(upper)], [...tall, ...low])
      for (const o of tall) {
        french(k, o)
        flatArch(k, o, 0.24, 0.07, rubbed)
        k.box(o.x, 4.12, 0.05, 1.4, 0.1, 0.2, rubbed)
        balconet(k, o.x, 1.42, 4.16)
      }
      for (const o of low) {
        panel(k, o.x, 0.29, -0.07, o.w, 0.42, 'glass:#2c3337')
        for (const v of [0.1, 0.48]) k.box(o.x, v, -0.03, o.w, 0.05, 0.08, pale)
        for (const s of both) k.box(o.x + s * 0.465, 0.29, -0.03, 0.05, 0.42, 0.08, pale)
        for (let i = 0; i < 9; i++) k.box(o.x + (i / 8 - 0.5) * 0.86, 0.29, -0.01, 0.018, 0.4, 0.018, '#d9d6cb')
      }
    })
  }
  // The middle bay: two glazed doors in tall blind arches over the carriage arch.
  const c = (mid[0] + mid[1]) / 2,
    w = mid[1] - mid[0],
    { arch } = court
  k.at(at(c), 0, -0.11, 0, () => {
    const x = arch.s - c,
      spring = 2.52,
      rise = 0.74,
      columns = [-1.32, 1.32]
    const gate = opening(x, 2 * arch.half, base, spring + rise, 0.36)
    const blind = columns.map((u) => opening(u, 1.76, 4.05, 7.03, 0.11))
    masonry(
      k,
      w,
      base,
      eaves,
      buff,
      [gate, ...blind, ...columns.map((u) => opening(u, 1, 7.65, 9.3, 0.1))],
      buff
    )
    segment(k, x, spring, arch.half, rise, 0.36)
    for (const s of both)
      k.box(x + s * (arch.half + 0.13), (spring + base) / 2, 0.01, 0.26, spring - base, 0.05, dressed)
    for (const u of columns) {
      const o = opening(u, 1, 7.65, 9.3, 0.1)
      pane(k, o, 'four')
      flatArch(k, o, 0.24, 0.07, rubbed)
      k.box(u, 7.55, 0.03, 1.3, 0.1, 0.16, rubbed)
      roundHead(k, u, 6.15, 0.88, 0.88, 0.11, buff, buff)
      archRing(k, u, 6.15, 0.88, 0.88, 0.24, 0.006, rubbed)
      k.at(u, 0, -0.11, 0, () => {
        const o = opening(0, 1.02, 4.2, 6.35, 0.1)
        masonry(k, 1.76, 4.05, 7.03, buff, [o], buff)
        french(k, o)
        flatArch(k, o, 0.24, 0.07, rubbed)
      })
      balconet(k, u, 1.76, 4.16)
    }
    k.box(0, 4.05, 0.05, w, 0.13, 0.15, rubbed)
    k.box(0, 3.9, 0.05, 0.56, 0.2, 0.13, rubbed)
  })
  // Ends of the two outer bays, where the middle stands back.
  for (const [s, side] of [
    [mid[0], 1],
    [mid[1], -1],
  ])
    k.box(at(s) - side * 0.06, (base + eaves) / 2, -0.06, 0.12, eaves - base, 0.118, buff)
  // Oversailing eaves on a row of brick blocks.
  k.box(0, eaves - 0.2, 0.05, W, 0.09, 0.14, rubbed)
  const n = 52
  for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * W, eaves - 0.09, 0.1, 0.12, 0.13, 0.22, rubbed)
  k.box(0, eaves, 0.1, W, 0.06, 0.3, rubbed)
  for (const s of [0.42, W - 0.42]) downpipe(k, at(s), 0, grade(at(s)), eaves - 0.1)
  // Steel railings round the two front areas, on a low brick kerb.
  for (const line of courtRails)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]].map(([s, v]): Spot => [s, -v])
      wall(k, W, a, b, (w) => {
        const y = grade(at((a[0] + b[0]) / 2))
        k.box(0, y + 0.07, 0, w + 0.18, 0.2, 0.2, rubbed)
        for (const v of [y + 0.25, y + 1.1]) k.box(0, v, 0, w, 0.04, 0.04, steel)
        const n = Math.max(2, Math.round(w / 0.12))
        for (let j = 0; j <= n; j++)
          k.box((j / n - 0.5) * w, y + 0.68, 0, j % n ? 0.017 : 0.04, 0.98, j % n ? 0.017 : 0.04, steel)
      })
    }
}

/** Tuscan column on a square base. */
function column(k: Kit, x: number, z: number, foot: number, top: number) {
  k.box(x, foot + 0.09, z, 0.56, 0.22, 0.56, dressed)
  k.cyl(x, foot + 0.25, z, 0.24, 0.27, 0.1, dressed, 12)
  k.cyl(x, (foot + 0.3 + top - 0.2) / 2, z, 0.18, 0.21, top - foot - 0.5, dressed, 12)
  k.cyl(x, top - 0.16, z, 0.26, 0.2, 0.1, dressed, 12)
  k.box(x, top - 0.055, z, 0.56, 0.11, 0.56, dressed)
}

function innerCourt(k: Kit, W: number, foot: number) {
  const { front, back, arch, gate, void: hole } = court
  const x = (s: number) => s - W / 2,
    base = foot - 0.35,
    top = 8,
    beam = 2.85
  // Entry walls, a flat ceiling and its dark joists.
  const entry = [arch.s - arch.half, arch.s + arch.half]
  wall(k, W, [entry[0], 0.36], [entry[0], front], (w) => masonry(k, w, base, 3.3, buff))
  wall(k, W, [entry[1], front], [entry[1], 0.36], (w) => masonry(k, w, base, 3.3, buff))
  const lid = (l: number, r: number, near: number, far: number, y: number) => {
    sheet(k, [x(l), y, -far], [x(r), y, -far], [x(r), y, -near], [x(l), y, -near], '#4a3f36', 0.8, 0.8)
    const n = Math.round((far - near) / 0.75)
    for (let i = 0; i < n; i++)
      k.box(x((l + r) / 2), y - 0.09, -near - ((i + 0.5) / n) * (far - near), r - l, 0.18, 0.09, '#332b25')
  }
  lid(entry[0], entry[1], 0.3, front, 3.3)
  // Curved ends of the court: navy doors below, sashes above, one to a facet.
  for (const side of both) {
    const line = bow(side)
    for (let i = 1; i < line.length; i++) {
      // Left to right as seen from the court.
      const [a, b]: Spot[] = side < 0 ? [line[i - 1], line[i]] : [line[i], line[i - 1]]
      wall(k, W, a, b, (w) => {
        const door = i % 2 === 0
        const lights: Light[] =
          i === 1 || i === 5 ? [] : [{ x: 0, w: 0.78, sill: 4.35, head: 5.75, glaze: 'two' }]
        const o = opening(0, 0.86, base, foot + 2.75, 0.12)
        face(k, w, base, top, lights, door ? [o] : [])
        if (!door) return
        k.box(0, foot + 2.45, -0.1, 0.84, 0.5, 0.03, 'glass:#47525b')
        for (const u of [-0.2, 0, 0.2]) k.box(u, foot + 2.45, -0.07, 0.03, 0.5, 0.04, pale)
        for (const v of [foot + 2.2, foot + 2.72]) k.box(0, v, -0.07, 0.86, 0.06, 0.08, pale)
        for (const s of both) k.box(s * 0.405, foot + 1.35, -0.07, 0.05, 2.75, 0.08, pale)
        leaf(k, 0, foot + 0.04, 0.76, 2.1, -0.09, navy, 'six')
        k.box(0, foot + 2.86, 0.02, 1.1, 0.2, 0.06, dressed)
      })
    }
  }
  // Upper walls over both openings stand on a stone beam and two columns.
  const straight: Spot[] = [
    [hole.s - hole.straight, front],
    [hole.s + hole.straight, front],
  ]
  wall(k, W, straight[1], straight[0], (w) => {
    masonry(k, w, beam + 0.3, 9.8, buff)
    k.box(0, beam + 0.17, -0.12, w, 0.34, 0.44, dressed)
    // The windows on this side are blind.
    for (const u of [-1, 1]) {
      panel(k, u, 5.2, 0.006, 1, 1.5, buff, 0.8)
      k.box(u, 4.4, 0.04, 1.24, 0.1, 0.14, rubbed)
    }
  })
  wall(k, W, [hole.s - hole.straight, back], [hole.s + hole.straight, back], (w) => {
    face(
      k,
      w,
      beam + 0.3,
      top,
      [-1, 1].map((u): Light => ({ x: u, w: 0.9, sill: 4.4, head: 5.8, glaze: 'two' }))
    )
    k.box(0, beam + 0.17, -0.12, w, 0.34, 0.44, dressed)
  })
  for (const [s, d] of courtColumns) column(k, x(s), -d, foot, beam)
  // Short walls between the openings and the rounded ends, up to the beams.
  const [l, r] = straight.map(([s]) => s)
  for (const [from, to, d] of [
    [l, entry[0], front],
    [r, entry[1], front],
    [l, gate.from, back],
    [r, gate.to, back],
  ])
    wall(k, W, [from, d], [to, d], (w) => masonry(k, w, base, beam, buff))
  // Rear passage with its iron gates folded back against the walls.
  wall(k, W, [gate.from, back], [gate.from, gate.d], (w) => masonry(k, w, base, beam, buff))
  wall(k, W, [gate.to, gate.d], [gate.to, back], (w) => masonry(k, w, base, beam, buff))
  // The ceiling starts behind the stone beam.
  lid(gate.from - 0.55, gate.to + 0.1, back + 0.34, gate.d, beam)
  for (const s of both) {
    const u = s < 0 ? gate.from + 0.1 : gate.to - 0.1
    wall(k, W, [u, gate.d - 1.75], [u, gate.d - 0.05], (w) => {
      for (const v of [foot + 0.12, foot + 0.95, foot + 1.75]) k.box(0, v, 0, w, 0.05, 0.05, black)
      for (let i = 0; i <= 13; i++) {
        const post = i % 13 === 0
        k.box(
          (i / 13 - 0.5) * w,
          foot + (post ? 1.05 : 1.02),
          0,
          post ? 0.08 : 0.022,
          post ? 2 : 1.86,
          post ? 0.08 : 0.022,
          black
        )
        if (!post) k.cyl((i / 13 - 0.5) * w, foot + 2.0, 0, 0, 0.026, 0.12, black, 4)
      }
    })
  }
  // York stone in squares between pale bands, on the oval floor of the court.
  if (k.scope === 'building') return
  const y = foot + 0.03
  const ring = [...bow(1), ...bow(-1).reverse()]
  ring.forEach(([s, d], i) => {
    const [t, e] = ring[(i + 1) % ring.length]
    k.tri([x(hole.s), y, -(front + back) / 2], [x(s), y, -d], [x(t), y, -e], 'flags:#dccfb4')
  })
  const middle = -(front + back) / 2
  for (const t of [-1.2, 0, 1.2])
    k.box(x(hole.s) + t, y + 0.004, middle, 0.17, 0.012, back - front - 0.1, 'stone:#d8d5cb')
  for (const t of [-0.75, 0.75])
    k.box(x(hole.s), y + 0.005, middle + t, 2 * (hole.straight + 0.9), 0.012, 0.17, 'stone:#d8d5cb')
}

/** Setts at the entry, tarmac under both ranges and flags along the front. */
function floors(k: Kit, W: number) {
  const { front, back, arch, gate } = court
  const lay = (l: number, r: number, near: number, far: number, y: number, tint: string) => {
    const [a, b] = [l - W / 2, r - W / 2]
    k.tri([a, y, -near], [b, y, -near], [b, y, -far], tint)
    k.tri([a, y, -near], [b, y, -far], [a, y, -far], tint)
  }
  const [l, r] = [arch.s - arch.half, arch.s + arch.half]
  terrain(k, () => {
    // The setts cross the pavement of victoriaStreet.ts to the dropped kerb, as in the photograph.
    lay(l - 0.35, r + 0.35, -4.14, -1, 0.028, 'setts:#b5b0a6')
    lay(l - 0.35, r + 0.35, -1.1, 0.1, 0.004, 'setts:#b5b0a6')
    lay(l, r + 0.1, 0.1, front + 1, 0.002, 'asphalt:#a39e97')
    lay(gate.from - 0.5, gate.to + 0.1, back - 1, gate.d + 1.6, 0.002, 'asphalt:#a39e97')
    lay(-0.1, l - 0.35, -2.3, 0.05, -0.03, 'pavement:#cbc6ba')
    lay(r + 0.35, W + 0.1, -2.3, 0.05, -0.03, 'pavement:#cbc6ba')
    for (const s of [l - 0.42, r + 0.42]) k.box(s - W / 2, 0, 1.6, 0.15, 0.1, 2.9, 'stone:#c2bcb0')
  })
}

export function christsCourt(k: Kit, site: Feature) {
  const p = site.points
  const { front, back, gate } = court
  elevation(k, site, p[5], p[6], (W, base, grade) => {
    const x = (s: number) => s - W / 2
    const foot = k.scope === 'district' ? grade(x(court.arch.s)) + 0.02 : 0
    if (k.scope === 'district') floors(k, W)
    streetFront(k, W, base, grade)
    innerCourt(k, W, foot)
    const deepBase = base - 0.25
    saddle(k, -W / 2, W / 2, [
      [0, 10],
      [3.7, 12],
      [front, 9.85],
    ])
    // Roofs beside the court fall from the front range to the rear one.
    const fall = (d: number) => 9.75 - ((d - front) / (back - front)) * 1.7
    for (const side of both) {
      const line = bow(side),
        outer = side < 0 ? 0 : W
      for (let i = 1; i < line.length; i++) {
        const [[s, d], [t, e]] = [line[i - 1], line[i]]
        slope(
          k,
          'slate:#8b8c90',
          [x(outer), fall(d) + 0.05, -d],
          [x(s), fall(d) + 0.05, -d],
          [x(t), fall(e) + 0.05, -e],
          [x(outer), fall(e) + 0.05, -e]
        )
        // Brick up to the slope behind the level head of the curved wall.
        const a = Math.max(8, fall(d)),
          b = Math.max(8, fall(e))
        const q: [Spot, Spot, number, number] = side < 0 ? [[s, d], [t, e], a, b] : [[t, e], [s, d], b, a]
        wall(k, W, q[0], q[1], (w) =>
          sheet(k, [-w / 2, 8, 0], [w / 2, 8, 0], [w / 2, q[3], 0], [-w / 2, q[2], 0], buff)
        )
      }
    }
    // Rear range over the gate, with a lower wing each side behind it.
    const rear: [number, number][] = [
      [back, 7.9],
      [14.4, 8.9],
      [17.3, 7.8],
    ]
    saddle(k, -W / 2, W / 2, rear)
    wall(k, W, [W, 17.3], [0, 17.3], (w) => {
      masonry(
        k,
        w,
        beamAbove,
        7.8,
        buff,
        [-5.4, -2.6, 0.2, 5.2].map((u) => opening(u, 0.95, 4.9, 6.3, 0.1)),
        buff
      )
      for (const u of [-5.4, -2.6, 0.2, 5.2]) pane(k, opening(u, 0.95, 4.9, 6.3, 0.1), 'two')
    })
    const lower = (from: number, to: number, end: number, high: number, sides: [boolean, boolean]) => {
      const w = to - from
      if (sides[0]) wall(k, W, [from, end], [from, 17.3], (d) => masonry(k, d, deepBase, high, buff))
      if (sides[1]) wall(k, W, [to, 17.3], [to, end], (d) => masonry(k, d, deepBase, high, buff))
      wall(k, W, [to, end], [from, end], () =>
        face(k, w, deepBase, high, [
          { x: -w / 4, w: 0.95, sill: 1.1, head: 2.5, glaze: 'two' },
          { x: w / 4, w: 0.95, sill: 1.1, head: 2.5, glaze: 'two' },
        ])
      )
      slope(
        k,
        'metal:#7d8285',
        [x(from), high + 0.03, -end - 0.1],
        [x(to), high + 0.03, -end - 0.1],
        [x(to), high + 0.25, -17.2],
        [x(from), high + 0.25, -17.2]
      )
      k.box(x((from + to) / 2), high, -end - 0.05, w + 0.1, 0.14, 0.16, '#d8d2c2')
    }
    lower(0, gate.from, 20.35, 3.7, [true, true])
    lower(gate.to, W, 22.3, 5, [true, true])
    // The gate passage has its own low roof between them.
    slope(
      k,
      'metal:#7d8285',
      [x(gate.from), 3.1, -gate.d - 0.1],
      [x(gate.to), 3.1, -gate.d - 0.1],
      [x(gate.to), 3.3, -17.2],
      [x(gate.from), 3.3, -17.2]
    )
    wall(k, W, [gate.to, gate.d], [gate.from, gate.d], (w) => {
      k.box(0, 2.98, -0.1, w, 0.28, 0.24, dressed)
      for (const s of both) k.box(s * (w / 2 - 0.1), (foot + 2.85) / 2, -0.1, 0.2, 2.85 - foot, 0.24, dressed)
    })
    // Bare flanks from the street back to the end of the rear range.
    for (const s of both) {
      const u = s < 0 ? 0 : W
      const line: [number, number][] = [[0, 10], [3.7, 12], [front, 9.85], [back, 8.05], ...rear.slice(1)]
      for (let i = 1; i < line.length; i++) {
        const [[d, h], [e, g]] = [line[i - 1], line[i]]
        const q: [Spot, Spot, number, number] = s < 0 ? [[u, e], [u, d], g, h] : [[u, d], [u, e], h, g]
        wall(k, W, q[0], q[1], (w) =>
          sheet(k, [-w / 2, deepBase, 0], [w / 2, deepBase, 0], [w / 2, q[3], 0], [-w / 2, q[2], 0], buff)
        )
      }
    }
    stack(k, x(14.6), -3.4, 0.7, 1.4, 10, 13.7, buff, 'bb', 0.45)
    stack(k, x(1), -3.4, 0.7, 1.6, 10, 13.7, buff, 'bbb', 0.45)
  })
  return true
}
/** Foot of the upper rear wall. Below it the wings and the gate passage close the view. */
const beamAbove = 3
