import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { glazed, sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { reveal } from '../regional/westCambridgeLabs'
import { length, yawOf } from '../roadPlan'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail } from './types'

// The 1955 teaching block. See the building record for the photographs,
// east entrance and estimates. The hospital beyond the south party wall
// has a different footprint. The rounded west end here belongs to the school.
const brick = 'brick:#a66452',
  stone = 'stone:#d4cabc',
  joinery = 'metal:#e7e5dc',
  grey = 'metal:#50575b',
  tiles = 'slate:#5d5b59'
const eaves = 11.8,
  ridge = 15.12,
  wing = 7.58

// A bank of white casements, with a horizontal top light and projected sill.
// Keep the mullions on the glass plane, behind the metal reveals.
function light(k: Kit, x: number, y: number, index: number, width: number) {
  reveal(k, x, y, 0.012, width, 2.24, 0.122, joinery, index % 3 ? 'glass:#40505a' : 'glass:#536570')
  for (const side of [-1, 1]) k.box(x + (side * width) / 6, y, 0.067, 0.046, 2.14, 0.068, joinery)
  k.box(x, y + 0.57, 0.07, width - 0.055, 0.055, 0.079, joinery)
  k.box(x, y - 1.17, 0.08, width + 0.21, 0.105, 0.213, stone)
}

// The projecting stair follows the short bow in edges 12 and 13. Keep all
// the structure on the building side of the paths to the turning circle.
function entrance(k: Kit, width: number, level: number) {
  const glass = 'glass:#425760',
    frame = 'metal:#e4e0d3'
  for (const s of [-1, 1]) {
    k.box(s * (width / 2 - 0.26), (eaves + level) / 2, -0.02, 0.49, eaves - level, 0.48, stone)
    k.box(s * 1.81, 1.49 + level, 0.115, 0.34, 2.98, 0.32, stone)
    k.at(s * 2.37, level, 0.015, 0, () => glazed(k, 0, 0.29, 0.71, 2.45, { lights: 1, transom: 0.76 }))
  }
  k.at(0, level, 0.035, 0, () => glazedEntrance(k, 3.2, 2.92, grey, true))
  k.box(0, level + 3.01, 0.53, width + 0.49, 0.22, 1.47, stone)
  k.box(0, level + 3.155, 0.53, width + 0.56, 0.072, 1.51, grey)
  k.box(0, 3.44 + level, 0.125, width - 0.92, 0.54, 0.15, grey)
  k.sign(0, level + 3.44, 0.207, 4.43, 0.41, 'Department Reception', 'transparent', '#f5f2e8')
  const w = width - 0.99,
    low = 3.73 + level,
    high = eaves - 0.57
  k.box(0, (high + low) / 2, 0.017, w, high - low, 0.071, glass)
  for (let i = 0; i <= 8; i++) {
    k.box(w * (i / 8 - 0.5), (high + low) / 2, 0.102, i % 2 ? 0.051 : 0.092, high - low, 0.16, frame)
    k.box(0, low + ((high - low) * i) / 8, 0.103, w, i % 4 ? 0.05 : 0.156, 0.156, frame)
  }
  k.box(0, eaves - 0.28, 0.09, width + 0.1, 0.55, 0.4, stone)
  k.box(0, eaves + 0.04, -1.25, width + 0.17, 0.127, 3.14, grey)
}

// North-west end. Follow the faceted building outline around the half-round
// end and carry the same ridge east to the main range.
function westRoof(k: Kit, p: Vec2[]) {
  const end: P3 = [-1982.61, wing + 2.66, -873.34]
  const join: P3 = [-1964.25, wing + 2.66, -871.7]
  const low = ([x, z]: Vec2): P3 => [x, wing, z]
  for (const i of [22, 23, 24, 25, 26, 27, 0, 1]) sheet(k, [low(p[i]), low(p[(i + 1) % p.length]), end], tiles)
  sheet(k, [low(p[22]), end, low(p[21])], tiles)
  sheet(k, [low(p[2]), low(p[3]), end], tiles)
  sheet(k, [low(p[3]), [-1964.55, wing, -862.24], join, end], tiles)
  sheet(k, [[-1963.3, wing, -880.95], low(p[21]), end, join], tiles)
  k.rod(...end, ...join, 0.117, tiles, 6)
  // Roof over the short projection at the rear of the stair.
  const a = low(p[6]),
    b = low(p[7])
  sheet(k, [a, b, [-1966, wing, -835.2], [-1965, wing, -848.9]], 'metal:#6d7474')
}

// The northern bank of casements is about 0.8 m forward of the south
// one. Fit the eaves to each wall instead of leaving a slot below the roof.
function teachingRoof(k: Kit, p: Vec2[]) {
  const south: P3 = [-1968.61, ridge, -817.1],
    north: P3 = [-1963.68, ridge, -876.47]
  const low = ([x, z]: Vec2): P3 => [x, eaves, z]
  const hip = (from: number, to: number, top: P3) => sheet(k, [low(p[from]), low(p[to]), top], tiles)
  hip(9, 10, south)
  hip(18, 19, north)
  // The west wall is continuous above the lower returns.
  sheet(k, [low(p[19]), low(p[9]), south, north], tiles)
  sheet(k, [low(p[10]), low(p[11]), south], tiles)
  sheet(k, [low(p[11]), low(p[15]), north, south], tiles)
  sheet(k, [low(p[15]), low(p[16]), north], tiles)
  hip(16, 17, north)
  hip(17, 18, north)
  k.rod(...south, ...north, 0.128, tiles, 6)
  const a = p[19],
    b = p[8]
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    k.box(0, (eaves + wing) / 2, -0.12, length(a, b), eaves - wing, 0.24, brick)
  })
}

export default {
  id: 'w28103209',
  name: 'Department of Veterinary Medicine',
  aliases: ['Cambridge Veterinary School', 'Vet School'],
  // The approach from the shared footway, across the lawn and outside
  // the private steps. The smaller service yards have no separate stops.
  view: [-1925.7, -822.4, -1958.4, -841.9, 5.85],
  wall: brick,
  roof: tiles,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 28) return false
    // The east elevation is three banks of tall windows. Keep the short
    // side walls of the entrance solid, as well as the adjoining hospital.
    const bays = [2, 1, 0, 4, 4, 2, 4, 2, 8, 0, 9, 0, 0, 0, 0, 7, 0, 4, 3, 0, 4, 0, 1, 1, 1, 1, 1, 1]
    walls(k, site, eaves, (face, base, i) => {
      const lower = i <= 7 || i >= 20
      const h = lower ? wing : eaves
      const w = face.w
      // The two planes of the bow sit behind the flat glazed screen.
      k.box(0, (h + base) / 2, i === 12 || i === 13 ? -0.28 : -0.12, w + 0.04, h - base, 0.24, brick)
      if (i === 12) {
        const l = p[12],
          r = p[14]
        // This edge ends on the centre line of the door.
        k.at(w / 2, 0, 0.3, yawOf(l, r) - face.yaw, () =>
          entrance(k, length(l, r), threshold(k, site, face, w / 2))
        )
      }
      if (i === 9 || i === 12 || i === 13) return
      k.box(0, h - 0.23, 0.028, w + 0.06, 0.199, 0.165, stone)
      k.box(0, 0.24, 0.019, w + 0.036, 0.32, 0.104, 'brick:#754e45')
      const count = bays[i],
        floors = lower ? 2 : 3
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5)
        const door =
          (i === 15 && j === 6) || (i === 8 && j === 6) || (i === 6 && j === 2) || (i === 3 && j === 1)
        for (let f = 0; f < floors; f++) {
          if (f === 0 && door) {
            k.at(x, threshold(k, site, face, x), 0, 0, () => glazedEntrance(k, 1.56, 2.52, grey, true))
          } else light(k, x, ((f + 0.54) * h) / floors, f + j, Math.min(1.94, w / count - 0.57))
        }
      }
    })
    teachingRoof(k, p)
    westRoof(k, p)
    return true
  },
} satisfies BuildingDetail
