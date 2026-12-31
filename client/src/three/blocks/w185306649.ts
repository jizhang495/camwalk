import type { Kit } from '../kit'
import { plate, reveal, type Pt } from '../regional/bodleyMasonry'
import { coat, sheet } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import { along, cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Richard Brimblecombe, 2000–01. The linked view records the sloping
// brick wall under the stair, yellow entrance and white timber divisions.
// https://www.cambridge2000.com/cambridge2000/html/2002/P3315696.html
// The 2021 cycleway view confirms the render and high strip of glazing.
// https://www.camcycle.org.uk/magazine/magazine150/article17/
const brick = 'stock:#e7c397:#bfa882:0.854'
const cream = 'enamel:#efeee4'
const shadow = 'matte:#443f35'
const metal = 'metal:#373635'
const render = 'render:#f2c548'
const coping = 'honedStone:#c3b59c'
const clear = 'plateGlass:#6c8b8e'
const sill = 'honedStone:#d4c3a7'
const eaves = 5.632
const ridge = 7.381
const base = -0.591
const east = 18.599
const turn = Math.PI / 2
const rect = (l: number, r: number, y: number, h: number): Pt[] => [
  [l, y],
  [r, y],
  [r, h],
  [l, h],
]

type Opening = [l: number, r: number, y: number, h: number]
function windows(k: Kit, l: number, r: number, y: number, h: number, holes: Opening[], wall = brick) {
  plate(
    k,
    rect(l, r, y, h),
    holes.map((p) => rect(...p)),
    0,
    wall
  )
  for (const [a, b, low, high] of holes) {
    const opening = rect(a, b, low, high)
    reveal(k, opening, opening, 0, 0.154, wall)
    const x = (a + b) / 2,
      w = b - a
    casement(
      k,
      x,
      low,
      w,
      high - low,
      -0.153,
      w > 2.61 ? 4 : w > 1.65 ? 3 : w > 1.03 ? 2 : 1,
      'top',
      cream,
      19,
      0.072
    )
    k.box(x, low - 0.051, -0.026, w + 0.062, 0.099, 0.341, sill)
  }
}

// Private rooms have reflective glass and vertical blinds. Their sills
// and panels are visible from the street, without exposed exam rooms.
function surgeryWindows(k: Kit) {
  const lights: Opening[] = [
    [10.518, 13.745, 1.024, 2.755],
    [15.566, 17.842, 1.079, 2.521],
  ]
  windows(k, 10.278, east, base, 3.982, lights, render)
  for (const [a, b, y, h] of lights) {
    const open = h - y - 0.481
    for (let x = a + 0.18; x < b - 0.116; x += 0.121) {
      if (x > (a + b) / 2 - 0.641 && x < (a + b) / 2 + 0.229) continue
      k.box(x, y + 0.089 + open / 2, -0.085, 0.03, open, 0.025, 'matte:#a59e8c')
    }
  }
  k.box(14.438, 4.012, 0.012, 8.423, 0.104, 0.217, coping)
  k.box(14.437, 3.893, 0.013, 8.412, 0.052, 0.151, 'matte:#9e7936')
  for (const x of [15.335, 16.542, 18.399]) k.box(x, 4.826, -0.041, 0.108, 1.563, 0.118, cream)
  // The end of the clerestory is recessed behind a solitary post.
  sheet(k, 15.241, east, 3.971, eaves, -1.134, render)
  for (const x of [15.217, 18.557]) k.box(x, 4.85, -0.611, 0.099, 1.642, 1.187, render)
  k.box(16.887, 4.01, -0.626, 3.279, 0.098, 1.247, coping)
}

function lamp(k: Kit, x: number, y: number) {
  k.cyl(x, y, 0.065, 0.163, 0.163, 0.128, metal, 12, turn)
  k.cyl(x, y - 0.028, 0.137, 0.114, 0.114, 0.043, 'light:#fcdfaa', 12, turn)
  k.box(x, y + 0.049, 0.162, 0.284, 0.069, 0.07, metal)
}

function clerestory(k: Kit) {
  const a = 5.577,
    b = 15.217,
    y = 4.003,
    top = 5.622
  sheet(k, a, b, y, top, -0.147, 'glass:#79817c')
  for (let i = 0; i < 10; i++) {
    const x = a + (i * (b - a)) / 10
    if ([2, 3, 5, 8].includes(i)) sheet(k, x + 0.037, x + 0.933, y, top, -0.121, 'matte:#d8d8ca')
    else if (i === 4 || i === 6) sheet(k, x + 0.461, x + 0.924, y, top, -0.121, 'matte:#b8b6ad')
    k.box(x, (y + top) / 2, -0.067, 0.081, top - y, 0.151, cream)
  }
  k.box(10.396, 5.563, -0.056, b - a, 0.097, 0.172, cream)
}

// The floor and stair landings are visible through the western glass.
// Climb towards the chimney. The first short flight ends behind the wall.
function stair(k: Kit) {
  const wall: Pt[] = [
    [-0.008, base],
    [5.689, base],
    [5.689, 0.984],
    [4.474, 0.984],
    [2.406, 2.378],
    [0.009, 2.378],
  ]
  const hatch = rect(1.719, 2.238, 0.901, 1.729)
  plate(k, wall, [hatch], 0, brick)
  reveal(k, hatch, hatch, 0, 0.133, brick)
  casement(k, 1.979, 0.901, 0.519, 0.828, -0.133, 1, 'plain', cream, 2, 0.068)
  k.box(1.979, 0.884, -0.004, 0.586, 0.098, 0.287, sill)
  const level = (x: number) => Math.max(0.984, Math.min(2.378, 0.984 + ((4.474 - x) * 1.394) / 2.068))
  const panes: Pt[] = [
    [0.341, 2.378],
    [2.406, 2.378],
    [4.474, 0.984],
    [5.677, 0.984],
    [5.677, eaves],
    [0.341, eaves],
  ]
  plate(k, panes, [], -0.077, clear)
  for (const [a, b] of [
    [0.053, 2.406],
    [2.406, 4.474],
    [4.474, 5.678],
  ]) {
    strip(k, [a, level(a) - 0.012, 0], [b, level(b) - 0.012, 0], 0.117, 0.294, coping)
    strip(k, [a, level(a) + 0.089, -0.031], [b, level(b) + 0.089, -0.031], 0.082, 0.159, cream)
  }
  for (const x of [0.337, 0.929, 1.755, 2.439, 3.392, 4.436, 5.469, 5.671]) {
    const low = level(x)
    k.box(x, (eaves + low) / 2, -0.022, 0.082, eaves - low, 0.137, cream)
  }
  for (const y of [4.018, 5.557]) k.box(3.026, y, -0.018, 5.367, 0.092, 0.154, cream)
  k.box(4.961, 2.553, -0.026, 1.032, 0.126, 0.157, cream)
  k.box(3.014, 5.594, -1.88, 5.359, 0.089, 3.742, 'matte:#9c9683')
  k.box(3.011, 2.766, -3.735, 5.37, 5.761, 0.155, 'render:#adab99')
  k.box(5.668, 2.745, -1.893, 0.126, 5.819, 3.776, 'render:#a8a997')
  k.box(0.417, 2.727, -2.614, 0.129, 5.873, 2.321, 'render:#dbd3b9')
  k.box(1.488, 2.361, -1.945, 2.233, 0.176, 3.485, 'matte:#c7c2b0')
  k.box(2.147, 3.547, -3.598, 1.285, 2.193, 0.107, 'matte:#786c51')
  sheet(k, 1.604, 2.686, 3.446, 4.535, -3.531, 'glass:#6a7770')
  for (let i = 0; i < 12; i++) {
    const x = 2.726 + i * 0.223,
      h = 2.446 - i * 0.154
    k.box(x, h - 0.053, -1.023, 0.227, 0.105, 1.238, 'matte:#7e705c')
    k.box(x + 0.081, h - 0.127, -1.025, 0.061, 0.151, 1.239, 'matte:#685d4f')
  }
  for (const d of [0.446, 1.584]) {
    strip(k, [2.545, 2.383, -d], [5.391, 0.416, -d], 0.207, 0.077, 'matte:#695e4f')
    const rail = (x: number) => Math.min(3.371, 3.371 - (x - 2.651) * 0.692)
    for (const x of [1.014, 2.651, 3.948, 5.208]) k.box(x, rail(x) - 0.483, -d, 0.046, 0.973, 0.047, metal)
    for (const y of [0, -0.117]) {
      strip(k, [1.014, 3.371 + y, -d], [2.651, 3.371 + y, -d], 0.048, 0.047, metal)
      strip(k, [2.651, 3.371 + y, -d], [5.208, rail(5.208) + y, -d], 0.048, 0.047, metal)
    }
  }
  // The glazed return into the low brick wing.
  k.at(0.341, 0, -1.563, -turn, () => {
    sheet(k, 0, 1.564, 2.378, eaves, -0.045, clear)
    sheet(k, 0, 1.564, base, 2.378, 0, brick)
    for (const x of [0.019, 0.785, 1.528]) k.box(x, 4.002, 0, 0.092, 3.266, 0.146, cream)
    for (const y of [2.421, 4.017, 5.553]) k.box(0.782, y, 0, 1.581, 0.096, 0.157, cream)
  })
}

function porch(k: Kit) {
  // Short chords describe the curved render and its continuous coping.
  const edge: Pt[] = [
    [5.656, 0.018],
    [6.126, 0.336],
    [6.786, 0.548],
    [7.362, 0.657],
    [9.828, 0.657],
    [10.197, 0.473],
    [10.451, 0.172],
    [10.451, 0],
  ]
  for (let i = 1; i < edge.length; i++) {
    const a = edge[i - 1],
      b = edge[i]
    along(k, a, b, (w) => {
      const mid = i === 4,
        low = mid ? 2.538 : base
      k.box(w / 2, (4.107 + low) / 2, -0.069, w + 0.022, 4.107 - low, 0.141, render)
      k.box(w / 2, 4.123, 0.009, w + 0.038, 0.113, 0.211, coping)
      k.box(w / 2, 4.048, 0.017, w + 0.023, 0.045, 0.181, 'matte:#af8e4b')
    })
    k.tri([8.011, 4.112, -0.022], [a[0], 4.112, a[1]], [b[0], 4.112, b[1]], coping)
  }
  const opening = rect(7.361, 9.829, 0.043, 2.539)
  reveal(k, opening, opening, 0.658, 0.224, render)
  sheet(k, 7.36, 9.829, 0.043, 2.535, 0.423, clear)
  for (const x of [7.433, 8.413, 8.761, 9.757]) k.box(x, 1.296, 0.484, 0.111, 2.492, 0.142, cream)
  for (const y of [0.126, 2.459]) k.box(8.595, y, 0.493, 2.441, 0.138, 0.142, cream)
  k.box(8.587, 1.273, 0.479, 0.267, 2.448, 0.118, cream)
  for (const x of [8.279, 8.918]) k.box(x, 1.146, 0.577, 0.044, 0.586, 0.103, 'metal:#9f9685')
  k.box(8.579, 0.058, 0.546, 2.535, 0.081, 0.366, sill)
  // Small white notices on the inside of the glass. Their text and
  // the practice information in the early image are not reproduced.
  for (const x of [7.918, 9.262]) {
    sheet(k, x - 0.124, x + 0.124, 1.287, 1.634, 0.411, 'matte:#e2e4da')
    for (let j = 0; j < 4; j++)
      sheet(
        k,
        x - 0.088,
        x + (j === 3 ? 0.031 : 0.088),
        1.571 - j * 0.043,
        1.582 - j * 0.043,
        0.413,
        'matte:#999c8b'
      )
  }
  k.sign(8.587, 3.123, 0.675, 1.927, 0.197, 'DOCTORS SURGERY', 'transparent', '#eee7cf', 0, {
    font: 'Arial,sans-serif',
    weight: 600,
    border: false,
    height: 0.969,
    pixelsPerMetre: 224,
  })
  for (const x of [7.826, 8.864, 9.638]) {
    k.box(x, 3.728, 0.732, 0.22, 0.123, 0.218, 'metal:#675637')
    k.box(x, 3.662, 0.752, 0.157, 0.035, 0.153, 'light:#ecd294')
  }
  // A closed outer entrance with a screened inner vestibule. The low
  // seat and handrail stop short of the inner leaf. No clinical view.
  k.box(8.561, 0.017, -1.316, 3.365, 0.138, 3.262, 'matte:#70695f')
  k.box(8.561, 0.017, 0.377, 2.544, 0.138, 0.132, 'matte:#70695f')
  k.box(8.561, 2.731, -1.316, 3.365, 0.134, 3.262, 'matte:#aea793')
  k.box(8.561, 1.315, -2.929, 3.626, 2.744, 0.104, 'render:#959579')
  for (const x of [6.881, 10.241]) k.box(x, 1.33, -1.297, 0.086, 2.8, 3.261, 'render:#b0a890')
  k.box(8.532, 1.253, -2.833, 2.027, 2.337, 0.099, 'matte:#5c5e4c')
  sheet(k, 7.611, 9.457, 0.702, 2.308, -2.773, 'glass:#556664')
  k.box(8.557, 1.25, -2.748, 0.093, 2.321, 0.067, 'enamel:#d6cebb')
  k.box(8.548, 0.096, -0.381, 2.218, 0.019, 1.28, 'matte:#434339')
  k.box(7.194, 0.362, -1.769, 0.443, 0.523, 1.47, 'matte:#656a53')
  k.box(10.084, 1.065, -1.283, 0.084, 0.076, 2.358, 'enamel:#756149')
}

function highRoof(k: Kit) {
  const slate = coat('concrete:#514d47')
  const l = -0.465,
    r = 19.041,
    t = 23.451,
    far = 11.383,
    peak = 5.477
  cover(
    k,
    [
      [l, eaves, 0.522],
      [r, eaves, 0.522],
      [r, ridge, -peak],
      [l, ridge, -peak],
    ],
    slate
  )
  cover(
    k,
    [
      [r, 5.682, -3.523],
      [t, 5.682, -3.523],
      [t, ridge, -peak],
      [r, ridge, -peak],
    ],
    slate
  )
  cover(
    k,
    [
      [t, eaves, -far],
      [l, eaves, -far],
      [l, ridge, -peak],
      [t, ridge, -peak],
    ],
    slate
  )
  k.box((t + l) / 2, ridge, -peak, t - l, 0.119, 0.163, 'slate:#514d47')
  for (let x = 0.71; x < 18.414; x += 1.454)
    k.box(x, ridge + 0.042, -peak, 0.293, 0.123, 0.249, 'slate:#413f3d')
  for (const [u, v, d] of [
    [l, r, -0.518],
    [r, t, 3.523],
    [l, t, far],
  ]) {
    k.box((u + v) / 2, eaves - 0.071, -d, v - u, 0.127, 0.189, metal)
  }
  k.box(9.287, 5.54, -0.507, 19.047, 0.105, 2.068, shadow)
  k.box(18.775, 5.526, -2.395, 0.531, 0.116, 2.548, shadow)
  for (let x = 0.826; x < 16.66; x += 0.546) k.box(x, 5.475, 0.333, 0.083, 0.049, 0.099, 'light:#c5b88d')
  // The short return above the east wing meets the common ridge.
  k.at(r, 0, 0.514, turn, () => {
    plate(
      k,
      [
        [0, eaves],
        [peak + 0.514, ridge],
        [4.031, 5.646],
        [4.031, 5.183],
        [0, 5.183],
      ],
      [],
      0,
      brick
    )
  })
  k.at(t, 0, -3.526, turn, () => {
    plate(
      k,
      [
        [0, 5.678],
        [peak - 3.526, ridge],
        [far - 3.526, eaves],
        [far - 3.526, 5.461],
        [0, 5.461],
      ],
      [],
      0,
      brick
    )
  })
  k.at(0.331, 0, -far, -turn, () => {
    plate(
      k,
      [
        [0, eaves - 0.05],
        [far - peak, ridge],
        [far + 0.151, eaves - 0.05],
      ],
      [],
      0,
      brick
    )
  })
  for (const x of [l + 0.074, r - 0.032]) {
    strip(k, [x, eaves - 0.076, 0.514], [x, ridge - 0.073, -peak], 0.151, 0.158, metal)
  }
  for (const x of [l + 0.074, t - 0.064])
    strip(k, [x, eaves - 0.057, -far], [x, ridge - 0.056, -peak], 0.15, 0.171, metal)
}

function lowRoof(k: Kit, l: number, r: number, near: number, far: number, h: number, H: number) {
  const x = (l + r) / 2,
    f = near + (r - l) * 0.388,
    b = far - (r - l) * 0.397
  const roof = coat('concrete:#554f47')
  cover(
    k,
    [
      [l, h, -near],
      [r, h, -near],
      [x, H, -f],
    ],
    roof
  )
  cover(
    k,
    [
      [r, h, -near],
      [r, h, -far],
      [x, H, -b],
      [x, H, -f],
    ],
    roof
  )
  cover(
    k,
    [
      [r, h, -far],
      [l, h, -far],
      [x, H, -b],
    ],
    roof
  )
  cover(
    k,
    [
      [l, h, -far],
      [l, h, -near],
      [x, H, -f],
      [x, H, -b],
    ],
    roof
  )
  for (const d of [near, far]) k.box(x, h - 0.073, -d, r - l, 0.153, 0.152, metal)
  for (const s of [l, r]) k.box(s, h - 0.073, -(far + near) / 2, 0.153, 0.157, far - near, metal)
}

function returns(k: Kit) {
  k.at(0, 0, -0.878, 0, () => {
    windows(k, -3.76, 0.337, base, 2.751, [[-3.372, -2.258, 0.934, 2.296]])
    lamp(k, -0.714, 2.216)
  })
  k.at(-3.767, 0, -14.349, -turn, () => {
    windows(k, 0, 13.478, base, 2.779, [
      [1.031, 2.734, 1.353, 2.323],
      [4.205, 5.905, 1.353, 2.326],
      [7.036, 8.746, 1.351, 2.328],
      [10.776, 12.114, 1.231, 2.328],
    ])
  })
  lowRoof(k, -3.982, 0.332, 0.57, 11.771, 2.642, 3.608)
  k.box(-1.264, 5.695, -2.638, 0.621, 6.034, 0.694, brick)
  k.box(-1.264, 8.715, -2.638, 0.685, 0.122, 0.734, coping)
  k.cyl(-1.264, 8.873, -2.638, 0.099, 0.095, 0.221, metal, 9)
  k.at(0.329, 0, -11.283, -turn, () => {
    windows(k, 0, 9.737, 2.499, eaves, [
      [1.737, 3.607, 3.796, 5.229],
      [5.019, 6.771, 3.791, 5.227],
    ])
  })
  // The mapped footway w1540268413 ends in the recess behind this corner.
  k.at(east, 0, 0, turn, () => {
    windows(k, 0, 3.627, base, 4.014, [[0.912, 2.585, 1.179, 2.539]], render)
    k.box(1.818, 4.012, 0, 3.636, 0.109, 0.218, coping)
    sheet(k, 0.033, 3.62, 4.076, eaves, -0.069, 'glass:#727a76')
    for (const x of [0.034, 0.944, 1.842, 2.757, 3.58]) k.box(x, 4.817, -0.031, 0.071, 1.529, 0.144, cream)
  })
  k.at(0, 0, -3.623, 0, () => {
    windows(k, east, 23.235, 3.273, 5.687, [[19.13, 22.651, 4.022, 5.421]])
    k.box(19.299, 1.391, -0.108, 1.42, 3.784, 0.226, brick)
    sheet(k, 18.739, 19.874, 0.079, 2.234, 0.021, 'enamel:#5f6059')
  })
  k.at(0, 0, -0.902, 0, () => {
    windows(k, 20.012, 23.232, base, 2.966, [[20.428, 21.997, 1.182, 2.476]])
  })
  k.at(20.012, 0, -3.625, -turn, () => sheet(k, 0, 2.724, base, 2.944, 0, brick))
  k.at(23.233, 0, -0.911, turn, () => {
    sheet(k, 0, 2.762, base, 2.961, 0, brick)
    windows(k, 2.723, 10.354, base, 5.693, [
      [3.333, 5.144, 1.128, 2.518],
      [7.081, 9.055, 1.128, 2.518],
      [3.207, 5.181, 4.023, 5.413],
      [6.838, 8.868, 4.023, 5.413],
    ])
  })
  lowRoof(k, 19.803, 23.462, 0.568, 4.988, 2.844, 3.547)
  k.at(23.237, 0, -11.257, Math.PI, () => {
    const lights: Opening[] = []
    for (let x = 0.94; x < 22; x += 3.171) lights.push([x, x + 1.78, 3.898, 5.257])
    windows(k, 0, 22.926, 2.582, eaves, lights)
  })
  k.at(23.238, 0, -14.324, Math.PI, () => {
    const lights: Opening[] = []
    for (let x = 0.94; x < 25; x += 3.731) lights.push([x, x + 1.849, 1.382, 2.52])
    windows(k, 0, 27.009, base, 3.012, lights)
  })
  k.at(23.235, 0, -11.244, turn, () => sheet(k, 0, 3.099, base, 3.023, 0, brick))
  k.box(9.737, 3.011, -12.798, 27.226, 0.162, 3.293, 'matte:#66645d')
  for (const x of [-3.596, 1.197, 7.46, 16.913, 23.035]) k.box(x, 1.282, -14.388, 0.082, 3.34, 0.094, metal)
}

export default {
  id: 'w185306649',
  name: 'Arbury Road Surgery',
  view: [705.63, -2414.171, 722.251, -2424.781, 3.426],
  wall: brick,
  roof: 'slate:#514d47',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    along(k, site.points[5], site.points[6], () => {
      returns(k)
      highRoof(k)
      stair(k)
      porch(k)
      clerestory(k)
      surgeryWindows(k)
      lamp(k, 18.292, 3.232)
    })
    return true
  },
} satisfies BuildingDetail
