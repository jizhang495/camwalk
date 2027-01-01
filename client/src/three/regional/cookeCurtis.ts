import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { chair } from './girtonReading'
import { glazed, pitched, sheet, type P3 } from './placeParts'
import type { Range } from './places/plans/ansteyFarm'
import { arch, display, house, office, shop } from './places/plans/sloaneCourt'
import { desk } from './regentOffices'

export const wall = 'brick:#dca17d:#baa388:0.8'
export const tiles = 'plainClay:#665348'
const white = '#f0efea'
const black = '#202328'
const cream = '#e7e1d6'
const brass = 'metal:#b4955a'
const clear = 'plateGlass:#acc5ce'
const wood = 'weatheredOak:#6a4934'

function upper(k: Kit, bounds: Range, stack: number) {
  const [l, r, b, f] = bounds,
    x = (l + r) / 2,
    z = (b + f) / 2
  masonry(k, bounds, 5.695, wall, 3.168)
  k.at(x, 0, z, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: (f - b) / 2,
      eaves: 5.695,
      ridge: 9.04,
      wall,
      finish: tiles,
      trim: '#635046',
      over: 0.104,
      verge: 0,
    })
  )
  k.box(x, 5.484, f + 0.049, r - l, 0.117, 0.176, white)
  k.box(x, 3.405, f + 0.023, r - l, 0.139, 0.089, wall)
  k.box(x, 3.313, f + 0.054, r - l, 0.038, 0.044, '#674535')
  k.box(stack, 9.073, z, 0.707, 2.443, 0.876, wall)
  for (const [i, d] of [0.124, 0.201, 0.268, 0.185].entries())
    k.box(stack, 10.042 + i * 0.084, z, 0.707 + d, 0.088, 0.876 + d, i === 2 ? 'stone:#827967' : wall)
  for (const s of [-1, 1]) {
    const u = z + s * 0.204
    k.cyl(stack, 10.417, u, 0.117, 0.137, 0.177, '#99583c', 8)
    k.cyl(stack, 10.501, u, 0.143, 0.138, 0.06, '#ad765a', 8)
    k.cyl(stack, 10.535, u, 0.101, 0.099, 0.014, '#45372e', 8)
  }
  k.at(0, 0, b, Math.PI, () => glazed(k, -x, 3.949, 1.202, 1.257))
}

function narrow(k: Kit, x: number, y: number, w: number, h: number, panes: number, seed: number) {
  const width = w / panes
  panel(k, x, y, 0.009, w + 0.059, h + 0.077, '#463a35')
  windowGlass(k, x, y, 0.018, w, h, seed, false, 'glass:#68767e')
  for (let j = 0; j <= panes; j++) k.box(x + (w - 0.043) * (j / panes - 0.5), y, 0.046, 0.056, h, 0.057, white)
  for (const s of [-1, 1]) k.box(x, y + s * (h / 2 - 0.024), 0.041, w, 0.053, 0.053, white)
  for (const t of [-0.176, 0.172]) panel(k, x, y + t * h, 0.042, w, 0.023, white)
  if (panes > 1) for (const s of [-1, 1]) panel(k, x + (s * width) / 2, y, 0.042, 0.021, h, white)
  k.box(x, y - h / 2 - 0.039, 0.083, w + 0.092, 0.072, 0.17, 'stone:#c8bca6')
}

// Radial joints above the narrow recess, with a deeper sandstone key.
function recess(k: Kit) {
  const [l, r, b, f] = arch,
    x = (l + r) / 2,
    w = r - l
  masonry(k, [house[0], l, b, f], 3.168, wall)
  masonry(k, [r, house[1], b, f], 3.168, wall)
  masonry(k, [l, r, b, f], 3.168, wall, 2.497)
  const head = (t: number, off: number, z: number): P3 => [
    x + (t - 0.5) * (w + off),
    2.209 + 1.139 * t * (1 - t) + off,
    z,
  ]
  for (let i = 0; i < 17; i++) {
    const a = i / 17,
      c = (i + 1) / 17
    sheet(k, [head(a, 0, f), head(c, 0, f), head(c, 0, b), head(a, 0, b)], '#715043')
    sheet(k, [head(a, 0, f), head(c, 0, f), [l + c * w, 2.498, f], [l + a * w, 2.498, f]], wall)
    const top = i === 8 ? 0.363 : 0.259
    sheet(
      k,
      [
        head(a + 0.003, 0, f + 0.03),
        head(c - 0.003, 0, f + 0.03),
        head(c - 0.003, top, f + 0.03),
        head(a + 0.003, top, f + 0.03),
      ],
      i === 8 ? '#c89867' : i % 2 ? '#9a6246' : '#ae7855'
    )
    sheet(
      k,
      [
        head(a, 0.247, f + 0.047),
        head(c, 0.247, f + 0.047),
        head(c, 0.292, f + 0.047),
        head(a, 0.292, f + 0.047),
      ],
      '#654332'
    )
  }
  k.box(x, 0.082, (b + f) / 2, w, 0.177, f - b, 'stone:#95816b')
  k.box(x, 1.193, b + 0.047, 1.039, 2.109, 0.079, white)
  k.box(x, 1.201, b + 0.085, 0.921, 2.043, 0.069, 'enamel:#403e38')
  for (const s of [-1, 1]) k.box(x + s * 0.211, 1.593, b + 0.123, 0.339, 0.946, 0.024, 'glass:#373d3c')
  k.box(x + 0.323, 1.095, b + 0.168, 0.041, 0.152, 0.093, brass)
}

function fan(k: Kit) {
  const point = (angle: number, r: number, z: number): P3 => [
    r * Math.cos(angle),
    7.054 + r * Math.sin(angle),
    z,
  ]
  panel(k, 0, 6.811, 0.013, 1.274, 0.49, 'glass:#647783')
  for (let j = 0; j < 14; j++) {
    const a = (j / 14) * Math.PI,
      b = ((j + 1) / 14) * Math.PI
    sheet(k, [[0, 7.054, 0.013], point(a, 0.639, 0.013), point(b, 0.639, 0.013)], 'glass:#687886')
    sheet(
      k,
      [point(a, 0.601, 0.021), point(a, 0.663, 0.021), point(b, 0.663, 0.021), point(b, 0.601, 0.021)],
      white
    )
  }
  for (const x of [-0.619, -0.248, 0, 0.248, 0.619]) {
    const h = 0.483 + Math.sqrt(0.3969 - x * x)
    k.box(x, 6.565 + h / 2, 0.041, 0.041, h, 0.058, white)
  }
  k.box(0, 7.054, 0.043, 1.275, 0.051, 0.057, white)
  k.box(0, 6.537, 0.076, 1.439, 0.064, 0.178, 'stone:#786552')
}

export function fortyA(k: Kit) {
  const [l, r, b, f] = house
  upper(k, house, -5.806)
  masonry(k, [l, r, b, arch[2]], 3.168, wall)
  recess(k)
  k.at(0, 0, f, 0, () => {
    for (const i of [-1, 0, 1]) narrow(k, -7.129 + 0.492 * i, 4.49, 0.365, 1.437, 1, i + 26)
    narrow(k, -6.94, 1.942, 0.372, 0.817, 1, 22)
  })
  // The street name faces the lane, above the small dark wayfinding board.
  k.at(r, 0, f, Math.PI / 2, () => {
    k.box((f - b) / 2, 3.405, 0.023, f - b, 0.139, 0.089, wall)
    k.box(0.654, 3.404, 0.084, 1.256, 0.219, 0.067, white)
    k.sign(0.654, 3.404, 0.124, 1.198, 0.157, 'TRUMPINGTON MEWS →', 'transparent', black, 0, {
      border: false,
      weight: 600,
    })
    k.box(0.631, 2.639, 0.096, 0.973, 1.231, 0.138, 'enamel:#403d36')
    for (const [i, w] of [0.545, 0.428, 0.337, 0.421].entries())
      panel(k, 0.631, 2.731 - i * 0.072, 0.169, w, 0.026, '#a49b88')
    k.box(1.987, 2.972, 0.056, 0.807, 0.514, 0.065, white)
    panel(k, 1.987, 2.962, 0.094, 0.462, 0.077, '#8a483c')
    k.rod(0.162, -0.174, 0.112, 0.162, 2.041, 0.112, 0.063, '#26252a', 6)
    k.at((f - b) / 2, 0, 0, 0, () => fan(k))
  })
}

// Circular meeting table and the amber and white chairs by the front window.
// The sideboard, lettering, shelves and radiator share the south wall.
function meeting(k: Kit) {
  k.at(-12.912, 0, 3.093, 0, () => {
    k.box(0, 0.383, 0, 0.496, 0.766, 0.514, white)
    k.cyl(0, 0.751, 0, 0.711, 0.711, 0.03, '#9f7456', 20)
    k.cyl(0, 0.771, 0, 0.711, 0.711, 0.021, white, 20)
    k.box(-0.051, 0.793, 0.184, 0.248, 0.016, 0.316, cream, 0, 0.17)
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2 + 0.146
      k.at(-0.893 * Math.sin(angle), 0, -0.893 * Math.cos(angle), angle, () =>
        chair(k, i % 2 === 0 ? '#e1a72c' : white, 'metal:#737a7c')
      )
    }
  })
  k.at(shop[0] + 0.224, 0, 3.037, Math.PI / 2, () => {
    for (const [i, title] of ['Trust us, we’re', 'Estate Agents.'].entries())
      k.sign(-0.04, 2.266 - i * 0.306, 0.013, 1.988, 0.293, title, 'transparent', black, 0, {
        font: 'Arial,sans-serif',
        weight: 400,
        height: 0.81,
        border: false,
      })
    for (let i = 0; i < 10; i++) k.box(-1.161 + i * 0.087, 0.503, 0.087, 0.074, 0.641, 0.121, white)
    k.box(2.38, 0.578, 0.251, 1.763, 0.746, 0.46, wood)
    for (const y of [0.238, 0.698, 0.951]) k.box(2.38, y, 0.482, 1.771, 0.018, 0.021, brass)
    for (const x of [1.637, 3.123]) {
      k.box(x, 0.141, 0.418, 0.037, 0.284, 0.04, wood)
      k.box(x, 0.818, 0.489, 0.04, 0.077, 0.032, brass)
    }
    k.cyl(2.38, 0.443, 0.504, 0.066, 0.066, 0.02, brass, 9, Math.PI / 2)
    k.cyl(1.776, 1.108, 0.315, 0.048, 0.071, 0.31, 'enamel:#a82e28', 8)
    k.box(1.819, 1.268, 0.316, 0.159, 0.046, 0.043, black)
    for (let i = 0; i < 3; i++) {
      const y = 1.197 + i * 0.352
      k.box(2.423, y, 0.139, 1.817, 0.031, 0.271, white)
      const x = 2.012 + (i % 2) * 0.466
      k.box(x, y + 0.155, 0.053, 0.241, 0.281, 0.041, black)
      panel(k, x, y + 0.155, 0.079, 0.188, 0.207, cream)
      panel(k, x, y + 0.155, 0.084, 0.119, 0.097, i ? '#7c5e49' : '#687e6d')
    }
    k.box(2.826, 2.085, 0.059, 0.354, 0.332, 0.05, '#aa3929')
  })
}

// Opposite the sideboard, a small lounge chair on a timber frame.
function lounge(k: Kit) {
  k.at(-10.109, 0, 0.981, -0.321, () => {
    const seat = '#8ba04c',
      arm = '#bc8351'
    k.box(0, 0.424, 0, 0.627, 0.135, 0.536, seat)
    k.box(0, 0.711, -0.217, 0.634, 0.543, 0.142, seat, -0.143)
    for (const s of [-1, 1]) {
      for (const u of [-1, 1]) k.box(s * 0.342, 0.307, u * 0.233, 0.045, 0.608, 0.057, arm)
      k.box(s * 0.342, 0.632, 0, 0.07, 0.058, 0.589, arm)
    }
  })
  k.cyl(-9.993, 0.008, 1.97, 0.669, 0.669, 0.016, '#ad8637', 16)
  k.cyl(-9.993, 0.473, 1.97, 0.415, 0.415, 0.042, wood, 16)
  for (const x of [-10.256, -9.73]) k.box(x, 0.234, 1.97, 0.032, 0.462, 0.032, black)
  k.at(shop[1] - 0.192, 0, 1.606, -Math.PI / 2, () => {
    for (const y of [0.068, 0.442, 0.82]) k.box(0, y, 0.171, 1.94, 0.047, 0.341, white)
    for (let i = 0; i < 5; i++) k.box(i * 0.474 - 0.948, 0.428, 0.173, 0.042, 0.763, 0.339, white)
    for (let i = 0; i < 14; i++) {
      const col = i % 4,
        row = i % 3 === 2 ? 0 : 1
      k.box(
        col * 0.474 - 0.886 + Math.floor(i / 4) * 0.08,
        0.225 + row * 0.374,
        0.19,
        0.059,
        0.242,
        0.225,
        ['#6d8074', '#b8805d', '#c8b57f'][i % 3]
      )
    }
  })
}

function room(k: Kit) {
  const [l, r, b, f] = shop,
    back = office[2],
    limit = office[1]
  // The left wall and low office return continue past the rear partition.
  masonry(k, [l, l + 0.201, back, f - 0.023], 3.168, wall)
  masonry(k, [r - 0.17, r, b, f - 0.023], 3.168, '#ded7c8')
  masonry(k, [limit - 0.161, limit, back, b], 3.168, 'paintedStock:#e6decd')
  masonry(k, [limit, r, b, b + 0.154], 3.168, cream)
  masonry(k, [l, limit, back, back + 0.176], 3.168, 'paintedStock:#d2ccbf')
  masonry(k, [l + 0.201, l + 0.224, back + 0.176, f - 0.023], 3.168, cream)
  masonry(k, [l, r, b, 4.171], 0.211, 'weatheredOak:#ac8967')
  masonry(k, [l, limit, back, b], 0.211, 'weatheredOak:#a38365')
  masonry(k, [l, r, b, f], 3.168, white, 2.864)
  masonry(k, office, 3.161, '#5a5350', 3.012)
  masonry(k, office, 3.013, cream, 2.871)
  k.at(0, 0.211, 0, 0, () => {
    meeting(k)
    lounge(k)
    k.at(-12.687, 0, -1.114, Math.PI, () => desk(k, white, '#33404a'))
    k.at(-10.628, 0, -4.15, Math.PI, () => desk(k, white, '#2e363f'))
    k.box(-13.452, 1.279, -3.325, 1.412, 2.558, 0.079, '#31363d')
    k.box(-13.276, 0.435, -3.22, 1.318, 0.861, 0.21, '#784837')
    panel(k, -11.871, 1.584, -6.419, 1.228, 0.945, 'glass:#a9b4bf')
    k.box(-11.871, 1.964, -6.409, 1.254, 0.33, 0.049, '#575758')
    for (const z of [3.347, 0.342, -2.786])
      for (const x of [-13.039, -10.533]) k.cyl(x, 2.647, z, 0.086, 0.086, 0.038, 'light:#ffeed2', 7)
  })
}

// Portrait listing screens on wires and certificates at the sill.
function listing(k: Kit, x: number, right: boolean) {
  const z = 4.433
  k.box(x, 1.531, z, 0.623, 1.131, 0.034, black)
  for (const s of [-1, 1]) k.box(x + s * 0.253, 1.561, z, 0.009, 1.842, 0.008, 'metal:#aea98e')
  panel(k, x, 1.531, z + 0.021, 0.596, 1.091, '#196071')
  for (const [i, paint] of ['#51788c', '#859477'].entries()) {
    const y = 1.844 - i * 0.335
    panel(k, x, y, z + 0.027, 0.541, 0.256, paint)
    panel(k, x, y - 0.045, z + 0.031, 0.339, 0.134, i ? '#b8b3a2' : '#9d7c62')
    sheet(
      k,
      [
        [x - 0.193, y + 0.023, z + 0.035],
        [x + 0.189, y + 0.023, z + 0.035],
        [x + 0.073, y + 0.106, z + 0.035],
      ],
      '#554139'
    )
    for (const sign of [-1, 1]) panel(k, x + sign * 0.1, y - 0.052, z + 0.036, 0.066, 0.064, '#464444')
  }
  for (let i = 0; i < 3; i++)
    panel(k, x, 1.29 - i * 0.064, z + 0.028, i === 2 ? 0.213 : 0.434, 0.013, '#c5d3cc')
  if (right)
    for (const s of [-1, 0, 1]) {
      const u = x + 0.379 * s
      k.box(u, 0.754, 4.491, 0.243, 0.303, 0.032, '#343636')
      panel(k, u, 0.754, 4.509, 0.211, 0.264, white)
      k.cyl(u, 0.791, 4.521, 0.039, 0.039, 0.011, brass, 7, Math.PI / 2)
    }
}

function entrance(k: Kit) {
  const [l, r, , f] = shop,
    mid = (l + r) / 2,
    span = r - l
  for (const [i, [a, b, c, d]] of display.entries()) {
    const x = (a + b) / 2,
      w = b - a
    masonry(k, [a, b, c, d], 0.606, white)
    k.box(x, 0.616, d, w, 0.07, 0.108, white)
    panel(k, x, 1.638, d + 0.021, w - 0.063, 1.969, clear)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.026), 1.613, d, 0.057, 2.069, 0.11, white)
    const edge = i === 0 ? b : a
    k.at(edge, 0, (c + d) / 2, i === 0 ? Math.PI / 2 : -Math.PI / 2, () =>
      panel(k, 0, 1.633, 0.015, d - c, 1.972, clear)
    )
    k.box(x, 2.459, 4.618, w - (i === 0 ? 0.411 : 0.209), 0.317, 0.045, '#c7c7bf')
    listing(k, i === 0 ? -12.769 : -9.737, !!i)
  }
  const a = display[0][1],
    b = display[1][0],
    centre = (a + b) / 2,
    rear = display[0][2]
  k.box(centre, 0.084, rear + 0.074, b - a, 0.254, 0.21, 'stone:#c5bda8')
  panel(k, centre, 1.421, rear + 0.008, b - a, 2.373, clear)
  for (const t of [-0.5, 0, 0.5]) k.box(centre + (b - a - 0.091) * t, 1.402, rear, 0.071, 2.407, 0.094, white)
  for (const y of [0.333, 0.941, 1.582, 2.167, 2.548])
    k.box(centre, y, rear + 0.027, b - a, y === 0.333 ? 0.231 : 0.062, 0.09, white)
  k.box(centre + 0.41, 1.223, rear + 0.106, 0.045, 0.239, 0.076, 'metal:#867e6e')
  k.box(mid, 2.898, f - 0.143, span - 0.081, 0.58, 0.638, white)
  for (const [y, d] of [
    [2.614, 0.237],
    [3.05, 0.221],
    [3.141, 0.301],
    [3.224, 0.375],
  ])
    k.box(mid, y, f + d / 2, span + 0.025, 0.067, d, white)
  k.sign(mid, 2.836, f + 0.213, 2.373, 0.298, 'COOKE CURTIS & CO', 'transparent', black, 0, {
    weight: 600,
    border: false,
    tracking: 0.075,
  })
  // Square hanging blade above the southern end of the fascia.
  k.at(l + 0.116, 3.937, f + 0.691, 0, () => {
    k.box(0, 0, 0, 0.103, 0.723, 0.769, black)
    k.box(0, 0, -0.51, 0.067, 0.051, 0.481, black)
    for (const s of [-1, 1]) {
      const yaw = (s * Math.PI) / 2
      k.at(s * 0.057, 0, 0, yaw, () => {
        panel(k, 0, 0, 0.004, 0.695, 0.683, '#ded8cc')
        for (const [i, line] of ['COOKE', 'CURTIS', '&    CO'].entries())
          k.sign(0, 0.17 - i * 0.164, 0.023, 0.614, 0.152, line, 'transparent', black, 0, {
            border: false,
            tracking: 0.074,
            weight: 700,
          })
      })
    }
  })
}

export function agency(k: Kit) {
  upper(k, shop, -14.034)
  k.at(0, 0, shop[3], 0, () => {
    narrow(k, -12.159, 4.479, 1.207, 1.806, 2, 75)
    for (const x of [-13.201, -11.094]) narrow(k, x, 4.479, 0.374, 1.806, 1, 85)
    narrow(k, -9.252, 4.808, 0.561, 1.219, 1, 13)
  })
  room(k)
  entrance(k)
}
