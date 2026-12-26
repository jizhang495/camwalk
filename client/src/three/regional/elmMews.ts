import type { Feature } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { both, brick, gable, onFront, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// 11 to 18 Elm Street, eight homes finished in 2023 behind New Square.
// https://www.geograph.org.uk/photo/7520983 (June 2023), the row of gables from the west
// https://www.geograph.org.uk/photo/7573431 (21 August 2023), flues, stone panel, meter box and beds
// https://www.geograph.org.uk/photo/7859184 (August 2024), No. 13 with its number, lamp and gate
// Pale buff brick with flush joints under seamed zinc. Each low gable has its ridge to one side.
// Heights are estimates from the photographs, because the height survey of 2022 is older than the
// homes. So are all openings away from the lane. The architect was not found.
const buff = 'stock:#f4faff',
  zinc = 'metal:#8f999f',
  fold = 'metal:#7c868c',
  stone = 'matte:#e6e0d1',
  black = 'enamel:#2b2f33',
  frame = 'enamel:#3a3f43'

type Side = 'front' | 'rear' | 'left' | 'right'
/**
 * One roof over a rectangle: its ends along the lane and how far it begins and ends behind it.
 * `deep` has its ridge running back from the lane, with a gable to it. `along` follows the lane.
 */
type Part = {
  box: [l: number, r: number, near: number, far: number]
  run: 'deep' | 'along'
  /** Eaves on both sides of the ridge, and its place between them from 0 to 1. */
  eaves: [number, number]
  ridge: number
  at: number
  open?: Partial<Record<Side, Opening[]>>
}
const window = (x: number, w: number, sill: number, head: number) => opening(x, w, sill, head, 0.16)

/** Dark metal window in one or two lights, in a flush stone surround where it faces the lane. */
function light(k: Kit, o: Opening, surround: boolean) {
  const { x, w, sill, head, depth } = o,
    h = head - sill
  panel(k, x, (sill + head) / 2, 0.02 - depth, w, h, sill < 0.3 ? 'glass:#4a5359' : 'glass:#3b444c', 1, 0.75)
  for (const s of both) k.box(x + s * (w / 2 - 0.03), (sill + head) / 2, 0.05 - depth, 0.06, h, 0.08, frame)
  for (const y of [sill + 0.03, head - 0.03]) k.box(x, y, 0.05 - depth, w - 0.1, 0.06, 0.08, frame)
  if (w > 1.3) k.box(x, (sill + head) / 2, 0.05 - depth, 0.05, h, 0.07, frame)
  if (!surround) return
  k.box(x, head + 0.1, 0.006, w + 0.5, 0.2, 0.05, stone)
  if (sill > 0.3) k.box(x, sill - 0.05, 0.02 - depth / 2, w + 0.12, 0.08, depth + 0.1, stone)
}
/** Boarded or louvred door in dark metal. */
function louvred(k: Kit, x: number, y: number, w: number, h: number, z: number) {
  k.box(x, y + h / 2, z, w, h, 0.05, black)
  const n = Math.round(h / 0.11)
  for (let i = 1; i < n; i++) k.box(x, y + (i * h) / n, z + 0.035, w - 0.12, 0.045, 0.02, 'enamel:#3b4045', 0.5)
}

function shell(
  k: Kit,
  base: number,
  { box: [l, r, near, far], run, eaves: [a, b], ridge, at, open = {} }: Part
) {
  const draw = (side: Side) => (o: Opening) =>
    o.sill < 0.2 && o.w < 1.2
      ? louvred(k, o.x, o.sill, o.w, o.head - o.sill, 0.03 - o.depth)
      : light(k, o, side === 'front')
  const wallOf = (side: Side, p: [number, number], q: [number, number], top: number) =>
    brick(k, p, q, base, top, buff, open[side] ?? [], draw(side), stone)
  const deep = run === 'deep',
    low = Math.min(a, b)
  const o = 0.1,
    lip = 0.06
  if (deep) {
    wallOf('front', [l, near], [r, near], low)
    wallOf('rear', [r, far], [l, far], low)
    wallOf('left', [l, far], [l, near], a)
    wallOf('right', [r, near], [r, far], b)
    const m = (r - l) * at
    gable(
      k,
      [l, near],
      [r, near],
      low,
      [
        [0, a],
        [m, ridge],
        [r - l, b],
      ],
      buff
    )
    gable(
      k,
      [r, far],
      [l, far],
      low,
      [
        [0, b],
        [r - l - m, ridge],
        [r - l, a],
      ],
      buff
    )
    zincSlope(
      k,
      [l - o, a - 0.02, near + lip],
      [l - o, a - 0.02, far - lip],
      [l + m, ridge + 0.05, far - lip],
      [l + m, ridge + 0.05, near + lip]
    )
    zincSlope(
      k,
      [r + o, b - 0.02, near + lip],
      [r + o, b - 0.02, far - lip],
      [l + m, ridge + 0.05, far - lip],
      [l + m, ridge + 0.05, near + lip]
    )
    k.box(l + m, ridge + 0.07, (near + far) / 2, 0.14, 0.07, near - far + 0.12, fold)
  } else {
    // Here the first of the two eaves lies towards the lane.
    wallOf('front', [l, near], [r, near], a)
    wallOf('rear', [r, far], [l, far], b)
    wallOf('left', [l, far], [l, near], low)
    wallOf('right', [r, near], [r, far], low)
    const m = (near - far) * at
    gable(
      k,
      [r, near],
      [r, far],
      low,
      [
        [0, a],
        [m, ridge],
        [near - far, b],
      ],
      buff
    )
    gable(
      k,
      [l, far],
      [l, near],
      low,
      [
        [0, b],
        [near - far - m, ridge],
        [near - far, a],
      ],
      buff
    )
    zincSlope(
      k,
      [l - lip, a - 0.02, near + o],
      [r + lip, a - 0.02, near + o],
      [r + lip, ridge + 0.05, near - m],
      [l - lip, ridge + 0.05, near - m]
    )
    zincSlope(
      k,
      [l - lip, b - 0.02, far - o],
      [r + lip, b - 0.02, far - o],
      [r + lip, ridge + 0.05, near - m],
      [l - lip, ridge + 0.05, near - m]
    )
    k.box((l + r) / 2, ridge + 0.07, near - m, r - l + 0.12, 0.07, 0.14, fold)
  }
}

/** Sheet zinc with standing seams from the eaves to the ridge, and folded edges. The eaves come first. */
function zincSlope(k: Kit, a: Point, b: Point, c: Point, d: Point) {
  slope(k, zinc, a, b, c, d)
  const long = Math.hypot(b[0] - a[0], b[2] - a[2]),
    n = Math.max(1, Math.round(long / 0.6))
  const mix = (p: Point, q: Point, t: number): Point => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t,
    p[2] + (q[2] - p[2]) * t,
  ]
  for (let i = 0; i <= n; i++) {
    const p = mix(a, b, i / n),
      q = mix(d, c, i / n),
      edge = i % n === 0
    k.rod(p[0], p[1] + 0.02, p[2], q[0], q[1] + 0.02, q[2], edge ? 0.045 : 0.018, fold, 4)
  }
  // Gutter along the eaves.
  k.rod(a[0], a[1] - 0.02, a[2], b[0], b[1] - 0.02, b[2], 0.06, fold, 6)
}

/** Tapered brick breast with a round zinc flue, about 5 m high. */
function flue(k: Kit, x: number, z: number, roof: number, top = 4.95) {
  k.box(x, roof / 2 + 0.2, z, 0.95, roof + 0.4, 0.72, buff)
  k.box(x, roof + 0.62, z, 0.72, 0.5, 0.62, buff)
  k.box(x, roof + 0.9, z, 0.8, 0.06, 0.7, stone)
  k.cyl(x, (roof + 0.9 + top) / 2, z, 0.14, 0.14, top - roof - 0.9, zinc, 12)
  k.cyl(x, top - 0.02, z, 0.16, 0.16, 0.05, fold, 12)
  k.cyl(x, top + 0.008, z, 0.12, 0.12, 0.006, '#24282a', 12)
}

/** What stands on the lane front: lamp, number, letter plate or meter box. */
function lampAndNumber(k: Kit, x: number, z: number, number?: string) {
  k.at(x, 0, z, 0, () => {
    k.cyl(0, 2.02, 0.05, 0.14, 0.14, 0.1, black, 14, Math.PI / 2)
    k.ball(0, 2.02, 0.1, 0.1, 0.1, 0.05, '#e9e6d8')
    if (number)
      k.sign(0, 1.6, 0.012, 0.3, 0.2, number, 'rgba(0,0,0,0)', '#4a4e50', 0, {
        font: 'Arial,sans-serif',
        height: 0.8,
        pixelsPerMetre: 300,
      })
    k.box(0, 1.27, 0.02, 0.24, 0.34, 0.05, black)
  })
}
const meter = (k: Kit, x: number, z: number, y = 1.1) => {
  k.box(x, y, z + 0.05, 0.5, 0.62, 0.12, 'enamel:#e9e7e0')
  k.box(x, y, z + 0.115, 0.42, 0.54, 0.012, 'enamel:#f3f1ea')
}
/** Deep cream stone panel beside a window. */
const block = (k: Kit, x: number, y: number, z: number, w: number, h: number) =>
  k.box(x, y, z + 0.09, w, h, 0.22, stone)

const front = (l: number, r: number, far: number, more: Partial<Part> = {}): Part => ({
  box: [l, r, 0, far],
  run: 'deep',
  eaves: [2.5, 2.95],
  ridge: 3.9,
  at: 0.64,
  ...more,
})
type Home = { edge: number; parts: Part[]; dress: (k: Kit, grade: Grade) => void }

const single = (number: string): Home => ({
  edge: 5,
  parts: [
    front(0, 5.08, -7.32, {
      open: { front: [window(1.35, 0.95, 0.85, 2.3)], left: [window(3.6, 1.1, 1, 2.1)] },
    }),
    {
      box: [-0.02, 6, -7.3, -12.1],
      run: 'along',
      eaves: [2.6, 2.5],
      ridge: 3.6,
      at: 0.4,
      open: { rear: [window(1.7, 1.8, 0.35, 2.15), window(4.4, 0.95, 0.35, 2.15)] },
    },
  ],
  dress: (k) => {
    block(k, 2.35, 1.6, 0, 0.8, 1.5)
    lampAndNumber(k, 4.35, 0, number)
    flue(k, 4.45, -2.6, 3.3)
    k.at(0, 0, -1.6, -Math.PI / 2, () => meter(k, 0, 0))
  },
})

const homes: Record<string, Home> = {
  w1189978363: single('18'),
  w1189978364: single('17'),
  // 16 and 15 stand back to back under two gables.
  w1189978367: {
    edge: 1,
    parts: [
      front(0, 4.96, -7.65, { open: { front: [window(1.35, 0.95, 0.85, 2.3)] } }),
      front(4.97, 9.94, -7.55, {
        open: { front: [window(1.35, 0.95, 0.85, 2.3)], right: [window(3.4, 1.4, 0.4, 2.1)] },
      }),
      {
        box: [-4.36, 13.93, -7.5, -12.42],
        run: 'along',
        eaves: [2.6, 2.5],
        ridge: 3.6,
        at: 0.4,
        open: {
          front: [window(2.1, 1.8, 0.3, 2.15), window(16.2, 1.8, 0.3, 2.15)],
          rear: [
            window(2.4, 1.8, 0.3, 2.15),
            window(6.6, 1, 0.9, 2.1),
            window(11.6, 1, 0.9, 2.1),
            window(15.8, 1.8, 0.3, 2.15),
          ],
        },
      },
    ],
    dress: (k) => {
      for (const [l, n] of [
        [0, '16'],
        [4.97, '15'],
      ] as const) {
        block(k, l + 2.35, 1.6, 0, 0.8, 1.5)
        lampAndNumber(k, l + 4.3, 0, n)
        flue(k, l + 4.3, -2.6, 3.3)
      }
    },
  },
  w1189978366: {
    edge: 1,
    parts: [
      front(0.01, 4.56, -6.8, {
        open: { front: [window(1.3, 0.95, 0.85, 2.3)], left: [window(3.2, 1.4, 0.4, 2.1)] },
      }),
      {
        box: [-5, 8.08, -6.75, -12.46],
        run: 'along',
        eaves: [2.6, 2.5],
        ridge: 3.6,
        at: 0.4,
        open: {
          front: [window(2.2, 2, 0.3, 2.15), window(11.5, 1.4, 0.3, 2.15)],
          rear: [window(2.6, 1.8, 0.3, 2.15), window(6.6, 1, 0.9, 2.1), window(10.6, 1.8, 0.3, 2.15)],
        },
      },
    ],
    dress: (k) => {
      block(k, 2.25, 1.6, 0, 0.75, 1.5)
      lampAndNumber(k, 3.95, 0, '14')
      flue(k, 4, -2.4, 3.3)
    },
  },
  // 13 has its gable at the lane beside a small yard, with the louvred gate at its right.
  w1189978365: {
    edge: 3,
    parts: [
      front(0, 3.8, -9.9, {
        eaves: [2.55, 2.9],
        at: 0.6,
        ridge: 3.75,
        open: { front: [window(1.35, 1, 0.8, 2.25)], right: [window(2, 0.95, 0.85, 2.2)] },
      }),
      {
        box: [-5.5, 0.01, -5.24, -9.9],
        run: 'along',
        eaves: [2.6, 2.5],
        ridge: 3.5,
        at: 0.4,
        open: {
          front: [window(4.7, 1, 0.3, 2.1)],
          rear: [window(1.7, 1.8, 0.3, 2.15), window(4.2, 1, 0.9, 2.1)],
        },
      },
      {
        box: [-5.5, -1.62, -1.67, -5.26],
        run: 'deep',
        eaves: [2.5, 2.85],
        ridge: 3.6,
        at: 0.62,
        open: { front: [window(2.6, 0.95, 0.06, 2.12), window(1.1, 0.7, 1, 2.1)] },
      },
    ],
    dress: (k) => {
      block(k, 0.55, 1.52, -0.03, 0.6, 1.45)
      lampAndNumber(k, 2.6, 0, '13')
    },
  },
  // 12 and 11: two storeys at the lane and a low wing behind, joined across the middle.
  w1189978368: {
    edge: 15,
    parts: [
      {
        box: [0.01, 4.29, 0, -14.02],
        run: 'deep',
        eaves: [2.55, 2.9],
        ridge: 3.8,
        at: 0.62,
        open: {
          front: [window(1.3, 0.95, 0.85, 2.3)],
          left: [window(3, 1.8, 0.3, 2.15), window(8, 1, 0.9, 2.1), window(11.6, 1, 0.9, 2.1)],
        },
      },
      {
        box: [4.27, 10.8, -5.07, -9.47],
        run: 'along',
        eaves: [5.7, 5.5],
        ridge: 6.05,
        at: 0.5,
        open: {
          front: [
            window(0.8, 0.9, 0.06, 2.12),
            window(5.7, 0.9, 0.06, 2.12),
            window(0.95, 1, 3.5, 4.9),
            window(5.6, 1, 3.5, 4.9),
          ],
          rear: [
            window(1.6, 1.3, 0.3, 2.15),
            window(4.9, 1.3, 0.3, 2.15),
            window(1.6, 1.1, 3.4, 4.8),
            window(4.9, 1.1, 3.4, 4.8),
          ],
        },
      },
      {
        box: [5.9, 9.39, 0.98, -5.1],
        run: 'deep',
        eaves: [6, 6.15],
        ridge: 6.5,
        at: 0.6,
        open: {
          front: [window(2.4, 0.9, 0.95, 2.25)],
          left: [window(3.8, 1.2, 3.4, 4.9)],
          right: [window(2.6, 0.9, 3.5, 4.9)],
        },
      },
      {
        box: [10.76, 14.6, 2.74, -13.9],
        run: 'deep',
        eaves: [2.5, 2.9],
        ridge: 3.8,
        at: 0.36,
        open: {
          front: [window(2.7, 0.95, 0.85, 2.3)],
          right: [window(4, 1, 0.9, 2.1), window(9, 1, 0.9, 2.1), window(13.4, 1.8, 0.3, 2.15)],
        },
      },
    ],
    dress: (k) => {
      // The angled bay on the first floor looks west along the lane.
      const z = 0.98
      const ring: [number, number][] = [
        [6.35, z],
        [6.75, z + 0.75],
        [7.75, z],
      ]
      for (let i = 1; i < ring.length; i++) {
        const [a, b] = [ring[i - 1], ring[i]]
        brick(k, a, b, 3.15, 5.35, i === 1 ? 'glass:#46525a' : 'matte:#6f787e')
      }
      for (const y of [3.15, 5.35]) {
        const p = ring.map(([x, w]): Point => [x, y, w])
        k.tri(p[0], p[1], p[2], fold)
      }
      for (const [x, w] of ring.slice(0, 2)) k.box(x, 4.25, w, 0.08, 2.26, 0.08, frame)
      for (const y of [3.17, 5.33]) k.rod(ring[0][0], y, ring[0][1], ring[1][0], y, ring[1][1], 0.05, frame, 4)
      block(k, 2.35, 1.6, 0, 0.75, 1.5)
      lampAndNumber(k, 3.75, 0, '12')
      k.at(0, 0, 2.74, 0, () => {
        block(k, 12.35, 1.6, 0, 0.7, 1.5)
        lampAndNumber(k, 11.25, 0, '11')
        meter(k, 14.15, 0, 0.95)
      })
      flue(k, 3.75, -3.2, 3.2)
      flue(k, 11.3, -1.2, 3.2)
      k.at(5.9, 0, -1.6, -Math.PI / 2, () => k.cyl(1.9, 3, 0.07, 0.045, 0.045, 6, fold, 8))
    },
  },
}

export function elmMews(k: Kit, site: Feature) {
  const { edge, parts, dress } = homes[site.id]
  onFront(k, site, edge, (_, base, grade) => {
    for (const part of parts) shell(k, base, part)
    dress(k, grade)
  })
  return true
}
