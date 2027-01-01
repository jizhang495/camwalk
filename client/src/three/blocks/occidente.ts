import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { cup, bead } from '../regional/shopProps'

// Giulio Orlandi, undated view from the restaurant to the glazed end.
// https://grub.cam/west-cambridge/occidente
// https://www.em.admin.cam.ac.uk/news/new-mediterranean-inspired-bistro-and-restaurant-opens-cambridge-west
const line = 'metal:#433d37',
  ivory = '#efede6',
  light = '!#ffdfab',
  linen = '#efeee8',
  leather = '#8a7e6a',
  pine = '#295047'

// w1064052676. Restore the part of the inset core above the dining room.
// These four points are in the local frame of the bar window. They follow
// the old returns and the new ground-floor cut, just under the existing roof.
function upper(k: Kit) {
  const plan = [
    [0.508, -2.989],
    [-3.217, -14.152],
    [-4.891, -17.18],
    [-4.649, -3.019],
  ]
  const top = 12.236,
    base = 3.866
  sheet(
    k,
    plan.map(([x, z]) => [x, top, z]),
    '#908d89'
  )
  for (const [i, [x, z]] of plan.entries()) {
    const [u, v] = plan[(i + 1) % plan.length]
    sheet(
      k,
      [
        [x, base, z],
        [u, base, v],
        [u, top, v],
        [x, top, z],
      ],
      '#585756'
    )
  }
}

function lining(k: Kit) {
  // The exposed lamps over the bar give way to a lower slatted ceiling.
  // Make the return run behind the serving hatch.
  k.box(-0.331, -0.051, -8.526, 6.724, 0.113, 11.671, '#bc9874')
  k.box(-0.517, 3.771, -8.509, 7.953, 0.171, 11.361, '#695443')
  k.box(-0.044, 1.849, -14.233, 6.613, 3.714, 0.197, '#544639')
  k.box(2.819, 1.817, -8.756, 0.171, 3.693, 10.943, '#98714f')
  k.box(3.084, 1.826, -3.41, 0.692, 3.687, 0.131, '#78644d')
  k.box(-3.534, 1.841, -4.823, 0.164, 3.736, 4.363, '#634532')
  k.box(-3.218, 1.823, -6.973, 0.627, 3.676, 0.134, '#584635')
  k.box(-0.129, 3.419, -10.57, 5.781, 0.621, 7.33, '#4f4439')
  k.box(-1.508, 3.493, -5.125, 3.869, 0.396, 3.559, '#504539')
  k.box(1.59, 3.421, -5.125, 2.346, 0.618, 3.558, '#504539')
  for (let j = 0; j < 103; j++) {
    const z = -3.43 - j * 0.104,
      deep = z < -6.91
    k.box(deep ? -0.107 : 1.592, 3.094, z, deep ? 5.761 : 2.286, 0.056, 0.061, j % 5 ? '#84674e' : '#886f59')
  }
  for (const z of [-7.105, -9.629, -11.805]) {
    k.cyl(1.285, 3.044, z, 0.234, 0.234, 0.026, ivory, 12)
    k.cyl(1.285, 3.024, z, 0.149, 0.149, 0.025, 'metal:#978c7e', 10)
    k.cyl(1.285, 3.008, z, 0.088, 0.088, 0.024, ivory, 9)
  }
  for (const [x, d, w] of [
    [1.713, -8.726, 8.884],
    [-1.379, -4.86, 4.742],
  ]) {
    k.box(x, 2.997, d, 0.037, 0.058, w, line)
    for (const s of [-1, 0, 1]) {
      const z = d + s * w * 0.388
      k.cyl(x, 2.905, z, 0.043, 0.043, 0.136, line, 7)
      k.cyl(x, 2.828, z, 0.034, 0.034, 0.021, light, 6)
    }
  }
  // Narrow picture panels above a low timber cupboard on the north wall.
  k.box(2.488, 0.564, -7.836, 0.446, 1.123, 1.694, '#65472f')
  for (let i = 0; i < 4; i++) k.box(2.251, 0.563, -8.478 + i * 0.429, 0.052, 1.083, 0.392, '#76583f')
  for (const [i, z] of [-9.204, -11.216].entries()) {
    k.box(2.698, 2.067, z, 0.054, 1.318, 1.294, i ? '#374253' : '#84424a')
    for (let j = 0; j < 4; j++)
      k.box(
        2.661,
        1.835 + (j % 2) * 0.453,
        z - 0.433 + j * 0.257,
        0.019,
        0.604,
        0.144,
        j % 3 ? '#ae5346' : '#cfa954',
        j % 2 ? 0.35 : -0.41
      )
  }
}

function kitchen(k: Kit) {
  // Dark tiled servery. The opening looks across a narrow worktop to a
  // pale wall and two shelves. End both before the front seating.
  const tile = 'aggregate:#464942'
  k.box(-3.059, 0.546, -10.538, 0.151, 1.15, 7.297, tile)
  k.box(-3.059, 2.907, -10.538, 0.151, 0.524, 7.297, tile)
  for (const [z, d] of [
    [-7.583, 1.352],
    [-13.159, 2.034],
  ])
    k.box(-3.058, 1.887, z, 0.149, 1.544, d, tile)
  k.box(-3.101, 1.129, -10.217, 0.523, 0.093, 4.018, 'metal:#bbafa0')
  k.box(-4.349, 1.89, -10.217, 0.112, 1.732, 4.052, '#f1e1c2')
  k.box(-3.738, 2.65, -10.218, 1.326, 0.118, 4.016, '#feeaca')
  for (const z of [-12.174, -8.254]) k.box(-3.718, 1.912, z, 1.218, 1.446, 0.076, '#e8d6bb')
  k.box(-3.789, 1.117, -10.21, 1.004, 0.12, 4.037, '#bdb3a7')
  for (const y of [1.472, 1.892]) {
    k.box(-4.048, y, -10.208, 0.482, 0.038, 3.826, '#877357')
    for (let j = 0; j < 8; j++)
      cup(k, -4.048, y + 0.106, -11.81 + j * 0.432, 0.105, 0.086, 0.156, j % 4 === 0 ? '#646f50' : ivory, 6)
  }
  for (const z of [-11.51, -10.384, -9.258]) {
    k.box(-3.315, 2.431, z, 0.019, 0.362, 0.019, line)
    k.cyl(-3.315, 2.183, z, 0.071, 0.145, 0.205, line, 9)
    k.cyl(-3.315, 2.072, z, 0.12, 0.12, 0.018, light, 8)
    for (let i = 0; i < 3; i++) cup(k, -3.083, 1.211 + i * 0.049, z, 0.149, 0.106, 0.066, ivory, 8)
  }
  k.box(-2.972, 3.014, -10.561, 0.069, 0.019, 7.259, '!#fff4d8')
  k.box(-2.936, 2.837, -9.813, 0.104, 0.208, 0.292, '#ac352b')
}

function bench(k: Kit) {
  // The line from the glazed door to the main room stays clear. A short
  // banquette and pendant lamps occupy the wall on its south side.
  k.box(-3.251, 0.322, -4.975, 0.526, 0.577, 3.476, '#763831')
  k.box(-3.386, 0.74, -4.987, 0.162, 0.926, 3.548, '#683c34')
  k.box(-3.095, 0.509, -4.958, 0.447, 0.131, 3.421, '#994832')
  k.box(-3.403, 1.832, -6.028, 0.216, 1.698, 1.309, 'foliage:#415337')
  for (const h of [1.761, 2.027]) k.box(-3.278, h, -6.043, 0.051, 0.066, 0.569, '!#ece7d7')
  for (const z of [-5.932, -4.787, -3.634]) {
    k.box(-2.607, 2.906, z, 0.014, 1.297, 0.014, line)
    k.cyl(-2.607, 2.194, z, 0.045, 0.045, 0.109, 'metal:#b79564', 7)
    cup(k, -2.607, 2.093, z, 0.048, 0.061, 0.096, light, 7)
  }
}

function chair(k: Kit, x: number, z: number, a: number, tint: string) {
  k.at(x, 0, z, a, () => {
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) k.box(s * 0.183, 0.235, t * 0.164, 0.036, 0.456, 0.041, line)
    }
    k.box(0, 0.474, 0, 0.453, 0.086, 0.418, tint)
    k.box(0, 0.713, -0.227, 0.437, 0.447, 0.077, tint, -0.127)
  })
}
function dinner(k: Kit, x: number, z: number, i: number, atBench = false) {
  k.at(x, 0, z, atBench ? Math.PI / 2 : 0, () => {
    const cloth = i < 6
    k.box(0, 0.396, 0, 0.094, 0.707, 0.103, line)
    k.box(0, 0.741, 0, 0.787, 0.052, 0.762, cloth ? linen : '#a28262')
    if (cloth) {
      for (const s of [-1, 1]) {
        const side: P3[] = [
          [s * 0.392, 0.769, -0.381],
          [s * 0.392, 0.769, 0.381],
          [s * 0.447, 0.444, 0.408],
          [s * 0.436, 0.484, -0.379],
        ]
        const end: P3[] = [
          [-0.391, 0.766, s * 0.378],
          [0.391, 0.766, s * 0.378],
          [0.438, 0.396, s * 0.447],
          [-0.386, 0.438, s * 0.413],
        ]
        sheet(k, s > 0 ? side : side.reverse(), linen)
        sheet(k, s < 0 ? end : end.reverse(), '#dfddda')
      }
    }
    for (const s of [-1, 1]) {
      if (!(atBench && s < 0))
        chair(k, s * 0.029, s * 0.584, s < 0 ? 0 : Math.PI, s < 0 || i % 3 === 2 ? pine : leather)
      cup(k, 0, 0.781, s * 0.232, 0.131, 0.094, 0.031, ivory, 8)
      cup(k, s * 0.24, 0.849, s * 0.154, 0.051, 0.037, 0.155, 'glass:#adc1bc', 7)
    }
    if (i % 3 !== 1) {
      cup(k, -0.148, 0.843, 0, 0.049, 0.066, 0.146, 'glass:#6a7b74', 6)
      k.rod(-0.152, 0.912, 0, -0.217, 1.053, 0.011, 0.009, '#7e9259', 4)
      bead(k, -0.214, 1.058, 0.011, 0.046, 0.052, 0.051, i % 2 ? '#b34244' : '#d9ba40')
    }
  })
}
export function occidente(k: Kit) {
  upper(k)
  k.at(0, 0.075, 0, 0, () => {
    lining(k)
    kitchen(k)
    bench(k)
    const tables = [
      [2.219, -11.599],
      [1.086, -11.517],
      [-0.136, -11.539],
      [1.483, -9.627],
      [0.227, -9.571],
      [1.084, -7.796],
      [0.688, -5.775],
    ]
    tables.forEach(([x, z], i) => dinner(k, x, z, i))
    for (let i = 0; i < 3; i++) dinner(k, -2.526, -5.986 + 1.061 * i, 8 + i, true)
  })
}
