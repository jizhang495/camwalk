import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  bright,
  cames,
  cover,
  crown,
  dusky,
  girdle,
  panel,
  parapet,
  pediment,
  pilaster,
  roof,
  spike,
  string,
  sash,
  wavy,
  deck,
  pipe,
} from './cloughHall'
import {
  arc,
  balustrade,
  carved,
  cut,
  lead,
  leadFlat,
  pane,
  panes,
  red,
  ribbon,
  rubbed,
  side,
  sides,
  tile,
  wall,
  white,
  type Point,
} from './newnhamLibrary'
import { climber, evergreen } from './newnhamPlanting'

// The dining hall of Clough Hall with its two glazed bays and the cupola,
// and the lower link with the roof terrace beside it. The front follows the
// view of 18 June 2000 on Cambridge 2000 and the college's garden pages.
const cornice = 6.55,
  top = 7.45,
  ridge = 11.75,
  axis = -1.85

type Arch = { x: number; half: number; low: number; spring: number }
// Rubbed brick with deep round-headed recesses. The face is cut around each
// arch, and the recess has its own reveal and back wall.
function arcade(k: Kit, w: number, base: number, high: number, arches: Arch[], brick = bright) {
  const deep = 0.3,
    flat = cut(brick)
  let left = -w / 2
  const block = (a: number, b: number, low: number, up: number) => {
    if (b - a > 0.005) k.box((a + b) / 2, (low + up) / 2, -0.17, b - a, up - low, 0.34, brick)
  }
  for (const { x, half, low, spring } of arches) {
    block(left, x - half, base, high)
    block(x - half, x + half, base, low)
    const line = arc(x, spring, half, half, Math.PI, 0, 12)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = line[i - 1],
        [c, d] = line[i]
      k.tri([a, b, 0], [c, d, 0], [c, high, 0], flat)
      k.tri([a, b, 0], [c, high, 0], [a, high, 0], flat)
      k.tri([a, b, 0], [a, b, -deep], [c, d, -deep], flat)
      k.tri([a, b, 0], [c, d, -deep], [c, d, 0], flat)
    }
    k.box(x, (low + high) / 2, -deep - 0.06, 2 * half + 0.1, high - low, 0.12, brick)
    left = x + half
  }
  block(left, w / 2, base, high)
}

// White tracery: a tall round-headed light between two lower ones, all
// inside one round frame.
function hallWindow(k: Kit, x: number, low: number, spring: number, w: number) {
  const r = w / 2,
    z = -0.22,
    slim = w * 0.27
  k.at(x, 0, z, 0, () => {
    panes(k, 0, low, w, spring - low, 1, 1, { cill: false, frame: 0.1 })
    const rim = arc(0, spring, r - 0.09, r - 0.09, 0, Math.PI, 12)
    for (let i = 1; i < rim.length; i++)
      k.tri([0, spring, 0.03], [...rim[i - 1], 0.03], [...rim[i], 0.03], pane)
    ribbon(k, arc(0, spring, r - 0.05, r - 0.05, 0, Math.PI, 12), 0.04, 0.1, 0.14, white)
    const inner = r - slim
    for (const s of sides) {
      k.box(s * inner, (low + spring + 0.25) / 2, 0.05, 0.07, spring - low + 0.25, 0.09, white)
      ribbon(
        k,
        arc(s * (inner + slim * 0.44), spring - 0.12, slim * 0.42, slim * 0.42, 0, Math.PI, 5),
        0.05,
        0.06,
        0.08,
        white
      )
    }
    ribbon(k, arc(0, spring + 0.12, inner, inner, 0, Math.PI, 8), 0.05, 0.07, 0.09, white)
    const rows = 4
    for (let j = 1; j < rows; j++)
      k.box(0, low + ((spring - low) * j) / rows, 0.05, w - 0.12, j === 2 ? 0.08 : 0.04, 0.07, white)
    for (let j = 1; j < rows * 2; j += 2)
      k.box(0, low + ((spring - low) * j) / rows / 2, 0.036, w - 0.14, 0.014, 0.02, '#5c6468')
    k.box(0, (low + spring) / 2, 0.036, 0.014, spring - low, 0.02, '#5c6468')
    k.box(0, low - 0.05, 0.12, w + 0.12, 0.1, 0.3, dusky)
  })
}

// A pier between two arches: a pair of half columns on one plinth, with a
// carved capital, and the pedestal of a pinnacle on the parapet above.
function columns(k: Kit, x: number, base: number, pair: boolean) {
  const set = pair ? [-0.21, 0.21] : [0],
    w = pair ? 0.86 : 0.46
  k.box(x, (base + 1.15) / 2, 0.08, w, 1.15 - base, 0.36, rubbed)
  k.box(x, 1.2, 0.08, w + 0.1, 0.1, 0.42, dusky)
  for (const u of set) {
    k.cyl(x + u, 3.42, 0.1, 0.15, 0.17, 4.3, bright, 10)
    k.cyl(x + u, 1.34, 0.1, 0.19, 0.22, 0.2, carved, 10)
    k.cyl(x + u, 3.62, 0.1, 0.19, 0.19, 0.09, carved, 10)
    k.cyl(x + u, 5.68, 0.1, 0.23, 0.16, 0.26, carved, 8)
  }
  k.box(x, 5.88, 0.09, w + 0.04, 0.16, 0.38, dusky)
  k.box(x, 6.13, 0.06, w - 0.06, 0.36, 0.3, rubbed)
}
function pinnacle(k: Kit, x: number) {
  k.box(x, 7, 0.02, 0.44, 0.92, 0.5, rubbed)
  // Scrolled foot in front of the pedestal.
  k.ball(x, 6.86, 0.28, 0.15, 0.24, 0.14, carved)
  k.box(x, 7.52, 0, 0.56, 0.12, 0.6, dusky)
  spike(k, x, 7.58, 0, 0.95)
}
function swag(k: Kit, x: number, w: number) {
  k.box(x, 5.98, 0.05, 0.2, 0.52, 0.18, carved)
  for (const s of sides) {
    ribbon(k, arc(x + (s * w) / 4, 6.18, w * 0.22, 0.26, Math.PI, Math.PI * 2, 6), 0.05, 0.12, 0.13, carved)
    k.box(x + s * w * 0.47, 6.04, 0.05, 0.1, 0.36, 0.12, carved)
  }
}

// Glazed bay. White posts and five tiers of leaded lights on a brick
// plinth, a pediment over the front and an ogee dome of lead.
const plinth = 1.2,
  glass = 6.05,
  head = 6.72
function glazedBay(k: Kit, line: Vec2[], base: number, wallZ: number) {
  const cols = [3, 1, 3, 2, 3]
  for (let i = 1; i < line.length; i++)
    side(k, line[i - 1], line[i], (w) => {
      const n = cols[i - 1]
      k.box(0, (base + plinth) / 2, -0.12, w, plinth - base, 0.24, bright)
      k.box(0, 0.16, 0.02, w + 0.04, 0.32 - 2 * base, 0.1, dusky)
      k.box(0, (glass + head) / 2, -0.1, w, head - glass, 0.2, white)
      const h = glass - plinth
      cames(k, 0, plinth, w - 0.1, h, n * 2, 10, -0.06)
      for (const s of sides) k.box(s * (w / 2 - 0.055), plinth + h / 2, -0.03, 0.15, h, 0.16, white)
      for (let j = 1; j < n; j++) k.box(w * (j / n - 0.5), plinth + h / 2, -0.03, 0.06, h, 0.1, white)
      // The middle transom is the widest.
      for (let j = 0; j <= 5; j++) k.box(0, plinth + (h * j) / 5, -0.02, w, j === 3 ? 0.13 : 0.08, 0.13, white)
    })
  girdle(k, line, plinth - 0.02, 0.1, 0.13, dusky)
  girdle(k, line, glass + 0.16, 0.08, 0.07, white)
  girdle(k, line, head - 0.16, 0.1, 0.14, white)
  girdle(k, line, head - 0.03, 0.12, 0.24, white)
  const [a, b] = [line[2], line[3]]
  pediment(k, a, b, head + 0.03, 0.3, 0.8)
  // The dome springs from the plan of the bay, drawn in to a round.
  const cx = (line[0][0] + line[5][0]) / 2,
    cz = wallZ + 1.12
  const rx = (line[5][0] - line[0][0]) / 2 - 0.08,
    rz = 1.62
  cover(k, [[line[0][0], wallZ - 0.1], ...line, [line[5][0], wallZ - 0.1]], head + 0.04, leadFlat)
  const steps: Vec2[] = [
    [1, 0.05],
    [1, 0.3],
    [0.97, 0.52],
    [0.88, 0.82],
    [0.73, 1.1],
    [0.54, 1.32],
    [0.33, 1.48],
    [0.2, 1.58],
    [0.17, 1.74],
    [0.22, 1.8],
    [0.02, 1.84],
  ]
  const sidesOf = 12
  const at = ([r, y]: Vec2, i: number): Point => {
    const t = (Math.PI * 2 * i) / sidesOf
    return [cx + rx * r * Math.cos(t), head + y, cz + rz * r * Math.sin(t)]
  }
  for (let i = 1; i < steps.length; i++)
    for (let n = 0; n < sidesOf; n++) {
      const t = (Math.PI * 2 * (n + 0.5)) / sidesOf
      panel(k, [at(steps[i - 1], n), at(steps[i - 1], n + 1), at(steps[i], n + 1), at(steps[i], n)], lead, [
        Math.cos(t) * 0.6,
        0.8,
        Math.sin(t) * 0.6,
      ])
      // Rolled seams on every rib of the lower dome.
      if (i > 2 && i < 7 && n % 2) {
        const p = at(steps[i - 1], n),
          q = at(steps[i], n)
        k.rod(p[0], p[1], p[2], q[0], q[1], q[2], 0.024, lead, 4)
      }
    }
}

// Octagonal lantern. Its lead base has white chevrons on every face.
function cupola(k: Kit, x: number, z: number) {
  k.at(x, 0, z, Math.PI / 8, () => {
    const ring = (r: number, y: number) =>
      Array.from({ length: 8 }, (_, i): Point => {
        const t = (Math.PI * 2 * i) / 8
        return [r * Math.cos(t), y, r * Math.sin(t)]
      })
    const band = (r: number, low: number, R: number, high: number, finish: string) => {
      const a = ring(r, low),
        b = ring(R, high)
      for (let i = 0; i < 8; i++) {
        const j = (i + 1) % 8,
          t = (Math.PI * 2 * (i + 0.5)) / 8
        panel(k, [a[i], a[j], b[j], b[i]], finish, [Math.cos(t), 0.3, Math.sin(t)])
      }
    }
    band(1.06, 10.7, 0.88, 12.75, '#e2e5e3')
    for (let i = 0; i < 8; i++) {
      const t = (Math.PI * 2 * (i + 0.5)) / 8
      k.at(0, 0, 0, Math.PI / 2 - t, () => {
        for (let j = 0; j < 4; j++) {
          const y = 11.05 + j * 0.46,
            r = (1.06 - (0.18 * (y - 10.7)) / 2.05) * Math.cos(Math.PI / 8) + 0.015,
            w = r * Math.tan(Math.PI / 8)
          for (const s of sides)
            k.box((s * w) / 2, y + 0.12, r, w * 1.2, 0.09, 0.02, '#33393c', 0, 0, -s * 0.72)
        }
        // Arched opening between white posts.
        const r = 0.8 * Math.cos(Math.PI / 8),
          w = 0.8 * Math.sin(Math.PI / 8) * 2
        k.box(0, 13.72, r - 0.05, w, 1.2, 0.05, '#1d2326')
        for (const s of sides) k.box(s * (w / 2 - 0.05), 13.72, r, 0.15, 1.25, 0.14, white)
        k.box(0, 13.2, r, w, 0.22, 0.12, white)
        for (const s of sides) k.box(s * w * 0.27, 14.2, r - 0.01, w * 0.2, 0.14, 0.08, white, 0, 0, -s * 0.7)
        k.box(0, 14.33, r, w + 0.04, 0.2, 0.14, white)
      })
    }
    const slab = (r: number, y: number, h: number, finish: string) =>
      k.cyl(0, y, 0, r, r, h, finish, 8, 0, Math.PI / 8)
    slab(1.02, 12.82, 0.14, lead)
    slab(0.96, 12.98, 0.2, 'metal:#7e888b')
    slab(0.86, 13.08, 0.1, white)
    slab(0.88, 14.5, 0.16, white)
    slab(0.94, 14.63, 0.12, white)
    slab(0.99, 14.73, 0.07, lead)
    const dome: Vec2[] = [
      [0.86, 14.76],
      [0.83, 15],
      [0.72, 15.27],
      [0.54, 15.5],
      [0.3, 15.66],
      [0.1, 15.74],
    ]
    for (let i = 1; i < dome.length; i++)
      band(dome[i - 1][0], dome[i - 1][1], dome[i][0], dome[i][1], 'metal:#9fb0a8')
    k.cyl(0, 15.85, 0, 0.07, 0.13, 0.28, 'metal:#6d777a', 8)
    k.ball(0, 16.05, 0, 0.12, 0.12, 0.12, 'metal:#6d777a')
    k.cyl(0, 17.2, 0, 0.02, 0.055, 2.3, 'metal:#5f696c', 7)
    k.box(0, 18.3, 0, 0.34, 0.05, 0.05, 'metal:#5f696c')
    k.cyl(0, 18.5, 0, 0.01, 0.05, 0.4, 'metal:#5f696c', 6)
  })
}

// Evergreen climbers round the two eastern arches, in the view of 18 June
// 2000. They belong to the walk, not to a building exported on its own.
function hallClimbers(k: Kit, p: Vec2[]) {
  if (k.scope === 'building') return
  const arch = (x: number): [number, number, number, number][] => [
    [x - 0.76, x + 0.76, 0.9, 4],
    [x - 0.58, x + 0.58, 3.9, 4.75],
  ]
  side(k, p[37], p[38], () =>
    climber(k, 521, [1.95, 4.95], (x) => 4.4 + 0.42 * x - 0.9 * Math.abs(Math.sin(x * 1.7)), arch(3.37), evergreen, {
      z: 0.2,
      density: 30,
      size: 0.46,
    })
  )
  side(k, p[43], p[44], () =>
    climber(k, 522, [-1.6, 1.35], (x) => 6 - 0.55 * (x + 0.5) ** 2 + 0.2 * Math.sin(x * 5), arch(-0.5), evergreen, {
      z: 0.2,
      density: 34,
      size: 0.46,
    })
  )
}

export function diningHall(k: Kit, p: Vec2[], base: number) {
  const [w0, w1, e0, e1] = [p[31], p[32], p[37], p[38]],
    far = p[43],
    corner = p[44]
  // Front between the bays. The wall runs on behind each of them.
  const front = (a: Vec2, b: Vec2, xs: number[], piers: [number, boolean][]) =>
    side(k, a, b, (w) => {
      arcade(
        k,
        w,
        base,
        cornice,
        xs.map((x) => ({ x, half: 1.06, low: 1.02, spring: 4.1 }))
      )
      for (const x of xs) {
        hallWindow(k, x, 1.12, 3.75, 1.5)
        ribbon(k, arc(x, 4.1, 1.16, 1.16, 0, Math.PI, 10), 0.03, 0.2, 0.12, rubbed)
        ribbon(k, arc(x, 4.1, 1.32, 1.32, 0, Math.PI, 10), 0.05, 0.08, 0.16, carved)
        ribbon(k, arc(x, 4.1, 0.9, 0.9, 0, Math.PI, 10), -0.18, 0.22, 0.14, rubbed)
        k.box(x, 5.36, 0.07, 0.26, 0.42, 0.2, carved)
        for (const s of sides) k.box(x + s * 1.2, 4.05, 0.05, 0.3, 0.14, 0.2, dusky)
        swag(k, x, 2.1)
      }
      for (const [x, pair] of piers) {
        columns(k, x, base, pair)
        pinnacle(k, x)
      }
    })
  front(w0, w1, [0.2], [[-1.42, false]])
  front(
    p[37],
    p[38],
    [-3.37, 0, 3.37],
    [
      [-4.86, false],
      [-1.69, true],
      [1.69, true],
      [4.86, false],
    ]
  )
  front(far, corner, [-0.5], [[1.14, true]])
  // The wall behind and above the glazed bays.
  for (const [a, b] of [
    [w1, e0],
    [e1, far],
  ])
    side(k, a, b, (w) => {
      k.box(0, (6.6 + cornice) / 2, -0.15, w, 0.4, 0.3, red)
      k.box(0, 3.4, -0.6, w, 6.7, 0.06, '#5b4a3c')
    })
  hallClimbers(k, p)
  const line: Vec2[] = [w0, corner]
  crown(k, line, cornice)
  parapet(k, w0, corner, cornice, top)
  // Red bricks on edge show above the rubbed cornice.
  side(k, w0, corner, (w) => k.box(0, 7.06, 0.008, w, 0.62, 0.02, red))
  glazedBay(k, p.slice(32, 38), base, (w1[1] + e0[1]) / 2)
  glazedBay(k, p.slice(38, 44), base, (e1[1] + far[1]) / 2)

  // East gable. Blank below, one tall round-headed window above.
  const south = corner[1],
    north = p[45][1]
  side(k, corner, p[45], (w) => {
    k.box(0, (base + cornice) / 2, -0.15, w, cornice - base, 0.3, red)
    k.box(0, 0.35, 0.02, w, 0.7 - 2 * base, 0.12, rubbed)
    for (const s of sides)
      pilaster(
        k,
        s * (w / 2 - 0.5),
        0.9,
        [
          [0.7, 3.6],
          [3.75, 6.3],
        ],
        0.13,
        bright
      )
    k.box(0, (cornice + 8) / 2, -0.17, w, 8 - cornice, 0.34, red)
    for (const s of sides) {
      k.box(s * (w / 2 - 0.3), 7.3, -0.05, 0.6, 1.5, 0.5, rubbed)
      k.box(s * (w / 2 - 0.3), 8.1, -0.05, 0.72, 0.12, 0.62, dusky)
      spike(k, s * (w / 2 - 0.3), 8.16, -0.05, 0.95)
    }
    wavy(k, 0.1, 8, { half: 3.75, rise: 4.35, plaque: false, broad: true })
    k.box(0.1, 9.55, 0, 2.1, 3.7, 0.04, rubbed)
    panes(k, 0.1, 7.05, 1.62, 2.55, 3, 5, { cill: true })
    const r = 0.81,
      rim = arc(0.1, 9.6, r, 0.72, 0, Math.PI, 10)
    for (let i = 1; i < rim.length; i++) k.tri([0.1, 9.6, 0.05], [...rim[i - 1], 0.05], [...rim[i], 0.05], pane)
    ribbon(k, arc(0.1, 9.6, r - 0.05, 0.67, 0, Math.PI, 10), 0.06, 0.1, 0.12, white)
    for (const s of sides) k.box(0.1 + (s * r) / 3, 9.9, 0.07, 0.04, 0.6, 0.04, white)
    ribbon(k, arc(0.1, 9.6, r + 0.14, 0.86, 0, Math.PI, 10), 0.03, 0.2, 0.12, rubbed)
    k.box(0.1, 10.5, 0.05, 0.2, 0.36, 0.16, carved)
  })
  crown(k, [corner, p[45]], cornice)
  // West gable, above the terrace of the link.
  const west = w0[0] + 0.1
  side(k, [west, north - 0.1], [west, w0[1]], (w) => {
    k.box(0, (6 + 8.1) / 2, -0.182, w, 2.1, 0.34, red)
    k.box(w / 2 - 2.1, (base + 6) / 2, -0.17, 4.2, 6 - base, 0.34, rubbed)
    wavy(k, 0.1, 8, { half: 3.75, rise: 4.35, plaque: false, broad: true })
    k.box(w / 2 - 0.28, 7.3, -0.05, 0.6, 1.5, 0.5, rubbed)
    k.box(w / 2 - 0.28, 8.1, -0.05, 0.72, 0.12, 0.62, dusky)
    spike(k, w / 2 - 0.28, 8.16, -0.05, 0.95)
  })
  const eaves: Vec2[] = [
    [north + 0.1, 7.7],
    [axis, ridge],
    [south - 0.3, 7.55],
  ]
  roof(k, 'x', west + 0.3, corner[0] - 0.25, eaves, { floor: 7, caps: [red, red] })
  k.box((west + corner[0]) / 2, ridge + 0.03, axis, corner[0] - west - 0.6, 0.12, 0.24, 'slate:#c9745c')
  // North wall over the flat roof of the kitchens.
  wall(k, [corner[0] - 0.3, north], [west, north], 7, 7.8, red)
  cupola(k, 58.4, axis)
}

// Corner pier beside the first arch. Its use is not known.
export function cornerPier(k: Kit, p: Vec2[], base: number) {
  const line = p.slice(26, 32),
    high = 4.7
  for (let i = 1; i < line.length; i++) wall(k, line[i - 1], line[i], base, high, rubbed)
  crown(k, line, high)
  string(k, line, 1.2)
  const back: Vec2 = [line[5][0], line[0][1]]
  const tip: Point = [44.95, high + 0.7, 0.4]
  const ring = [...line, back]
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i],
      b = ring[(i + 1) % ring.length]
    panel(k, [[a[0], high + 0.06, a[1]], [b[0], high + 0.06, b[1]], tip], lead, [0, 1, 0])
  }
}

// Link between the great pavilion and the hall. Brick below, a leaning
// tile-hung storey with four white windows, and a railed terrace on top.
export function link(k: Kit, p: Vec2[], base: number, behind: number) {
  const a = p[24],
    b = p[25],
    floor = 3.72,
    terrace = 6.95
  const west = p[21][0]
  const lights = [35.55, 38, 40.4, 42.75]
  wall(k, a, b, base, floor, red, (w) => {
    const mid = (a[0] + b[0]) / 2
    for (const x of lights.slice(1)) sash(k, x - mid, 0.95, 1.2, 1.95)
    for (const x of [-w / 2 + 0.75, 38 - mid + 1.2]) pipe(k, x, base, 3.35)
    k.box(0, 0.3, 0.02, w, 0.6 - 2 * base, 0.1, rubbed)
  })
  // Porch wall with the garden door, a step in front of the rest.
  wall(k, p[22], p[23], base, 3.45, red, () => {
    k.box(0, 1.16, 0.03, 1.26, 2.5, 0.12, white)
    k.box(0, 1.72, 0.1, 0.86, 1.1, 0.04, pane)
    for (let i = 1; i < 3; i++) k.box(0.86 * (i / 3 - 0.5), 1.72, 0.125, 0.03, 1.1, 0.03, white)
    for (let j = 1; j < 4; j++) k.box(0, 1.17 + (1.1 * j) / 4, 0.125, 0.86, 0.03, 0.03, white)
    k.box(0, 0.62, 0.1, 0.8, 0.72, 0.04, '#e6e3da')
    k.box(0.38, 1.02, 0.14, 0.05, 0.12, 0.06, '#6f675a')
    k.box(0, 2.62, 0.08, 1.5, 0.14, 0.2, rubbed)
    k.box(0, 0.03, 0.2, 1.5, 0.1, 0.4, 'flags:#cfc6b2')
  })
  wall(k, p[23], p[24], base, 3.45, red)
  girdle(k, [p[22], p[23], p[24]], 3.5, 0.14, 0.13, dusky)
  deck(k, west, p[23][0], a[1] - 0.3, p[22][1], 3.56)
  // Tile-hanging leans back from the string to the terrace.
  const z = a[1],
    lean = 0.55
  girdle(k, [[west, z], b], floor + 0.02, 0.12, 0.16, white)
  panel(
    k,
    [
      [west, floor + 0.05, z + 0.12],
      [b[0], floor + 0.05, z + 0.12],
      [b[0], terrace - 0.1, z - lean],
      [west, terrace - 0.1, z - lean],
    ],
    tile,
    [0, 0.2, 1]
  )
  // East end above the corner pier.
  panel(
    k,
    [
      [b[0], floor, z + 0.12],
      [b[0], floor, z - 1.6],
      [b[0], terrace - 0.1, z - 1.6],
      [b[0], terrace - 0.1, z - lean],
    ],
    tile,
    [1, 0, 0]
  )
  deck(k, b[0] - 0.05, p[31][0] + 0.2, -1.6, 0.4, 4.6)
  wall(k, [b[0] - 0.1, -1.6], [p[31][0] + 0.2, -1.6], 4.5, terrace, red)
  for (const x of lights)
    k.at(x, 0, z + 0.1, 0, () => {
      k.box(0, 5.65, -0.32, 1.42, 2.4, 0.66, white)
      panes(k, 0, 4.5, 1.42, 2.15, 4, 4, { mid: true, rail: 0.5, cill: true, z: 0.02 })
      k.box(0, terrace - 0.06, -0.2, 1.72, 0.2, 0.86, white)
    })
  k.box((west + b[0]) / 2, terrace - 0.06, z - lean + 0.06, b[0] - west, 0.18, 0.5, white)
  deck(k, west, b[0], behind, z - lean + 0.2, terrace)
  deck(k, b[0] - 0.02, p[31][0] + 0.2, behind, -1.56, terrace)
  k.box((b[0] + p[31][0]) / 2, terrace - 0.05, -1.56, p[31][0] - b[0] + 0.3, 0.16, 0.24, white)
  // The rail steps forward over every window.
  const rail: Vec2[] = [[west + 0.05, z - 0.42]]
  for (const x of lights)
    rail.push([x - 0.8, z - 0.42], [x - 0.8, z + 0.12], [x + 0.8, z + 0.12], [x + 0.8, z - 0.42])
  rail.push([b[0], z - 0.42], [b[0], z - 1.5], [p[31][0] + 0.1, z - 1.5])
  for (let i = 1; i < rail.length; i++) balustrade(k, rail[i - 1], rail[i], terrace + 0.03, false)
}
