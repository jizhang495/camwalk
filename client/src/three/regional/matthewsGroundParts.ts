import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { stand } from './parkerFurniture'

// Benches, bollards, litter bins, lamps and play equipment of the lawn and the two
// courts of St Matthew's Gardens. Seen in photographs:
// - black bench, slide on a log tower, rocker and lamp of the northern court:
//   https://www.geograph.org.uk/photo/3154632 (8 June 2012)
// - swings and rocker of the southern court: https://www.geograph.org.uk/photo/8287746 (3 April 2026)
// - hopscotch and litter bin there: https://www.geograph.org.uk/photo/8286855 (3 April 2026)
// - cast bollards: https://www.geograph.org.uk/photo/8287946 (3 April 2026)
// Sizes are read against people, doors and brick courses in those views.
const black = 'enamel:#24272a',
  steel = 'metal:#9aa0a2',
  timber = 'matte:#6f5c49',
  weathered = 'matte:#8b8172'
const both = [-1, 1]

/** Cast iron bollard with two rings and a rounded head, a metre high. */
export function castBollard(k: Kit, at: Vec2) {
  stand(k, at, 0, () => {
    k.cyl(0, 0.1, 0, 0.1, 0.115, 0.28, black, 10)
    k.cyl(0, 0.52, 0, 0.066, 0.092, 0.62, black, 10)
    k.cyl(0, 0.8, 0, 0.09, 0.09, 0.045, black, 10)
    k.cyl(0, 0.87, 0, 0.072, 0.072, 0.1, black, 10)
    k.cyl(0, 0.93, 0, 0.094, 0.094, 0.035, black, 10)
    k.cyl(0, 0.975, 0, 0.045, 0.085, 0.06, black, 10)
  })
}

/** Black steel bench with round slats. It looks towards local +Z. */
export function slatBench(k: Kit, at: Vec2, yaw: number, wide = 1.8) {
  stand(k, at, yaw, () => {
    // Seat, then the back, which leans away.
    for (let i = 0; i < 6; i++)
      k.rod(-wide / 2, 0.44, 0.27 - i * 0.082, wide / 2, 0.44, 0.27 - i * 0.082, 0.022, black, 6)
    for (let i = 0; i < 5; i++) {
      const [y, z] = [0.53 + i * 0.078, -0.21 - i * 0.026]
      k.rod(-wide / 2, y, z, wide / 2, y, z, 0.022, black, 6)
    }
    for (const s of both) {
      const x = s * (wide / 2 - 0.16)
      k.rod(x, 0.42, 0.27, x, 0.42, -0.2, 0.024, black, 6)
      k.rod(x, 0.42, -0.2, x, 0.87, -0.33, 0.024, black, 6)
      k.rod(x, 0.42, 0.2, x, -0.05, 0.3, 0.026, black, 6)
      k.rod(x, 0.42, -0.14, x, -0.05, -0.3, 0.026, black, 6)
    }
  })
}

/** Park bench of oiled timber with arms. It looks towards local +Z. */
export function timberBench(k: Kit, at: Vec2, yaw: number, wide = 1.6) {
  const wood = 'matte:#8a5b3d'
  stand(k, at, yaw, () => {
    for (let i = 0; i < 4; i++) k.box(0, 0.44, 0.24 - i * 0.12, wide, 0.03, 0.095, wood)
    for (const y of [0.56, 0.86]) k.box(0, y, -0.25, wide - 0.1, 0.09, 0.035, wood)
    for (let i = 0; i < 9; i++) k.box((i / 8 - 0.5) * (wide - 0.24), 0.71, -0.25, 0.05, 0.22, 0.022, wood)
    for (const s of both) {
      const x = s * (wide / 2 - 0.04)
      k.box(x, 0.3, 0.25, 0.065, 0.7, 0.065, wood)
      k.box(x, 0.43, -0.25, 0.065, 0.96, 0.06, wood)
      k.box(x, 0.65, 0.01, 0.075, 0.035, 0.6, wood)
      k.box(x, 0.38, 0, 0.045, 0.07, 0.46, wood)
    }
  })
}

/** Litter bin of black staves which lean out at the top, round a steel liner. */
export function litterBin(k: Kit, at: Vec2) {
  stand(k, at, 0, () => {
    k.cyl(0, 0.4, 0, 0.24, 0.22, 0.8, '#1b1d1f', 12)
    k.cyl(0, 0.805, 0, 0.21, 0.21, 0.012, 'matte:#0e0f10', 12)
    for (let i = 0; i < 18; i++) {
      const a = (i * Math.PI) / 9,
        [c, s] = [Math.cos(a), Math.sin(a)]
      k.rod(c * 0.26, 0.02, s * 0.26, c * 0.27, 0.74, s * 0.27, 0.021, black, 4)
      k.rod(c * 0.27, 0.74, s * 0.27, c * 0.33, 0.88, s * 0.33, 0.021, black, 4)
    }
    for (const y of [0.12, 0.7]) k.cyl(0, y, 0, 0.292, 0.292, 0.04, black, 18)
  })
}

/** Lamp column with one flat head towards local +Z. */
export function courtLamp(k: Kit, at: Vec2, yaw: number, high = 5.4) {
  const grey = 'metal:#838a8c'
  stand(k, at, yaw, () => {
    k.cyl(0, 0.55, 0, 0.07, 0.075, 1.3, grey, 10)
    k.cyl(0, (high + 1.1) / 2, 0, 0.038, 0.05, high - 1.1, grey, 10)
    k.box(0, high + 0.03, 0.22, 0.2, 0.09, 0.62, '#6b7072')
    k.box(0, high - 0.02, 0.28, 0.15, 0.02, 0.44, '#e6e2d3')
  })
}

export const swing = { long: 4.6, spread: 1.05, high: 2.35 }
/** Two cradle seats under a round beam between two pairs of poles. The beam runs along local X. */
export function cradleSwings(k: Kit, at: Vec2, yaw: number) {
  const { long, spread, high } = swing
  stand(k, at, yaw, () => {
    k.rod(-long / 2 - 0.3, high, 0, long / 2 + 0.3, high, 0, 0.075, timber, 10)
    for (const s of both)
      for (const t of both) {
        const [x, z] = [s * (long / 2), t * spread]
        k.rod(x, -0.05, z, x, high + 0.12, t * 0.07, 0.068, timber, 9)
        // Steel shoes carry the poles over the safety surface.
        const u = 0.52 / high
        k.rod(x, -0.02, z, x, 0.52, z + (t * 0.07 - z) * u, 0.077, 'metal:#c4c8c8', 9)
      }
    for (const s of both) {
      const x = s * 1.02
      for (const t of both) {
        k.rod(x + t * 0.2, high - 0.06, 0, x + t * 0.17, 0.72, 0, 0.008, steel, 4)
        k.box(x + t * 0.17, 0.62, 0, 0.03, 0.22, 0.3, '#1f2123')
      }
      k.box(x, 0.5, 0, 0.36, 0.04, 0.3, '#1f2123')
      for (const z of [-0.16, 0.16]) k.box(x, 0.66, z, 0.36, 0.06, 0.035, 'enamel:#b5432c')
    }
  })
}

/** Rocker on a coil spring: a printed board on each side of the seat. */
export function springRocker(k: Kit, at: Vec2, yaw: number, tint: string) {
  stand(k, at, yaw, () => {
    let last: [number, number, number] | undefined
    for (let i = 0; i <= 20; i++) {
      const a = i * 1.25,
        p: [number, number, number] = [0.1 * Math.cos(a), 0.02 + i * 0.019, 0.1 * Math.sin(a)]
      if (last) k.rod(...last, ...p, 0.016, '#2a2c2e', 5)
      last = p
    }
    k.box(0, 0.44, 0, 0.24, 0.05, 0.5, '#2a2c2e')
    for (const s of both) {
      k.box(s * 0.15, 0.58, 0.02, 0.022, 0.3, 0.62, tint)
      k.cyl(s * 0.15, 0.78, 0.26, 0.15, 0.15, 0.022, tint, 12, 0, 0, Math.PI / 2)
      k.rod(s * 0.14, 0.74, 0.12, s * 0.33, 0.74, 0.12, 0.014, steel, 6)
    }
    k.box(0, 0.54, -0.08, 0.28, 0.04, 0.3, '#2a2c2e')
  })
}

/** Square tower of halved logs with a steel slide towards local +Z and steps behind. */
export const tower = { wide: 1.3, deck: 1.15, slide: 2.3, steps: 1.7 }
export function logSlide(k: Kit, at: Vec2, yaw: number) {
  const { wide, deck, slide, steps } = tower,
    half = wide / 2
  stand(k, at, yaw, () => {
    for (const s of both) {
      for (let i = 0; i < 8; i++) {
        const y = 0.09 + i * 0.145
        k.rod(s * half, y, -half - 0.12, s * half, y, half + 0.12, 0.078, weathered, 7)
        k.rod(-half - 0.12, y + 0.07, s * half, half + 0.12, y + 0.07, s * half, 0.078, weathered, 7)
      }
      // Panels above the deck on both sides.
      k.box(s * half, deck + 0.52, 0, 0.07, 0.78, wide, weathered)
      for (const t of both) k.box(s * half, deck + 0.44, t * half, 0.12, 1.06, 0.12, timber)
      // Cheeks of the slide.
      k.rod(s * 0.27, deck + 0.18, half, s * 0.27, 0.36, half + slide - 0.35, 0.03, steel, 6)
      k.rod(s * 0.27, 0.36, half + slide - 0.35, s * 0.27, 0.34, half + slide, 0.03, steel, 6)
      // Handrails beside the steps.
      k.rod(s * 0.42, deck + 0.95, -half, s * 0.42, 0.95, -half - steps, 0.045, timber, 6)
      k.box(s * 0.42, 0.45, -half - steps, 0.1, 1.05, 0.1, timber)
      k.rod(s * 0.42, deck - 0.05, -half, s * 0.42, 0.02, -half - steps, 0.05, timber, 6)
    }
    k.box(0, deck, 0, wide, 0.06, wide, weathered)
    const fall = Math.atan2(deck - 0.27, slide - 0.35)
    k.box(
      0,
      (deck + 0.27) / 2,
      half + (slide - 0.35) / 2,
      0.54,
      0.025,
      Math.hypot(deck - 0.27, slide - 0.35),
      steel,
      fall
    )
    k.box(0, 0.27, half + slide - 0.17, 0.54, 0.025, 0.36, steel)
    for (const s of both)
      k.rod(s * 0.24, 0.26, half + slide - 0.1, s * 0.24, -0.05, half + slide - 0.1, 0.022, '#a13a30', 6)
    for (let i = 1; i < 6; i++) k.box(0, (deck * i) / 6, -half - steps * (1 - i / 6), 0.8, 0.05, 0.2, weathered)
  })
}

// Strokes of the figures one to nine in a box one wide and two high.
const strokes = {
  t: [0, 1, 1, 1],
  m: [0, 0, 1, 0],
  b: [0, -1, 1, -1],
  a: [0, 0, 0, 1],
  c: [1, 0, 1, 1],
  d: [0, -1, 0, 0],
  e: [1, -1, 1, 0],
}
const figures = ['ce', 'tcmdb', 'tcmeb', 'acme', 'tameb', 'tamdeb', 'tce', 'tacmdeb', 'tacme']
/** Yellow court of hopscotch along local X, with its red figures. */
export function hopscotch(k: Kit, [left, top]: Vec2, yaw: number, cell = 0.62) {
  const flat = (paint: () => void) => terrain(k, () => k.at(left, 0, top, yaw, paint))
  flat(() => {
    let x = 0,
      n = 0
    for (const row of [1, 2, 1, 2, 1, 2]) {
      const middle = x + cell / 2
      k.box(middle, -0.004, 0, cell, 0.016, cell * row, 'marking:#d8c04c')
      for (let j = 0; j < row && n < figures.length; j++, n++) {
        const z = row === 1 ? 0 : (j - 0.5) * cell
        for (const key of figures[n]) {
          // The figures stand upright for somebody who hops along +X.
          const [p, q, r, s] = strokes[key as keyof typeof strokes].map((v) => v * 0.15)
          const [u, v] = [middle + (q + s) / 2, z + (p + r) / 2 - 0.075]
          k.box(u, 0.0055, v, Math.abs(s - q) + 0.035, 0.006, Math.abs(r - p) + 0.035, 'marking:#b2452f')
        }
      }
      x += cell
    }
  })
}
