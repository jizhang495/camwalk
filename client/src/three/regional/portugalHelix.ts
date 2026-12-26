import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flatDormer, sides } from './bridgeLaneParts'
import { plate } from './magdaleneRiver'
import { fronts, gault, gaultArch, gutter, sectionRoof, type Quad, type Sash } from './portugalDoors'
import { along } from './wallFrame'

// 19 and 20 Portugal Place, two narrow houses of the later C19 with grey-white
// render, dark blue-grey frames and one mansard roof over both. The section of
// the roof follows the 2022 lidar surface and the east gable in the photograph
// of 29 March 2008: https://www.geograph.org.uk/photo/743014
export const render = 'plaster:#e2e5e4',
  frame = 'enamel:#4a515c',
  eaves = 9.15,
  soot = 'stock:#cbbfa6'
/** Share of the depth and height of every fold of the roof. */
export const section: Vec2[] = [
  [0, eaves],
  [0.105, 10.55],
  [0.49, 11.85],
  [0.88, 10.5],
  [1, 9],
]
const tints = ['slate:#7f858c', 'slate:#8f959b', 'slate:#8f959b', 'slate:#7f858c']

/** Sash with a wide dark surround flush with the render. */
export function framed(k: Kit, { x, sill, w, h }: Sash) {
  const y = sill + h / 2
  for (const s of sides) k.box(x + s * (w / 2 + 0.05), y, 0.015, 0.1, h + 0.2, 0.05, frame)
  k.box(x, sill + h + 0.05, 0.016, w, 0.1, 0.05, frame)
  k.box(x, sill - 0.05, 0.05, w + 0.3, 0.1, 0.13, frame)
}

/** Everything but the lane front: roof, dormers and the garden side. */
export function shell(k: Kit, quad: Quad, base: number) {
  const [fl, fr, rr, rl] = quad
  sectionRoof(k, quad, section, tints)
  along(k, fl, fr, (w) => {
    gutter(k, 0, w, eaves + 0.02)
    flatDormer(k, w / 2, 9.35, -0.12, 1.3, 1.15, 1.7, 'metal:#8d969d', 1)
  })
  along(k, rr, rl, (w) => {
    fronts(
      k,
      base,
      9,
      [{ l: 0, r: w, tint: gault, head: gaultArch }],
      [1.35, 4.1, 6.7].flatMap((sill) => [
        { x: w * 0.27, sill, w: 0.85, h: 1.45, lights: 2 as const },
        { x: w * 0.74, sill, w: 0.85, h: 1.45, lights: 2 as const },
      ])
    )
    gutter(k, 0, w, 9.02)
    flatDormer(k, w / 2, 9.25, -0.12, 1.3, 1.15, 1.7, 'metal:#8d969d', 1)
  })
}

/** Two gilded strands with their rungs, hung clear of the wall. The height runs from Y upwards. */
export function goldHelix(k: Kit, x: number, y: number, z: number, h = 1.25, r = 0.2) {
  const gold = 'metal:#d9a92b',
    n = 26,
    turns = 1.6
  const at = (i: number, phase: number): [number, number, number] => {
    const a = phase + (i / n) * turns * Math.PI * 2
    return [x + r * Math.cos(a), y + (h * i) / n, z + r * Math.sin(a)]
  }
  for (const phase of [0, 2.4])
    for (let i = 0; i < n; i++) {
      const [a, b] = [at(i, phase), at(i + 1, phase)]
      k.rod(...a, ...b, 0.026, gold, 6)
    }
  for (let i = 1; i < n; i += 2.5) k.rod(...at(i, 0), ...at(i, 2.4), 0.014, gold, 4)
  // Bracket to the wall at both ends.
  for (const u of [y + 0.12, y + h - 0.12]) k.rod(x, u, 0, x, u, z, 0.012, '#26282a', 4)
}

/** East gable of No. 20 over the roofs of the Maypole, with its broad stack. */
export function eastGable(k: Kit, rear: Vec2, front: Vec2, base: number) {
  along(k, rear, front, (w) => {
    const top = section.map(([t, h]): Vec2 => [(1 - t) * w, h])
    plate(k, [[0, base], [w, base], ...top], [], soot)
    const m = w * 0.5
    k.box(m, 11.1, -0.36, 3.1, 4.8, 0.72, soot)
    k.box(m, 13.35, -0.36, 3.24, 0.22, 0.86, 'stock:#9d9483')
    k.box(m, 13.53, -0.36, 3.16, 0.14, 0.78, 'stone:#6f675c')
    // Yellow breast that runs up the wall on the garden side.
    k.box(m - 1.15, (base + 13.4) / 2, 0.08, 0.85, 13.4 - base, 0.18, 'stock:#e6d8b0')
    for (let i = 0; i < 8; i++)
      k.cyl(
        m - 1.35 + i * 0.385,
        13.85,
        -0.36,
        0.1,
        0.125,
        i < 2 ? 0.75 : 0.5,
        i < 2 ? '#8b3a2d' : '#c08d6a',
        8
      )
    // Small window of the attic beside the stack.
    framed(k, { x: w - 1.9, sill: 7.2, w: 0.75, h: 0.95 })
    k.box(w - 1.9, 7.67, 0.012, 0.75, 0.95, 0.024, 'glass:#39434d')
    k.box(w - 1.9, 7.67, 0.03, 0.72, 0.05, 0.02, '#e9e7e0')
  })
}
