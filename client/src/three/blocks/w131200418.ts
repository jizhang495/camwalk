import type { Kit } from '../kit'
import { oval } from '../regional/millPanels'
import { at, yaw } from '../regional/places/plans/sherbourneLodge'
import { pantileUV, pitched, sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// D10 B185. The 24 December 2024 photographs show the dark projecting
// casements, shallow pantiles and glazed lantern over the crossing.
// https://sherbournelodge.co.uk/wp-content/uploads/Sherbourne_Lodge_Care_Home-30.jpg
// https://sherbournelodge.co.uk/wp-content/uploads/Sherbourne_Lodge_Care_Home-53.jpg
const brick = 'stock:#ffd8af',
  eaves = 'enamel:#362c30',
  wood = 'enamel:#443033',
  roof = 'pantile:#eca780',
  lead = 'metal:#554f4d'

function casement(k: Kit, x: number, w: number, low: number, high: number, bay = false) {
  const out = bay ? 0.288 : 0.047
  const h = high - low
  k.box(x, low + h / 2, out / 2, w, h, out, wood)
  const count = w < 1.1 ? 1 : 2
  const wide = (w - 0.069) / count
  for (let i = 0; i < count; i++) {
    const u = x + (i + 0.5 - count / 2) * wide
    const glass = Math.abs(Math.round(3 * u)) % 3 ? 'glass:#77828c' : 'glass:#696873'
    windowGlass(k, u, low + h / 2, out + 0.006, wide - 0.068, h - 0.147, 3 * u, true, glass)
    const side = i ? 1 : -1
    if (h > 1.19 && count === 2) {
      // The operator's room views show drawn-back burgundy curtains.
      const inset = u + side * (wide / 2 - 0.154)
      panel(k, inset, low + h / 2, out + 0.012, 0.149, h - 0.151, 'glass:#8d727b')
      panel(k, inset + side * 0.032, low + h / 2, out + 0.016, 0.023, h - 0.151, 'glass:#705760')
    }
    if (bay) {
      // The narrow return lights are visible from the path.
      k.at(x + (side * w) / 2, low, 0.128, (side * Math.PI) / 2, () =>
        panel(k, 0, h / 2, 0.005, 0.161, h - 0.168, 'glass:#938789')
      )
    }
  }
  if (bay) {
    k.box(x, low - 0.083, 0.147, w, 0.18, 0.309, eaves)
    k.box(x, low, 0.278, w + 0.032, 0.042, 0.116, wood)
  }
}

function light(k: Kit, x: number, h = 1.916) {
  oval(k, x, h, 0.024, 0.343, 0.343, eaves)
  oval(k, x, h, 0.036, 0.281, 0.281, '#e2e4df')
}

function door(k: Kit, x: number, level: number) {
  k.box(x, 1.203 + level, 0.012, 1.126, 2.445, 0.106, eaves)
  panel(k, x, 1.019 + level, 0.071, 0.825, 1.744, 'glass:#c3975e')
  panel(k, x, 1.942 + level, 0.073, 0.873, 0.113, '#bbb7b0')
  k.box(x + 0.389, 0.992 + level, 0.118, 0.169, 0.029, 0.096, 'metal:#b2b0a8')
  k.box(x, level, 0.099, 1.136, 0.076, 0.241, lead)
}

function pipe(k: Kit, x: number) {
  k.box(x, 1.092, 0.069, 0.087, 2.342, 0.088, wood)
  k.box(x, 2.267, 0.222, 0.088, 0.088, 0.413, wood, -0.509)
}

function garden(k: Kit, i: number, level: number) {
  if (i === 11) {
    for (const x of [1.442, 6.721, 9.591, 12.401]) casement(k, x, 1.737, 0.675, 2.257, true)
    casement(k, 4.181, 0.979, 0.983, 2.243)
    casement(k, 15.003, 0.553, 0.727, 2.253)
    for (const x of [0.24, 2.675, 8.283, 14.036]) light(k, x)
    for (const x of [3.081, 14.55]) pipe(k, x)
  } else {
    for (const x of [1.207, 4.062]) casement(k, x, 1.638, 0.648, 2.239, true)
    casement(k, 7.82, 1.563, 1.572, 2.236)
    for (const x of [2.745, 5.94]) light(k, x)
    pipe(k, 9.877)
    door(k, 10.677, level)
    k.at(0, level, 0.074, 0, () => light(k, 10.677, 2.171))
  }
}

// Only the outer end on Sherbourne Close has an upper floor. The cross
// wings meet below the lantern, each with its own hip and valley lengths.
function lantern(k: Kit) {
  k.box(0, 5.628, 0, 2.463, 1.351, 2.463, 'glass:#94a1a8')
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      for (const x of [-1.239, -0.411, 0.411]) k.box(x, 5.619, 1.236, 0.097, 1.436, 0.097, eaves)
      k.box(0, 6.212, 1.364, 2.79, 0.128, 0.109, eaves)
      sheet(
        k,
        [
          [-1.516, 6.244, 1.516],
          [1.516, 6.244, 1.516],
          [0, 6.889, 0],
        ],
        roof
      )
    })
  k.rod(0, 6.803, 0, 0, 7.982, 0, 0.028, lead, 6)
  k.rod(-0.337, 7.551, 0, 0.33, 7.551, 0, 0.019, lead, 5)
  k.tri([0.326, 7.438, 0], [0.57, 7.551, 0], [0.326, 7.664, 0], lead)
}

function crossing(k: Kit) {
  const hip = (x: number, z: number): P3 => [x, 5.262, z]
  const centre = hip(22.11, -6.29)
  const south = hip(21.719, 9.68),
    north = hip(22.383, -17.947),
    west = hip(4.173, -6.487),
    east = hip(34.909, -6.086)
  const ridges = [centre, south, south, centre, east, east, centre, north, north, centre, west, west]
  const edge = [
    [15.77, 0.355],
    [15.767, 13.441],
    [27.512, 13.439],
    [27.638, -0.65],
    [34.91, -0.68],
    [34.91, -11.512],
    [29.558, -11.513],
    [29.613, -22.912],
    [15.318, -22.981],
    [15.297, -13.36],
    [-0.346, -13.301],
    [-0.352, 0.355],
  ]
  for (let i = 0; i < edge.length; i++) {
    if (i === 4) continue
    const j = (i + 1) % edge.length
    const [x, z] = edge[i],
      [u, v] = edge[j]
    const run = Math.hypot(u - x, v - z)
    const first: P3 = [x, 2.434, z],
      second: P3 = [u, 2.434, v]
    const uv = ([a, y, b]: P3) => {
      const along = ((a - x) * (u - x) + (b - z) * (v - z)) / run
      const back = ((a - x) * (v - z) - (b - z) * (u - x)) / run
      return pantileUV(along / 0.245, Math.hypot(back, y - 2.434))
    }
    const left = ridges[i],
      right = ridges[j]
    k.tri(first, second, right, roof, [uv(first), uv(second), uv(right)])
    if (left !== right) k.tri(first, right, left, roof, [uv(first), uv(right), uv(left)])
    k.rod(
      x,
      2.445,
      z,
      left[0],
      left[1],
      left[2],
      left === centre ? 0.049 : 0.075,
      left === centre ? lead : roof,
      6
    )
  }
  for (const [x, y, z] of [south, north, east, west])
    k.rod(x, y + 0.026, z, centre[0], y + 0.026, centre[2], 0.076, roof, 6)
  k.at(centre[0], 0, centre[2], 0, () => lantern(k))

  // Low rooflights sit parallel to their respective pitches.
  for (const [x, y, z, angle, slope] of [
    [12.135, 4.731, -5.017, 0, 0.395],
    [17.564, 4.23, -3.73, 0, 0.401],
    [20.841, 4.861, 9.146, -Math.PI / 2, 0.442],
  ])
    k.at(x, y, z, angle, () => {
      k.box(0, 0, 0, 1.119, 0.122, 1.047, lead, slope)
      k.box(0, 0.069, 0.031, 0.98, 0.034, 0.892, 'glass:#8595a1', slope)
    })
}

function upper(k: Kit) {
  k.box(0, 3.759, 0, 13.981, 2.751, 10.082, brick)
  pitched(k, { w: 7, d: 5.047, eaves: 5.121, ridge: 7.233, finish: roof, wall: brick, trim: wood })
  for (const side of [-1, 1])
    k.at(0, 0, side * 5.047, side < 0 ? Math.PI : 0, () => {
      for (const x of [-5.181, -1.867, 1.796, 5.271]) casement(k, x, 1.612, 3.281, 4.721)
    })
  k.at(6.998, 0, 0, Math.PI / 2, () => {
    for (const x of [-3.202, 0, 3.202]) casement(k, x, 1.429, 3.38, 4.681)
  })
}

export default {
  id: 'w131200418',
  name: 'Sherbourne Lodge',
  view: [1983.638, -2337.249, 1968.042, -2319.296, 1.981],
  wall: brick,
  roof,
  eaves: 2.601,
  roofRise: 5.381,
  mass(k, site) {
    if (site.points.length !== 12) return false
    walls(k, site, 2.458, (face, base, i) => {
      const w = face.w
      k.box(0, (face.h + base) / 2, -0.068, w + 0.017, face.h - base, 0.136, brick)
      k.box(0, (base + 0.118) / 2, 0.01, w, 0.118 - base, 0.025, 'brick:#73483c')
      k.at(-w / 2, 0, 0, 0, () => {
        const start = i === 5 ? 13.938 : 0,
          end = i === 3 ? 7.43 : w
        if (i !== 4) {
          const mid = (start + end) / 2
          k.box(mid, 2.377, 0.165, end - start + 0.684, 0.131, 0.394, wood)
          k.box(mid, 2.429, 0.388, end - start + 0.752, 0.093, 0.099, eaves)
        }
        if (i === 0 || i === 11) garden(k, i, threshold(k, site, face, 10.677 - w / 2))
        else if (i === 5) {
          const x = 10.128
          door(k, x, threshold(k, site, face, x - w / 2))
          k.box(x, 2.572, 0.492, 2.681, 0.274, 1.049, wood)
          k.sign(x, 2.576, 1.024, 2.401, 0.231, 'Sherbourne Lodge', 'transparent', '#f3ece2')
          for (const u of [-0.901, 0.901]) light(k, x + u)
          for (const u of [1.799, 4.689, 7.484, 12.821, 15.216, 17.941]) casement(k, u, 1.478, 0.742, 2.214)
        } else {
          const count = Math.round(w / 3.26)
          for (let j = 0; j < count; j++)
            casement(k, ((j + 0.5) * w) / count, 1.546, 0.772, 2.219, i === 8 || i === 9)
        }
      })
    })
    const [x, z] = at(0, 0)
    k.at(x, 0, z, yaw, () => {
      crossing(k)
      k.at(41.59, 0, -6.106, 0, () => upper(k))
    })
    return true
  },
} satisfies BuildingDetail
