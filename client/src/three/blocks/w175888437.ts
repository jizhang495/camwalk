import type { Kit } from '../kit'
import { casement, graphite, iron, slopeWithDormers } from '../regional/bartonLakeParts'
import { curtains, glass, openWall, plane, quad, upright, type Spot } from '../regional/clareHallParts'
import { pipe } from '../regional/croftGardensParts'
import { coat } from '../regional/homeFinish'
import { surveyFrame, type Wall } from '../regional/surveyFrame'
import { arch, cut, face, gauged, reveal, ring } from '../regional/tenisonMasonry'
import { hole, type Hole } from '../regional/wychfieldParts'
import { lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// The Lake House, NP Architects for Crickmore, 2013–15. Both street
// photographs were taken on 2 July 2017. The garden and kitchen views
// show the stepped rear outline and glazed single-storey rooms.
// https://www.nparchitects.co.uk/portfolios/89-barton-road-single-dwelling/
const brick = coat('brick:#b3654e:#b18a77:0.65')
const red = brick.tint,
  tile = 'plain:#784e3f',
  wood = 'wood:#78543c',
  eaves = 5.51

function light(k: Kit, h: Hole, n: number, seed: number) {
  casement(k, h, n, seed)
  const x = (h.l + h.r) / 2,
    w = h.r - h.l
  // A wider opening light between two narrower sidelights.
  if (n === 3)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.206 * w, (h.y + h.Y) / 2, -0.09, 0.049, h.Y - h.y, 0.045, graphite)
    }
  gauged(k, x, h.Y, w, 0.135, 0.045, red)
}

function entrance(k: Kit, wall: Wall) {
  wall([0, 0], [5.58, 0], (w, base, grade) => {
    const x = 1.83,
      bottom = grade(x) + 0.055
    const door = { x, w: 1.38, sill: bottom, head: 2.54, rise: 0.29 }
    const window = hole(-0.89, 1.84, 0.73, 1.67)
    const a = ring(door),
      b = ring({ x: -0.89, w: 1.84, sill: window.y, head: window.Y })
    cut(
      k,
      [
        [-w / 2, base],
        [w / 2, base],
        [w / 2, 2.88],
        [-w / 2, 2.88],
      ],
      [a, b],
      red,
      0,
      brick.gain
    )
    reveal(k, b, 0, -0.14, red)
    light(k, window, 3, 2)
    // Short vaulted porch. The entry and glazed fan remain closed.
    arch(k, door, 0.17, red)
    reveal(k, a, 0, -1.03, red, 'flags:#b9b097')
    face(k, a, -1.031, '#332c26')
    k.box(x, (bottom + 2.1) / 2, -0.987, 1.08, 2.1 - bottom, 0.083, wood)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.59, (bottom + 2.17) / 2, -0.94, 0.112, 2.17 - bottom, 0.17, '#513426')
      for (const y of [0.6, 1.672]) {
        k.box(x + s * 0.246, y, -0.918, 0.41, 0.746, 0.036, 'wood:#4d3127')
        k.box(x + s * 0.246, y, -0.897, 0.343, 0.673, 0.031, wood)
      }
    }
    k.box(x, 2.13, -0.95, 1.25, 0.095, 0.149, wood)
    k.box(x, 1.128, -0.875, 0.34, 0.079, 0.044, 'metal:#ac9c84')
    k.cyl(x - 0.39, 1.176, -0.863, 0.041, 0.041, 0.12, 'metal:#bba478', 8)
    pipe(k, -w / 2 + 0.07, base, 2.79)
  })
  // The little roof above the door dies under the first-floor sills.
  plane(
    k,
    [
      [-0.14, -0.29, 2.73],
      [5.72, -0.29, 2.73],
      [5.72, 1.44, 3.51],
      [-0.14, 1.44, 3.51],
    ],
    tile
  )
  k.box(2.79, 2.696, 0.19, 5.86, 0.121, 0.22, iron)
  k.box(2.79, 3.494, -1.31, 5.51, 0.102, 0.28, 'zinc:#66666a')
  wall([0, 1.42], [0, 0], (w, base) => openWall(k, w, base, 2.88, [], red, [[-w / 2, 3.52]], 0.14, brick.gain))
  wall(
    [0, 1.42],
    [5.58, 1.42],
    (w) => {
      const pair = hole(-0.83, 1.8, 3.96, 1.21),
        one = hole(1.84, 0.69, 4, 1.16)
      openWall(k, w, 3.43, eaves, [pair, one], red, [], 0.14, brick.gain)
      light(k, pair, 3, 4)
      light(k, one, 1, 3)
    },
    3.43
  )
  wall([5.58, 1.42], [5.58, 0], (w) => openWall(k, w, 2.8, eaves, [], red, [], 0.14, brick.gain), 2.8)
  // Stop the ground floor at the left jamb of the attached garage.
  wall([5.58, 0], [9.88, 0], (w, base) => {
    const lights = [hole(0.72, 1.76, 0.73, 1.69), hole(0.72, 1.76, 3.86, 1.28)]
    openWall(k, w, base, eaves, lights, red, [], 0.14, brick.gain)
    lights.forEach((h, i) => light(k, h, 3, i + 1))
    k.box(-1.11, 2.11, 0.092, 0.093, 0.347, 0.171, 'metal:#464448')
    k.box(-1.11, 2.11, 0.183, 0.082, 0.235, 0.019, '#afb3ac')
  })
  wall([9.88, 0], [11.18, 0], (w) => openWall(k, w, 2.79, eaves, [], red, [], 0.14, brick.gain), 2.79)
}

function garage(k: Kit, wall: Wall) {
  wall([9.88, -0.09], [13.34, -0.09], (w, base) => {
    const h = hole(0.018, 2.19, 0.019, 2.11)
    openWall(k, w, base, 2.8, [h], red, [], 0.15, brick.gain)
    gauged(k, 0.018, h.Y, 2.2, 0.193, 0.018, red)
    quad(k, h.l, h.r, h.y, h.Y, -0.15, 'plank:#95725c')
    for (const s of [-1, 1]) {
      const x = 0.018 + s * 0.539
      glass(k, hole(x, 0.906, 1.472, 0.554), -0.121, {
        frame: '#8a6f58',
        lights: 4,
        bars: [0.5],
        bar: 0.038,
        tint: 'glass:#2f3436',
      })
      k.box(x, 1.399, -0.123, 1.07, 0.094, 0.052, 'wood:#7a5c43')
    }
    k.box(0.018, 1.058, -0.107, 0.071, 2.082, 0.092, 'wood:#82634a')
    pipe(k, w / 2 - 0.083, base, 2.66)
  })
  wall([9.88, 0], [9.88, -0.09], (w, base) => openWall(k, w, base, 2.8, [], red))
  wall([13.34, -0.09], [13.34, 8.74], (w, base) => {
    const a = w / 2
    openWall(
      k,
      w,
      base,
      2.8,
      [],
      red,
      [
        [a, 3.12],
        [-a + 0.63, 3.12],
      ],
      0.14,
      brick.gain
    )
    upright(
      k,
      [
        [-a + 0.63, 3.12],
        [-a + 5.95, 3.12],
        [-a + 2.83, 5.1],
      ],
      red
    )
    pipe(k, a - 0.12, base, 3.09)
  })
  plane(
    k,
    [
      [9.72, -0.43, 2.56],
      [13.53, -0.43, 2.56],
      [13.53, 0.54, 3.16],
      [9.72, 0.54, 3.16],
    ],
    tile
  )
  plane(
    k,
    [
      [11.11, 0.54, 3.16],
      [13.53, 0.54, 3.16],
      [13.53, 2.74, 5.1],
      [11.11, 2.74, 5.1],
    ],
    tile
  )
  plane(
    k,
    [
      [11.11, 5.86, 3.16],
      [13.53, 5.86, 3.16],
      [13.53, 2.74, 5.1],
      [11.11, 2.74, 5.1],
    ],
    tile
  )
  k.box(11.63, 2.519, 0.34, 3.88, 0.132, 0.232, iron)
  k.box(12.25, 3.084, -7.36, 2.33, 0.185, 3.04, 'zinc:#77736c')
}

// The rear kitchen has a timber island, bank of pale cupboards and
// black ovens. Leave the garden sightline open through the bi-folds.
function gardenRoom(k: Kit, kitchen: boolean) {
  lining(k, 5.24, 2.71, 5.41, '#d9d5c9', kitchen ? 'stone:#dfdbd2' : '#ad9e8f')
  if (kitchen) {
    const front = 'matte:#d7d3c8',
      glass = '#302f32'
    k.box(-2.26, 1.29, -3.19, 0.589, 2.58, 4.02, front)
    for (let i = 0; i < 7; i++) k.box(-1.948, 1.29, -1.32 - i * 0.636, 0.026, 2.58, 0.011, '#81776e')
    for (let i = 0; i < 3; i++) {
      const z = -2.28 - i * 0.636
      k.box(-1.931, 1.402, z, 0.046, 0.612, 0.599, glass)
      k.box(-1.897, 1.563, z, 0.04, 0.024, 0.524, 'metal:#8d8f88')
    }
    k.box(-0.35, 0.44, -3.37, 1.12, 0.89, 2.94, 'wood:#67513e')
    k.box(-0.35, 0.926, -3.37, 1.17, 0.063, 3.02, front)
    k.box(-0.35, 0.971, -3.36, 0.59, 0.019, 0.89, glass)
    k.box(-0.35, 2.579, -3.37, 1.249, 0.26, 3.12, front)
    k.box(-0.35, 2.442, -3.37, 0.67, 0.033, 0.72, 'metal:#61584d')
    k.box(0.22, 0.45, -4.25, 0.03, 0.8, 0.69, glass)
    for (let i = 0; i < 6; i++) k.box(0.243, 0.16 + i * 0.11, -4.25, 0.04, 0.021, 0.59, '#716257')
  } else {
    k.box(1.65, 0.344, -3.39, 1.05, 0.43, 2.74, '#756962')
    k.box(2.07, 0.719, -3.39, 0.24, 0.574, 2.74, '#756962')
    for (const z of [-4.26, -3.39, -2.52]) k.box(1.56, 0.58, z, 0.82, 0.168, 0.85, '#92847c')
    k.box(0.15, 0.37, -3.46, 1.04, 0.086, 1.68, 'wood:#a6865d')
    for (const z of [-4.12, -2.79]) k.box(0.15, 0.18, z, 0.92, 0.36, 0.09, wood)
    k.box(0, 1.73, -5.33, 2.31, 0.89, 0.038, '#677f7d')
    k.box(0.03, 1.47, -5.302, 2.16, 0.281, 0.032, '#bd9a62')
  }
}

function wings(k: Kit, wall: Wall) {
  // The two rooms meet the garden at different depths. Above them,
  // the hipped part runs back a little further on the eastern side.
  for (const west of [false, true]) {
    const [l, r, d] = west ? [5.83, 13.34, 15.55] : [0, 5.83, 18.34]
    wall([r, d], [l, d], (w, base) => {
      const x = west ? 0.42 : 0,
        h = hole(x, 4.22, 0.178, 2.536)
      openWall(k, w, base, 3.12, [h], red, [], 0.14, brick.gain)
      glass(k, h, -0.14, { frame: graphite, lights: 5, bar: 0.056, tint: 'plateGlass:#96aeb9' })
      curtains(k, h, 0.076)
      gauged(k, x, h.Y, h.r - h.l, 0.2, 0.021, red)
      k.at(x, 0.174, -0.146, 0, () => gardenRoom(k, west))
    })
    const start = west ? 11.63 : 12.61
    k.box((l + r) / 2, 3.108, -(d + start) / 2, r - l + 0.08, 0.143, d - start + 0.09, 'zinc:#8a827a')
    wall(
      [west ? 11.18 : 5.83, start],
      [l, start],
      (w) => {
        const lights = west
          ? [hole(-0.98, 1.48, 3.29, 1.82), hole(0.96, 1.48, 3.29, 1.82)]
          : [hole(0, 1.72, 4, 1.14)]
        openWall(k, w, 3.09, eaves, lights, red, [], 0.14, brick.gain)
        for (const h of lights) {
          glass(k, h, -0.14, { frame: graphite, lights: west ? 4 : 2, tint: 'plateGlass:#90a0ab' })
          curtains(k, h, west ? 0.31 : 0.6)
          quad(k, h.l, h.r, h.y, h.Y, -0.28, '#36302d')
          if (west) k.box((h.l + h.r) / 2, 4.21, 0.057, h.r - h.l + 0.083, 0.044, 0.071, iron)
        }
      },
      3.09
    )
  }
  wall([5.83, 15.55], [5.83, 18.34], (w, base) => openWall(k, w, base, 3.12, [], red, [], 0.14, brick.gain))
  wall([13.34, 8.74], [13.34, 15.55], (w, base) => openWall(k, w, base, 3.12, [], red, [], 0.14, brick.gain))
  k.box(12.26, 3.11, -10.19, 2.28, 0.148, 2.99, 'zinc:#8a827a')
  wall([5.83, 11.63], [5.83, 12.61], (w) => openWall(k, w, 3.13, eaves, [], red), 3.13)
  wall(
    [11.18, 0],
    [11.18, 11.63],
    (w) => {
      const h = hole(2.01, 0.77, 4.19, 0.85)
      openWall(k, w, 2.79, eaves, [h], red, [], 0.14, brick.gain)
      casement(k, h, 1, 0)
    },
    2.79
  )
  wall([0, 18.34], [0, 12.61], (w, base) => openWall(k, w, base, 3.12, [], red, [], 0.14, brick.gain))
  wall([0, 12.61], [0, 1.42], (w, base) => {
    const lights = [hole(-3.07, 0.84, 4.31, 0.72), hole(1.34, 0.83, 4.34, 0.71), hole(2.21, 0.87, 1.49, 0.87)]
    openWall(k, w, base, eaves, lights, red, [], 0.14, brick.gain)
    lights.forEach((h, i) => casement(k, h, 1, i))
  })
}

function hips(k: Kit) {
  const h = 5.36,
    H = 8.41
  const a: Spot = [-0.31, 1.19, h],
    b: Spot = [5.34, 1.19, h],
    c: Spot = [5.34, -0.31, h],
    d: Spot = [11.47, -0.31, h]
  const e: Spot = [11.47, 11.94, h],
    f: Spot = [6.17, 11.94, h],
    g: Spot = [6.17, 12.91, h],
    j: Spot = [-0.31, 12.91, h]
  const p: Spot = [2.68, 6.54, H],
    q: Spot = [8.61, 6.54, H],
    u: Spot = [8.61, 2.96, H]
  const v: Spot = [2.68, 9.14, H],
    w: Spot = [4.49, 9.14, H],
    r: Spot = [5.26, 6.54, H]
  slopeWithDormers(
    k,
    [a[0], b[0], a[1], h],
    [p[0], q[0], p[1], H],
    tile,
    [[4.43, 1.68, 2.64, 7.88, 3]],
    graphite
  )
  for (const face of [
    [c, d, u],
    [b, c, u, q],
    [d, e, q, u],
    [j, a, p, v],
    [f, g, w],
    [w, r, f],
    [p, r, w, v],
  ])
    plane(k, face, tile)
  k.at(0, 0, 0, Math.PI, () => {
    slopeWithDormers(
      k,
      [-e[0], -f[0], -e[1], h],
      [-q[0], -r[0], -q[1], H],
      tile,
      [[-7.68, 1.74, -10.65, 7.95, 3]],
      graphite
    )
    slopeWithDormers(
      k,
      [-g[0], -j[0], -g[1], h],
      [-w[0], -v[0], -w[1], H],
      tile,
      [[-3.48, 1.13, -11.96, 7.93, 2]],
      graphite
    )
  })
  for (const [start, end] of [
    [a, b],
    [b, c],
    [c, d],
    [d, e],
    [e, f],
    [f, g],
    [g, j],
    [j, a],
  ]) {
    const [x, z] = start,
      [X, Z] = end
    k.box((x + X) / 2, h - 0.058, -(z + Z) / 2, Math.abs(X - x) + 0.135, 0.125, Math.abs(Z - z) + 0.135, iron)
  }
}
export default {
  id: 'w175888437',
  name: 'The Lake House, 89 Barton Road',
  view: [-1257.511, 676.87, -1267.9, 698.09, 3.98],
  eaves,
  roofRise: 2.9,
  mass(k, site) {
    if (site.points.length !== 8) return false
    surveyFrame(k, site, 3, (wall) => {
      entrance(k, wall)
      garage(k, wall)
      wings(k, wall)
      hips(k)
    })
    return true
  },
} satisfies BuildingDetail
