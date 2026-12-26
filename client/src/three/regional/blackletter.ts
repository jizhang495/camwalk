import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

// Black letters drawn with a broad pen held at a slant, for signs which a system
// font cannot show. Every stroke is the path of the nib: upright strokes come out
// broad and strokes along the slant come out thin, as on the painted boards.
// Letters stand on 0 with small letters one unit high.
const slant = 0.7,
  nib = 0.27
const n: Vec2 = [(Math.cos(slant) * nib) / 2, (Math.sin(slant) * nib) / 2]

const minim = (x: number): Vec2[] => [
  [x - 0.07, 0.92],
  [x, 0.84],
  [x, 0.16],
  [x + 0.09, 0.06],
]
type Letter = { wide: number; strokes: Vec2[][] }
const letters: Record<string, Letter> = {
  a: {
    wide: 0.74,
    strokes: [
      [
        [0.08, 0.8],
        [0.26, 0.94],
        [0.42, 0.84],
        [0.42, 0.16],
        [0.52, 0.06],
      ],
      [
        [0.42, 0.56],
        [0.1, 0.42],
        [0.1, 0.14],
        [0.2, 0.06],
        [0.42, 0.22],
      ],
    ],
  },
  b: {
    wide: 0.74,
    strokes: [
      [
        [0.02, 1.42],
        [0.1, 1.34],
        [0.1, 0.16],
        [0.26, 0.04],
        [0.46, 0.18],
        [0.46, 0.8],
        [0.3, 0.94],
        [0.12, 0.78],
      ],
    ],
  },
  c: {
    wide: 0.64,
    strokes: [
      [
        [0.46, 0.84],
        [0.28, 0.95],
        [0.1, 0.8],
        [0.1, 0.18],
        [0.26, 0.04],
        [0.46, 0.16],
      ],
    ],
  },
  d: {
    wide: 0.74,
    strokes: [
      [
        [0.08, 1.36],
        [0.46, 0.86],
        [0.46, 0.18],
        [0.28, 0.04],
        [0.1, 0.18],
        [0.1, 0.78],
        [0.26, 0.94],
        [0.44, 0.8],
      ],
    ],
  },
  e: {
    wide: 0.66,
    strokes: [
      [
        [0.12, 0.44],
        [0.44, 0.66],
        [0.46, 0.8],
        [0.28, 0.95],
        [0.1, 0.8],
        [0.1, 0.18],
        [0.26, 0.04],
        [0.46, 0.16],
      ],
    ],
  },
  g: {
    wide: 0.74,
    strokes: [
      [
        [0.46, 0.84],
        [0.28, 0.95],
        [0.1, 0.8],
        [0.1, 0.32],
        [0.24, 0.18],
        [0.44, 0.32],
      ],
      [
        [0.46, 0.92],
        [0.46, -0.16],
        [0.28, -0.32],
        [0.06, -0.2],
      ],
    ],
  },
  h: {
    wide: 0.76,
    strokes: [
      [
        [0.02, 1.42],
        [0.1, 1.34],
        [0.1, 0.16],
        [0.19, 0.06],
      ],
      [
        [0.12, 0.8],
        [0.34, 0.95],
        [0.46, 0.84],
        [0.46, 0.14],
        [0.34, -0.14],
      ],
    ],
  },
  i: {
    wide: 0.42,
    strokes: [
      minim(0.1),
      [
        [0.05, 1.25],
        [0.17, 1.22],
      ],
    ],
  },
  m: {
    wide: 1.14,
    strokes: [
      minim(0.1),
      [
        [0.12, 0.8],
        [0.33, 0.95],
        [0.46, 0.84],
        [0.46, 0.16],
        [0.54, 0.06],
      ],
      [
        [0.48, 0.8],
        [0.69, 0.95],
        [0.82, 0.84],
        [0.82, 0.16],
        [0.92, 0.06],
      ],
    ],
  },
  n: {
    wide: 0.78,
    strokes: [
      minim(0.1),
      [
        [0.12, 0.8],
        [0.33, 0.95],
        [0.46, 0.84],
        [0.46, 0.16],
        [0.55, 0.06],
      ],
    ],
  },
  o: {
    wide: 0.72,
    strokes: [
      [
        [0.28, 0.95],
        [0.1, 0.8],
        [0.1, 0.18],
        [0.26, 0.04],
        [0.46, 0.18],
        [0.46, 0.8],
        [0.28, 0.95],
      ],
    ],
  },
  r: {
    wide: 0.54,
    strokes: [
      minim(0.1),
      [
        [0.12, 0.8],
        [0.32, 0.95],
        [0.43, 0.84],
      ],
    ],
  },
  s: {
    wide: 0.66,
    strokes: [
      [
        [0.46, 0.84],
        [0.28, 0.95],
        [0.1, 0.82],
        [0.1, 0.62],
        [0.46, 0.4],
        [0.46, 0.18],
        [0.26, 0.04],
        [0.06, 0.14],
      ],
    ],
  },
  t: {
    wide: 0.52,
    strokes: [
      [
        [0.12, 1.2],
        [0.1, 1.05],
        [0.1, 0.16],
        [0.24, 0.04],
        [0.36, 0.14],
      ],
      [
        [-0.04, 0.9],
        [0.34, 0.9],
      ],
    ],
  },
  w: {
    wide: 1.06,
    strokes: [
      [
        [0.0, 1.0],
        [0.1, 0.88],
        [0.1, 0.18],
        [0.26, 0.05],
        [0.44, 0.2],
      ],
      [
        [0.36, 1.0],
        [0.46, 0.88],
        [0.46, 0.18],
        [0.62, 0.05],
        [0.82, 0.2],
        [0.82, 0.8],
        [0.68, 0.96],
      ],
    ],
  },
  A: {
    wide: 1.12,
    strokes: [
      [
        [0.02, 1.1],
        [0.28, 1.3],
        [0.56, 1.2],
        [0.86, 1.3],
      ],
      [
        [0.44, 1.2],
        [0.16, 0.9],
        [0.16, 0.24],
        [0.0, 0.04],
      ],
      [
        [0.82, 1.24],
        [0.82, 0.16],
        [0.94, 0.05],
      ],
      [
        [0.18, 0.62],
        [0.8, 0.62],
      ],
      [
        [0.5, 1.1],
        [0.5, 0.18],
      ],
    ],
  },
  C: {
    wide: 1.12,
    strokes: [
      [
        [0.94, 1.1],
        [0.74, 1.3],
        [0.44, 1.24],
        [0.14, 0.98],
        [0.14, 0.34],
        [0.44, 0.05],
        [0.74, 0.05],
        [0.94, 0.24],
      ],
      [
        [0.52, 1.16],
        [0.52, 0.18],
      ],
    ],
  },
  R: {
    wide: 1.1,
    strokes: [
      [
        [0.04, 1.3],
        [0.16, 1.2],
        [0.16, 0.16],
        [0.02, 0.04],
      ],
      [
        [0.18, 1.14],
        [0.5, 1.32],
        [0.8, 1.16],
        [0.8, 0.86],
        [0.48, 0.66],
        [0.8, 0.34],
        [0.8, 0.16],
        [0.93, 0.05],
      ],
      [
        [0.46, 1.18],
        [0.46, 0.16],
      ],
    ],
  },
}
const gap = 0.5

/** Length of a text with small letters one unit high. */
export const blackletterWidth = (text: string) =>
  [...text].reduce((sum, c) => sum + (c === ' ' ? gap : letters[c].wide), 0) - 0.2
/** Text on a board facing +Z. X is its middle, `y` the foot of the letters and `size` the height of the small ones. */
export function blackletter(k: Kit, x: number, y: number, size: number, text: string, tint: string, z = 0.01) {
  let at = x - (blackletterWidth(text) * size) / 2
  for (const c of text) {
    if (c === ' ') {
      at += gap * size
      continue
    }
    const { wide, strokes } = letters[c]
    for (const line of strokes)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]]
        // A stroke along the slant keeps a hairline.
        const run: Vec2 = [b[0] - a[0], b[1] - a[1]]
        const long = Math.hypot(...run)
        const turn = (run[0] * n[1] - run[1] * n[0]) / long
        const least = 0.028
        const [p, q]: Vec2 =
          Math.abs(turn) > least ? n : [n[0] + (run[1] / long) * least, n[1] - (run[0] / long) * least]
        const at3 = (u: number, v: number): [number, number, number] => [at + u * size, y + v * size, z]
        const ring = [
          at3(a[0] - p, a[1] - q),
          at3(b[0] - p, b[1] - q),
          at3(b[0] + p, b[1] + q),
          at3(a[0] + p, a[1] + q),
        ]
        const order = run[0] * q - run[1] * p > 0 ? ring : ring.reverse()
        k.tri(order[0], order[1], order[2], tint)
        k.tri(order[0], order[2], order[3], tint)
      }
    at += wide * size
  }
}
