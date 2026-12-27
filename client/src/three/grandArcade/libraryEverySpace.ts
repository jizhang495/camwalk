import type { Kit } from '../kit'
import type { LibraryFit } from './libraryFit'
import { everySpacePlan } from './libraryRooms'

export { libraryEverySpace } from './libraryRooms'

const { west, drapes, tea, trolley, booths, studio, monitor, speaker } = everySpacePlan

type Point = [number, number, number]
const charcoal = '#1b1f28'
const metal = 'metal:#bec4c7'
const maple = '#e4c28f'
const teal = '#176276'
const sides = [-1, 1]

// Deep pleats drawn as one folded sheet. The hem opens out and the
// highlight moves with the folds. Both faces are visible between bays.
function curtain(k: Kit, f: LibraryFit) {
  const count = 4 * Math.round(f.width / 0.16)
  const point = (i: number, high: boolean): Point => {
    const wave = Math.cos((i * Math.PI) / 2)
    const x = f.width * (i / count - 0.5)
    return [
      x,
      high ? 2.56 + 0.014 * wave : 0.067 + 0.019 * wave,
      wave * (high ? 0.044 : 0.066) + 0.013 * Math.sin(4.5 * x),
    ]
  }
  const cloth = '#344f8b'
  for (let i = 0; i < count; i++) {
    const a = point(i, false),
      b = point(i + 1, false)
    const c = point(i + 1, true),
      d = point(i, true)
    const l = 0.72 + 0.46 * Math.cos((i * Math.PI) / 2)
    const r = 0.72 + 0.46 * Math.cos(((i + 1) * Math.PI) / 2)
    k.tri(a, b, c, cloth, undefined, [l, r, 0.84 * r])
    k.tri(a, c, d, cloth, undefined, [l, 0.84 * r, 0.84 * l])
    k.tri(b, a, d, cloth, undefined, [1.44 - r, 1.44 - l, 1.26 - l])
    k.tri(b, d, c, cloth, undefined, [1.44 - r, 1.26 - l, 1.26 - r])
    if (i % 8 === 0) {
      // Each hook meets the track at the inflection between folds.
      const x = c[0]
      const p: Point = [x, 2.667, 0]
      const q: Point = [x - 0.014, 2.535, c[2]]
      const t: Point = [x + 0.014, 2.535, c[2]]
      k.tri(p, q, t, metal)
      k.tri(p, t, q, metal)
    }
  }
}

function tracks(k: Kit) {
  // The front track is left open for the talk.
  for (const x of [112, 116.2]) k.box(x, 2.675, -120.42, 0.039, 0.04, 3.58, charcoal)
  k.box(119.43, 2.675, -115.19, 0.039, 0.04, 1.62, charcoal)
  k.box(125.99, 2.675, -120.42, 0.039, 0.04, 2.82, charcoal)
  for (const sign of sides) {
    k.box(120.905, 2.675, -120.42 + sign * 1.79, 9.41, 0.04, 0.039, charcoal)
    for (let j = 0; j < 4; j++) {
      const a = ((j + 0.5) * Math.PI) / 8
      k.box(
        125.61 + 0.373 * Math.cos(a),
        2.675,
        -120.42 + sign * (1.41 + 0.373 * Math.sin(a)),
        0.155,
        0.04,
        0.039,
        charcoal,
        0,
        sign * (Math.PI / 2 - a)
      )
    }
  }
  for (const f of drapes) {
    for (const end of sides) {
      const d = end * (f.width / 2 - 0.34)
      k.box(f.x + d * Math.cos(f.yaw), 2.73, -f.s - d * Math.sin(f.yaw), 0.025, 0.08, 0.025, charcoal)
    }
  }
}

function booth(k: Kit, lining: string) {
  k.box(0, 0.039, -0.08, 1.57, 0.064, 0.79, charcoal)
  k.box(0, 0.9, -0.53, 1.85, 1.6, 0.16, maple)
  k.box(0, 0.23, -0.08, 1.72, 0.36, 0.93, '#967856')
  k.box(0, 1.09, -0.417, 1.69, 1.18, 0.09, lining, -0.05)
  for (const end of sides) {
    k.box(end * 0.88, 0.9, 0, 0.09, 1.6, 1.21, maple)
    k.box(end * 0.817, 1.06, 0.04, 0.052, 1.22, 1.04, lining)
    k.box(end * 0.39, 0.46, 0.021, 0.769, 0.138, 0.731, lining)
    k.box(end * 0.39, 0.79, -0.262, 0.769, 0.546, 0.125, lining, -0.15)
  }
}

function teaPoint(k: Kit) {
  k.box(0, 0.039, 0, 2.18, 0.064, 0.64, charcoal)
  k.box(0, 1.085, -0.377, 2.29, 2, 0.085, teal)
  k.box(0, 0.47, 0, 2.27, 0.84, 0.74, maple)
  k.box(0, 0.917, 0, 2.31, 0.055, 0.81, '#f0eeeb')
  for (const x of [-0.57, 0, 0.57]) k.box(x, 0.47, 0.371, 0.013, 0.835, 0.012, '#886750')
  for (const end of sides) {
    k.box(end * 1.125, 1.5, -0.145, 0.049, 1.09, 0.5, maple)
    k.box(end * 0.069, 0.795, 0.384, 0.09, 0.023, 0.04, metal)
  }
  for (const y of [1.545, 2.04]) {
    k.box(0, y, -0.16, 2.3, 0.047, 0.42, maple)
    k.box(0, y - 0.032, 0.007, 2.12, 0.014, 0.027, '!#ffeda8')
  }
  // Hot water urn, drip tray and cups for the winter warm hub.
  k.cyl(-0.79, 1.18, -0.01, 0.148, 0.148, 0.405, metal, 12)
  for (const y of [0.978, 1.394]) k.cyl(-0.79, y, -0.01, 0.154, 0.154, 0.047, charcoal, 12)
  k.box(-0.79, 1.11, 0.174, 0.045, 0.049, 0.123, charcoal)
  k.box(-0.79, 0.955, 0.255, 0.18, 0.02, 0.16, charcoal)
  for (let i = 0; i < 4; i++) {
    const x = 0.079 + 0.21 * i
    k.box(x, 1.662, -0.088, 0.159, 0.187, 0.16, i % 2 ? '#c97645' : '#ffdc85')
    k.box(x, 1.662, -0.006, 0.096, 0.071, 0.009, '#fff7ed')
    k.cyl(x, 1.012, 0.127, 0.046, 0.046, 0.133, '#fff7ed', 8)
  }
}

function cart(k: Kit) {
  for (const end of sides) {
    k.box(end * 0.436, 0.969, 0, 0.025, 0.024, 0.55, metal)
    for (const side of sides) {
      k.box(end * 0.436, 0.525, side * 0.26, 0.026, 0.902, 0.026, metal)
      k.box(end * 0.436, 0.061, side * 0.26, 0.049, 0.104, 0.088, charcoal)
    }
  }
  for (const y of [0.141, 0.479, 0.818]) k.box(0, y, 0, 0.89, 0.047, 0.54, metal)
  k.box(-0.182, 0.536, 0, 0.31, 0.073, 0.22, '#f5f4eb', 0, 0.13)
  k.box(0.181, 0.864, 0.083, 0.29, 0.045, 0.2, '#e7af65', 0, -0.12)
}

function tripod(k: Kit, top: number) {
  k.box(0, (top + 0.13) / 2, 0, 0.034, top - 0.13, 0.034, charcoal)
  for (let i = 0; i < 3; i++)
    k.at(0, 0, 0, (2 * i * Math.PI) / 3, () => k.box(0, 0.22, 0.167, 0.029, 0.53, 0.03, charcoal, -0.67))
}

function pa(k: Kit) {
  tripod(k, 1.31)
  k.box(0, 1.512, 0, 0.368, 0.618, 0.281, charcoal)
  k.cyl(0, 1.413, 0.15, 0.15, 0.15, 0.026, '#353640', 12, Math.PI / 2)
  k.cyl(0, 1.413, 0.165, 0.069, 0.069, 0.01, charcoal, 12, Math.PI / 2)
  k.box(0, 1.691, 0.145, 0.29, 0.139, 0.012, '#0b0c10')
}

function greenScreen(k: Kit) {
  k.box(0, 1.189, -0.679, 3.58, 2.146, 0.031, '#37ad68')
  for (const y of [0.105, 2.266]) k.box(0, y, -0.68, 3.65, 0.044, 0.062, charcoal)
  for (const side of sides) {
    k.box(side * 1.79, 1.15, -0.725, 0.036, 2.267, 0.055, charcoal)
    k.box(side * 1.79, 0.036, -0.53, 0.36, 0.053, 0.536, charcoal)
    k.at(side * 1.822, 0, 0.31, -side * 0.77, () => {
      tripod(k, 1.6)
      k.box(0, 1.77, 0, 0.496, 0.58, 0.173, charcoal, 0.18)
      k.box(0, 1.75, 0.09, 0.46, 0.541, 0.012, '!#fff6de', 0.18)
    })
  }
}

function display(k: Kit) {
  k.box(0, 0.969, 0, 0.471, 0.028, 0.345, charcoal)
  k.box(0, 0.146, 0, 1.11, 0.077, 0.07, charcoal)
  for (const end of sides) {
    k.box(end * 0.18, 0.747, 0, 0.041, 1.143, 0.046, charcoal)
    k.box(end * 0.551, 0.129, 0, 0.061, 0.067, 0.709, charcoal)
    for (const side of sides) k.box(end * 0.551, 0.055, side * 0.294, 0.057, 0.091, 0.092, charcoal)
  }
  k.box(0, 1.455, 0.043, 1.624, 0.93, 0.068, charcoal)
  // Original landscape slide with a low sun and layered river banks.
  k.box(0, 1.455, 0.079, 1.575, 0.883, 0.009, '!#8accdc')
  const sun = (i: number): Point => [
    0.405 + 0.162 * Math.cos((i * Math.PI) / 8),
    1.651 + 0.162 * Math.sin((i * Math.PI) / 8),
    0.09,
  ]
  for (let i = 1; i < 15; i++) k.tri(sun(0), sun(i), sun(i + 1), '!#ffe796')
  k.tri([-0.78, 1.704, 0.1], [-0.78, 1.17, 0.1], [0.67, 1.17, 0.1], '!#4779a2')
  k.tri([-0.78, 1.032, 0.11], [0.78, 1.032, 0.11], [0.78, 1.514, 0.11], '!#137978')
  k.tri([-0.78, 1.032, 0.12], [0.57, 1.032, 0.12], [-0.78, 1.286, 0.12], '!#24396b')
}

// One layer of warm vinyl with falloff at the skirtings and a lighter
// band down the centre of the room under the fluorescent strips.
function vinyl(k: Kit) {
  const tone = '#f3ead6'
  const rows = [114.01, 115.2, 117.4, 120.4, 121.9, 122.74]
  const shade = [0.54, 0.93, 1.1, 0.99, 0.86, 0.47]
  for (let i = 1; i < rows.length; i++) {
    const a: Point = [105.86, 0.009, -rows[i - 1]]
    const b: Point = [126.49, 0.009, -rows[i - 1]]
    const c: Point = [126.49, 0.009, -rows[i]]
    const d: Point = [105.86, 0.009, -rows[i]]
    const l = shade[i - 1],
      h = shade[i]
    k.tri(a, b, c, tone, undefined, [l, l, h])
    k.tri(a, c, d, tone, undefined, [l, h, h])
  }
  k.box(105.87, 0.006, -118.375, 0.074, 0.011, 8.73, metal)
}

export function everySpace(k: Kit) {
  vinyl(k)
  k.at(106.45, 0, -117.3, west, () => {
    for (const x of sides) k.box(x * 0.83, 2.671, 0, 0.019, 0.188, 0.019, metal)
    k.box(0, 2.396, 0, 2.21, 0.4, 0.059, teal)
    k.sign(0, 2.396, 0.036, 1.97, 0.354, 'EverySpace', 'transparent', '#ffffff', 0, {
      font: 'Arial,sans-serif',
      weight: 600,
    })
  })
  const place = (f: LibraryFit, draw: (k: Kit, f: LibraryFit) => void) =>
    k.at(f.x, 0, -f.s, f.yaw, () => draw(k, f))
  tracks(k)
  for (const f of drapes) place(f, curtain)
  for (const f of booths) place(f, () => booth(k, f === booths[0] ? teal : '#695580'))
  place(tea, teaPoint)
  place(trolley, cart)
  place(studio, greenScreen)
  place(monitor, display)
  place(speaker, pa)
}
