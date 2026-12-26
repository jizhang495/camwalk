import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { ground, onLine, plane, side, type Item } from './catharineParts'
import { board, onEdge, type Site } from './gwydirParts'
import { wc } from './hemingfordPlan'
import { coat, dim, face, flat, panel, sheet, type Coat, type Point } from './homeFinish'

// Public toilets of Vinery Park: white walls round a timber front, dark metal sheets above them
// and a thin sloping roof that stands far out. The sources are in blocks/w100164965.ts.

const white = coat('render:#e9e8e4'),
  plinth = coat('render:#4b4c4d')
const teal = '#2f7f78',
  metal = '#6b7177',
  steel = '#b3b7b9',
  black = '#1d1f21'
const timbers = ['#b08558', '#bf9468', '#a2774c', '#b88d60', '#ab7f53']
const wood = coat('plank:#ab8159')
const bands: [number, Coat][] = [
  [0.14, plinth],
  [99, white],
]
const upper = 0.12
/** Top of the roof, which falls to the back corner. */
const roofAt = (z: number) => 3.42 + 0.062 * (z - 2.2)

/** Timber door with a round window under a green-blue sign. */
const timberDoor = (
  from: number,
  w: number,
  sign: (c: CanvasRenderingContext2D, w: number, h: number) => void,
  side: 1 | -1,
  notice = false
): Item => ({
  from,
  to: from + w,
  low: 0.03,
  top: 2.28,
  deep: 0.1,
  lining: dim(teal, 0.9),
  paint: (k, { x, low, top }) => {
    const z = -0.06,
      half = w / 2
    for (const t of [-1, 1]) k.box(x + t * (half - 0.03), (low + top) / 2, z + 0.03, 0.06, top - low, 0.1, teal)
    k.box(x, 2.16, z + 0.03, w - 0.12, 0.24, 0.1, teal)
    board(
      k,
      x,
      2.16,
      z + 0.085,
      w - 0.14,
      0.2,
      (c, W, H) => {
        c.fillStyle = teal
        c.fillRect(0, 0, W, H)
        sign(c, W, H)
      },
      { scale: 500 }
    )
    panel(k, x - half + 0.06, x + half - 0.06, low, 2.04, z + 0.03, wood)
    sheet(k, x - half + 0.07, x + half - 0.07, low + 0.01, low + 0.2, z + 0.034, steel)
    // Round window in a steel ring.
    const y = 1.56
    k.cyl(x, y, z + 0.035, 0.2, 0.2, 0.03, steel, 20, Math.PI / 2)
    k.cyl(x, y, z + 0.042, 0.165, 0.165, 0.03, 'glass:#39434a', 20, Math.PI / 2)
    const h = x + side * (half - 0.17)
    k.rod(h, 0.92, z + 0.085, h, 1.3, z + 0.085, 0.014, steel, 6)
    for (const v of [0.95, 1.27]) k.rod(h, v, z + 0.03, h, v, z + 0.085, 0.01, steel, 5)
    if (notice) {
      sheet(k, x - 0.13, x + 0.13, 0.98, 1.3, z + 0.036, '#eceeed')
      sheet(k, x - 0.07, x + 0.07, 1.08, 1.22, z + 0.039, '#aeb7bb')
    }
  },
})
/** Round lamp behind a black guard. */
function lamp(k: Kit, x: number, y: number) {
  k.cyl(x, y, 0.05, 0.19, 0.19, 0.1, black, 18, Math.PI / 2)
  k.cyl(x, y, 0.075, 0.155, 0.16, 0.12, '#f1f2ee', 18, Math.PI / 2)
  for (const v of [-0.055, 0.055]) k.box(x, y + v, 0.14, 0.3, 0.02, 0.02, black)
  k.box(x, y, 0.142, 0.02, 0.31, 0.02, black)
}
const slit = (x: number, low: number, top: number): Item => ({
  from: x - 0.06,
  to: x + 0.06,
  low,
  top,
  deep: 0.09,
  lining: '#5a5e60',
  paint: (k) => sheet(k, x - 0.06, x + 0.06, low, top, -0.085, 'glass:#1f252a'),
})

const word = (text: string) => (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.fillStyle = '#eef3f1'
  c.font = `700 ${h * 0.5}px Arial, sans-serif`
  c.fillText(text, w / 2, h * 0.53, w * 0.9)
}
/** Figures of a man and a woman, on the sign of the middle door. */
const figures = (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.fillStyle = '#eef3f1'
  for (const [x, skirt] of [
    [0.44, 0],
    [0.56, 1],
  ]) {
    const X = x * w
    c.beginPath()
    c.arc(X, h * 0.24, h * 0.09, 0, 7)
    c.fill()
    c.fillRect(X - h * 0.1, h * 0.36, h * 0.2, h * 0.26)
    if (skirt) {
      c.beginPath()
      c.moveTo(X - h * 0.08, h * 0.4)
      c.lineTo(X - h * 0.2, h * 0.7)
      c.lineTo(X + h * 0.2, h * 0.7)
      c.lineTo(X + h * 0.08, h * 0.4)
      c.fill()
    }
    for (const t of [-0.07, 0.02]) c.fillRect(X + t * h, h * 0.6, h * 0.06, h * 0.28)
  }
}

export function paintToilets(k: Kit, site: Feature) {
  onLine(k, site, [2233.5, 450.5], [2228.5, 441.8], (s) => {
    whiteWalls(k, s)
    timberFront(k)
    metalBand(k)
    roof(k, s)
    outside(k, s)
  })
}

function whiteWalls(k: Kit, s: Site) {
  const { left, timber, right, back, wall: high } = wc
  const coping = (p: Vec2, q: Vec2) =>
    onEdge(k, p, q, (w) => k.box(w / 2, high + 0.02, -0.12, w + 0.02, 0.05, 0.3, '#d9dada'))
  const run = (p: Vec2, q: Vec2, items: Item[] = [], paint?: (w: number) => void) => {
    side(k, s, p, q, { tops: high, bands, items }, paint)
    coping(p, q)
  }
  // Left wall with its door near the corner.
  run(left[0], left[1], [timberDoor(0.42, 1, word('WC'), 1), slit(2.06, 0.55, 2.2)], () => {
    lamp(k, 1.72, 2.12)
    k.box(1.72, 0.98, 0.02, 0.2, 0.9, 0.05, '#7d8386')
  })
  // Its end stands before the timber.
  run(left[1], timber[0])
  run(timber[timber.length - 1], right[0])
  run(right[0], right[1])
  run(right[1], right[2])
  run(right[2], right[3], [slit(0.34, 0.45, 2.3), timberDoor(1.02, 1, word('WC'), -1)], () => {
    lamp(k, 0.76, 2.14)
    k.box(0.76, 1.0, 0.02, 0.24, 0.9, 0.05, '#6f7578')
  })
  // Plain walls to the houses, which no photograph shows.
  for (const [p, q] of [
    [right[3], back],
    [back, left[0]],
  ])
    run(p, q, [], (w) => {
      for (const x of [w * 0.3, w * 0.7]) {
        k.box(x, 2.12, 0.02, 0.62, 0.32, 0.05, '#9da2a4')
        for (let i = 0; i < 4; i++) k.box(x, 2.02 + i * 0.07, 0.05, 0.56, 0.03, 0.03, '#7f8587', 0.5)
      }
      k.cyl(w - 0.3, 1.5, 0.08, 0.05, 0.05, 2.95, metal, 8)
    })
}

/** Upright battens on a hollow curve, with the middle door between them. */
function timberFront(k: Kit) {
  const line = wc.timber,
    high = wc.wall
  const lengths = line.slice(1).map((q, i) => Math.hypot(q[0] - line[i][0], q[1] - line[i][1])),
    total = lengths.reduce((a, b) => a + b, 0)
  const spot = (d: number): Vec2 => {
    let i = 0
    while (i < lengths.length - 1 && d > lengths[i]) d -= lengths[i++]
    const t = d / lengths[i]
    return [line[i][0] + (line[i + 1][0] - line[i][0]) * t, line[i][1] + (line[i + 1][1] - line[i][1]) * t]
  }
  const [l, r] = [total * 0.54 - 0.56, total * 0.54 + 0.56]
  // Dark lining behind the battens.
  for (const [a, b, low] of [
    [0, l, 0.1],
    [l, r, 2.28],
    [r, total, 0.1],
  ]) {
    const n = Math.max(1, Math.round((b - a) / 0.6))
    for (let i = 0; i < n; i++)
      onEdge(k, spot(a + ((b - a) * i) / n), spot(a + ((b - a) * (i + 1)) / n), (w) => {
        sheet(k, 0, w, low - 0.25, high, -0.05, '#33271f')
        if (low < 1) k.box(w / 2, 0, -0.03, w, 0.2, 0.05, '#4b4c4d')
      })
  }
  const pitch = 0.082,
    n = Math.floor(total / pitch)
  for (let i = 0; i < n; i++) {
    const d = (i + 0.5) * (total / n)
    const over = d > l - 0.03 && d < r + 0.03,
      [x, z] = spot(d),
      [p, q] = [spot(Math.max(0, d - 0.05)), spot(Math.min(total, d + 0.05))]
    const low = over ? 2.31 : 0.12
    k.box(
      x,
      (low + high - 0.02) / 2,
      z - 0.02,
      0.05,
      high - 0.02 - low,
      0.06,
      timbers[(i * 3 + (i >> 2)) % 5],
      0,
      Math.atan2(p[1] - q[1], q[0] - p[0])
    )
  }
  onEdge(k, spot(l), spot(r), (w) => {
    const item = timberDoor(0, w, figures, 1, true)
    item.paint(k, { x: w / 2, w, low: 0.03, top: 2.28, deep: 0.1 }, white)
    k.box(w / 2, 0, 0, w, 0.08, 0.2, '#8e8f8c')
  })
  onEdge(k, spot(r), spot(total), () => {
    lamp(k, 0.3, 2.22)
    // Steel plate for the hand dryer, leaning a little.
    k.box(0.28, 1.12, 0.04, 0.2, 0.84, 0.05, '#8b9194', 0, 0, 0.09)
  })
}

/** Dark sheets with standing seams above the walls, and grey letters over the middle door. */
function metalBand(k: Kit) {
  const shift = (line: Vec2[], by: number) =>
    line.map(([x, z], i): Vec2 => {
      const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]],
        d = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [x + ((b[1] - a[1]) / d) * by, z - ((b[0] - a[0]) / d) * by]
    })
  const L = shift(wc.left, upper),
    M = shift(wc.timber, 0.1),
    R = shift(wc.right, upper)
  const outline: Vec2[] = [...L, ...M, ...R, [wc.back[0], wc.back[1] + 0.16]]
  outline.forEach((p, i) => {
    const q = outline[(i + 1) % outline.length],
      low = wc.wall
    onEdge(k, p, q, (w) => {
      const [y0, y1] = [roofAt(p[1]) - 0.1, roofAt(q[1]) - 0.1]
      const ring: Point[] = [
        [0, low, 0],
        [w, low, 0],
        [w, y1, 0],
        [0, y0, 0],
      ]
      face(
        k,
        ring,
        flat(metal),
        ring.map(([x, y]): Vec2 => [x, y])
      )
      // The hollow middle is smooth.
      const middle = i >= L.length - 1 && i < L.length + M.length - 1
      const n = Math.round(w / 0.4)
      for (let j = middle ? n : 0; j < n; j++) {
        const x = ((j + 0.5) * w) / n
        k.box(x, (low + Math.min(y0, y1)) / 2, 0.014, 0.022, Math.min(y0, y1) - low, 0.03, '#5a6066')
      }
    })
  })
  const [a, b] = [wc.timber[1], wc.timber[3]]
  onEdge(k, a, b, (w) =>
    board(
      k,
      w / 2 + 0.1,
      wc.wall + 0.38,
      0.035,
      1.72,
      0.62,
      (c, W, H) => {
        c.clearRect(0, 0, W, H)
        c.fillStyle = '#dde1e3'
        c.strokeStyle = '#8d9498'
        for (const [text, y, size] of [
          ['PUBLIC TOILETS', 0.2, 0.27],
          ['AND', 0.5, 0.16],
          ['CHANGING FACILITIES', 0.79, 0.21],
        ] as const) {
          c.font = `700 ${H * size}px Arial, sans-serif`
          c.fillText(text, W / 2, H * y, W * 0.97)
        }
      },
      { clear: true, scale: 600 }
    )
  )
}

function roof(k: Kit, s: Site) {
  // Its front edge is part of a circle. Behind, it hardly passes the walls.
  const c: Vec2 = [5, -3.23],
    r = 6.68,
    n = 22,
    [from, to] = [Math.atan2(0.15 + 3.23, -5.75), Math.atan2(0.15 + 3.23, 5.78)]
  const edge: Vec2[] = Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / n
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]
  })
  const ring: Vec2[] = [...edge, [6.02, -5.16]],
    thick = 0.11
  const up = ([x, z]: Vec2, by = 0): Point => [x, roofAt(z) + by, z]
  plane(k, s, flat('#c6cacb'), 3, ...ring.map((p) => up(p)))
  // Dark boards below, wound the other way.
  const under = ring.map((p) => up(p, -thick))
  for (let i = 1; i < under.length - 1; i++) k.tri(under[0], under[i], under[i + 1], '#4a4f53')
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    const [a, b, e, f] = [up(p, -thick), up(q, -thick), up(q, 0.02), up(p, 0.02)]
    k.tri(a, b, e, '#d5d8d8')
    k.tri(a, e, f, '#d5d8d8')
  })
  // Rafters run out from the metal band to the edge.
  for (let i = 1; i < n; i++) {
    const a = from + ((to - from) * i) / n,
      [ca, sa] = [Math.cos(a), Math.sin(a)]
    const [p, q] = [5.05, r - 0.1].map((d): Vec2 => [c[0] + d * ca, c[1] + d * sa])
    const [y0, y1] = [roofAt(p[1]), roofAt(q[1])],
      long = r - 0.1 - 5.05
    k.at((p[0] + q[0]) / 2, (y0 + y1) / 2 - thick - 0.06, (p[1] + q[1]) / 2, -a, () =>
      k.box(0, 0, 0, long, 0.13, 0.05, '#747a7e', 0, 0, Math.atan2(y1 - y0, long))
    )
  }
}

function outside(k: Kit, s: Site) {
  const y = (x: number, z: number) => s.grade(x, z)
  // Blocks between the walls and the path of the park.
  ground(k, 0.014, 'flags:#a9a59c', [-0.9, 0.1], [2.4, 2], [2.4, 3.5], [-0.9, 2])
  ground(k, 0.014, 'flags:#a9a59c', [2.4, 1.7], [5.95, 2.1], [5.95, 3.75], [2.4, 3.5])
  ground(k, 0.014, 'flags:#a9a59c', [5.95, 2.3], [10.9, -0.6], [10.9, 2.2], [5.95, 3.75])
  const hoop = (x: number, z: number, yaw: number, wide: number, high: number, tint: string) =>
    k.at(x, y(x, z), z, yaw, () => {
      const h = wide / 2
      for (const t of [-1, 1]) {
        k.rod(t * h, -0.06, 0, t * h, high - 0.16, 0, 0.026, tint, 7)
        k.rod(t * h, high - 0.16, 0, t * (h - 0.05), high - 0.05, 0, 0.026, tint, 7)
        k.rod(t * (h - 0.05), high - 0.05, 0, t * (h - 0.16), high, 0, 0.026, tint, 7)
      }
      k.rod(-h + 0.16, high, 0, h - 0.16, high, 0, 0.026, tint, 7)
    })
  for (const [x, z] of wc.hoops) hoop(x, z, Math.PI / 2, 0.58, 0.76, black)
  for (const [x, z] of wc.guards) hoop(x, z, 0, 0.5, 0.88, '#d9c832')
}
