import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { mould, outline, type Head } from './jesusChapelWork'
import { buttressSize } from './johnsChapelPlan'
import { sheet, type Point } from './magdaleneCourt'
import { triangles } from './stEdmundsChapelStone'

// Stonework of the Chapel of St John's College: ashlar in 30 cm courses, windows
// in deep moulded recesses with pierced tracery, blind arcades, stepped
// buttresses with statues under gabled canopies, open parapets and pinnacles.
// Everything is in wall space. X runs from the viewer's left, the face of the
// wall is at z = 0 and local +Z is outdoors.
export const ashlar = 'portland:#dacfbb',
  dressed = 'portland:#e1d8c8',
  pink = 'portland:#d9ab92',
  weathered = 'portland:#a99f8c',
  // Copper from the grilles has stained the sloping sills and the arcades.
  stained = 'portland:#a0ad95',
  mossy = 'portland:#c4c3ab',
  carved = 'portland:#cfc0a4',
  hollow = 'portland:#8a7d68',
  slate = 'slate:#a9b0b0',
  lead = '#878c8e',
  pipe = '#7f8783',
  iron = '#24272a',
  leading = '#3d3f3d',
  pane = 'leaded:#42474c'
export const both = [-1, 1]

/** Flat stone in courses of 30 cm, with openings. */
export function face(k: Kit, ring: Vec2[], holes: Vec2[][], tint: string, z = 0) {
  for (const t of triangles(ring, holes)) {
    const [a, b, c] = t.map(([x, y]): Point => [x, y, z])
    k.tri(
      a,
      b,
      c,
      tint,
      t.map(([x, y]): Vec2 => [x * 2, y * 2])
    )
  }
}
export const rect = (l: number, r: number, low: number, high: number): Vec2[] => [
  [l, low],
  [r, low],
  [r, high],
  [l, high],
]
function reveal(k: Kit, a: Vec2, b: Vec2, front: number, back: number, tint: string) {
  const steep = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]),
    uv = ([x, y]: Vec2, z: number): Vec2 => (steep ? [2 * z, 2 * y] : [2 * x, 2 * z])
  sheet(k, [...a, front], [...b, front], [...b, back], [...a, back], tint, [
    uv(a, front),
    uv(b, front),
    uv(b, back),
    uv(a, back),
  ])
}
/** The sides of an opening through a plate of stone. */
export function sides(k: Kit, ring: Vec2[], front: number, back: number, tint: string, closed = true) {
  for (let i = closed ? 0 : 1; i < ring.length; i++) {
    reveal(k, ring[(i || ring.length) - 1], ring[i], front, back, tint)
  }
}
/** The same for tracery high above the viewer, without the sills that face the sky. */
function soffits(k: Kit, ring: Vec2[], front: number, back: number) {
  const turn = ring.reduce((sum, [x, y], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return sum + x * v - u * y
  }, 0)
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    if ((b[0] - a[0]) * Math.sign(turn) < 0.4 * Math.hypot(b[0] - a[0], b[1] - a[1]))
      reveal(k, a, b, front, back, dressed)
  })
}
/** Front and flanks of a block that stands against a wall, in the same courses. */
export function pier(
  k: Kit,
  x: number,
  w: number,
  low: number,
  high: number,
  out: number,
  tint = ashlar,
  back = 0
) {
  const h = w / 2
  face(k, rect(x - h, x + h, low, high), [], tint, out)
  for (const s of both) flank(k, x + s * h, low, high, out, back, tint)
}
/** Round shaft that stands against a wall, without the back that nobody sees. */
export function shaft(k: Kit, x: number, z: number, r: number, low: number, high: number, tint = pink) {
  const at = (i: number): Vec2 => [x - r * Math.cos((i * Math.PI) / 4), z + r * Math.sin((i * Math.PI) / 4)]
  for (let i = 0; i < 4; i++) {
    const [[a, b], [c, d]] = [at(i), at(i + 1)]
    sheet(k, [a, low, b], [c, low, d], [c, high, d], [a, high, b], tint, [
      [i * r, low],
      [i * r + r, low],
      [i * r + r, high],
      [i * r, high],
    ])
  }
}
/** Side of a block that faces along the wall. */
export function flank(k: Kit, x: number, low: number, high: number, z: number, back: number, tint = ashlar) {
  sheet(k, [x, low, z], [x, low, back], [x, high, back], [x, high, z], tint, [
    [2 * z, 2 * low],
    [2 * back, 2 * low],
    [2 * back, 2 * high],
    [2 * z, 2 * high],
  ])
}
/** Upright bead with a sharp edge towards the viewer. */
function edge(k: Kit, x: number, low: number, high: number, z: number, w: number, d: number, tint = dressed) {
  for (const s of both)
    sheet(k, [x + s * w, low, z], [x, low, z + d], [x, high, z + d], [x + s * w, high, z], tint)
}
/** Sloping stones that lead from one stage of a buttress back to the next. */
export function setOff(
  k: Kit,
  x: number,
  [low, w, out]: [number, number, number],
  [high, v, next]: [number, number, number],
  tint = weathered
) {
  const [a, b] = [w / 2, v / 2],
    rise = Math.hypot(high - low, out - next)
  sheet(k, [x - a, low, out], [x + a, low, out], [x + b, high, next], [x - b, high, next], tint, [
    [0, 0],
    [2 * w, 0],
    [w + v, 2 * rise],
    [w - v, 2 * rise],
  ])
  for (const s of both)
    sheet(
      k,
      [x + s * a, low, out],
      [x + s * a, low, 0],
      [x + s * b, high, 0],
      [x + s * b, high, next],
      ashlar,
      [
        [2 * out, 2 * low],
        [0, 2 * low],
        [0, 2 * high],
        [2 * next, 2 * high],
      ]
    )
}
/** Level moulding with a weathered top. */
export function string(k: Kit, l: number, r: number, y: number, out: number, h = 0.13, tint = dressed) {
  const [a, b] = [y - h / 2, y + h / 2]
  sheet(k, [l, a, out], [r, a, out], [r, b, out], [l, b, out], tint)
  for (const v of [a, b])
    sheet(k, [l, v, out], [r, v, out], [r, v, -0.1], [l, v, -0.1], tint, rect(l, r, 0.05, 0.15 + out))
  for (const x of [l, r]) flank(k, x, a, b, out, -0.1, tint)
}

/** Circle with cusps between its lobes. */
export function foil(x: number, y: number, r: number, n: number, turn = Math.PI / 2, steps = 3): Vec2[] {
  const s = Math.sin(Math.PI / n),
    d = r / (1 + 1.04 * s),
    // A little over, to make up for the arcs between so few corners.
    f = (r - d) * 1.1,
    end = Math.PI / 2 + Math.PI / n - 0.1
  return Array.from({ length: n * steps }, (_, i) => {
    const a = turn + (2 * Math.PI * Math.floor(i / steps)) / n,
      b = a - end + (2 * end * (i % steps)) / steps
    return [x + d * Math.cos(a) + f * Math.cos(b), y + d * Math.sin(a) + f * Math.sin(b)]
  })
}
export const circle = (x: number, y: number, r: number, n = 16, turn = 0): Vec2[] =>
  Array.from({ length: n }, (_, i) => {
    const t = turn + (2 * Math.PI * i) / n
    return [x + r * Math.cos(t), y + r * Math.sin(t)]
  })
/** A flat band between two rings with the same number of corners. */
export function ring(k: Kit, inner: Vec2[], outer: Vec2[], z: number, tint: string, back = z) {
  inner.forEach((a, i) => {
    const j = (i + 1) % inner.length
    sheet(k, [...a, z], [...inner[j], z], [...outer[j], back], [...outer[i], back], tint)
  })
}

const profile: Vec2[] = [
  [0.5, 0],
  [0.485, 0.24],
  [0.4, 0.44],
  [0.27, 0.5],
  [0.31, 0.66],
  [0.19, 0.85],
  [0, 1],
]
const plain = [0, 2, 3, 5, 6].map((i) => profile[i])
/** Pointed trefoil head of a light, from its left jamb to its right one. */
export const trefoilHead = (x: number, y: number, w: number, rise: number, line = plain): Vec2[] => [
  ...line.map(([u, v]): Vec2 => [x - u * w, y + v * rise]),
  ...line
    .slice(0, -1)
    .reverse()
    .map(([u, v]): Vec2 => [x + u * w, y + v * rise]),
]

export type Window = {
  /** Half the width of the glass, its sill, the springing and the rise of the arch over it. */
  half: number
  sill: number
  spring: number
  rise: number
  lights: number
  /** Rise of the heads of the lights. */
  head: number
  /** Openings of the tracery and its raised rings, measured from the middle of the springing. */
  holes: Vec2[][]
  rings?: [x: number, y: number, r: number][]
  /** Foot of the recess in the face of the wall. */
  low: number
  /** Orders of the splay, from the face of the wall to the plate. */
  splay?: [grow: number, z: number][]
  steps?: number
  /** Wall shafts of pink stone, or none far above the ground. */
  shafts?: string
  teeth?: boolean
  louvres?: number
  /** Blind tracery on solid stone, with a slit of glass in each light. */
  blind?: boolean
  bar?: number
}
const deep: [number, number][] = [
  [0.5, 0],
  [0.5, -0.2],
  [0.31, -0.23],
  [0.29, -0.42],
  [0, -0.6],
]
const headOf = (o: Window): Head => ({ half: o.half, spring: o.spring, rise: o.rise })
/** What to cut out of the wall for a window. */
export const recess = (o: Window, x: number): Vec2[] =>
  outline(headOf(o), o.low, (o.splay ?? deep)[0][0], o.steps ?? 5).map(([u, y]): Vec2 => [u + x, y])

export function traceried(k: Kit, x: number, o: Window) {
  const { half, sill, spring, lights, low, bar = 0.11 } = o,
    head = headOf(o),
    n = o.steps ?? 5,
    splay = o.splay ?? deep,
    [grow] = splay[0],
    plate = splay[splay.length - 1][1],
    glass = plate - 0.17
  k.at(x, 0, 0, 0, () => {
    mould(
      k,
      splay.map(([g]) => outline(head, low, g, n)),
      splay.map(([, z]) => z),
      dressed
    )
    // Label over the arch.
    const label = [0.16, 0.13, 0].map((g) => outline(head, spring, grow + g, n))
    mould(k, label, [0, 0.12, 0.05], dressed)
    // Dog-tooth ornament in the hollow of the arch.
    if (o.teeth) {
      const line = outline(head, spring, (splay[1][0] + splay[2][0]) / 2, 14).slice(1, -1)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]],
          g = 0.07 / Math.hypot(b[0] - a[0], b[1] - a[1]),
          z = splay[2][1] + 0.05
        const [p, q] = [g * (b[1] - a[1]), g * (b[0] - a[0])]
        k.tri([a[0] + p, a[1] - q, z], [b[0], b[1], z], [a[0] - p, a[1] + q, z], hollow)
      }
    }
    const r = half + grow
    sheet(
      k,
      [-r, low, 0.05],
      [r, low, 0.05],
      [half, sill, plate],
      [-half, sill, plate],
      o.blind ? mossy : o.shafts === pink ? stained : dressed
    )
    if (o.shafts)
      for (const s of both)
        for (const j of [1, 3]) {
          if (!splay[j + 1]) continue
          const u = s * (half + (splay[j][0] + splay[j + 1][0]) / 2 + 0.02),
            z = splay[j][1] + 0.07
          if (low > 15) edge(k, u, low, spring, z - 0.07, 0.075, 0.14, o.shafts)
          else shaft(k, u, z, 0.066, low, spring - 0.1, o.shafts)
          k.box(u, spring - 0.06, z, 0.19, 0.17, 0.19, dressed)
        }

    // Plate of tracery over the lights, cut right through.
    const clear = (2 * half - (lights - 1) * bar) / lights,
      at = (i: number) => (i - (lights - 1) / 2) * (clear + bar)
    const over = outline(head, spring, 0, n).slice(1, -1)
    const heads = Array.from({ length: lights }, (_, i) =>
      trefoilHead(at(i), spring, clear, o.head, n > 4 ? profile : plain)
    )
    const holes = o.holes.map((h) => h.map(([u, y]): Vec2 => [u, y + spring]))
    face(k, [...over.slice(1, -1), ...heads.flat().reverse()], holes, dressed, plate)
    for (const h of heads) sides(k, h, plate, glass, dressed, false)
    // Openings a hand wide show no depth from the ground.
    for (const h of holes)
      if (Math.max(...h.map(([u]) => u)) - Math.min(...h.map(([u]) => u)) > 0.45) soffits(k, h, plate, glass)
    for (const [u, y, q] of o.rings ?? [])
      ring(
        k,
        circle(u, y + spring, q - 0.045, 12),
        circle(u, y + spring, q + 0.035, 12),
        plate + 0.045,
        dressed
      )
    for (let i = 1; i < lights; i++) {
      const u = at(i) - (clear + bar) / 2
      pier(k, u, bar, sill, spring, plate, dressed, glass)
      edge(k, u, sill, spring, plate, bar * 0.42, 0.07)
      k.box(u, spring - 0.05, plate + 0.03, bar * 1.5, 0.13, 0.14, dressed)
    }
    const top = spring + o.rise
    if (o.louvres) {
      for (let i = 0; i < o.louvres; i++)
        k.box(
          0,
          sill + ((i + 0.6) * (spring + 0.5 - sill)) / o.louvres,
          glass - 0.02,
          2 * half,
          0.05,
          0.55,
          '#6f6a60',
          0.72
        )
      return
    }
    if (o.blind) {
      face(k, rect(-half - 0.2, half + 0.2, sill - 0.2, top + 0.1), [], ashlar, glass)
      for (let i = 0; i < lights; i++)
        // The slits climb with the stair inside.
        for (const y of [sill + 0.9 + 0.35 * i, spring - 1.6 + 0.35 * i])
          face(k, rect(at(i) - 0.045, at(i) + 0.045, y - 0.36, y + 0.36), [], '#26292b', glass + 0.012)
      return
    }
    // Behind the jambs, so that no gap shows from the side.
    const [g, b, t] = [half + 0.2, sill - 0.2, top + 0.1]
    sheet(k, [-g, b, glass], [g, b, glass], [g, t, glass], [-g, t, glass], pane)
    const rows = Math.round((spring + o.head - sill) / 0.5)
    for (let i = 1; i <= rows; i++) {
      const y = sill + (i * (spring + o.head * 0.7 - sill)) / rows
      sheet(
        k,
        [-half, y - 0.012, glass + 0.03],
        [half, y - 0.012, glass + 0.03],
        [half, y + 0.012, glass + 0.03],
        [-half, y + 0.012, glass + 0.03],
        leading
      )
    }
  })
}

/** Trefoil arches on shafts, sunk in the wall. Returns what to cut from its face. */
export function arcade(k: Kit, l: number, r: number, n: number, pierced?: boolean): Vec2[][] {
  const pitch = (r - l) / n,
    w = pitch - 0.17,
    spring = 3.55,
    foot = 1.62,
    back = -0.2
  const holes: Vec2[][] = []
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * pitch,
      head = trefoilHead(x, spring, w, Math.min(1.12, w * 1.15)),
      ring: Vec2[] = [[x - w / 2, foot], ...head, [x + w / 2, foot]]
    holes.push(ring)
    sides(k, ring, 0, back, dressed)
    face(k, rect(x - w / 2, x + w / 2, foot, 4.75), [], ashlar, back)
    if (pierced) {
      const slit = trefoilHead(x, 3.1, 0.24, 0.3)
      face(k, [[x - 0.12, 2.3], ...slit, [x + 0.12, 2.3]], [], pane, back + 0.012)
    }
    // Moulded arch over each head, and a flower between it and the next one.
    const rise = Math.min(1.12, w * 1.15) + 0.06
    const [inner, crown, outer] = [0.01, 0.07, 0.17].map((g) =>
      outline({ half: w / 2, spring, rise }, spring, g, 3).slice(1, -1)
    )
    for (const [p, q, y, z] of [
      [inner, crown, 0.04, 0.12],
      [crown, outer, 0.12, 0.02],
    ] as const)
      for (let j = 1; j < p.length; j++)
        sheet(
          k,
          [p[j - 1][0] + x, p[j - 1][1], y],
          [p[j][0] + x, p[j][1], y],
          [q[j][0] + x, q[j][1], z],
          [q[j - 1][0] + x, q[j - 1][1], z],
          p === inner ? dressed : mossy
        )
    if (i) face(k, circle(l + i * pitch, 4.66, 0.085, 6), [], hollow, 0.02)
  }
  for (let i = 0; i <= n; i++) {
    const x = l + i * pitch
    shaft(k, x, 0.02, 0.06, foot, spring - 0.1)
    k.box(x, spring - 0.08, 0.03, 0.2, 0.17, 0.22, dressed)
  }
  return holes
}

/** Leaves along the edge of a gable or spire, drawn as one point each. */
export function crockets(k: Kit, a: Point, b: Point, n: number, out: Point, size: number, tint = dressed) {
  for (let i = 0; i < n; i++) {
    const at = (t: number, o: number): Point => [
      a[0] + (b[0] - a[0]) * t + out[0] * o,
      a[1] + (b[1] - a[1]) * t + out[1] * o,
      a[2] + (b[2] - a[2]) * t + out[2] * o,
    ]
    const t = (i + 0.35) / n
    k.tri(at(t, -0.01), at(t + 0.45 / n, -0.01), at(t + 0.4 / n, size), tint)
  }
}
/** Bud on the point of a gable or pinnacle. */
export function finial(k: Kit, x: number, y: number, z: number, size: number, tint = dressed) {
  const bud = (at: number, r: number, h: number) => {
    const c: Vec2[] = [
      [-r, 0],
      [0, r],
      [r, 0],
      [0, -r],
    ]
    c.forEach(([u, v], i) => {
      const [p, q] = c[(i + 1) % 4]
      for (const s of both) k.tri([x + u, at, z + v], [x + p, at, z + q], [x, at + s * h, z], tint)
    })
  }
  if (size > 0.19) bud(y + size * 0.2, size * 0.34, size * 0.95)
  bud(y, size * 0.66, size * 0.36)
}

/** Square pinnacle with four gablets and a crocketed spirelet. */
export function pinnacle(k: Kit, x: number, z: number, low: number, tip: number, w = 0.68) {
  k.at(x, 0, z, 0, () => {
    const h = w / 2,
      eave = tip - 2.75
    const box: Vec2[] = [
      [-h, h],
      [h, h],
      [h, -h],
      [-h, -h],
    ]
    for (let i = 0; i < 4; i++) {
      const [a, b] = [box[i], box[(i + 1) % 4]],
        m: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
        g = 1.12
      sheet(k, [a[0], low, a[1]], [b[0], low, b[1]], [b[0], eave, b[1]], [a[0], eave, a[1]], dressed, [
        [0, low],
        [w, low],
        [w, eave],
        [0, eave],
      ])
      // Sunk panel under a gablet.
      const inner = (t: number, y: number): Point => [
        a[0] + (b[0] - a[0]) * t + m[0] * 0.03,
        y,
        a[1] + (b[1] - a[1]) * t + m[1] * 0.03,
      ]
      sheet(
        k,
        inner(0.24, low + 0.35),
        inner(0.76, low + 0.35),
        inner(0.76, eave - 0.35),
        inner(0.24, eave - 0.35),
        hollow
      )
      k.tri(inner(0.24, eave - 0.35), inner(0.76, eave - 0.35), inner(0.5, eave + 0.02), hollow)
      k.tri(
        [a[0] * g, eave - 0.05, a[1] * g],
        [b[0] * g, eave - 0.05, b[1] * g],
        [m[0] * g, eave + 0.72, m[1] * g],
        dressed
      )
      // Spirelet.
      const q = 0.82
      k.tri([a[0] * q, eave, a[1] * q], [b[0] * q, eave, b[1] * q], [0, tip - 0.2, 0], dressed)
      const d = Math.SQRT1_2
      crockets(
        k,
        [a[0] * q, eave + 0.3, a[1] * q],
        [0, tip - 0.2, 0],
        5,
        [Math.sign(a[0]) * d, 0.5, Math.sign(a[1]) * d],
        0.13
      )
    }
    finial(k, 0, tip - 0.12, 0, 0.2)
  })
}

/** Half width and depth of a standing figure in a long robe, from the hem to the crown. */
const robe: [y: number, w: number, d: number][] = [
  [0, 0.155, 0.1],
  [0.07, 0.135, 0.09],
  [0.36, 0.118, 0.085],
  [0.56, 0.108, 0.08],
  [0.7, 0.14, 0.095],
  [0.8, 0.135, 0.085],
  [0.85, 0.045, 0.045],
  [0.88, 0.052, 0.06],
  [0.94, 0.062, 0.07],
  [1, 0.03, 0.03],
]
/** Robed figure with a book, a stand-in for the carved one. Its back is left out. */
export function figure(k: Kit, x: number, y: number, z: number, h: number, turn = 0) {
  k.at(x, y, z, turn, () => {
    const at = (i: number, j: number): Point => {
      const [v, w, d] = robe[i],
        t = ((j - 2) * Math.PI) / 3.6
      // Alternate folds of the skirt lie deeper.
      const fold = i < 4 && j % 2 ? 0.86 : 1
      return [h * w * Math.sin(t) * fold, h * v, h * d * Math.cos(t) * fold]
    }
    for (let i = 1; i < robe.length; i++)
      for (let j = 1; j < 5; j++) sheet(k, at(i - 1, j - 1), at(i - 1, j), at(i, j), at(i, j - 1), carved)
    for (const s of both)
      sheet(
        k,
        [s * h * 0.14, h * 0.75, h * 0.03],
        [s * h * 0.15, h * 0.6, h * 0.04],
        [0, h * 0.585, h * 0.13],
        [0, h * 0.65, h * 0.13],
        carved
      )
    k.box(h * 0.02, h * 0.64, h * 0.135, h * 0.1, h * 0.11, h * 0.035, dressed, -0.3, 0.2)
  })
}

/** Statue on the set-off of a buttress, under a steep gabled canopy. */
function tabernacle(k: Kit, x: number, wall: number, front: number) {
  const low = 5.05,
    spring = 7.55,
    h = 0.47,
    apex = 10.05
  k.at(x, 0, 0, 0, () => {
    const mid = (wall + front) / 2
    k.box(0, low + 0.28, mid + 0.02, 0.62, 0.5, 0.5, dressed)
    figure(k, 0, low + 0.52, mid + 0.02, 1.85)
    for (const s of both) {
      k.cyl(s * 0.42, (low + spring) / 2, front - 0.09, 0.05, 0.05, spring - low, pink, 6)
      k.box(s * 0.42, spring - 0.06, front - 0.09, 0.19, 0.16, 0.19, dressed)
    }
    // Side gables face along the wall.
    for (const s of both) {
      k.tri([s * h, spring, wall], [s * h, spring, front], [s * h, spring + 1.15, mid], dressed)
      sheet(
        k,
        [s * h, spring + 1.15, mid],
        [0, spring + 1.15, mid],
        [0, spring, front],
        [s * h, spring, front],
        weathered
      )
    }
    const arch = trefoilHead(0, spring, 0.66, 0.78)
    face(k, [[-h - 0.04, spring], ...arch, [h + 0.04, spring], [0, apex - 0.55]], [], dressed, front)
    sides(k, arch, front, front - 0.2, dressed, false)
    k.tri([-h, spring + 0.75, front - 0.12], [h, spring + 0.75, front - 0.12], [0, apex, front - 0.12], dressed)
    // Roof back to the buttress.
    for (const s of both) {
      sheet(
        k,
        [s * h, spring + 0.6, front - 0.1],
        [s * h, spring + 0.6, wall],
        [0, apex - 0.05, wall],
        [0, apex - 0.05, front - 0.1],
        weathered,
        [
          [0, 0],
          [front - wall, 0],
          [front - wall, 2.4],
          [0, 2.4],
        ]
      )
      crockets(k, [s * h, spring + 0.8, front - 0.12], [0, apex, front - 0.12], 5, [s * 0.9, 0.42, 0], 0.12)
      crockets(k, [s * (h + 0.04), spring + 0.05, front], [0, apex - 0.55, front], 4, [s * 0.9, 0.42, 0], 0.1)
      finial(k, s * (h + 0.02), spring + 0.42, front - 0.02, 0.13)
    }
    finial(k, 0, apex + 0.14, front - 0.12, 0.22)
    finial(k, 0, apex - 0.45, front + 0.01, 0.15)
  })
}

/** Lion-headed spout under the parapet. */
export function gargoyle(k: Kit, x: number, y: number, z: number, long = 0.55, yaw = 0) {
  k.at(x, y, z, yaw, () => {
    k.box(0, 0, long / 2, 0.2, 0.22, long, weathered, 0.12)
    k.box(0, 0.05, long, 0.26, 0.27, 0.26, weathered)
  })
}

export type Buttress = {
  /** Height of the string under the parapet and of the tip of the pinnacle. */
  top?: number
  tip?: number
  out?: number
  w?: number
  statue?: boolean
  base?: number
}
/** Stepped buttress that carries a statue below and a pinnacle above. */
export function buttress(k: Kit, x: number, o: Buttress = {}) {
  const { top = 15.05, tip = 20.4, out = buttressSize.out, w = buttressSize.w, statue = true, base = -0.3 } = o,
    mid = statue ? out - 0.72 : out - 0.35,
    up = Math.min(mid, 0.42)
  pier(k, x, w + 0.42, base, 0.6, out + 0.15)
  setOff(k, x, [0.6, w + 0.42, out + 0.15], [0.66, w + 0.3, out + 0.1], dressed)
  pier(k, x, w + 0.3, 0.66, 1.06, out + 0.1)
  setOff(k, x, [1.06, w + 0.3, out + 0.1], [1.45, w, out], dressed)
  k.box(x, 1.5, out / 2, w + 0.1, 0.1, out + 0.08, dressed)
  pier(k, x, w, 1.45, 5, out)
  k.box(x, 5.0, out / 2, w + 0.16, 0.13, out + 0.14, weathered)
  if (statue) tabernacle(k, x, mid, out - 0.02)
  else setOff(k, x, [5.02, w, out], [5.5, w, mid])
  pier(k, x, w - 0.06, 5, 10.75, mid)
  k.box(x, 10.75, mid / 2, w + 0.1, 0.12, mid + 0.12, weathered)
  setOff(k, x, [10.8, w - 0.02, mid + 0.03], [12.1, 0.76, up])
  pier(k, x, 0.76, 12.1, top + 0.3, up)
  // One centimetre before the string of the cornice, also where the pier is shallow.
  k.box(x, top - 0.1, up / 2, 0.98, 0.34, up + 0.26, weathered)
  gargoyle(k, x, top - 0.1, up)
  pinnacle(k, x, up - 0.4, top + 0.1, tip)
}

/** Leafy band and moulded cornice under a parapet. */
export function cornice(k: Kit, l: number, r: number, y: number) {
  string(k, l, r, y, 0.26, 0.2)
  string(k, l, r, y - 0.42, 0.1, 0.1)
  const n = Math.max(1, Math.round((r - l) / 0.3)),
    p = (r - l) / n
  for (let i = 0; i < n; i++)
    k.tri(
      [l + (i + 0.08) * p, y - 0.13, 0.15],
      [l + (i + 0.92) * p, y - 0.13, 0.15],
      [l + (i + 0.5) * p, y - 0.37, 0.07],
      hollow
    )
}

/** Pierced parapet of small trefoil arches. */
export function balustrade(k: Kit, l: number, r: number, low: number, h = 1.3, pitch = 0.53, z = 0.02) {
  const n = Math.max(1, Math.round((r - l) / pitch)),
    p = (r - l) / n,
    w = p * 0.72,
    spring = low + 0.12 + (h - 0.32) * 0.62,
    top = low + h - 0.16,
    rise = top - spring - 0.05
  k.box((l + r) / 2, low + 0.06, z, r - l, 0.14, 0.34, dressed)
  k.box((l + r) / 2, top + 0.08, z, r - l, 0.17, 0.36, weathered)
  const arch: Vec2[] = [
    [-w / 2, 0],
    [-w * 0.36, rise * 0.62],
    [0, rise],
    [w * 0.36, rise * 0.62],
    [w / 2, 0],
  ]
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * p
    for (let j = 1; j < arch.length; j++) {
      const [a, b] = [arch[j - 1], arch[j]]
      const [u, v] = [j === 1 ? -p / 2 : a[0], j === 4 ? p / 2 : b[0]]
      sheet(
        k,
        [x + a[0], spring + a[1], z + 0.1],
        [x + b[0], spring + b[1], z + 0.1],
        [x + v, top, z + 0.1],
        [x + u, top, z + 0.1],
        dressed
      )
    }
  }
  for (let i = 0; i <= n; i++) {
    const h = i % n ? p * 0.11 : p * 0.17,
      x = l + i * p,
      [f, b] = [z + 0.1, z - 0.1]
    sheet(k, [x - h, low + 0.1, f], [x + h, low + 0.1, f], [x + h, top, f], [x - h, top, f], dressed)
    for (const u of [x - h, x + h])
      sheet(k, [u, low + 0.1, f], [u, low + 0.1, b], [u, top, b], [u, top, f], dressed)
  }
}

/** Slates on a slope with level eaves. */
export function slope(k: Kit, corners: Point[], tint = slate) {
  const [a, b] = corners,
    l = Math.hypot(b[0] - a[0], b[2] - a[2]),
    ex: Vec2 = [(b[0] - a[0]) / l, (b[2] - a[2]) / l]
  const uv = corners.map(([x, y, z]): Vec2 => {
    const [p, q] = [x - a[0], z - a[2]],
      along = p * ex[0] + q * ex[1],
      across = p * ex[1] - q * ex[0]
    return [along, Math.hypot(across, y - a[1])]
  })
  for (let i = 2; i < corners.length; i++) k.tri(a, corners[i - 1], corners[i], tint, [uv[0], uv[i - 1], uv[i]])
}

/** Lead hopper and downpipe beside a buttress. */
export function downpipe(k: Kit, x: number, top: number, low: number) {
  k.box(x, top - 0.75, 0.14, 0.26, 0.3, 0.26, pipe)
  pier(k, x, 0.11, low, top - 0.8, 0.15, pipe, 0.04)
}
