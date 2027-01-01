import type { Kit } from '../kit'
import { glass, openWall, plane, quad, upright, type Spot } from '../regional/clareHallParts'
import { pipe } from '../regional/croftGardensParts'
import { surveyFrame, type Wall } from '../regional/surveyFrame'
import { hole, level, type Hole } from '../regional/wychfieldParts'
import { bistro } from './displayJoinery'
import type { BuildingDetail } from './types'

// The former Hat and Feathers is now private Darwin accommodation. The
// chamfer still has its joinery. The working entrances are on King's Road.
// https://www.darwin.cam.ac.uk/study/accommodation/flats/
const cream = 'paintedStock:#ffdfaa',
  stock = 'stock:#ebcdc1:#b9a899:0.54',
  black = '#262424',
  white = '#f4efe3',
  tile = 'plain:#403e42',
  eaves = 6.05

function casement(k: Kit, h: Hole, lights: number, clear = false, z = -0.12) {
  const x = (h.l + h.r) / 2,
    y = (h.Y + h.y) / 2
  glass(k, h, z, {
    frame: white,
    tint: clear ? 'plateGlass:#7b898b' : 'glass:#465451',
    lights: 2 * lights,
    bars: [0.2, 0.4, 0.6, 0.8],
    bar: 0.021,
  })
  for (let i = 0; i <= lights; i++)
    k.box(h.l + ((h.r - h.l) * i) / lights, y, z + 0.048, 0.067, h.Y - h.y, 0.063, white)
  for (const height of [h.y, h.Y - (h.Y - h.y) * 0.4, h.Y])
    k.box(x, height, z + 0.048, h.r - h.l, 0.069, 0.064, white)
  if (z < 0) k.box(x, h.y - 0.042, 0.016, h.r - h.l + 0.17, 0.08, 0.21, white)
}

function courses(k: Kit, w: number, base: number, doors: Hole[] = []) {
  let start = -w / 2
  for (const h of doors) {
    quad(k, start, h.l, base, 0.32, 0.018, black)
    start = h.r
  }
  quad(k, start, w / 2, base, 0.32, 0.018, black)
  for (const y of [3.06, 3.77]) {
    k.box(0, y - 0.037, 0.027, w + 0.04, 0.045, 0.074, '#ad8e6a')
    k.box(0, y, 0.033, w + 0.04, 0.068, 0.12, cream)
  }
  k.box(0, eaves - 0.035, 0, w + 0.09, 0.19, 0.35, black)
}

function corner(k: Kit, wall: Wall) {
  wall([0, 0], [3.71, 0], (w, base) => {
    const bay = hole(0, 2.09, 1.17, 1.65)
    const upper = [hole(-1.08, 0.48, 3.93, 1.51), hole(0, 1.04, 3.93, 1.51), hole(1.08, 0.48, 3.93, 1.51)]
    openWall(k, w, base, eaves, [bay, ...upper], cream, [], 0.12)
    k.at(0, 0, -0.12, Math.PI, () => openWall(k, w, 0.12, 2.98, [bay], '#d2c8b4', [], 0.05))
    upper.forEach((h, i) => casement(k, h, i === 1 ? 2 : 1))
    courses(k, w, base)
    // Five lights run around the shallow canted bay above a corbelled base.
    casement(k, hole(0, 1.53, bay.y, 1.65), 3, true, 0.43)
    for (const s of [-1, 1])
      k.at(0.9 * s, 0, 0.215, Math.atan2(0.43 * s, 0.275), () =>
        casement(k, hole(0, 0.51, bay.y, 1.65), 1, true, 0)
      )
    for (let i = 0; i < 6; i++) {
      const d = 0.12 + i * 0.068
      k.box(0, 0.63 + 0.091 * i, d / 2, 1.22 + i * 0.17, 0.095, d, cream)
    }
    k.box(0, 1.13, 0.22, 2.2, 0.09, 0.58, white)
    k.box(0, 2.89, 0.24, 2.31, 0.13, 0.65, black)
  })
  wall([3.71, 0], [5, 1.29], (w, base, grade) => {
    const door = hole(0, 1.24, grade(0) + 0.035, 2.82, 0.19),
      upper = hole(0, 0.62, 3.93, 1.51)
    openWall(k, w, base, eaves, [door, upper], cream, [], 0.12)
    courses(k, w, base, [door])
    casement(k, upper, 1)
    k.box(0, door.y + 1.41, -0.18, 1.24, 2.82, 0.08, 'wood:#d6d2c4')
    k.box(0, door.y + 0.55, -0.124, 0.9, 0.73, 0.048, 'wood:#e9e6da')
    k.box(0, 1.53, -0.24, w, 2.82, 0.06, '#d2c8b4')
    casement(k, hole(0, 0.86, door.y + 1.11, 1.43), 2, false, -0.075)
    for (const x of [-0.66, 0.66]) {
      k.box(x, door.y + 1.42, 0.026, 0.17, 2.83, 0.18, white)
      k.box(x, door.y + 0.16, 0.06, 0.21, 0.29, 0.22, white)
      k.box(x, 2.75, 0.11, 0.24, 0.18, 0.3, white)
    }
    k.box(0, 2.94, 0.13, 1.92, 0.12, 0.51, black)
  })
}

function kingsRoad(k: Kit, wall: Wall) {
  wall([5, 1.29], [7.12, 20.45], (w, base, grade) => {
    const at = (d: number) => d - 1.29 - w / 2
    const top = [2.6, 5.36, 8.12, 11.34, 14.98, 17.85, 19.45].map((d) =>
      hole(at(d), d > 17 ? 0.83 : 1.18, 3.93, 1.51)
    )
    const doors = [4.68, 12.7].map((d) => hole(at(d), 0.99, grade(at(d)) + 0.025, 2.74, 0.22))
    const lower = [2.6, 6.93, 8.12, 9.31, 15.58, 18.71].map((d) =>
      hole(at(d), d === 2.6 || d > 15 ? 1.35 : 0.77, 1.03, 1.72)
    )
    openWall(k, w, base, eaves, [...top, ...doors, ...lower], cream, [], 0.12)
    k.at(at(2.6), 0, -0.12, Math.PI, () =>
      openWall(k, 2.62, 0.12, 2.98, [hole(0, 1.35, 1.03, 1.72)], '#d2c8b4', [], 0.05)
    )
    courses(k, w, base, doors)
    top.forEach((h, i) => casement(k, h, i < 5 ? 2 : 1))
    lower.forEach((h, i) => casement(k, h, i === 0 || i >= 4 ? 2 : 1, i === 0))
    for (const h of doors) {
      const x = (h.l + h.r) / 2
      glass(k, h, -0.22, { frame: white, bars: [0.82], tint: 'glass:#1e2529' })
      k.box(x, h.y + 1.12, -0.14, 0.93, 2.24, 0.064, 'wood:#252426')
      for (const s of [-1, 1])
        for (const y of [0.62, 1.64]) k.box(x + s * 0.21, h.y + y, -0.097, 0.31, 0.88, 0.035, 'wood:#343031')
      k.box(x + 0.35, h.y + 1.1, -0.06, 0.053, 0.18, 0.06, 'metal:#b7a68a')
      k.box(h.l - 0.17, h.y + 1.44, 0.04, 0.12, 0.22, 0.08, black)
    }
    for (const d of [5.81, 17.22]) pipe(k, at(d), base, eaves)
    for (const d of [2.57, 4.43, 10.43, 14.65, 18.97])
      for (const y of [0.58, 3.44]) k.box(at(d), y, 0.014, 0.18, 0.13, 0.035, 'brick:#9c8678')
  })
  // The unpainted range at 1a and 1b has a recessed parking bay under
  // four small upper windows. The space remains outside the walking network.
  wall([7.12, 20.45], [8.25, 30.71], (w, base, grade) => {
    const upper = [-3.82, -1.4, 1.01, 3.56].map((x) => hole(x, 0.78, 3.51, 1.56))
    const parking = hole(-0.92, 7.49, grade(-0.92), 2.46, 1.16)
    openWall(k, w, base, 5.86, [parking, ...upper], stock, [], 0.14)
    for (const h of upper) {
      glass(k, h, -0.14, { frame: white, bars: [0.64] })
      k.box((h.l + h.r) / 2, h.y - 0.04, 0.02, 0.94, 0.085, 0.18, white)
    }
    quad(k, parking.l, parking.r, parking.y, parking.Y, -1.16, '#292427')
    for (const x of [-4.49, -0.88]) k.box(x, parking.y + 1.23, -0.11, 0.17, 2.46, 0.2, 'metal:#d3c7ba')
    k.box(0, 5.78, 0, w + 0.1, 0.16, 0.28, black)
    pipe(k, 4.88, base, 5.86)
  })
}

// Darwin Accommodation Handbook 2023–24 p.20, Flat 1. The dining table
// sits in the bay between the kitchen and the sofa by the corner.
function flat(k: Kit) {
  const oak = 'wood:#ad835b',
    plaster = '#827964'
  const outline: [number, number][] = [
    [0, -0.02],
    [3.71, -0.02],
    [4.99, -1.31],
    [5.27, -3.94],
    [0, -3.94],
  ]
  level(k, outline, 0.13, oak)
  level(k, outline, 2.97, plaster, true)
  k.box(2.64, 1.48, -3.92, 5.27, 2.96, 0.08, plaster)
  k.box(0.09, 1.48, -1.99, 0.1, 2.96, 3.87, plaster)
  k.box(1.96, 1.21, -3.85, 0.98, 2.16, 0.07, 'wood:#826951')
  for (const x of [1.46, 2.46]) k.box(x, 1.22, -3.79, 0.064, 2.19, 0.08, oak)
  k.box(1.96, 2.32, -3.79, 1.06, 0.07, 0.08, oak)
  k.box(2.27, 1.24, -3.8, 0.14, 0.047, 0.061, 'metal:#bbaf99')
  k.at(1.95, 0.13, -0.86, 0.19, () => bistro(k, oak, '#586d74'))
  k.box(0.48, 0.55, -1.88, 0.66, 0.84, 3.32, 'wood:#ddd2bb')
  k.box(0.5, 1, -1.88, 0.71, 0.06, 3.35, 'stone:#65605c')
  for (const d of [0.55, 1.27, 1.99, 2.71, 3.37]) k.box(0.83, 0.87, -d, 0.043, 0.035, 0.24, 'metal:#65615d')
  for (const x of [0.32, 0.63]) for (const d of [2.55, 2.88]) k.cyl(x, 1.04, -d, 0.123, 0.123, 0.02, black, 8)
  k.box(0.37, 1.94, -2.47, 0.44, 0.67, 1.9, oak)
  for (const d of [1.82, 2.47, 3.12]) k.box(0.61, 1.93, -d, 0.04, 0.61, 0.61, 'wood:#8d6e49')
  k.cyl(0.47, 1.15, -1.76, 0.074, 0.117, 0.24, 'metal:#a4a8aa', 8)
  k.cyl(0.47, 1.29, -1.76, 0.076, 0.079, 0.04, black, 8)
  k.box(4.35, 0.37, -2.55, 1.04, 0.48, 1.97, '#625957')
  k.box(4.77, 0.8, -2.55, 0.19, 0.67, 1.98, '#756861')
  for (const d of [2.11, 2.98]) k.box(4.26, 0.63, -d, 0.83, 0.16, 0.84, '#9d8471')
  k.box(3.42, 1.85, -3.86, 1.18, 0.71, 0.05, oak)
  k.box(3.42, 1.85, -3.82, 1.03, 0.59, 0.027, '#739294')
  k.box(3.42, 1.71, -3.8, 1.03, 0.26, 0.019, '#b08259')
  k.box(3.42, 1.32, -3.72, 1.57, 0.056, 0.28, oak)
  for (const [i, color] of ['#4c5957', '#ba9458', '#8c7668', '#6f4537', '#6c837d'].entries()) {
    const h = 0.19 + (i % 3) * 0.04
    k.box(2.81 + i * 0.064, 1.35 + h / 2, -3.7, 0.061, h, 0.16, color)
  }
  k.cyl(2, 2.51, -1.39, 0.12, 0.27, 0.26, '#d1a56d', 8)
  k.box(2, 2.81, -1.39, 0.017, 0.34, 0.017, black)
}

function cover(k: Kit, wall: Wall) {
  const p: Spot = [2.4, 2.43, 7.7],
    q: Spot = [4.18, 20.45, 7.84],
    r: Spot = [5.27, 30.96, 7.84]
  const a: Spot = [-0.14, -0.16, eaves],
    b: Spot = [3.8, -0.16, eaves],
    c: Spot = [5.16, 1.21, eaves]
  const d: Spot = [7.28, 20.45, eaves],
    f: Spot = [-0.35, 20.45, eaves]
  const slopes: Spot[][] = [
    [a, b, p],
    [b, c, p],
    [c, d, q, p],
    [f, a, p, q],
    [d, [8.42, 30.88, 5.86], r, q],
    [[-0.16, 31.46, 4.65], f, q, r],
  ]
  for (const ring of slopes) plane(k, ring, tile)
  wall([8.25, 30.71], [-0.02, 31.32], (w, base) => {
    const lights = [-2.65, 0, 2.41].map((x) => hole(x, 1.02, 1.11, 1.42))
    openWall(k, w, base, 4.65, lights, stock, [
      [-1.08, 7.84],
      [-w / 2, 5.86],
    ])
    lights.forEach((h) => glass(k, h, -0.14, { frame: white, lights: 2 }))
  })
  wall([-0.02, 31.32], [-0.21, 18.06], (w, base) => {
    openWall(k, w, base, 4.65, [], stock)
    upright(
      k,
      [
        [-w / 2, 4.65],
        [w / 2, 4.65],
        [w / 2, 6.05],
        [w / 2 - 2.4, 6.05],
      ],
      stock
    )
  })
  wall([-0.21, 18.06], [0, 0], (w, base) => openWall(k, w, base, eaves, [], cream))
  for (const [u, d] of [
    [2.44, 3.32],
    [2.96, 8.99],
    [4.2, 20.32],
  ]) {
    k.box(u, 7.44, -d, 0.76, 1.96, 0.81, stock)
    for (const y of [8.17, 8.41]) k.box(u, y, -d, 0.91, 0.14, 0.96, stock)
    for (const s of [-1, 1]) k.cyl(u + 0.2 * s, 8.63, -d, 0.117, 0.14, 0.31, 'stone:#71604e', 8)
  }
}

const model: BuildingDetail = {
  id: 'w161903770',
  name: "1 King's Road (Darwin College)",
  view: [-887.54, 797.27, -884.61, 804.09, 2.82],
  wall: cream,
  eaves,
  roofRise: 1.65,
  mass(k, site) {
    if (site.points.length !== 5) return false
    surveyFrame(k, site, 2, (wall) => {
      corner(k, wall)
      kingsRoad(k, wall)
      flat(k)
      cover(k, wall)
    })
    return true
  },
}
export default model
