import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { length } from '../streetPlan'
import { pediment } from './cathsCourts'
import type { BuildingDetail } from './types'

// The little bellcote between Ramsden and the lodge is directly above
// w1546274776, the private passage between Main and Sherlock Courts.
// https://www.fishpal.com/vendor/caths (Archway and Sherlock Court)
// https://darkhearttravel.com/st-catharines-college/ (towards Trumpington Street)
const brick = 'brick:#d49378',
  stone = 'portland:#d5bb93',
  pale = 'portland:#efd9ae',
  grey = 'stone:#948572',
  lead = 'metal:#686868',
  bronze = 'metal:#564337',
  cream = 'plaster:#ede3cc'
const sides = [-1, 1]

function bellcote(k: Kit) {
  k.box(0, 3.059, 0, 1.744, 0.926, 1.856, brick)
  k.box(0, 3.554, 0, 1.851, 0.132, 1.919, grey)
  for (const s of sides) {
    for (const t of sides) k.box(s * 0.612, 4.035, t * 0.701, 0.309, 0.955, 0.336, brick)
    k.at(0, 0, s * 0.901, s === 1 ? 0 : Math.PI, () => {
      k.tri([-0.932, 4.526, 0], [0.932, 4.526, 0], [0, 4.939, 0], cream)
      for (const t of sides) k.box(t * 0.449, 4.769, 0.034, 1.024, 0.089, 0.093, cream, 0, 0, -t * 0.419)
    })
    k.box(s * 0.463, 4.806, 0, 1.081, 0.084, 2.027, lead, 0, 0, -s * 0.419)
  }
  k.box(0, 4.518, 0, 1.871, 0.153, 1.924, cream)
  k.box(0, 4.378, 0, 1.219, 0.139, 0.209, 'wood:#55422e')
  k.cyl(0, 4.243, 0, 0.046, 0.051, 0.199, bronze, 8)
  k.cyl(0, 4.063, 0, 0.112, 0.159, 0.238, bronze)
  k.cyl(0, 3.901, 0, 0.151, 0.251, 0.129, bronze)
  k.cyl(0, 3.846, 0, 0.262, 0.279, 0.044, 'metal:#856543')
  k.cyl(0, 3.796, 0, 0.048, 0.062, 0.141, bronze, 8)
}

// The photographed opening is clear. Show a low removable barrier at the
// game's continuous collision line while keeping the sightline through.
function chain(k: Kit) {
  const iron = 'metal:#332e28'
  for (const s of sides) k.cyl(s * 0.629, 1.026, 0.159, 0.059, 0.059, 0.078, bronze, 9, Math.PI / 2)
  const y = (x: number) => 0.796 + 0.581 * x * x
  for (let i = -4; i < 4; i++) {
    const a = i * 0.157,
      b = a + 0.157
    k.rod(a, y(a), 0.17, b, y(b), 0.17, 0.021, iron, 6)
  }
}

function architrave(k: Kit, north: boolean) {
  for (const s of sides) {
    k.box(s * 0.843, 1.181, 0.062, 0.483, 2.474, 0.182, stone)
    k.box(s * 0.624, 1.115, 0.114, 0.105, 2.278, 0.134, pale)
    k.box(s * 0.948, 1.08, 0.135, 0.316, 2.205, 0.126, pale)
    k.box(s * 0.851, 0.068, 0.115, 0.523, 0.157, 0.254, grey)
    // Fluted scroll brackets carrying the projecting pediment.
    for (const t of [-1, 0, 1]) k.box(s * 0.902 + t * 0.067, 2.209, 0.194, 0.058, 0.412, 0.102, stone, 0.142)
    for (const y of [2.026, 2.406]) k.cyl(s * 0.902, y, 0.182, 0.063, 0.063, 0.226, pale, 8, 0, 0, Math.PI / 2)
  }
  k.box(0, 2.299, 0.077, 1.578, 0.235, 0.182, stone)
  k.box(0, 2.199, 0.129, 1.338, 0.091, 0.119, pale)
  k.box(0, 2.536, 0.097, 2.195, 0.225, 0.259, stone)
  k.box(0, 2.438, 0.153, 2.277, 0.075, 0.243, grey)
  pediment(k, 2.729, 0.294, 2.418, north, grey, 0.384, north ? 0.447 : 0.486)
  chain(k)
}

function climber(k: Kit, x: number, side: number) {
  const { tints } = foliage('#466539')
  let last = x
  for (let i = 0; i < 6; i++) {
    const y = i * 0.401
    const next = x + 0.164 * Math.sin(1.307 * i + side)
    k.rod(last, y, 0.079, next, y + 0.413, 0.079, 0.016, 'wood:#624431', 5)
    leafCard(
      k,
      (u, v) => [next + u * 0.158 + (i % 2 ? 1 : -1) * v * 0.225, y + 0.259 + 0.383 * v, 0.114 + v * 0.047],
      tints[i % 4]
    )
    last = next
  }
}

export default {
  id: 'w157588856',
  name: 'St Catharine’s Sherlock Court bell passage',
  view: [-13.69, 138.25, -14.89, 132.76, 2.158],
  wall: brick,
  roof: lead,
  eaves: 3.182,
  roofRise: 0,
  mass(k, { points }) {
    // Use the two footpath vertices as jamb datums. The passage is
    // offset towards the lodge rather than centred on the footprint.
    const [a, n, c, d, s, f] = points
    const depth = length(n, s)
    const west = (length(n, a) + length(s, f)) / 2
    const east = (length(n, c) + length(s, d)) / 2
    const yaw = Math.atan2(s[0] - n[0], s[1] - n[1])
    const centre = (east - west) / 2,
      w = east + west
    k.at((n[0] + s[0]) / 2, 0, (n[1] + s[1]) / 2, yaw, () => {
      for (const side of sides) {
        const reach = side < 0 ? west : east
        k.box((side * (reach + 0.677)) / 2, 0.937, 0, reach - 0.677, 2.649, depth, brick)
        // Side doors at the short crossing of the two mapped passages.
        k.at(side * 0.674, 0, -0.092, (-side * Math.PI) / 2, () => {
          k.box(0, 1.084, 0.015, 1.161, 2.177, 0.054, stone)
          k.box(0, 1.018, 0.046, 0.994, 2.047, 0.048, 'wood:#563827')
          k.box(0, 1.546, 0.082, 0.786, 0.808, 0.031, 'leaded:#59656b')
          k.box(0.372, 0.964, 0.109, 0.117, 0.041, 0.073, 'metal:#c89b53')
        })
        k.at(0, 0, (side * depth) / 2, side < 0 ? Math.PI : 0, () => {
          architrave(k, side < 0)
          if (side > 0) {
            climber(k, -1.604, 1)
            climber(k, 1.451, -1)
          }
          for (const t of sides) {
            const edge = side * t < 0 ? west : east
            const u = t * (edge - 0.457)
            k.box(u, 1.301, 0.056, 0.392, 2.727, 0.175, stone)
            k.box(u, 1.312, 0.143, 0.274, 2.228, 0.024, 'stone:#c0ac86')
            k.box(u, 2.501, 0.098, 0.438, 0.133, 0.159, pale)
          }
          k.box(centre * side, 2.693, 0.041, w, 0.194, 0.199, stone)
          k.box(centre * side, 3.171, 0.046, w, 0.107, 0.228, grey)
        })
      }
      k.box(centre, 2.527, 0, w, 0.531, depth, brick)
      k.box(0, -0.079, 0, 1.367, 0.225, depth, 'stone:#b5aa96')
      k.box(0, 2.24, 0, 1.364, 0.089, depth - 0.07, cream)
      k.box(centre, 2.796, 0, w - 0.061, 0.042, depth - 0.307, lead)
      for (const t of sides) k.box(centre, 2.972, t * (depth / 2 - 0.131), w, 0.359, 0.262, brick)
      bellcote(k)
    })
    return true
  },
} satisfies BuildingDetail
