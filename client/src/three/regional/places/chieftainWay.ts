import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { coat, panel as masonry } from '../homeFinish'
import type { Place } from '../placePainters'
import { pave, pitched, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { along, coach, edge, longYaw, stems, yaw } from './plans/chieftainWay'

const stock = coat('gault:#d9c49a')
const peach = coat('render:#dcb893')
const metal = 'metal:#3e403e'
const trim = 'enamel:#eeeae1'
const sill = 'castConcrete:#c6b289'
const slate = 'slate:#6a7079'

function casement(k: Kit, x: number, y: number, w = 1.218, h = 1.253) {
  k.box(x, y, 0.037, w + 0.073, h + 0.073, 0.088, '#796b57')
  k.box(x, y, 0.085, w, h, 0.082, trim)
  for (const s of [-1, 1])
    windowGlass(k, x + s * (w / 4 - 0.014), y, 0.131, w / 2 - 0.119, h - 0.153, Math.round(16 + x * 3 + y))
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

export default {
  homes: { w869928299: twentyThree, w869928324: fortyFive, w869928323: tallerRange },
  *paint(k) {
    yield* paintYard(k, edge)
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
