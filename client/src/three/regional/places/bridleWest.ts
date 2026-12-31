import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { along, gravelUV, hedge, pave, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { saltHill, saltStore } from '../saltHill'
import {
  at,
  box,
  court,
  drive,
  nearPole,
  pole,
  postLines,
  rail,
  returnHedge,
  wire,
  yaw,
} from './plans/bridleWest'

// The Modern House, Salt Hill. The measured hips of the open carport
// are clear both from the entrance and from above the paddock.
// https://www.onthemarket.com/details/19367904/
const oak = 'weatheredOak:#574337'
const board = 'weatheredOak:#655341'
const brick = 'brick:#824936:#b9896e:0.54'
const gravel = 'looseGravel:#af9b7f'

function carport(k: Kit) {
  const [x, z] = at(36.675, -1.969)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      const w = 3.124,
        d = 2.938,
        e = 2.417
      const a: P3 = [-w, e, -d],
        b: P3 = [-w, e, d],
        c: P3 = [w, e, d],
        f: P3 = [w, e, -d]
      const r: P3 = [d - w, 3.19, 0],
        s: P3 = [w - d, 3.19, 0]
      for (const [p, q, u] of [
        [a, b, r],
        [r, b, c],
        [r, c, s],
        [s, c, f],
        [a, r, s],
        [a, s, f],
      ]) {
        const uv = (v: P3): Vec2 => [v[0] / 1.238, v[2] / 1.238]
        k.tri(p, q, u, 'mossyClay:#654838', [uv(p), uv(q), uv(u)])
      }
      for (const [p, q] of [
        [a, r],
        [b, r],
        [r, s],
        [c, s],
        [f, s],
      ])
        k.rod(...p, ...q, 0.061, '#6b4b38', 6)
      k.box(0, e - 0.137, 0, 2 * w - 0.028, 0.086, 2 * d - 0.017, oak)
      for (const sign of [-1, 1]) {
        k.box(w * sign, e - 0.094, 0, 0.083, 0.216, d * 2 + 0.118, oak)
        k.box(0, e - 0.094, d * sign, 2 * w, 0.216, 0.109, oak)
        k.box(0, e - 0.227, 2.461 * sign, 5.431, 0.221, 0.173, board)
        k.box(2.486 * sign, e - 0.216, 0, 0.166, 0.229, 4.952, board)
      }
      const finish = 'stone:#a08469'
      for (const off of postLines) {
        const z = off + 1.969
        k.box(-2.605, 0.97, z, 0.537, 2.436, 0.586, brick)
        k.box(-2.605, 2.093, z, 0.551, 0.072, 0.602, finish)
      }
      k.box(2.605, 1.004, -0.035, 0.262, 2.472, 5.168, brick)
      for (let j = 0; j < 7; j++) k.box(-0.008, e - 0.211, (j - 3) * 0.731, 4.969, 0.122, 0.069, oak)
      // A narrow ladder is stored flat against the back wall.
      for (const y of [0.192, 0.513]) k.box(2.37, y, -0.633, 0.064, 0.046, 3.111, 'metal:#77776a')
      for (let i = 0; i < 10; i++) k.box(2.37, 0.355, -1.996 + i * 0.311, 0.046, 0.329, 0.031, 'metal:#757369')
      k.cyl(2.709, 1.027, 2.749, 0.071, 0.071, 2.521, 'metal:#453f38', 6)
    })
  )
}

function pastureEdges(k: Kit) {
  // Field side posts with a fine sheep net. Three taut courses read
  // clearly at walking distance without giving the fence solid panels.
  along(k, wire, 2.691, (span, i, last) => {
    for (const sign of last ? [-1, 1] : [-1]) {
      const h = 1.102 + 0.047 * Math.sin(i * 2.32)
      k.cyl((sign * span) / 2, h / 2 - 0.121, 0, 0.048, 0.059, h + 0.251, 'weatheredOak:#85755b', 6)
    }
    for (const y of [0.133, 0.603, 1.055]) k.box(0, y, -0.051, span, 0.014, 0.014, 'metal:#645e53')
    for (let j = 1; j < 6; j++) k.box((j / 6 - 0.5) * span, 0.593, -0.051, 0.009, 0.93, 0.009, 'metal:#736e62')
  })
  along(k, rail, 2.116, (span, i, last) => {
    for (const sign of last ? [-1, 1] : [-1]) {
      const h = 1.291 + 0.048 * Math.sin(i * 2.46)
      k.box((sign * span) / 2, h / 2 - 0.116, 0, 0.126, h + 0.246, 0.122, i % 3 ? board : oak)
    }
    for (const y of [0.393, 1.112]) k.box(0, y, 0.067, span, 0.154, 0.065, 'weatheredOak:#70604a')
  })
  for (const poleFoot of [pole, nearPole])
    rigid(k, k.ground(...poleFoot), () => {
      const [x, z] = poleFoot
      k.cyl(x, 2.903, z, 0.078, 0.114, 6.474, board, 7)
      k.cyl(x, 6.145, z, 0.121, 0.101, 0.094, 'metal:#605848', 6)
      k.cyl(x, 1.812, z, 0.122, 0.127, 0.13, '#ac9c69', 6)
    })
  // The three light conductors follow the rail. The lowest point of
  // each span is still more than five metres above the verge.
  for (const off of [-0.091, 0, 0.091]) {
    const p = (t: number): P3 => [
      pole[0] + t * (nearPole[0] - pole[0]) + off,
      5.952 - t * (1 - t) * 2.74,
      pole[1] + t * (nearPole[1] - pole[1]),
    ]
    for (let i = 0; i < 6; i++) k.rod(...p(i / 6), ...p((i + 1) / 6), 0.009, 'metal:#484336', 4)
  }
}

function shrub(k: Kit, x: number, z: number, w: number, h: number, colour: string) {
  const [a, b] = at(x, z)
  rigid(k, k.ground(a, b), () => {
    leafyShrub(k, [a, -0.02, b], w, h, foliage(colour), { seed: x + z, sides: 8 })
  })
}

function gravelCourt(k: Kit) {
  // Close the northern edge at the actual end of the drive so neither
  // the ribbon nor the paved court extends over a public road.
  pave(
    k,
    [
      at(14.071, -1.373),
      at(19.521, -2.352),
      at(24.426, -2.119),
      at(28.314, -3.452),
      at(34.061, -4.573),
      at(39.216, -4.615),
      at(39.463, 0.735),
      at(42.191, 3.328),
      at(44.951, 7.613),
      at(41.442, 6.807),
      at(35.274, 4.618),
      at(31.529, 4.344),
      at(23.178, 3.599),
      at(17.413, 1.453),
      at(14.071, -0.471),
    ],
    0.012,
    gravel,
    gravelUV
  )
  pave(
    k,
    [at(13.522, -4.296), at(21.019, -4.126), at(21.133, -0.53), at(13.528, -0.818)],
    0.024,
    'brick:#ad7462',
    gravelUV
  )
  hedge(k, court, 1.384, 1.011, '#4c642e')
  hedge(k, box, 2.104, 1.224, '#5d7033')
  hedge(k, returnHedge, 1.734, 1.417, '#405d2b')
  shrub(k, 23.874, -3.35, 1.875, 1.634, '#859337')
  shrub(k, 25.957, -3.563, 2.117, 1.919, '#4d662c')
  shrub(k, 28.393, -4.828, 2.132, 1.413, '#596c32')
  shrub(k, 32.184, -5.767, 2.345, 2.411, '#3b572d')
  shrub(k, 17.61, 1.356, 2.211, 2.234, '#576b38')
  shrub(k, 23.167, 2.469, 2.538, 2.169, '#4c622d')
  shrub(k, 35.553, 1.519, 2.19, 0.613, '#648037')
}

function southLawn(k: Kit) {
  pave(
    k,
    [at(5.168, -12.351), at(17.944, -12.351), at(17.425, -13.776), at(10.094, -14.112), at(5.256, -13.985)],
    0.011,
    'stone:#b7a18b',
    gravelUV
  )
  shrub(k, 1.497, -13.724, 1.977, 1.125, '#758338')
  shrub(k, 2.939, -13.014, 1.763, 0.895, '#657947')
  shrub(k, 4.422, -13.042, 1.543, 0.733, '#4f6231')
  shrub(k, 18.467, -13.251, 1.824, 1.151, '#536b39')
  shrub(k, 19.04, -14.887, 1.62, 1.368, '#46622c')
  shrub(k, -1.187, -18.233, 2.916, 1.493, '#526c35')
}

// Three of the grazing group in the spring view down the drive.
// The near ewe is lying in the grass. All stay beyond the stock wire.
function flock(k: Kit) {
  const animal = (t: number, r: number, angle: number, size: number, rest: boolean, face: string) => {
    const [x, z] = drive(t, r)
    const wool = rest ? '#dfd1b8' : '#d5c7a8'
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, angle, () => {
        const h = rest ? 0.218 : 0.548
        k.ball(0, h * size, 0, 0.534 * size, 0.292 * size, 0.242 * size, wool)
        k.ball(-0.369 * size, (h - 0.008) * size, 0, 0.223 * size, 0.26 * size, 0.224 * size, wool)
        if (!rest)
          for (const a of [-1, 1])
            for (const b of [-1, 1]) {
              const u = (a * 0.318 + b * 0.048) * size,
                v = b * 0.134 * size
              k.cyl(u, 0.22 * size, v, 0.049 * size, 0.027 * size, 0.506 * size, face, 5)
              k.cyl(u, 0.017 * size, v, 0.035 * size, 0.043 * size, 0.071 * size, '#3c342b', 5)
            }
        const brow = rest ? 0.49 : 0.285
        k.rod(0.283 * size, h * size, 0, 0.522 * size, brow * size, 0, 0.148 * size, wool, 7)
        k.ball(0.602 * size, brow * size, 0, 0.169 * size, 0.134 * size, 0.11 * size, face)
        k.ball(0.703 * size, (brow - 0.118) * size, 0, 0.11 * size, 0.108 * size, 0.079 * size, face)
        for (const sign of [-1, 1])
          k.rod(
            0.581 * size,
            (brow + 0.052) * size,
            sign * 0.071 * size,
            0.524 * size,
            (brow + 0.102) * size,
            sign * 0.21 * size,
            0.036 * size,
            face,
            5
          )
      })
    )
  }
  animal(33.9, -10.6, -2.818, 1.08, true, '#d4bd96')
  animal(36.08, -8.22, 1.047, 1.032, false, '#513b2d')
  animal(40.72, -5.31, -0.409, 0.711, false, '#ab8b68')
}

function* paint(k: Kit) {
  carport(k)
  yield
  gravelCourt(k)
  yield
  southLawn(k)
  yield
  pastureEdges(k)
  yield
  flock(k)
}

export default {
  paint,
  homes: {
    w179425609: saltHill,
    w365390678: saltStore,
  },
  ribbon(k, f, i, { point, half, d }) {
    // Pale tracks on a darker chipping base. Fade into the widened
    // junction before the Bridle Way surface starts.
    const end = i === f.points.length - 2 ? 1 - 2.116 / d : 1
    if (end <= 0) return
    const n = Math.ceil((end * d) / 2.1)
    const strip = (u: number, v: number, tint: string) => {
      for (let j = 0; j < n; j++) {
        const t = (j * end) / n,
          q = ((j + 1) * end) / n
        const a = point(t, u * half, 0.012),
          b = point(t, v * half, 0.012)
        const c = point(q, v * half, 0.012),
          e = point(q, u * half, 0.012)
        const uv = ([x, , z]: P3) => gravelUV([x, z])
        k.tri(a, b, c, tint, [uv(a), uv(b), uv(c)])
        k.tri(a, c, e, tint, [uv(a), uv(c), uv(e)])
      }
    }
    strip(-0.807, -0.193, 'looseGravel:#b59e87')
    strip(-0.193, 0.079, 'looseGravel:#9e7244')
    strip(0.079, 0.667, 'looseGravel:#b39d89')
  },
} satisfies Place
