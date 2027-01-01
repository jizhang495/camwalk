import { terrainHeight } from '@camwalk/shared'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { broadTree } from '../regional/castleEndTrees'
import { kiteGlass } from '../regional/kiteJoinery'
import { parkedCar } from '../regional/parking'
import { pave } from '../regional/placeParts'
import { tub } from '../regional/portugalDoors'
import {
  cars,
  entrance,
  origin,
  pubPoint,
  shrubs,
  signpost,
  trees,
  walls,
  yaw,
} from '../regional/rupertBrookePlan'
import { brasserie } from '../regional/rupertBrookeRooms'
import { archedHead as soffit } from './botolphDoors'
import { masonry, opening, panel, sash, type Opening } from './botolphMasonry'
import { bistro } from './displayJoinery'
import { archedHead, rainpipe } from './millLaneJoinery'
import { hip } from './pembrokeCourts'
import { spray } from './planting'
import type { BuildingDetail } from './types'

// The Rupert Brooke, 2–4 Broadway, Grantchester.
// https://www.geograph.org.uk/photo/6975700 27 Sep 2021, courtyard and terrace
// https://www.geograph.org.uk/photo/5716435 25 Mar 2018, west and rear roofs
// https://www.geograph.org.uk/photo/6197686 22 Jun 2019, entrance and east glass
// https://therupertbrooke.com/about-us/ 2024 operator, replacement fascia
const stock = 'stock:#fff5db:#c5bca8:0.48'
const slate = 'slate:#8b8c8c'
const timber = 'weatheredOak:#a5805f'
const trim = '#e5e4d7'
const metal = 'metal:#565551'
const base = -0.65
const quarterTurn = Math.PI / 2

// Low, overhanging hipped roof. The two stacks break the main ridge.
function houseRoof(k: Kit) {
  k.at(9.25, 0, -0.45, 0, () => {
    hip(k, 16.64, 7.04, 4.75, 1.84, slate)
    k.box(0, 4.69, 0, 16.58, 0.12, 7.01, '#696156')
    for (const s of [-1, 1]) {
      k.box(0, 4.72, s * 3.52, 16.67, 0.124, 0.141, metal)
      k.box(s * 8.32, 4.72, 0, 0.141, 0.124, 7.06, metal)
      for (const t of [-1, 1]) k.rod(s * 4.8, 6.59, 0, s * 8.32, 4.75, t * 3.52, 0.052, 'metal:#979183', 6)
    }
  })
  for (const [x, top] of [
    [6, 7.88],
    [13.42, 7.64],
  ]) {
    k.box(x, (top + 6.31) / 2, -0.45, 0.78, top - 6.31, 0.57, 'stock:#b09b7e')
    for (const y of [top - 0.198, top - 0.058]) k.box(x, y, -0.45, 0.866, 0.092, 0.673, 'stock:#c9b491')
    for (const s of [-1, 1]) {
      k.cyl(x + s * 0.184, top + 0.186, -0.45, 0.122, 0.152, 0.396, '#bfaa85', 8)
      k.cyl(x + s * 0.184, top + 0.364, -0.45, 0.15, 0.15, 0.083, '#d3b98b', 8)
      k.cyl(x + s * 0.184, top + 0.411, -0.45, 0.097, 0.097, 0.014, '#433e34', 8)
    }
  }
}

function casement(k: Kit, o: Opening, glass: string) {
  const { x, w, head, sill, depth } = o
  const h = head - sill,
    y = (head + sill) / 2
  panel(k, x, y, -depth, w, h, glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.036), y, -depth + 0.024, 0.072, h, 0.086, trim)
    k.box(x, y + s * (h / 2 - 0.036), -depth + 0.024, w, 0.072, 0.086, trim)
  }
  k.box(x, y, -depth + 0.027, 0.032, h - 0.108, 0.054, trim)
  for (const f of [0.25, 0.5, 0.75])
    k.box(x, sill + h * f, -depth + 0.032, w - 0.108, f === 0.5 ? 0.065 : 0.028, 0.061, trim)
  k.box(x, sill - 0.039, -0.015, w + 0.134, 0.077, 0.295, 'honedStone:#b1a991')
}

// Palladian window facing Broadway, with the fanlight recessed back to
// the glazing line. Keep the individual side lights open to the room.
function broadway(k: Kit) {
  const lights = [
    opening(-0.923, 0.676, 0.48, 2.03),
    opening(0, 0.928, 0.48, 2.494),
    opening(0.923, 0.676, 0.48, 2.03),
  ]
  const upper = opening(0, 0.89, 3.02, 4.327)
  masonry(k, 6.3, base, 4.75, stock, [...lights, upper])
  const centre = lights[1]
  soffit(k, centre, stock)
  archedHead(k, 0, 2.03, centre.w - 0.06, 0.434, 0.054, trim, kiteGlass, -0.16, 5)
  for (const o of lights) {
    casement(k, { ...o, head: 2.03 }, kiteGlass)
    if (o.x) k.box(o.x, 2.138, 0.008, 0.862, 0.218, 0.052, 'honedStone:#bfb8a9')
  }
  k.box(0, 2.506, 0.036, 0.197, 0.21, 0.092, '#c8c0af')
  sash(k, upper, '#495253')
  rainpipe(k, -2.935, 4.685)
}

function oldHouse(k: Kit) {
  houseRoof(k)
  k.at(1.3, 0, -0.45, -quarterTurn, () => broadway(k))
  k.at(17.2, 0, -0.45, quarterTurn, () => {
    const lights = [-1.64, 1.64].map((x) => opening(x, 1.02, 3.04, 4.35))
    masonry(k, 6.3, base, 4.75, stock, lights)
    for (const o of lights) sash(k, o, '#475355')
    rainpipe(k, 2.92, 4.685)
  })
  k.at(9.25, 0, -3.6, Math.PI, () => {
    const lights = [-6.86, -1.64, 2.36, 6.89].map((x) => opening(x, 0.99, 3.06, 4.32))
    masonry(k, 15.9, base, 4.75, stock, lights)
    for (const o of lights) sash(k, o, '#454e52')
  })
  k.at(9.25, 0, 2.7, 0, () => {
    const lights = [-4.93, -2.71, 4.12, 5.9].map((x) => opening(x, 1.113, 3.154, 4.42))
    const doors = opening(0.57, 2.26, 3.089, 4.505)
    masonry(k, 15.9, 2.6, 4.75, stock, [...lights, doors])
    for (const o of lights) sash(k, o, '#484f50', false, o.x < -4 ? 0.32 : 0)
    sash(k, doors, '#454849')
    k.box(doors.x, 3.805, -0.098, 0.108, 1.392, 0.071, trim)
    for (const [x, width] of [
      [-7.25, 1.4],
      [7.61, 0.68],
    ])
      k.box(x, 0.98, -0.09, width, 3.25, 0.18, stock)
  })
}

// Horizontal painted boards wrap the entrance and the stepped parapet.
// The shadow under each board runs continuously past the door head.
function weatherboards(k: Kit, width: number, low: number) {
  k.box(0, (3.47 + low) / 2, -0.09, width, 3.47 - low, 0.18, 'weatheredOak:#8daca8')
  for (let y = 3.45; y > low + 0.04; y -= 0.127) panel(k, 0, y, 0.005, width, 0.014, '#516360')
  k.box(0, 3.46, -0.078, width, 0.042, 0.206, metal)
}

function entry(k: Kit, floor: number) {
  const gap = 1.72
  for (const [l, r] of [
    [2.7, entrance - gap / 2],
    [entrance + gap / 2, 9.05],
  ])
    k.at((l + r) / 2, 0, 7.05, 0, () => weatherboards(k, r - l, base))
  k.at(2.7, 0, 4.875, -quarterTurn, () => weatherboards(k, 4.35, base))
  k.at(entrance, 0, 7.05, 0, () => {
    weatherboards(k, gap, 2.27)
    k.sign(0, 2.679, 0.026, 3.48, 0.326, 'THE RUPERT BROOKE', 'transparent', '#fbf8e9', 0, {
      font: 'Georgia',
      height: 0.84,
      weight: 650,
      raised: true,
      border: false,
    })
    k.box(0, 2.209, -0.069, gap, 0.131, 0.204, timber)
    for (const s of [-1, 1]) {
      k.box(s * 0.812, 0.786, -0.069, 0.098, 2.788, 0.204, timber)
      // Both leaves fold inward against the sides of the opening.
      k.at(s * 0.747, floor, -0.557, -s * quarterTurn, () => {
        panel(k, 0, 1.114, 0, 0.717, 2.12, kiteGlass)
        for (const side of [-1, 1]) {
          k.box(side * 0.349, 1.108, 0, 0.066, 2.216, 0.065, timber)
          k.box(0, 1.108 + side * 1.058, 0, 0.635, 0.101, 0.066, timber)
        }
        k.box(-s * 0.283, 1.096, 0.071, 0.029, 0.49, 0.033, metal)
      })
      k.box(s * 2.614, 1.726, 0.061, 0.126, 0.336, 0.126, metal)
      k.box(s * 2.614, 1.726, 0.127, 0.093, 0.256, 0.016, 'light:#fbebc7')
    }
  })
}

function glassBay(k: Kit, width: number, count: number) {
  weatherboards(k, width, 2.29)
  k.box(0, -0.202, -0.092, width, 0.61, 0.184, stock)
  panel(k, 0, 1.145, -0.113, width, 2.115, kiteGlass)
  for (const y of [0.132, 2.233]) k.box(0, y, -0.097, width, 0.117, 0.15, timber)
  for (let i = 0; i <= count; i++)
    k.box((width - 0.146) * (i / count - 0.5), 1.213, -0.076, 0.146, 2.24, 0.178, timber)
}

function rail(k: Kit, width: number) {
  panel(k, 0, 3.823, 0, width, 0.698, kiteGlass)
  k.box(0, 4.179, 0, width + 0.03, 0.035, 0.043, 'metal:#949c97')
  const n = Math.ceil(width / 1.28)
  for (let i = 1; i <= n; i++) k.box(width * (i / n - 0.5), 3.814, 0, 0.012, 0.69, 0.02, '#798e8b')
}

function terrace(k: Kit) {
  k.at(12.785, 0, 8.18, 0, () => {
    glassBay(k, 7.47, 6)
    k.box(0, 2.316, 0.103, 7.39, 0.142, 0.218, '#ded3b6')
    k.box(0, 2.23, 0.48, 7.31, 0.048, 0.83, '#e8dab8', 0.147)
    for (const s of [-1, 1]) k.rod(s * 3.34, 2.018, 0, s * 3.34, 2.134, 0.87, 0.024, metal, 5)
  })
  k.at(9.05, 0, 7.615, -quarterTurn, () => glassBay(k, 1.13, 1))
  k.at(16.52, 0, 5.44, quarterTurn, () => glassBay(k, 5.48, 4))
  // Stop the slab edges within the cladding on the three returns.
  k.box(6.011, 2.989, 4.85, 6.382, 0.358, 4.3, 'weatheredOak:#926b50')
  k.box(12.801, 2.989, 5.41, 7.198, 0.358, 5.42, 'weatheredOak:#926b50')
  k.at(5.995, 0, 6.926, 0, () => rail(k, 6.35))
  k.at(12.785, 0, 8.056, 0, () => rail(k, 7.23))
  k.at(2.82, 0, 4.813, -quarterTurn, () => rail(k, 4.226))
  k.at(9.17, 0, 7.491, -quarterTurn, () => rail(k, 1.13))
  k.at(16.4, 0, 5.378, quarterTurn, () => rail(k, 5.356))
  for (const [x, z] of [
    [4.72, 5.88],
    [7.485, 5.88],
    [11.36, 6.89],
    [14.42, 6.89],
  ])
    k.at(x, 3.168, z, 0, () => bistro(k, '#987457', '#76a594'))
  for (const [x, z] of [
    [3.32, 4.73],
    [8.49, 6.49],
    [9.69, 7.54],
    [15.83, 7.53],
  ]) {
    k.cyl(x, 3.407, z, 0.261, 0.211, 0.48, metal, 9)
    k.cyl(x, 3.847, z, 0.031, 0.052, 0.51, '#6f5240', 6)
    k.ball(x, 4.235, z, 0.363, 0.406, 0.373, 'foliage:#5b7746')
    spray(k, x, 4.276, z + 0.212, 0.331)
  }
}

// Lower ranges behind the public bar. Their service doors are closed.
function rear(k: Kit) {
  for (const [x, w, rise] of [
    [6.18, 5.76, 1.62],
    [11.98, 5.84, 2.58],
  ]) {
    k.at(x, 0, -8.86, quarterTurn, () => {
      hip(k, 10.91, w + 0.312, 3.22, rise, slate)
      k.box(0, 3.172, 0, 10.88, 0.113, w + 0.304, '#786f61')
    })
  }
  k.at(3.3, 0, -8.86, -quarterTurn, () => {
    const large = opening(-1.91, 1.51, 0.178, 2.564)
    const small = opening(1.96, 1.073, 0.827, 2.531)
    masonry(k, 10.52, base, 3.22, stock, [large, small])
    sash(k, large, '#465156')
    sash(k, small, '#485151')
    rainpipe(k, -4.92, 3.13)
  })
  k.at(14.9, 0, -8.86, quarterTurn, () => {
    const lights = [-2.87, -0.413].map((x) => opening(x, 1.26, 1.23, 2.59))
    const door = opening(3.56, 1.08, -0.244, 2.34)
    masonry(k, 10.52, base, 3.22, stock, [...lights, door])
    for (const o of lights) sash(k, o, '#586165', true)
    panel(k, 3.56, 1.048, -0.16, 1.08, 2.584, '#535650')
    k.box(3.89, 1.093, -0.085, 0.136, 0.041, 0.091, metal)
    rainpipe(k, 4.97, 3.133)
  })
  k.at(9.1, 0, -14.12, Math.PI, () => {
    const lights = [-3.97, 0.113, 3.83].map((x) => opening(x, 1.13, 1.06, 2.58))
    masonry(k, 11.6, base, 3.22, stock, lights)
    for (const o of lights) sash(k, o, '#475252')
  })
}

function forecourt(k: Kit, grade: (x: number, z: number) => number) {
  for (const {
    centre: [x, z],
    width,
    yaw,
  } of walls)
    k.at(x, grade(x, z), z, yaw, () => {
      k.box(0, 0.476, 0, width, 1.32, 0.25, 'stock:#ffda94:#c7aa82:0.54')
      k.box(0, 1.171, 0, width + 0.053, 0.097, 0.282, 'stock:#ffe2b2')
    })
  for (const [i, [x, z]] of shrubs.entries()) {
    const y = grade(x, z)
    tub(k, x, z, y, 0.469)
    if (i === 0 || i === 1) {
      k.cyl(x, y + 0.907, z, 0.035, 0.043, 1.051, '#715539', 6)
      k.ball(x, y + 1.509, z, 0.386, 0.364, 0.365, 'foliage:#587837')
      spray(k, x, y + 1.524, z + 0.22, 0.314)
    }
  }
}

// The pub board and street lamp stand separately on the verge.
// https://www.geograph.org.uk/photo/7029488 27 Nov 2021, reverse view
function pubBoard(k: Kit) {
  k.box(0, 1.439, 0, 0.162, 3.04, 0.162, 'weatheredOak:#918473')
  k.box(0, 3.654, 0, 1.031, 1.563, 0.119, '#787870')
  k.box(0, 4.46, 0, 1.146, 0.074, 0.194, metal)
  for (const angle of [0, Math.PI])
    k.at(0, 0, 0, angle, () => {
      panel(k, 0, 3.654, 0.064, 0.979, 1.507, '#eee7d6')
      for (const [i, text] of ['THE RUPERT', 'BROOKE'].entries())
        k.sign(0, 3.425 - 0.162 * i, 0.072, 0.902, 0.133, text, 'transparent', '#514f45', 0, {
          font: 'Georgia',
          border: false,
        })
      k.box(0, 4.355, 0.156, 0.826, 0.039, 0.098, metal)
      k.tri([-0.18, 3.708, 0.074], [0.247, 4.205, 0.074], [0.074, 3.808, 0.074], '#766743')
      k.tri([-0.18, 3.708, 0.074], [-0.126, 4.016, 0.074], [0.247, 4.205, 0.074], '#586954')
      k.rod(-0.264, 3.614, 0.078, 0.17, 4.116, 0.078, 0.012, '#5e5137', 5)
    })
}

// OSM w179316405. Carry the service lane w387622976 up to the entrance,
// keeping the paving below the newer dining terrace and the public footway.
function carPark(k: Kit) {
  pave(
    k,
    [
      [1.96, 13.07],
      [7.13, 24.15],
      [45, 13.52],
      [41.7, 5.6],
      [32.58, 7.66],
      [32.11, -13.45],
      [19.6, -12.85],
      [19.91, 0.16],
      [17.14, 0.38],
      [17.14, 2.7],
      [16.44, 2.7],
      [16.44, 8.07],
      [9, 8.07],
      [9, 7],
      [2.69, 7],
      [2.69, 2.69],
      [1.21, 2.69],
      [1.21, 8.39],
    ],
    -0.018,
    'asphalt:#b7afa0'
  )
  for (let i = 0; i < 6; i++) {
    const x = 18.08 + 2.6 * i
    pave(
      k,
      [
        [x, 3.1],
        [x, 7.84],
        [x + 0.084, 7.84],
        [x + 0.084, 3.1],
      ],
      -0.008,
      '#d3d0c2'
    )
  }
  // In the view from High Street these two crowns meet behind the terrace.
  for (const { at, h, crown, clear, girth, kind } of trees)
    broadTree(k, {
      at,
      h: h - 0.4,
      r: crown * 0.46,
      clear,
      girth,
      tints: ['#80995b', '#6b8645', '#8ca455', '#54753b'],
      bark: '#706256',
      limbs: 11,
      sprays: 40,
      size: 0.66 + h * 0.092,
      tight: 1.025,
      stems: kind === 'forked' ? 3 : 1,
    })
}

export default {
  id: 'w179316433',
  name: 'The Rupert Brooke, Grantchester',
  aliases: ['Rupert Brooke', '2–4 Broadway, Grantchester'],
  view: [-1647.5, 2557.45, -1639.64, 2548.95, 2.65],
  eaves: 4.75,
  roofRise: 1.84,
  roof: slate,
  wall: stock,
  mass(k, site) {
    if (site.points.length !== 12) return false
    const level = foundationLevel(site)
    const grade = (x: number, z: number) =>
      k.scope === 'building' ? 0 : terrainHeight(...pubPoint(x, z)) - level + 0.036
    k.at(origin[0], 0, origin[1], yaw, () => {
      oldHouse(k)
      rear(k)
      entry(k, grade(entrance, 7.05))
      terrace(k)
      brasserie(k, grade)
      forecourt(k, grade)
      if (k.scope !== 'building') {
        carPark(k)
        k.at(signpost[0], grade(...signpost) - 0.036, signpost[1], 0, () => pubBoard(k))
      }
    })
    if (k.scope !== 'building')
      for (const { x, z, paint } of cars)
        parkedCar(k, { centre: pubPoint(x, z), yaw: paint ? yaw : yaw + Math.PI, paint, scale: 1, height: 1 })
    return true
  },
} satisfies BuildingDetail
