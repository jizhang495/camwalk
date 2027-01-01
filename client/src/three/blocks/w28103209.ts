import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flatRoof } from '../regional/lasdunRange'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { panel, reveal } from '../regional/westCambridgeLabs'
import { archedHead, onEdge } from './caiusCourts'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail } from './types'
import { vetReception } from './vetReception'
import {
  coping as stone,
  cream as joinery,
  hospitalBrick as brick,
  lights,
  pipe,
  point,
  rain as grey,
  wall,
} from './vetSchoolRanges'

// The 1955 teaching range. Both approaches in the building record show
// the two gabled staircase lights flanking the entrance. The lower range
// on the right and the half-round projection behind it have separate roofs.
const eaves = 10.15,
  ridge = 12.85,
  north = 6.78,
  west = 3.82,
  stair = 7.58,
  tiles = 'slate:#5d5b59',
  deck = 'metal:#686a65',
  iron = 'metal:#343631'

// Slender top-hung opening lights break up the long banks of sashes.
function sash(k: Kit, x: number, y: number, index: number) {
  const glass = ['glass:#425463', 'glass:#626f73', 'glass:#56636e', 'glass:#465259'][index % 4]
  reveal(k, x, y, 0.014, 1.09, 1.69, 0.097, joinery, glass)
  panel(k, x, y + 0.26, 0.061, 1.04, 0.056, joinery)
  k.box(x, y - 0.908, 0.07, 1.206, 0.092, 0.205, stone)
  if (index % 5 === 2 || index % 9 === 3) {
    k.box(x, y + 0.565, 0.168, 0.956, 0.533, 0.042, joinery, -0.41)
    k.box(x, y + 0.576, 0.194, 0.869, 0.446, 0.022, 'glass:#465b79', -0.41)
  }
}

function roundHead(k: Kit, x: number, bottom: number, top: number) {
  lights(k, x, bottom, 1.084, top - bottom, 2, 2, 1)
  archedHead(k, x, top, 0.066, 0.494, 0.53, 0.058, joinery, 'glass:#465561')
  for (const a of [-0.78, 0, 0.78])
    k.box(x + 0.25 * Math.sin(a), top + 0.258 * Math.cos(a), 0.091, 0.028, 0.53, 0.028, joinery, 0, 0, -a)
}

// Three arched lights in the northern return and a blind arch on the end.
function arcade(k: Kit, w: number, end: boolean) {
  for (const x of end ? [0] : [-3.26, 0, 3.26]) {
    for (const s of [-1, 1]) k.box(x + s * 1.176, 2.2, 0.031, 0.153, 4.4, 0.104, 'brick:#904d3d')
    archedHead(k, x, 4.4, 0.084, 1.1, 1.09, 0.154, 'brick:#904d3d')
    archedHead(k, x, 4.4, 0.089, 1.254, 1.244, 0.044, 'brick:#b26b53')
    if (!end) roundHead(k, x, 1.43, 4.37)
  }
  if (!end) pipe(k, w / 2 - 1.82, -0.1, north - 0.15)
}

function staircase(k: Kit) {
  k.box(0, 4.92, 0.19, 4.51, 10.46, 0.47, brick)
  const front: P3 = [0, 11.8, 0.423],
    back: P3 = [0, 11.8, -3.76]
  k.tri([-2.255, eaves, 0.423], [2.255, eaves, 0.423], front, brick)
  for (const s of [-1, 1]) {
    sheet(k, [[s * 2.33, eaves, 0.58], [s * 2.33, eaves, -0.27], back, front], tiles)
    k.box(s * 1.16, 10.971, 0.488, 2.94, 0.182, 0.281, stone, 0, 0, -s * 0.614)
    pipe(k, s * 2.41, -0.19, eaves)
  }
  k.at(0, 0, 0.425, 0, () => {
    lights(k, 0, 0.83, 1.694, 8.32, 3, 7, 2)
    k.box(0, 9.231, 0.028, 1.917, 0.167, 0.164, stone)
    for (const y of [4.31, 7.825]) k.box(0, y, 0.076, 1.66, 0.095, 0.082, joinery)
  })
}

// Start at the jamb of the portico and work outwards in either direction.
function front(k: Kit, s: number) {
  const endCount = s > 0 ? 3 : 6
  k.at(s > 0 ? 12.83 : -11.793, 0, 0, 0, () => staircase(k))
  for (let f = 0; f < 3; f++) {
    const y = 1.812 + 3.207 * f
    const pitch = s > 0 ? 1.53 : 1.452
    for (let i = 0; i < 6; i++) sash(k, s * (1.087 + pitch * i), y, i + f * 4 + s + 1)
    if (f) k.box(s * (1.087 + 2.5 * pitch), y - 0.949, 0.051, 1.62 + 5 * pitch, 0.092, 0.173, stone)
    for (let i = 0; i < endCount; i++) {
      if (s > 0 && i === 2 && !f) continue
      sash(k, s * (16.548 + 2.079 * i), y, 4 + i + 5 * f)
    }
  }
}

// Closed glazed entrance between side flights. The columns, stairs and
// rails stop inside the mapped bow at the heads of w164365665 and w164365671.
function entrance(k: Kit, w: number) {
  const landing = 0.443
  wall(k, w, 2.83, eaves, brick)
  k.box(0, 3.159, 1.55, w + 0.14, 0.421, 3.331, stone)
  k.box(0, 3.354, 1.55, w + 0.307, 0.102, 3.425, 'stone:#e3d8c9')
  k.box(0, 3.434, 1.55, w + 0.321, 0.051, 3.459, grey)
  k.box(0, 2.923, 1.55, w + 0.247, 0.129, 3.377, stone)
  for (const x of [-1.81, 0, 1.81]) {
    roundHead(k, x, 3.508, 5.58)
    sash(k, x, 8.226, Math.round(x) + 4)
  }
  k.box(0, eaves - 0.16, 0.076, w + 0.044, 0.286, 0.325, stone)
  k.box(0, 0.009, 1.028, 4.28, 0.864, 2.15, stone)
  k.box(0, 0.345, -2.691, w, 0.192, 5.39, 'stone:#cec8b6')
  k.box(0, 3.077, -2.762, w, 0.273, 5.665, '#d9d5cb')
  for (const s of [-1, 1]) {
    k.box(s * 2.504, 1.217, -0.128, w / 2 - 1.563, 3.327, 0.276, brick)
    panel(k, 1.277 * s, 1.649, 0.071, 0.656, 2.394, 'plateGlass:#a1b7be')
    k.box(1.575 * s, 1.649, 0.115, 0.097, 2.396, 0.122, joinery)
    for (let i = 0; i < 4; i++) {
      const h = 0.164 + 0.133 * i
      k.box(s * (3.248 - 0.318 * i), h / 2 - 0.294, 0.947, 0.319, h, 2.018, stone)
    }
  }
  k.box(0, 0.006, 2.118, 6.674, 0.871, 0.353, stone)
  for (const x of [-2.99, -0.996, 0.996, 2.99]) {
    k.box(x, 1.651, 2.118, 0.325, 2.42, 0.336, stone)
    k.box(x, 2.77, 2.118, 0.459, 0.164, 0.458, stone)
    k.box(x, 0.521, 2.118, 0.438, 0.184, 0.437, stone)
  }
  for (const x of [-1.991, 0, 1.991]) {
    for (const y of [0.537, 1.223]) k.box(x, y, 2.19, 1.78, 0.043, 0.046, iron)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.72, 0.84, 2.19, 0.032, 0.809, 0.041, iron)
      for (const a of [-0.498, 0.498]) k.box(x + s * 0.326, 0.875, 2.19, 0.033, 0.752, 0.036, iron, 0, 0, a)
      for (const h of [0.215, -0.215]) {
        const u = x + s * 0.326
        archedHead(k, u, 0.874 + h, 2.219, 0.215, 0.089, 0.025, iron)
        archedHead(k, u, 0.874 + h, 2.219, 0.24, -0.089, -0.025, iron)
      }
    }
  }
  k.at(0, landing, 0, 0, () => {
    glazedEntrance(k, 1.89, 2.401, joinery, true, true)
    vetReception(k, false)
  })
  k.box(0, 2.792, 0.13, 1.924, 0.204, 0.085, 'enamel:#233e53')
  k.sign(0, 2.792, 0.181, 1.766, 0.14, 'Department Reception', 'transparent', '#f8f6eb')
}

function roofs(k: Kit, p: Vec2[]) {
  // The main hipped roof stops above the three outer sashes. Join the
  // lower flat roofs along a single line across the rounded west return.
  const corner: Vec2 = [-1969.941, -868.938],
    a: P3 = [-1969.009, ridge, -811.399],
    b: P3 = [-1963.924, ridge, -862.972],
    low = (q: Vec2) => point(q, eaves)
  sheet(k, [low(p[9]), low(p[10]), a], tiles)
  sheet(k, [low(p[10]), low(p[11]), a], tiles)
  sheet(k, [low(p[11]), low(p[15]), b, a], tiles)
  sheet(k, [low(p[15]), low(p[16]), b], tiles)
  sheet(k, [low(p[16]), low(corner), b], tiles)
  sheet(k, [low(corner), low(p[4]), b], tiles)
  sheet(k, [low(p[4]), low(p[5]), b], tiles)
  sheet(k, [low(p[5]), low(p[8]), a, b], tiles)
  sheet(k, [low(p[8]), low(p[9]), a], tiles)
  k.rod(...a, ...b, 0.113, tiles, 6)
  flatRoof(k, p.slice(5, 9), stair, deck)
  flatRoof(k, [p[16], p[17], p[18], p[19], p[20], corner], north, deck)
  flatRoof(k, [...p.slice(20), ...p.slice(0, 5)], west, deck)
  // Close the stepped end walls above the lower roofs.
  onEdge(k, p[16], corner, (w) => {
    wall(k, w, north, eaves, brick)
    lights(k, -1.79, north + 0.62, 2.21, 1.28, 4, 2, 1)
    k.box(0, eaves - 0.137, 0.078, w + 0.15, 0.271, 0.34, stone)
  })
  onEdge(k, corner, p[4], (w) => wall(k, w, west, eaves, brick))
  onEdge(k, p[20], corner, (w) => wall(k, w, west, north, brick))
  onEdge(k, p[5], p[8], (w) => wall(k, w, stair, eaves, brick))

  // Three rises on the low deck in the EA profile. Their construction
  // is indistinct from ground level, so retain simple capped outlines.
  for (const [x, z, h] of [
    [-1975, -867.7, 0.81],
    [-1975.5, -872.7, 1.4],
    [-1974.9, -878.8, 0.79],
  ]) {
    k.box(x, west + h / 2, z, 6.16, h, 1.251, 'metal:#757674', 0, -0.098)
    k.box(x, west + h, z, 6.32, 0.096, 1.38, deck, 0, -0.098)
  }
}

export default {
  id: 'w28103209',
  name: 'Department of Veterinary Medicine',
  aliases: ['Cambridge Veterinary School', 'Vet School'],
  // The footway across the lawn, outside the private steps.
  view: [-1925.7, -822.4, -1958.4, -841.9, 5.85],
  wall: brick,
  roof: tiles,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 28) return false
    const bays = [2, 1, 0, 4, 4, 2, 4, 2, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 1, 1, 1, 1, 1, 1]
    walls(k, site, eaves, (face, base, i) => {
      if (i >= 11 && i <= 14) return
      const { w } = face
      const h = i < 4 || i >= 20 ? west : i >= 17 ? north : i >= 5 && i <= 7 ? stair : eaves
      wall(k, w, base, h, brick)
      if (i === 9) return
      k.box(0, h - 0.16, 0.061, w + 0.047, 0.303, 0.333, stone)
      k.box(0, h - 0.013, 0.082, w + 0.062, 0.081, 0.356, grey)
      k.box(0, 0.194, 0.018, w + 0.033, 0.317, 0.105, 'brick:#754e45')
      if (i === 17 || i === 18) return arcade(k, w, i === 18)
      if (i === 10 || i === 15) {
        const s = i === 10 ? -1 : 1
        k.at((-s * w) / 2, 0, 0, 0, () => front(k, s))
        if (i === 15) {
          const x = (w * 3) / 7
          k.at(x, threshold(k, site, face, x), 0, 0, () => glazedEntrance(k, 1.56, 2.52, grey, true))
        }
        return
      }
      const count = bays[i],
        floors = h === west ? 1 : h === stair ? 2 : 3
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5)
        const door = (i === 8 && j === 6) || (i === 6 && j === 2) || (i === 3 && j === 1)
        for (let f = 0; f < floors; f++) {
          if (f === 0 && door) {
            k.at(x, threshold(k, site, face, x), 0, 0, () => glazedEntrance(k, 1.56, 2.52, grey, true))
          } else lights(k, x, 0.94 + f * (h / floors), Math.min(1.94, w / count - 0.57), 1.867, 3, 2, f + j)
        }
      }
    })
    onEdge(k, p[11], p[15], (w) => entrance(k, w))
    roofs(k, p)
    return true
  },
} satisfies BuildingDetail
