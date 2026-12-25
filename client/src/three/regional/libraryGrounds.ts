import type { Vec2 } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { both, brick, course, flat, grille, shade, spread, stone, stoneDoor, weathered } from './universityLibraryParts'
import {
  bookStacks,
  depth,
  front,
  gravel,
  handrails,
  kiosk,
  lamps,
  libraryOrigin,
  libraryYaw,
  podium,
  podiumBenches,
  screens,
  screenTop,
} from './libraryPlan'
import { along, shrub } from './placeParts'

// The forecourt of the University Library: steps, flanking blocks, lamps, the
// "Ex Libris" book stacks, the kiosk and the walls that screen the cycle stands.
const mossy = 'portland:#9d9a86',
  iron = 'metal:#4a463f'

/** Paved podium and its seven steps, with a handrail over each end of the porch. */
function steps(k: Kit) {
  const { rise, head, foot, half, risers } = podium,
    wide = 2 * half,
    deep = (foot - head) / (risers - 1)
  // The slab stops at the porch, whose own floor lies behind the screen.
  k.box(0, rise / 2 - 0.1, (head + depth.porch) / 2, wide, rise + 0.2, head - depth.porch, 'portland:#bab2a2')
  for (const s of both)
    k.box(
      (s * (half + front.porch)) / 2,
      rise / 2 - 0.1,
      (depth.porch + depth.recess) / 2,
      half - front.porch,
      rise + 0.2,
      depth.porch - depth.recess,
      'portland:#bab2a2'
    )
  for (let i = 1; i < risers; i++) {
    const top = (rise * (risers - i)) / risers
    k.box(0, top / 2 - 0.1, head + (i - 0.5) * deep, wide, top + 0.2, deep, i % 2 ? mossy : 'portland:#aba491')
    k.box(0, top - 0.025, head + i * deep + 0.006, wide, 0.05, 0.03, 'portland:#c2baa8')
  }
  k.box(0, rise - 0.025, head + 0.006, wide, 0.05, 0.03, 'portland:#c2baa8')
  for (const x of handrails) {
    const at = (z: number) => (z < head ? rise : z > foot ? 0 : rise * (1 - (z - head) / (foot - head)))
    for (const h of [0.5, 0.95]) k.rod(x, rise + h, head - 0.1, x, h, foot + 0.05, 0.026, iron, 6)
    k.rod(x, rise + 0.95, head - 0.45, x, rise + 0.95, head - 0.1, 0.026, iron, 6)
    k.rod(x, rise + 0.95, head - 0.45, x, rise + 0.75, head - 0.45, 0.026, iron, 6)
    for (const z of [head - 0.1, (head + foot) / 2, foot + 0.05])
      k.rod(x, at(z), z, x, at(z) + 0.96, z, 0.026, iron, 6)
  }
}

/** Solid block of brick at each side of the forecourt, on a stepped stone foot. */
function flank(k: Kit, s: number, floor: number) {
  const inner = podium.half,
    outer = 18.6,
    top = 2.72,
    long = 13
  const w = outer - inner
  k.at((s * (inner + outer)) / 2, 0, long / 2, 0, () => {
    k.box(0, 1.2, 0, w, 2.9, long, brick)
    k.box(0, top - 0.02, 0, w + 0.1, 0.1, long + 0.1, weathered)
    k.box(0, top + 0.06, 0, w - 0.1, 0.08, long - 0.1, 'portland:#918d84')
    // East front: a stone seat below a stone dado, as on 8 May 2015. Its banner is left out.
    k.at(0, 0, long / 2, 0, () => {
      k.box(0, 0.18, 0.45, w + 0.24, 0.7, 0.9, stone)
      k.box(0, 0.58, 0.5, w + 0.3, 0.12, 1, weathered)
      k.box(0, 0.98, 0.14, w + 0.12, 0.72, 0.28, stone)
      k.box(0, 1.4, 0.13, w + 0.18, 0.14, 0.32, weathered)
    })
    // Outer side: louvres and a door in a stone frame.
    k.at((s * w) / 2, 0, 0, (s * Math.PI) / 2, () => {
      course(k, long, [-0.1, 0.8], [0.03, 0.14], stone, [[0.2, 0.95]])
      for (const x of [-3.6, 3.2]) {
        flat(k, [x - 0.8, x + 0.8], [1.15, 2], 0.012, '#4d565d')
        for (let i = 0; i < 9; i++) k.box(x, 1.2 + i * 0.092, 0.035, 1.6, 0.03, 0.06, grille, 0.5)
        k.box(x, 1.1, 0.05, 1.8, 0.1, 0.16, stone)
      }
      stoneDoor(k, 0.2, 0.02, 0.95, 2.05)
    })
    // Inner side, reached from the podium.
    k.at((-s * w) / 2, 0, 0, (-s * Math.PI) / 2, () => {
      stoneDoor(k, s * 1.2, floor, 0.9, 1.5, '#4a2f25')
      panel(k, -s * 2.8, floor + 0.35, 0.008, 0.5, 0.32, shade)
    })
  })
}

/** Lantern on an octagonal stone post. */
export function lamp(k: Kit, [x, z]: Vec2) {
  const verdigris = 'enamel:#66756f'
  k.at(x, 0, z, Math.PI / 8, () => {
    k.cyl(0, 0.12, 0, 0.2, 0.22, 0.34, 'portland:#d6d6d0', 8)
    k.cyl(0, 1.45, 0, 0.125, 0.155, 2.5, 'portland:#e4e6e2', 8)
    k.cyl(0, 3, 0, 0.115, 0.125, 0.62, verdigris, 8)
    k.cyl(0, 3.39, 0, 0.21, 0.12, 0.18, verdigris, 8)
    k.cyl(0, 3.75, 0, 0.235, 0.185, 0.54, 'glass:#cfd6d2', 8)
    k.cyl(0, 3.72, 0, 0.05, 0.05, 0.3, '!#f1e3bd', 6)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        [c, s] = [Math.cos(a), Math.sin(a)]
      k.rod(0.19 * s, 3.48, 0.19 * c, 0.24 * s, 4.02, 0.24 * c, 0.014, verdigris, 3)
    }
    k.cyl(0, 4.05, 0, 0.27, 0.265, 0.07, verdigris, 8)
    k.cyl(0, 4.15, 0, 0.05, 0.27, 0.15, verdigris, 8)
  })
}

/** The letters E and X on a spine, as on the southern stack on 7 October 2014. */
function exLibris(k: Kit, h: number) {
  const ink = 'metal:#2c211a',
    y = h / 2,
    tall = 0.04
  k.box(-0.055, y, 0.1395, 0.007, tall, 0.003, ink)
  for (const s of [-1, 0, 1]) k.box(-0.042, y + s * (tall / 2 - 0.003), 0.1395, 0.022, 0.006, 0.003, ink)
  for (const s of both) k.box(0.045, y, 0.1395, 0.007, tall * 1.16, 0.003, ink, 0, 0, s * 0.62)
}

/** One stack of seventeen bronze books. Neighbours share a board, except where the stack is twisted. */
function books(k: Kit, [x, z]: Vec2, twisted: boolean, seed: number) {
  const tints = ['metal:#8f6c48', 'metal:#7d5d42', 'metal:#9c7650', 'metal:#6e5240', 'metal:#86623f'],
    pages = 'metal:#a58460'
  k.at(x, 0, z, libraryYaw, () => {
    let y = 0
    for (let i = 0; i < 17; i++) {
      const n = (i * 7 + seed * 5) % 11,
        h = 0.058 + n * 0.0048,
        tint = tints[(i * 3 + seed) % 5],
        w = 0.35 + (n % 4) * 0.012
      const lettered = seed === 8
      const turn = i === 15 && lettered ? -Math.PI / 2 : twisted ? (((i * 5 + seed * 3) % 7) - 3) * 0.13 : 0,
        shift = twisted ? (((i * 3 + seed) % 5) - 2) * 0.012 : 0
      k.at(shift, y, -shift / 2, turn + (n % 3 || lettered ? 0 : Math.PI), () => {
        k.box(0, h - 0.008, 0, w, 0.016, 0.27, tint)
        k.box(0, h / 2, 0.128, w, h - 0.004, 0.022, tint)
        if (!twisted) return
        if (i === 15 && lettered) exLibris(k, h)
        k.box(0, 0.008, 0, w, 0.014, 0.27, tint)
        k.box(0, h / 2, 0, w - 0.05, h - 0.02, 0.235, pages)
      })
      y += h
    }
    if (!twisted) k.box(0, y / 2, 0, 0.31, y - 0.02, 0.22, pages)
  })
}

/** Cast-iron telephone kiosk of the 1935 pattern, now a book drop. */
function redKiosk(k: Kit, [x, z]: Vec2) {
  const red = 'enamel:#b3221f',
    w = 0.9
  k.at(x, 0, z, libraryYaw, () => {
    k.box(0, 0.05, 0, w + 0.04, 0.16, w + 0.04, 'enamel:#3a2422')
    k.box(0, 1.2, 0, 0.74, 2, 0.74, 'glass:#5f6a6c')
    for (const a of both)
      for (const b of both) k.box((a * (w - 0.1)) / 2, 1.15, (b * (w - 0.1)) / 2, 0.1, 2.1, 0.1, red)
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        k.box(0, 0.33, 0.4, w - 0.18, 0.44, 0.05, red)
        k.box(0, 2.04, 0.4, w - 0.18, 0.1, 0.05, red)
        for (const s of both) {
          k.box(s * 0.34, 1.27, 0.4, 0.05, 1.45, 0.05, red)
          k.box(s * 0.21, 1.27, 0.4, 0.02, 1.45, 0.03, red)
        }
        for (let j = 1; j < 8; j++) k.box(0, 0.55 + j * 0.18, 0.4, 0.68, 0.02, 0.03, red)
        k.box(0, 2.18, 0.42, w - 0.12, 0.18, 0.06, red)
        k.box(0, 2.18, 0.454, 0.64, 0.12, 0.01, '#efe9d6')
        k.box(0, 2.31, 0.42, w + 0.04, 0.06, 0.1, red)
      })
    k.box(0, 2.24, 0, w - 0.06, 0.22, w - 0.06, red)
    k.cyl(0, 2.42, 0, 0.36, 0.63, 0.16, red, 4, 0, Math.PI / 4)
    k.ball(0, 2.44, 0, 0.36, 0.13, 0.36, red)
  })
}

function bench(k: Kit) {
  const oak = 'timber:#6d5844'
  for (const z of [-0.18, -0.06, 0.06, 0.18]) k.box(0, 0.44, z, 1.6, 0.04, 0.1, oak)
  for (const y of [0.6, 0.74, 0.88]) k.box(0, y, -0.27 - (y - 0.6) * 0.15, 1.6, 0.09, 0.03, oak)
  for (const s of both) {
    k.box(s * 0.72, 0.21, 0.18, 0.07, 0.42, 0.07, oak)
    k.box(s * 0.72, 0.46, -0.26, 0.07, 0.92, 0.07, oak)
    k.box(s * 0.72, 0.62, -0.03, 0.08, 0.05, 0.5, oak)
    k.box(s * 0.72, 0.52, 0.18, 0.07, 0.2, 0.07, oak)
  }
}

/** Podium, steps, flanking blocks and benches. */
export function forecourt(k: Kit) {
  const floor = podium.rise
  k.at(libraryOrigin[0], 0, libraryOrigin[1], libraryYaw, () => {
    steps(k)
    for (const s of both) flank(k, s, floor)
    for (const [u, v, yaw] of podiumBenches) k.at(u, floor, v, Math.PI / 2 + yaw, () => bench(k))
  })
}

/** Street furniture that follows the ground instead of the building. */
export function furniture(k: Kit) {
  terrain(k, () => {
    // Bound gravel between the two lawns, from the steps to the drive.
    k.convexGround(gravel, -0.004, 'aggregate:#a28d6d')
    for (const place of lamps) lamp(k, place)
    // Lights in the ground beside the twisted stacks.
    for (const { place, twisted } of bookStacks)
      if (twisted)
        for (const s of both)
          k.cyl(place[0] - 0.45, 0.004, place[1] + s * 0.5, 0.09, 0.09, 0.016, 'metal:#8b8e8c', 12)
    bookStacks.forEach(({ place, twisted }, i) => books(k, place, twisted, i))
    redKiosk(k, kiosk)
  })
  for (const line of screens) {
    along(k, line, 3, (size) => {
      k.box(0, 0.3, 0, size, 0.86, 0.32, 'portland:#cabfab')
      k.box(0, 0.94, 0, size, 0.46, 0.42, 'portland:#8b8881')
      k.box(0, screenTop - 0.05, 0, size, 0.1, 0.5, 'portland:#7d7b76')
    })
    for (const [x, z] of [line[0], line[line.length - 1]])
      terrain(k, () =>
        k.at(x, 0, z, yawOf(line[0], line[1]), () => {
          k.box(0, 0.65, 0, 0.62, 1.5, 0.56, 'portland:#a8a294')
          k.box(0, 1.41, 0, 0.7, 0.1, 0.64, 'portland:#7d7b76')
        })
      )
    // Clipped shrubs on the lawn side.
    const [[x, z], [u, v]] = line
    spread(0.08, 0.92, 9).forEach((t, i) => {
      if (i % 4 !== 3)
        shrub(
          k,
          x + (u - x) * t + 1.3,
          z + (v - z) * t,
          0.95 + ((i * 5) % 4) * 0.12,
          i % 3 ? '#47663a' : '#5b7440'
        )
    })
  }
}
