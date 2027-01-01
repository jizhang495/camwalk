import type { Kit } from '../kit'
import { panel } from '../regional/westCambridgeLabs'
import { level, origin, sill, yaw } from '../regional/places/plans/cebSteps'

// Level 2 entrance, departmental reception and waiting gallery.
// AccessAble photographs, 28 August 2024. Visitor desk and seating
// photographs on the same page have no date. Both screens stay shut.
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-chemical-engineering-and-biotechnology-building
const enamel = 'enamel:#29292b',
  steel = 'metal:#a6a199',
  chalk = 'matte:#f3eddf',
  oak = '#b5855c',
  lamp = 'light:#fff4d1',
  plate = 'plateGlass:#bbccc5'
const inner = -4.098,
  soffit = 2.588

function leaves(k: Kit, outer: boolean) {
  const jamb = -2.015,
    hand = outer ? -0.905 : -0.895,
    middle = 0.512,
    fixed = -0.411,
    far = 1.438
  const start = outer ? jamb : -2.09,
    end = outer ? 2.987 : 1.509
  // 104 cm clear on the outside and 105 cm on the inner leaf.
  panel(k, (start + end) / 2, 1.279, 0, end - start, 2.557, plate)
  for (const x of [jamb, hand, fixed, middle, far]) k.box(x, 1.276, 0.017, 0.07, 2.553, 0.101, enamel)
  for (const [a, b] of [
    [jamb, hand],
    [fixed, far],
  ]) {
    k.box((a + b) / 2, 0.058, 0.012, b - a, 0.111, 0.102, enamel)
    k.box((a + b) / 2, 2.502, 0.012, b - a, 0.115, 0.103, enamel)
    k.box((a + b) / 2, 0.008, 0.063, b - a, 0.016, 0.188, steel)
    for (const s of [-1, 1])
      k.box((a + b) / 2 + s * ((b - a) / 2 - 0.05), 1.273, 0.021, 0.043, 2.379, 0.084, enamel)
  }
  k.box((start + end) / 2, 2.559, 0.022, end - start, 0.051, 0.115, enamel)
  for (const x of [hand - 0.104, middle - 0.087, middle + 0.087]) {
    for (const y of [0.693, 1.443]) k.rod(x, y, 0.016, x, y, 0.117, 0.012, steel, 8)
    k.rod(x, 0.693, 0.117, x, 1.443, 0.117, 0.012, steel, 8)
  }
  k.box(-1.305, 2.458, 0.074, 0.421, 0.039, 0.062, enamel)
  k.box(-1.16, 1.397, 0.013, 0.258, 0.214, 0.013, chalk)
  k.sign(-1.16, 1.398, 0.022, 0.247, 0.056, 'Access controlled', 'transparent', '#302f2e', 0, {
    font: 'sans-serif',
    border: false,
  })
  if (outer) {
    k.box(-1.358, 1.397, 0.016, 0.138, 0.218, 0.017, '#304987')
    k.cyl(-1.358, 1.432, 0.031, 0.034, 0.034, 0.012, chalk, 10, Math.PI / 2)
    k.box(-0.68, 0.036, 0.017, 0.417, 0.072, 0.109, enamel)
    k.box(-2.127, 0.85, 0.071, 0.088, 0.148, 0.066, enamel)
    k.box(-2.127, 1.05, 0.066, 0.112, 0.166, 0.053, steel)
    k.cyl(-2.127, 1.019, 0.102, 0.018, 0.018, 0.019, enamel, 8, Math.PI / 2)
  } else {
    k.cyl(-0.665, 1.294, 0.172, 0.213, 0.213, 2.588, 'castConcrete:#e8dfc9', 14)
    k.box(-0.665, 1.544, 0.386, 0.246, 0.181, 0.012, '#434752')
    for (let i = 0; i < 3; i++) k.box(-0.7, 1.568 - i * 0.031, 0.396, 0.131, 0.009, 0.009, chalk)
    k.box(0.218, 2.267, -0.372, 0.26, 0.149, 0.047, '#38856a')
    k.sign(0.218, 2.267, -0.343, 0.224, 0.116, '↑ EXIT', 'transparent', '#fffef3', 0, {
      font: 'sans-serif',
      border: false,
    })
  }
}

// Shallow return beside the access-controlled leaf. The inscription
// is fixed to the opposite return beneath the drum.
function porch(k: Kit) {
  k.box(0.407, -0.069, (inner + sill) / 2, 5.152, 0.138, sill - inner, 'grate:#575654')
  k.box(0.314, soffit + 0.051, -2.011, 6.798, 0.112, 4.184, chalk)
  k.box(-2.158, 1.245, -2.272, 0.131, 2.69, 3.633, chalk)
  k.box(-2.087, 0.947, -3.736, 0.029, 0.111, 0.057, enamel)
  k.box(2.982, 1.248, -2.364, 0.089, 2.711, 3.698, chalk)
  for (const [x, z] of [
    [0, sill],
    [0, inner],
  ])
    k.at(x, 0, z, 0, () => leaves(k, z === sill))
  k.box(2.247, 1.296, inner - 0.023, 1.513, 2.687, 0.102, chalk)

  // The door and the dark returns replace the bottom of both chords.
  k.box(0.002, -0.935, -0.682, 6.451, 1.846, 0.314, 'stone:#706f66')
  for (const [x, w, z] of [
    [-3.501, 2.85, -1.108],
    [3.986, 2.114, -1.141],
  ]) {
    k.box(x, 0.315, z, w, 4.613, 0.218, 'metal:#424246')
    for (const s of [-1, 0, 1]) k.box(x + (s * w) / 3, 1.282, z + 0.108, 0.024, 2.606, 0.037, enamel)
  }
  for (const x of [-2.125, 2.974]) k.box(x, 1.259, -0.814, 0.164, 2.681, 0.721, enamel)
  panel(k, -3.499, 1.252, -0.976, 2.501, 2.362, 'glass:#425359')
  k.box(-3.418, 1.267, -0.971, 0.049, 2.397, 0.103, enamel)
  k.box(4.029, 1.377, -1.006, 1.912, 0.476, 0.072, enamel)
  for (const [text, y, w] of [
    ['Department of Chemical Engineering', 1.465, 1.849],
    ['and Biotechnology', 1.289, 1.128],
  ] as const)
    k.sign(4.029, y, -0.961, w, 0.159, text, 'transparent', '#e1dfd4', 0, { font: 'sans-serif', border: false })
  for (const x of [-1.67, 0.016, 1.79, 3.263]) k.cyl(x, 2.573, 0.258, 0.061, 0.061, 0.031, steel, 8)
}

function booth(k: Kit) {
  // A timber shelf 75 cm above the floor extends beyond the hatch.
  k.box(0, 0.344, 0.007, 2.137, 0.688, 0.161, chalk)
  for (const s of [-1, 1]) {
    k.box(1.645 * s, 1.34, 0, 1.165, 2.687, 0.168, chalk)
    k.box(1.058 * s, 1.649, 0.019, 0.037, 1.913, 0.096, steel)
    k.box(0.629 * s, 0.763, 0.144, 0.433, 0.021, 0.114, '#e8dfcf')
  }
  k.box(0.004, 0.728, 0.089, 2.498, 0.044, 0.293, oak)
  for (const x of [-1.043, -0.29, 0.369, 1.044]) k.box(x, 0.616, 0.112, 0.027, 0.184, 0.061, steel)
  panel(k, 0.004, 1.692, 0.05, 2.089, 1.758, plate)
  k.box(-0.015, 1.689, 0.049, 0.013, 1.769, 0.019, steel)
  // The booth projects beyond the gallery. A half-drawn blind
  // covers the return window to the right of the counter.
  for (const s of [-1, 1]) k.box(1.227 * s, 1.329, -0.877, 0.125, 2.69, 1.68, chalk)
  k.box(0, 2.641, -0.916, 2.452, 0.122, 1.74, chalk)
  k.box(1.137, 1.495, -0.872, 0.044, 1.23, 1.531, 'glass:#7b898c')
  k.box(1.099, 1.858, -0.873, 0.067, 0.649, 1.534, '#c3bbb0')
  k.box(0, 1.309, -1.735, 2.547, 2.719, 0.124, chalk)
  k.box(0, 0.372, -0.994, 2.307, 0.744, 0.592, '#d4cbbd')
  k.box(0, 0.763, -0.808, 2.278, 0.043, 1.427, oak)
  for (const x of [-0.26, 0.587]) {
    k.box(x, 0.931, -0.397, 0.058, 0.292, 0.064, enamel)
    k.box(x, 1.11, -0.381, 0.491, 0.359, 0.059, enamel)
  }
  k.box(-0.547, 0.991, -1.259, 0.503, 0.75, 0.343, '#343436')
  for (let i = 0; i < 3; i++) {
    const y = 1.073 + i * 0.424
    k.box(0.394, y, -1.517, 1.184, 0.027, 0.291, oak)
    for (let j = 0; j < 4; j++)
      k.box(-0.077 + 0.094 * j, y + 0.148, -1.521, 0.079, 0.268, 0.182, j % 2 ? '#435679' : '#4d6947')
  }
  k.box(-1.589, 1.769, 0.095, 0.734, 1.46, 0.036, '#373431')
  for (let i = 0; i < 4; i++) {
    const y = 1.193 + i * 0.354
    k.sign(-1.828, y, 0.116, 0.151, 0.214, String(i + 1), 'transparent', '#f2efe0', 0, {
      font: 'sans-serif',
      border: false,
    })
    for (let j = 0; j < 3; j++)
      k.box(-1.5, y + 0.043 - j * 0.041, 0.115, 0.281 - 0.035 * j, 0.012, 0.011, '#bfbeb1')
  }
  k.box(-1.598, 0.751, 0.213, 0.428, 0.532, 0.235, enamel)
  k.box(-1.598, 0.909, 0.335, 0.364, 0.021, 0.018, steel)
  k.box(1.27, 1.897, 0.103, 0.157, 0.177, 0.018, '#275340')
  for (const [w, h] of [
    [0.036, 0.117],
    [0.117, 0.036],
  ])
    k.box(1.27, 1.897, 0.116, w, h, 0.009, chalk)
  k.box(1.476, 1.404, 0.144, 0.338, 0.351, 0.14, '#314434')
  k.box(1.528, 1.625, 0.14, 0.311, 0.201, 0.113, '#9c4036')
  k.box(1.884, 1.537, 0.132, 0.217, 0.238, 0.146, chalk)
  k.box(0.074, 2.263, -1.243, 1.103, 0.041, 0.093, lamp)
}

// The red notice board and slatted gallery bend around the waiting area.
function waiting(k: Kit) {
  k.box(0, 1.279, -0.154, 6.738, 2.628, 0.194, '#7b5739')
  for (let i = 0; i < 74; i++)
    k.box(-3.293 + i * 0.09, 1.307, -0.044, 0.066, 2.585, 0.074, i % 4 ? '#c19a73' : oak)
  k.box(0.683, 1.529, 0.011, 3.675, 1.135, 0.083, '#963932')
  for (let i = 0; i < 10; i++) {
    k.box(-0.881 + i * 0.34, 1.574 + (i % 3) * 0.063, 0.062, 0.303, 0.472, 0.011, i % 3 ? chalk : '#a5c3c6')
    if (i % 2) k.box(-0.899 + i * 0.34, 1.159, 0.059, 0.232, 0.216, 0.008, '#bebfb6')
  }
  const leather = '#583f39'
  for (const [u, w] of [
    [1.072, 1.784],
    [-0.494, 0.842],
    [-1.598, 0.842],
  ]) {
    k.box(u, 0.212, 0.416, w, 0.073, 0.726, oak)
    for (const s of [-1, 1]) {
      const a = u + s * (w / 2 - 0.054)
      for (const z of [0.089, 0.749]) k.box(a, 0.109, z, 0.059, 0.218, 0.057, oak)
      k.box(a, 0.512, 0.422, 0.101, 0.544, 0.767, leather)
    }
    k.box(u, 0.521, 0.151, w - 0.198, 0.61, 0.179, leather, -0.093)
    const n = w > 1 ? 2 : 1,
      pitch = (w - 0.204) / n
    for (let j = 0; j < n; j++)
      k.box(u + (j + 0.5 - n / 2) * pitch, 0.337, 0.506, pitch - 0.011, 0.183, 0.595, leather)
  }
  k.box(2.338, 0.477, 0.393, 0.501, 0.032, 0.433, chalk)
  for (const x of [2.121, 2.551]) for (const z of [0.214, 0.569]) k.box(x, 0.241, z, 0.042, 0.482, 0.042, oak)
}

function gallery(k: Kit) {
  k.box(0, -0.076, -9.399, 9.518, 0.148, 10.646, 'matte:#d4c7a4')
  k.box(0, 2.682, -9.39, 9.511, 0.192, 10.672, chalk)
  for (let i = 0; i < 4; i++)
    for (const x of [-1.529, 0.713, 2.857]) k.cyl(x, 2.573, -4.641 - i * 2.328, 0.083, 0.083, 0.032, lamp, 10)
  k.box(-2.685, 1.31, inner, 1.091, 2.621, 0.121, chalk)
  k.box(3.852, 1.31, inner, 1.695, 2.621, 0.121, chalk)
  k.box(-3.154, 1.308, -6.431, 0.189, 2.616, 4.926, chalk)
  k.box(4.732, 1.31, -9.239, 0.139, 2.631, 10.743, chalk)
  k.box(0.273, 1.277, -14.67, 9.25, 2.643, 0.127, 'render:#ded4bd')
  k.at(-3.154, 0, -11.042, Math.PI / 2, () => booth(k))
  k.at(3.267, 0, -7.876, -1.9, () => waiting(k))

  // A visitor table beside the guarded atrium edge. The gallery
  // continues round the stair beyond the sightline from the entrance.
  k.box(-2.009, 0.741, -12.841, 1.407, 0.033, 0.506, chalk)
  for (const x of [-2.656, -1.36])
    for (const z of [-12.613, -13.049]) k.box(x, 0.367, z, 0.025, 0.734, 0.024, steel)
  k.box(-1.988, 0.55, -13.37, 0.513, 0.42, 0.368, '#574a43')
  for (const x of [-3.15, -1.963, -0.776, 0.411, 1.598]) k.box(x, 0.567, -13.802, 0.057, 1.138, 0.068, enamel)
  k.box(-0.733, 1.149, -13.803, 4.906, 0.071, 0.114, oak)
  k.box(-0.75, 0.292, -13.801, 4.834, 0.584, 0.085, chalk)
  panel(k, -0.739, 0.832, -13.811, 4.814, 0.504, plate)
  k.cyl(0.621, 1.311, -11.952, 0.269, 0.269, 2.622, 'castConcrete:#dfd8c6', 14)
  k.box(3.123, 1.016, -14.447, 1.264, 2.046, 0.23, oak)
}

export function cebEntry(k: Kit, base: number) {
  k.at(origin[0], level - base, origin[1], yaw, () => {
    porch(k)
    gallery(k)
  })
}
