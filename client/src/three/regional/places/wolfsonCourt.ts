import { rigid, terrain, type Kit } from '../../kit'
import { boxAt } from '../laidStreet'
import { yawOf } from '../../streetPlan'
import { bench } from '../girtonGarden'
import type { Place } from '../placePainters'
import { hedge, pave, shrub, type P3 } from '../placeParts'
import { seen } from '../wolfsonParts'
import { beds, front, gravel, horse, ivy, pergola, seat, statue, statueYaw } from './plans/wolfsonCourt'

// Forecourt and garden of the Lee Seng Tee Hall, and the lawn before the library of Wolfson
// College. Seen: gravel, raised beds and statue in the December 2020 gallery, the stone horse and the
// pergola beside the hall in November 2004.
// https://www.cambridge-colleges.co.uk/wolfson-college/
// https://commons.wikimedia.org/wiki/File:Wolfson_College,_Cambridge_(1).jpg
// https://commons.wikimedia.org/wiki/File:Wolfson_College,_Cambridge_(2).jpg
// Estimated: all sizes, the outline of the gravel, and the exact places. The photograph of
// the horse shows a long side of the hall with a lawn, taken here as the north side.
const grey = '#96948b',
  loose = 'aggregate:#cbbfa9',
  aged = 'matte:#8f826d',
  edge = seen('brick:#8c6a52'),
  leaves = ['#5b7740', '#6c8748', '#4c6638']

/** Saddled horse in the manner of the Tang dynasty, on a rough plinth. Local +X is its head. */
function tang(k: Kit) {
  k.box(0, 0.22, 0, 1.75, 0.6, 0.85, grey)
  k.at(0, 0.52, 0, 0, () => {
    k.box(0, 0.04, 0, 1.45, 0.08, 0.55, grey)
    k.ball(0, 0.92, 0, 0.62, 0.27, 0.25, grey)
    k.ball(-0.42, 0.98, 0, 0.29, 0.29, 0.26, grey)
    k.ball(0.42, 0.98, 0, 0.26, 0.31, 0.24, grey)
    // Neck, mane and head
    for (const [x, y, X, Y, r] of [
      [0.5, 1.05, 0.76, 1.5, 0.17],
      [0.42, 1.2, 0.68, 1.62, 0.09],
      [0.74, 1.52, 1.04, 1.3, 0.095],
      [0.86, 1.44, 1.09, 1.26, 0.075],
      [-0.66, 1.08, -0.78, 0.55, 0.06],
    ])
      k.rod(x, y, 0, X, Y, 0, r, grey, 7)
    k.ball(0.76, 1.52, 0, 0.13, 0.13, 0.1, grey)
    for (const s of [-1, 1]) {
      k.rod(0.71, 1.58, s * 0.06, 0.7, 1.72, s * 0.07, 0.025, grey, 5)
      k.rod(0.46, 0.85, s * 0.14, 0.47, 0.05, s * 0.15, 0.075, grey, 7)
      k.rod(-0.46, 0.9, s * 0.15, -0.54, 0.45, s * 0.15, 0.095, grey, 7)
      k.rod(-0.54, 0.47, s * 0.15, -0.47, 0.05, s * 0.15, 0.065, grey, 7)
      k.box(-0.02, 0.98, s * 0.25, 0.52, 0.36, 0.05, grey, s * -0.2)
    }
    k.box(-0.02, 1.2, 0, 0.44, 0.09, 0.36, grey)
    k.box(0.2, 1.27, 0, 0.07, 0.14, 0.26, grey)
  })
}
// The standing bronze, seen from the link. The folds of the long garment,
// orientation and profile are approximate. The pedestal remains clear of
// the crossing between the footpaths at the north end of Lee Court.
function draped(k: Kit) {
  const stone = seen('portland:#b8a176')
  k.box(0, 0.016, 0, 0.812, 0.136, 0.751, stone)
  k.box(0, 0.35, 0, 0.735, 0.568, 0.694, '#958663')
  for (const mid of [0.214, 0.478]) k.box(0, mid, 0, 0.755, 0.257, 0.71, stone)
  k.box(0, 0.625, 0, 0.803, 0.073, 0.749, stone)
  k.box(0, 0.666, 0, 0.84, 0.037, 0.778, 'metal:#526f69')
  const bronze = 'metal:#3c756c',
    high = 'metal:#549688'
  k.cyl(0, 0.703, 0, 0.212, 0.251, 0.055, bronze, 9)
  k.at(0, 0.729, 0, 0, () => {
    const profile = [
      [0, 0.163, 0.141, 0.009],
      [0.064, 0.127, 0.121, 0],
      [0.308, 0.14, 0.117, -0.024],
      [0.504, 0.118, 0.106, -0.044],
      [0.665, 0.097, 0.082, -0.022],
      [0.829, 0.132, 0.119, -0.03],
      [0.936, 0.147, 0.103, -0.016],
      [0.992, 0.074, 0.072, 0.022],
    ].map(([y, w, d, z], i) =>
      Array.from({ length: 14 }, (_, j): P3 => {
        const a = (j * Math.PI) / 7 + 0.09 * i
        const t = i > 5 ? 1 : j % 2 ? 0.892 : 1.084
        return [Math.sin(a) * w * t + 0.016 * Math.cos(5.4 * y), y, z + Math.cos(a) * d * t]
      })
    )
    for (let i = 1; i < profile.length; i++)
      for (const [j, a] of profile[i - 1].entries()) {
        const n = (j + 1) % 14
        const tint = j % 3 ? bronze : high
        k.tri(a, profile[i - 1][n], profile[i][n], tint)
        k.tri(a, profile[i][n], profile[i][j], tint)
        if (i === profile.length - 1) k.tri([0, 0.992, 0.022], profile[i][j], profile[i][n], bronze)
      }
    k.rod(0, 0.962, 0.013, 0.023, 1.069, 0.078, 0.058, bronze, 7)
    k.ball(0.016, 1.057, 0.082, 0.082, 0.104, 0.092, bronze)
    k.ball(0.004, 1.082, 0.041, 0.09, 0.088, 0.081, high)
    for (const s of [-1, 1]) {
      k.rod(s * 0.121, 0.904, -0.021, s * 0.154, 0.723, 0.036, 0.05, bronze, 6)
      const [u, y, d] = s < 0 ? [0.166, 0.536, 0.092] : [0.074, 0.623, 0.151]
      k.rod(s * 0.154, 0.723, 0.036, s * u, y, d, 0.035, high, 6)
      k.ball(s * u, y, d, 0.032, 0.045, 0.032, high)
    }
    k.rod(-0.16, 0.513, 0.142, -0.169, 0.586, 0.051, 0.043, bronze, 7)
    k.rod(-0.169, 0.586, 0.051, -0.17, 0.598, 0.041, 0.049, high, 7)
    k.rod(-0.17, 0.598, 0.041, -0.171, 0.605, 0.036, 0.031, '#2c4d49', 7)
  })
}

function* paint(k: Kit) {
  const out = yawOf(front(0, 0), front(1, 0))
  pave(k, gravel, -0.012, loose)
  yield
  // Path across the gravel to the doors
  pave(k, [front(6.3, 1.7), front(8.2, 1.7), front(6.9, 13.6), front(5, 13.6)], 0.004, 'asphalt:#a29e96')
  yield
  terrain(k, () => {
    for (const [i, [u, U, v, V]] of beds.entries()) {
      const [x, z] = front((u + U) / 2, (v + V) / 2)
      k.at(x, 0, z, out, () => {
        const [w, d] = [U - u, V - v]
        for (const s of [-1, 1]) {
          k.box(0, 0.12, (s * (d - 0.22)) / 2, w, 0.5, 0.22, edge)
          k.box((s * (w - 0.22)) / 2, 0.12, 0, 0.22, 0.5, d - 0.44, edge)
          k.box(0, 0.39, (s * (d - 0.22)) / 2, w + 0.06, 0.05, 0.28, '#5b5048')
          k.box((s * (w - 0.22)) / 2, 0.39, 0, 0.28, 0.05, d - 0.4, '#5b5048')
        }
        k.box(0, 0.16, 0, w - 0.3, 0.36, d - 0.3, loose)
        for (const [a, b, r] of [
          [-0.8, 0.3, 0.2],
          [-0.35, -0.35, 0.14],
          [0.75, 0.2, 0.24],
        ])
          k.ball(a, 0.36, i ? -b : b, r * 1.3, r, r, grey)
      })
    }
    k.at(horse[0], 0, horse[1], out + Math.PI / 2, () => tang(k))
    k.at(seat[0], 0, seat[1], out + Math.PI, () => bench(k, 'matte:#8b7a62'))
  })
  yield
  pave(k, boxAt(statue, statueYaw, 1.53, 1.48), -0.014, 'flags:#b9a895')
  rigid(k, k.ground(...statue), () => k.at(statue[0], 0, statue[1], statueYaw, () => draped(k)))
  yield
  // Pergola, with the climbers which cover its top
  terrain(k, () =>
    k.at(pergola[0], 0, pergola[1], out, () => {
      for (let i = 0; i < 4; i++)
        for (const s of [-1, 1]) k.box(-2.78 + i * 1.85, 1.1, s, 0.14, 2.4, 0.14, aged)
      for (const s of [-1, 1]) k.box(0, 2.3, s, 6.2, 0.18, 0.08, aged)
      for (let i = 0; i < 10; i++) k.box(-2.9 + i * 0.645, 2.45, 0, 0.07, 0.14, 2.7, aged)
    })
  )
  yield
  terrain(k, () => {
    for (let i = 0; i < 6; i++)
      for (const s of [-0.65, 0.65]) {
        const [x, z] = front(-7.4 + i * 1.12, -3.3 + s)
        k.at(x, 0, z, i * 1.3, () =>
          k.ball(0, 2.62 + ((i * 3) % 4) * 0.04, 0, 0.78, 0.3, 0.7, 'foliage:' + leaves[i % 3])
        )
      }
  })
  yield
  hedge(k, ivy, 0.65, 0.8, '#7f9d66')
  yield
  // Shrubs at the corners of the forecourt and round the statue
  for (const [i, [u, v, size]] of [
    [0.2, 3.6, 0.9],
    [-2.6, 9.6, 1.2],
    [-2.2, 11.2, 0.8],
    [13.7, 3.4, 0.7],
    [2.9, 5.4, 0.8],
  ].entries())
    shrub(k, ...front(u, v), size, leaves[i % 3])
}
const place: Place = { paint }
export default place
