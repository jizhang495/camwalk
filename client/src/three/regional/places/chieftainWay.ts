import type { Feature } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { coat, panel as masonry } from '../homeFinish'
import type { Place } from '../placePainters'
import { pave, pitched, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { along, cabinet, coach, edge, longYaw, stems, yaw } from './plans/chieftainWay'

const stock = coat('gault:#e1cc9e')
const peach = coat('render:#e0bda1')
const metal = 'metal:#3e403e'
const trim = 'enamel:#eeeae1'
const sill = 'castConcrete:#c6b289'
const slate = 'slate:#80858b'

function casement(
  k: Kit,
  x: number,
  y: number,
  w = 1.218,
  h = 1.253,
  frame = trim,
  lights = 2,
  transom = false
) {
  k.box(x, y, 0.037, w + 0.073, h + 0.073, 0.088, '#796b57')
  k.box(x, y, 0.085, w, h, 0.082, frame)
  const span = (w - 0.043) / lights
  for (let i = 0; i < lights; i++)
    windowGlass(
      k,
      x + (i - (lights - 1) / 2) * span,
      y,
      0.131,
      span - 0.094,
      h - 0.153,
      Math.round(16 + x * 3 + y)
    )
  if (transom || frame !== trim) k.box(x, y, 0.144, w - 0.073, 0.041, 0.035, frame)
  k.box(x, y - h / 2 - 0.088, 0.099, w + 0.185, 0.137, 0.254, sill)
}

function entrance(k: Kit, x: number) {
  k.box(x, 1.122, 0.05, 1.091, 2.269, 0.119, '#9f8b69')
  k.box(x, 1.104, 0.093, 1.032, 2.216, 0.094, trim)
  k.box(x, 1.068, 0.148, 0.916, 2.102, 0.056, 'enamel:#e1dcd0')
  k.box(x, 1.659, 0.175, 0.193, 0.249, 0.047, trim)
  windowGlass(k, x, 1.659, 0.201, 0.135, 0.185, 5)
  k.box(x, 0.849, 0.195, 0.307, 0.064, 0.046, metal)
  k.box(x - 0.403, 1.022, 0.211, 0.126, 0.053, 0.083, metal)
  k.box(x, 2.32, 0.348, 1.429, 0.073, 0.788, 'metal:#857765')
  for (const s of [-1, 1]) k.box(x + 0.531 * s, 2.26, 0.251, 0.049, 0.084, 0.537, metal)
  k.box(x, 0.043, 0.276, 1.187, 0.098, 0.633, sill)
}

// Two-storey coach house on the west of the tall gable. The false
// lights at street level are blind recesses in the peach render.
function fortyFive(k: Kit, site: Feature) {
  const split = 2.747,
    h = 5.071
  walls(k, site, h, ({ w }, base, i) => {
    if (i === 1) return
    masonry(k, -w / 2, w / 2, base, split, 0, peach)
    masonry(k, -w / 2, w / 2, split, h, 0, stock)
    k.box(0, split, 0.025, w, 0.133, 0.107, sill)
    if (i === 0)
      for (const x of [-4.558, -1.468, 1.534, 4.589]) {
        casement(k, x, 4.083)
        k.box(x, 1.071, 0.047, 2.522, 2.211, 0.113, '#725a45')
        k.box(x, 1.048, 0.11, 2.407, 2.146, 0.072, trim)
        for (let j = 0; j < 8; j++) k.box(x, 0.185 + j * 0.253, 0.151, 2.368, 0.012, 0.012, '#aba394')
        k.box(x, 0.942, 0.167, 0.17, 0.039, 0.036, metal)
      }
  })
  const [x, z] = coach(0, 0)
  k.at(x, 0, z, yaw, () => {
    k.at(6.271, 0, -3.833, 0, () =>
      pitched(k, {
        w: 6.283,
        d: 3.839,
        eaves: h,
        ridge: 8.404,
        over: 0.126,
        verge: 0.086,
        wall: stock.tint,
        finish: slate,
        trim: '#625c54',
      })
    )
    for (const u of [1.683, 4.393, 7.814, 11.052]) casement(k, u, 4.056, 1.218, 1.183)
    casement(k, 1.644, 1.313, 1.625, 1.368)
    k.box(1.626, 2.344, 0.347, 2.478, 0.061, 0.703, 'metal:#8b8069')
    for (const u of [4.28, 8.285, 11.045]) {
      k.box(u, 1.292, 0.004, 1.263, 1.356, 0.035, 'render:#bc9979')
      k.box(u, 1.284, 0.025, 1.203, 1.346, 0.015, 'render:#d9b38e')
      k.box(u, 0.593, 0.092, 1.389, 0.109, 0.227, sill)
    }
    entrance(k, 6.24)
    k.box(5.348, 1.844, 0.137, 0.186, 0.214, 0.22, 'enamel:#dccfb7')
    k.box(7.099, 0.842, 0.134, 0.449, 0.68, 0.273, 'enamel:#e7dece')
    k.box(7.099, 0.244, 0.229, 0.043, 0.614, 0.051, metal)
    k.box(12.182, 2.542, 0.089, 0.066, 5.105, 0.071, metal)
    // A narrow parapet projects beyond the slate on the last gable.
    for (const s of [-1, 1]) {
      k.rod(12.398, 5.287, -3.831 + 3.96 * s, 12.398, 8.674, -3.831, 0.169, stock.tint, 4)
      k.rod(12.398, 5.372, -3.831 + 3.96 * s, 12.398, 8.764, -3.831, 0.187, sill, 4)
      for (let j = 0; j < 4; j++)
        k.box(12.391, 4.784 + j * 0.141, -3.821 + s * (3.823 + j * 0.044), 0.423, 0.133, 0.248, stock.tint)
    }
  })
}

// The slim weathered timber bay is centred on the otherwise blind
// end of the taller range. The lower roof and opening rhythm
// facing the other arm of Chieftain Way have to be inferred.
function silverBay(k: Kit) {
  k.box(0, 4.146, 0.196, 2.129, 8.396, 0.485, '#756a60')
  for (let j = -6; j <= 6; j++)
    k.box(j * 0.164, 4.156, 0.21, 0.154, 8.339, 0.484, j % 3 ? '#a49a8a' : '#90877b')
  k.box(0, 8.348, 0.221, 2.223, 0.11, 0.593, 'metal:#99968d')
  k.at(0, 0, 0.453, 0, () => {
    for (const y of [1.297, 4.152, 6.953]) casement(k, 0, y, 1.416, 1.217)
  })
  for (const x of [-2.614, 2.632])
    for (const y of [2.327, 5.068, 7.717]) {
      k.box(x, y, 0.052, 0.107, 0.145, 0.116, metal)
    }
}

function tallerRange(k: Kit, site: Feature) {
  const wing = (start: number, end: number, tall: boolean) => {
    const h = tall ? 8.461 : 5.484
    const depth = 8.543
    const mid = (start + end) / 2
    const ring = [along(start, 0), along(end, 0), along(end, -depth), along(start, -depth)]
    walls(
      k,
      site,
      h,
      ({ w }, base, i) => {
        masonry(k, -w / 2, w / 2, base, h, 0, stock)
        if (i === 1 && tall) silverBay(k)
        if (i === 3 && !tall) for (const y of [1.448, 4.051]) casement(k, 0.672, y)
        if (i === 0 || i === 2) {
          // The first part of the rear wall adjoins the coach house.
          const count = tall ? 5 : 3
          for (let j = 0; j < count; j++) {
            if (i === 2 && tall && j < 3) continue
            const x = w * ((j + 0.5) / count - 0.5)
            const atDoor = i === 0 && j === 1
            if (atDoor) entrance(k, x)
            else casement(k, x, 1.488, 1.379)
            casement(k, x, 4.095, atDoor ? 0.97 : 1.388)
            if (tall) casement(k, x, 6.947, 1.347)
          }
        }
      },
      ring
    )
    const [x, z] = along(mid, -depth / 2)
    const ridge = tall ? 11.824 : 8.105
    k.at(x, 0, z, longYaw, () => {
      const half = (end - start) / 2
      pitched(k, {
        w: half,
        d: depth / 2,
        eaves: h,
        ridge,
        over: 0.177,
        verge: 0.081,
        finish: slate,
        wall: stock.tint,
        trim: '#c4ae87',
      })
      if (!tall) return
      for (const s of [-1, 1]) {
        k.rod(half, 8.557, s * 4.436, half, 11.971, 0, 0.155, stock.tint, 4)
        k.rod(half, 8.687, s * 4.436, half, 12.072, 0, 0.143, sill, 4)
        for (let j = 0; j < 4; j++)
          k.box(half, 8.06 + j * 0.132, s * (4.216 + j * 0.04), 0.419, 0.128, 0.264, stock.tint)
      }
    })
  }
  wing(0.013, 8.767, false)
  wing(8.767, 23.036, true)
}

// The footprint at 23 folds around the end of the public path from
// Vales Place. TL4060 has one ridge coming from 21 and another
// turning towards the gable by the service court.
function twentyThree(k: Kit, site: Feature) {
  const h = 5.356
  walls(k, site, h, ({ w }, base, i) => {
    masonry(k, -w / 2, w / 2, base, h, 0, stock)
    if (i === 2) {
      entrance(k, -1.116)
      casement(k, 0.955, 1.444, 1.221)
      for (const x of [-1.108, 0.938]) casement(k, x, 4.061, 1.013)
    }
    if (i === 3 || i === 4 || i === 5) {
      if (i === 4) {
        k.box(0, 2.616, 0.082, 3.412, 5.403, 0.245, 'render:#d6b597')
        k.box(0, 5.325, 0.103, 3.557, 0.137, 0.328, sill)
      }
      k.at(0, 0, i === 4 ? 0.195 : 0, 0, () => {
        const dx = i === 4 ? 0.787 : w * 0.247
        for (const x of [-dx, dx])
          for (const y of [1.443, 4.072]) casement(k, x, y, i === 4 ? 0.82 : 1.226, 1.174)
      })
    }
  })
  const [a, b, c, d, e, f] = site.points.map(([x, z]): P3 => [x, h, z])
  const first: P3 = [316.1, 8.281, -3409.9],
    second: P3 = [307.8, 8.102, -3412.7],
    knee: P3 = [314.05, 8.17, -3412.845]
  sheet(k, [b, c, first], stock.tint)
  sheet(k, [e, f, second], stock.tint)
  const slopes: P3[][] = [
    [c, d, knee, first],
    [d, e, second, knee],
    [f, a, knee, second],
    [a, b, first, knee],
  ]
  for (const slope of slopes) sheet(k, slope, 'slate:#65594f')
  for (const [p, q] of [
    [first, knee],
    [knee, second],
  ])
    k.rod(...p, ...q, 0.081, '#735d4c', 6)
  for (const [p, q] of [
    [c, d],
    [d, e],
    [f, a],
    [a, b],
  ])
    k.rod(...p, ...q, 0.067, metal, 6)
  for (const [p, q] of [
    [b, first],
    [first, c],
    [e, second],
    [second, f],
  ])
    k.rod(...p, ...q, 0.065, sill, 6)
}

// Flush roof lights sit between the projecting, lead-clad dormers.
// Keep the glazing just above the slope, including at the kink in 85.
function skylight(k: Kit, x: number, eaves: number, slope: number) {
  const surround = (half: number, from: number, to: number, lift: number, colour: string) => {
    const a = eaves + slope * from + lift,
      b = eaves + slope * to + lift
    sheet(
      k,
      [
        [x - half, a, -from],
        [x + half, a, -from],
        [x + half, b, -to],
        [x - half, b, -to],
      ],
      colour
    )
  }
  surround(0.424, 0.413, 1.231, 0.062, metal)
  surround(0.383, 0.464, 1.18, 0.078, '#b9babe')
  surround(0.327, 0.509, 1.131, 0.086, '#738693')
}

const zinc = 'metal:#7c7d81'
function loft(k: Kit, x: number, eaves: number, frame: string, peaked = false) {
  const top = eaves + 1.097
  k.box(x, eaves + 0.561, -0.539, 1.464, 1.233, 1.51, zinc)
  k.box(x, eaves - 0.284, 0.138, 1.31, 0.755, 0.143, zinc)
  if (peaked) {
    k.at(x, top, -0.56, Math.PI / 2, () =>
      pitched(k, {
        w: 0.732,
        d: 0.733,
        eaves: 0,
        ridge: 0.529,
        finish: slate,
        wall: zinc,
        trim,
        over: 0.089,
        verge: 0.09,
      })
    )
  } else k.box(x, top + 0.047, -0.544, 1.579, 0.081, 1.662, 'metal:#585854')
  k.at(0, 0, 0.212, 0, () => casement(k, x, eaves - 0.071, 1.139, 1.103, frame))
}

function flue(k: Kit, x: number, y: number, z: number) {
  k.box(x, y - 0.061, z, 0.613, 1.437, 0.669, stock.tint)
  for (const dy of [0.409, 0.571]) k.box(x, y + dy, z, 0.69, 0.072, 0.736, sill)
  k.box(x, y + 0.705, z, 0.323, 0.201, 0.379, '#885345')
}

function highLight(k: Kit, x: number, y: number, colour: string) {
  k.box(x, y, 0.053, 0.63, 0.58, 0.132, colour)
  windowGlass(k, x, y, 0.124, 0.473, 0.421, 7)
  k.box(x, y - 0.332, 0.107, 0.756, 0.095, 0.241, sill)
}

// The heights step twice from the wood-clad face of 47 to the
// taller peach bay of 49, then back to the low buff group at 53.
// Keep the 49/51 roof continuous across the surveyed party wall.
function cedarAndStock(k: Kit, site: Feature) {
  const timber = site.id === 'w869928327'
  const bay = site.id === 'w869928326'
  const h = timber ? 5.984 : 6.864
  const d = timber ? 3.469 : 4.477
  const ridge = timber ? 9.354 : 10.914
  const cedar = coat('board:#806456')
  const warm = coat('render:#d8aa93')
  walls(k, site, h, ({ w }, base, i) => {
    if ((i === 3 && timber) || (i === 1 && !timber && !bay)) return
    const split = timber ? 2.297 : 5.489
    const lower = -w / 2,
      upper = w / 2
    masonry(k, lower, upper, base, split, 0, stock)
    masonry(k, lower, upper, split, h, 0, i === 2 ? (timber ? cedar : warm) : stock)
    if (i === 0) {
      for (const x of [-0.246 * w, 0.246 * w]) for (const y of [1.359, 4.147]) casement(k, x, y, 1.299)
      return
    }
    if (i !== 2) return
    k.at(0, 0, -d, 0, () =>
      pitched(k, {
        w: w / 2,
        d,
        eaves: h,
        ridge,
        finish: 'slate:#706a63',
        over: 0.118,
        verge: 0.024,
        wall: stock.tint,
        trim: '#594f42',
      })
    )
    k.box(0, split, 0.035, w, 0.094, 0.128, timber ? '#624a41' : sill)
    k.at(lower, 0, 0, 0, () => {
      if (timber) {
        // Horizontal joints are visible between the weathered boards
        // on both sides of the tree in front of 47.
        for (let j = 1; j < 21; j++)
          k.box(w / 2, split + 0.17 * j, 0.017, w, 0.017, 0.027, j % 4 ? '#5a4134' : '#9a7763')
        entrance(k, 3.813)
        for (const x of [1.56, 6.018]) {
          casement(k, x, 1.367, 1.657, 1.246, trim, 3, true)
          casement(k, x, 4.036, 1.237, 1.172, trim, 2, true)
          loft(k, x, h, trim, true)
        }
        return
      }
      const door = bay ? 4.047 : 3.836
      entrance(k, door)
      highLight(k, door, 4.258, trim)
      k.box(door - 0.771, 1.934, 0.158, 0.191, 0.241, 0.141, '#b8b499')
      k.box(door - 0.871, 0.867, 0.093, 0.431, 0.669, 0.198, 'enamel:#e8e4d8')
      k.box(door - 0.871, 0.341, 0.097, 0.035, 0.529, 0.046, metal)
      skylight(k, door, h, (ridge - h) / (d * 1.01))
      if (bay) {
        // The deep rendered strip and the white pairs continue
        // above the eaves under a separate thin coping.
        k.box(1.627, 4.228, 0.212, 2.128, 7.826, 0.446, warm.tint)
        k.box(1.627, 0.407, 0.229, 2.203, 0.172, 0.537, sill)
        k.box(1.627, 8.178, -0.553, 2.279, 0.103, 2.198, 'metal:#735d52')
        k.at(0, 0, 0.426, 0, () => {
          for (const y of [1.362, 4.156, 6.948]) casement(k, 1.627, y, 1.166, 1.346)
        })
        for (const u of [0.495, 2.767]) k.box(u, 3.749, 0.185, 0.068, 7.213, 0.092, metal)
      } else {
        casement(k, 1.476, 1.347, 1.126, 1.451)
        casement(k, 1.476, 4.079, 1.181, 1.203)
        loft(k, 1.476, h, trim)
        k.box(w - 0.314, 3.413, 0.104, 0.081, 6.864, 0.085, metal)
      }
      flue(k, bay ? 1.804 : 4.027, ridge + 0.335, -d)
      const end = bay ? 0.113 : w - 0.113
      for (const s of [-1, 1]) {
        k.rod(end, h + 0.075, -d + s * (d + 0.155), end, ridge + 0.138, -d, 0.177, stock.tint, 4)
        k.rod(end, h + 0.174, -d + s * (d + 0.185), end, ridge + 0.267, -d, 0.155, sill, 4)
      }
    })
  })
}

// The splayed plots where Chieftain Way changes direction cannot
// share a rectangular roof. Tie the ridges to the actual party wall
// corners. A vertical end is still needed at a change of height.
function foldedRoof(k: Kit, site: Feature, h: number, l: number, r: number, wall: string) {
  const [a, b, c, d] = site.points.map(([x, z]): P3 => [x, h, z])
  const left: P3 = [(b[0] + c[0]) / 2, l, (b[2] + c[2]) / 2]
  const right: P3 = [(d[0] + a[0]) / 2, r, (d[2] + a[2]) / 2]
  for (const side of [
    [c, d, right, left],
    [a, b, left, right],
  ])
    sheet(k, side, slate)
  sheet(k, [b, c, left], wall)
  sheet(k, [d, a, right], wall)
  k.rod(...left, ...right, 0.08, '#61574d', 6)
  for (const [p, q] of [
    [a, b],
    [c, d],
  ])
    k.rod(...p, ...q, 0.063, metal, 6)
}

function bend(k: Kit, site: Feature) {
  const follows = site.id === 'w869928332'
  const h = 5.246
  walls(k, site, h, ({ w }, base, i) => {
    masonry(k, -w / 2, w / 2, base, h, 0, stock)
    if (i % 2) return
    if (i === 2) {
      const x = follows ? -1.298 : 1.412
      entrance(k, x)
      for (const u of [-0.349 * w, 0.345 * w]) casement(k, u, 1.434, 1.301)
      casement(k, -x, 1.462, 1.164)
    } else for (const x of [-0.246 * w, 0.254 * w]) casement(k, x, 1.434, 1.527)
    for (const x of [-0.33 * w, 0, 0.33 * w]) casement(k, x, 4.014, x === 0 ? 1.048 : 1.316)
  })
  foldedRoof(k, site, h, follows ? 7.594 : 7.862, follows ? 7.179 : 7.594, stock.tint)
}

// At 85–89A the front bearings turn by 26 degrees. Follow each
// surveyed party line with a common ridge point rather than joining
// four rectangles. The small square lights mark the door stacks.
const courtFrame = 'enamel:#373438'
const ivory = coat('render:#ebe2d5')
function lastRow(k: Kit, site: Feature) {
  const first = site.id === 'w869928408'
  const last = site.id === 'w869928405'
  const h = 6.871
  const pale = coat('gault:#d4b68f')
  walls(k, site, h, ({ w }, base, i) => {
    if ((i === 1 && !first) || (i === 3 && !last)) return
    masonry(k, -w / 2, w / 2, base, 5.387, 0, pale)
    masonry(k, -w / 2, w / 2, 5.387, h, 0, i === 2 ? ivory : pale)
    if (i === 2) {
      const near = first ? 1.577 : last ? 2.001 : 1.419
      const door = first ? near - w / 2 : w / 2 - near
      const window = first ? w / 2 - 1.026 : (last ? 1.622 : w < 4 ? 1.105 : 1.461) - w / 2
      entrance(k, door)
      highLight(k, door, 4.212, courtFrame)
      for (const y of [1.404, 4.117]) casement(k, window, y, 1.178, 1.166, courtFrame)
      loft(k, window, h, courtFrame)
      k.box(door - 0.717, 1.983, 0.097, 0.146, 0.149, 0.161, 'enamel:#b6a47c')
      if (last) k.box(door + 0.68, 3.542, 0.083, 0.184, 0.169, 0.139, 'enamel:#e0b245')
      skylight(k, first ? -w * 0.36 : door + 0.032, h, first ? 1.062 : 0.948)
      const pos = w / 2 - 0.1
      k.box(pos, 3.425, 0.079, 0.061, 6.862, 0.078, metal)
      if (first) k.box(-pos, 3.426, 0.079, 0.061, 6.861, 0.078, metal)
    } else if (i === 0) {
      for (const x of [-w * 0.24, w * 0.24])
        for (const y of [1.442, 4.152]) casement(k, x, y, 1.126, 1.217, courtFrame)
    }
  })
  foldedRoof(k, site, h, 11.291, 11.291, pale.tint)
  if (site.id === 'w869928406') {
    const [a, b] = site.points.slice(1)
    flue(k, (a[0] + b[0]) / 2, 11.742, (a[1] + b[1]) / 2)
  }
}

export default {
  homes: {
    w869928327: cedarAndStock,
    w869928326: cedarAndStock,
    w869928325: cedarAndStock,
    w869928331: bend,
    w869928332: bend,
    w869928408: lastRow,
    w869928407: lastRow,
    w869928406: lastRow,
    w869928405: lastRow,
    w869928299: twentyThree,
    w869928324: fortyFive,
    w869928323: tallerRange,
  },
  *paint(k) {
    yield* paintYard(k, edge)
    terrain(k, () =>
      k.at(cabinet[0], 0, cabinet[1], yaw, () => {
        k.box(0, 0.389, 0, 0.223, 0.891, 0.191, 'enamel:#2b456b')
        k.box(0, 0.841, 0, 0.237, 0.053, 0.212, 'metal:#354561')
      })
    )
    for (const [index, u] of stems.entries()) {
      const v = index ? 5.586 : 5.783
      pave(
        k,
        [
          coach(u - 0.546, v - 0.512),
          coach(u + 0.546, v - 0.512),
          coach(u + 0.546, v + 0.512),
          coach(u - 0.546, v + 0.512),
        ],
        -0.005,
        'gravel:#c9b67f'
      )
    }
  },
} satisfies Place
