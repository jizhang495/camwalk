import type { Kit } from './kit'
import { fudgeRoom } from './blocks/fudgeRoom'
import { primaveraRoom } from './blocks/primaveraRoom'
import { bar, bevel, ellipse, panel, strip } from './regional/millPanels'
import { windowGlass } from './wallPanel'

// The numbered plates in /parade-photo/ run opposite the addresses.
// Whn64's September 2023 views put the door to the flats between the
// shops. Keep both displays forward of their recessed door planes.
const ivory = '#e9e2d4',
  iron = 'metal:#29292b',
  brass = 'metal:#a98b60'
const plum = '#372834',
  blue = '#2794ae',
  paleBlue = '#80bfd3'
const letters = { font: 'Arial,sans-serif', border: false, weight: 600, height: 0.86 }

function confectionery(k: Kit, left: number, right: number, counter: boolean) {
  const x = (left + right) / 2,
    w = right - left
  bar(k, x, 0.133, 0.366, w, 0.258, 0.363, '#28242a')
  bar(k, x, 0.254, 0.39, w, 0.042, 0.386, ivory)
  bar(k, x, 0.179, 0.377, 0.365, 0.129, 0.019, ivory)
  bar(k, x, 0.181, 0.382, 0.322, 0.096, 0.01, '#292427')
  for (const u of [left, right]) bar(k, u, 1.46, 0.387, 0.041, 2.43, 0.369, '#c9bdab')
  if (counter) {
    // Sample packets on the plinth stand in front of the working kitchen.
    bar(k, left + 0.118, 0.905, 0.24, 0.114, 0.161, 0.068, '#e4caad')
    k.cyl(left + 0.339, 0.878, 0.205, 0.078, 0.078, 0.103, '#363247', 8)
    k.cyl(left + 0.339, 0.939, 0.205, 0.081, 0.081, 0.018, brass, 8)
    // Tall pale plinth with a sign on a stand, and the low cake counter.
    const stand = left + 0.235
    bar(k, stand, 0.547, 0.247, 0.411, 0.558, 0.21, '#e2d8cb')
    k.box(stand, 1.139, 0.189, 0.021, 0.668, 0.022, brass)
    bar(k, stand, 1.534, 0.239, 0.317, 0.472, 0.037, '#342d49')
    k.sign(stand, 1.534, 0.244, 0.302, 0.123, 'FUDGE', '#342d49', '#f6d39c', 0, letters)
    for (const dy of [-0.128, 0.137]) panel(k, stand, 1.534 + dy, 0.246, 0.188, 0.011, ivory)
    const mid = x + 0.223
    for (const side of [-1, 1]) k.box(mid + side * 0.251, 0.646, 0.142, 0.031, 0.758, 0.032, iron)
    bar(k, mid, 0.361, 0.174, 0.53, 0.019, 0.037, iron)
    bar(k, mid, 0.719, 0.178, 0.538, 0.025, 0.05, 'metal:#736b63')
    bar(k, mid, 1.008, 0.292, 0.672, 0.073, 0.242, ivory)
    for (let i = 0; i < 6; i++) {
      const row = i < 4 ? 0 : 1
      bar(
        k,
        mid + ((i % 4) - 1.5 + row) * 0.142,
        1.085 + row * 0.083,
        0.269,
        0.136,
        0.081,
        0.149,
        ['#826353', '#d8b599', '#e7c7b6', '#cf995b', '#826e70', '#f5e8da'][i]
      )
    }
    for (const s of [-1, 1]) {
      bar(k, mid + s * 0.105, 1.182, 0.294, 0.094, 0.056, 0.012, '#3d3042')
      panel(k, mid + s * 0.105, 1.187, 0.298, 0.068, 0.01, ivory)
    }
  } else {
    // The narrow rack stands on the sill, clear of the aisle behind it.
    for (const u of [left + 0.177, right - 0.061]) bar(k, u, 1.142, 0.084, 0.031, 1.747, 0.03, '#47362c')
    bar(k, x, 1.757, 0.176, w - 0.061, 0.026, 0.152, '#a28763')
    for (let i = 0; i < 4; i++) {
      const u = left + 0.186 + i * 0.125
      bar(k, u, 1.895 - i * 0.0085, 0.103, 0.085, 0.251 - i * 0.017, 0.055, i % 2 ? '#6f4736' : '#46362f')
      panel(k, u, 1.861, 0.105, 0.055, 0.053, '#c6a97e')
    }
    for (const y of [0.753, 1.097, 1.432]) {
      bar(k, x + 0.071, y, 0.268, w * 0.794, 0.022, 0.231, '#a28763')
      for (let i = 0; i < 3; i++) {
        const u = x + 0.095 + (i - 1) * 0.149
        bar(k, u, y + 0.108, 0.194, 0.131, 0.196, 0.144, i === 1 ? '#613b43' : '#ddc8a6')
        bar(k, u, y + 0.153, 0.197, 0.093, 0.037, 0.008, '#f3ece0')
      }
    }
    for (const s of [-1, 1]) k.box(x + 0.133 * s, 0.475, 0.203, 0.227, 0.39, 0.146, '#b89c71', 0, 0, -0.11)
  }
  panel(k, x, 1.455, 0.347, w - 0.035, 2.37, 'plateGlass:#94887c')
  // Small pale drips on the shop glass, beneath the roller blind.
  panel(k, x, 2.588, 0.354, w - 0.039, 0.151, '#d4bfa5')
  const drops = counter ? 8 : 4
  for (let i = 0; i < drops; i++) {
    const u = left + ((i + 0.5) * w) / drops,
      h = 0.054 + ((i * 7 + 5) % 9) * 0.028,
      r = i % 3 === 0 ? 0.038 : 0.022
    ellipse(k, u, 2.52, 0.355, 0.09, 0.066, '#d4bfa5')
    panel(k, u, 2.535 - h / 2, 0.355, r * 1.55, h, '#d4bfa5')
    ellipse(k, u, 2.535 - h, 0.356, r, 0.039, '#d4bfa5')
  }
}

function fudgeKitchen(k: Kit, w: number) {
  const l = w * 0.436,
    r = w * 0.739,
    x = (l + r) / 2
  fudgeRoom(k, w)
  k.box(w / 2, 3.129, 0.06, w, 1.008, 0.294, plum)
  for (const u of [0.073, w - 0.073]) {
    bar(k, u, 1.81, 0.348, 0.141, 3.62, 0.339, '#251d25')
    bar(k, u, 0.169, 0.375, 0.146, 0.338, 0.362, '#1b181e')
  }
  confectionery(k, 0.148, l, true)
  confectionery(k, r, w - 0.149, false)
  panel(k, x, 1.833, 0.035, r - l, 1.586, 'plateGlass:#a39681')
  // Return both sides of the recessed surround into the room.
  for (const u of [l, r]) k.box(u, 1.363, 0.065, 0.046, 2.534, 0.175, ivory)
  bar(k, x, 1.124, 0.057, r - l - 0.238, 0.039, 0.035, brass)
  for (const s of [-1, 1]) {
    const u = x - 0.114 + s * 0.124
    panel(k, u, 1.509, 0.068, 0.134, 0.213, s > 0 ? '#dbcdb9' : '#967766')
    ellipse(k, u, 1.534, 0.071, 0.041, 0.044, '#7f453d')
  }
  panel(k, l + 0.334, 1.946, 0.07, 0.128, 0.157, ivory)
  bar(k, x, 0.058, 0.37, r - l, 0.111, 0.397, 'stone:#d2c8b3')
  for (const u of [l + 0.082, r - 0.082]) bar(k, u, 1.374, 0.113, 0.123, 2.54, 0.102, ivory)
  for (const u of [l + 0.175, r - 0.175]) bar(k, u, 1.629, 0.099, 0.064, 1.239, 0.093, ivory)
  for (const y of [2.247, 2.57]) bar(k, x, y, 0.116, r - l - 0.079, 0.077, 0.086, ivory)
  bar(k, x, 0.585, 0.124, r - l - 0.187, 0.947, 0.104, '#c07534')
  for (let i = -2; i <= 2; i++) panel(k, x + i * 0.169, 0.591, 0.128, 0.009, 0.893, '#764222')
  for (const s of [-1, 1]) {
    bar(k, x + s * 0.199, 0.791, 0.141, 0.323, 0.347, 0.019, '#1c628f')
    for (const y of [0.736, 0.79, 0.846])
      panel(k, x + s * 0.199, y, 0.144, y === 0.79 ? 0.118 : 0.21, 0.014, ivory)
  }
  bar(k, x, 0.227, 0.148, 0.436, 0.028, 0.033, iron)
  k.rod(l + 0.102, 0.957, 0.178, l + 0.102, 1.189, 0.178, 0.016, iron)
  // The pale dropped blind and the thin plum fascia carry separate lettering.
  bar(k, w / 2, 3.034, 0.425, w - 0.205, 0.723, 0.196, '#ebd6ce')
  k.sign(w * 0.335, 3.028, 0.435, w * 0.425, 0.257, 'FUDGE KITCHEN', 'transparent', '#35202e', 0, letters)
  k.sign(w * 0.806, 3.032, 0.435, w * 0.233, 0.121, 'fudgekitchen.co.uk', 'transparent', '#35202e', 0, letters)
  bar(k, w / 2, 3.514, 0.454, w, 0.216, 0.451, '#602e74')
  k.sign(w / 2, 3.509, 0.464, w * 0.324, 0.171, 'FUDGE KITCHEN', 'transparent', ivory, 0, letters)
  k.sign(w * 0.098, 3.509, 0.459, 0.54, 0.111, 'Est. 1983', 'transparent', ivory, 0, letters)
}

function upperDoor(k: Kit, w: number) {
  const x = w / 2
  k.box(x, 1.8, 0.082, w, 3.61, 0.156, '#73a0c9')
  for (const u of [0.058, w - 0.058]) bar(k, u, 1.609, 0.252, 0.11, 3.214, 0.236, paleBlue)
  for (const y of [2.189, 3.063]) bar(k, x, y, 0.266, w - 0.105, 0.086, 0.232, ivory)
  windowGlass(k, x, 2.619, 0.171, w - 0.178, 0.802, 2, true, 'glass:#9b8874')
  for (const dx of [-0.218, 0.218]) {
    bevel(k, x + dx, 0.471, 0.192, 0.352, 0.435, 0.033, 0.026, '#688eb3')
    bevel(k, x + dx, 1.537, 0.192, 0.352, 1.008, 0.033, 0.026, '#688eb3')
    panel(k, x + dx, 1.689, 0.201, 0.23, 0.226, dx < 0 ? '#4b453e' : '#dacebd')
  }
  bar(k, x, 0.779, 0.206, 0.331, 0.084, 0.042, brass)
  bar(k, x, 0.782, 0.211, 0.263, 0.026, 0.013, '#342417')
  bar(k, x + 0.218, 1.404, 0.212, 0.237, 0.202, 0.025, 'metal:#6f4935')
  k.ball(w - 0.196, 0.725, 0.197, 0.035, 0.035, 0.042, brass)
  bar(k, x, 3.325, 0.302, w, 0.403, 0.292, paleBlue)
  bar(k, x, 3.554, 0.34, w, 0.136, 0.326, blue)
}

// Open shelves, textiles and a hanging landscape in front of the gallery.
function galleryWindow(k: Kit, w: number) {
  for (const x of [0.154, 0.71, w - 0.387, w - 0.117]) {
    bar(k, x, 1.642, 0.027, 0.03, 1.809, 0.042, '#928068')
  }
  for (const y of [1.349, 1.923, 2.318]) {
    bar(k, w / 2, y, 0.032, w, 0.029, 0.215, '#8e7359')
    bar(k, w / 2, y - 0.031, 0.029, w, 0.023, 0.042, '#584430')
  }
  const pedestal = w * 0.163
  bar(k, pedestal, 1.353, 0.136, 0.361, 1.192, 0.103, '#93795b')
  bar(k, pedestal, 1.385, 0.146, 0.319, 1.016, 0.017, '#665034')
  for (const s of [-1, 1]) {
    const x = pedestal + s * 0.167
    bar(k, x, 1.654, 0.158, 0.019, 0.991, 0.032, brass)
    k.ball(x, 2.158, 0.145, 0.033, 0.042, 0.033, brass)
  }
  bar(k, pedestal, 1.962, 0.181, 0.373, 0.036, 0.156, ivory)
  // A small standing bronze on the narrow cabinet.
  k.cyl(pedestal, 2.073, 0.104, 0.039, 0.069, 0.187, brass, 8)
  k.ball(pedestal, 2.196, 0.104, 0.035, 0.045, 0.034, brass)
  for (const [x, y, c] of [
    [w - 0.258, 1.364, '#536253'],
    [1.051, 1.364, '#b79958'],
    [w - 0.222, 1.938, '#896447'],
  ] as const) {
    k.cyl(x, y + 0.079, -0.069, 0.054, 0.084, 0.158, c, 7)
    k.cyl(x, y + 0.213, -0.069, 0.048, 0.028, 0.112, c, 7)
  }
  for (const [u, h] of [
    [0.18, 0.098],
    [0.47, 0.16],
    [0.76, 0.261],
  ]) {
    const x = u * w
    bar(k, x, 0.767 + h / 2, 0.271, 0.247 * w, h, 0.245, '#efeade')
    const y = 0.767 + h
    k.cyl(x, y + 0.037, 0.216, 0.089, 0.073, 0.074, ivory, 10)
    const glaze = u < 0.25 ? '#b98d66' : u < 0.5 ? '#b08033' : '#33546a'
    k.cyl(x, y + 0.137, 0.216, 0.113, 0.085, 0.14, glaze, 10)
    k.cyl(x, y + 0.243, 0.216, 0.054, 0.113, 0.073, glaze, 10)
    k.cyl(x, y + 0.294, 0.216, 0.059, 0.043, 0.032, glaze, 10)
  }
  const mid = w * 0.524
  for (const u of [mid - 0.376, mid + 0.376]) k.box(u, 2.536, 0.106, 0.006, 0.419, 0.006, brass)
  bar(k, mid, 2.035, 0.132, 0.968, 0.601, 0.048, '#d3bc94')
  panel(k, mid, 2.035, 0.136, 0.911, 0.545, '#64453a')
  panel(k, mid, 1.934, 0.14, 0.906, 0.332, '#176167')
  strip(k, mid - 0.44, 1.976, mid + 0.441, 2.067, 0.144, 0.04, '#a97d56')
  strip(k, mid - 0.441, 1.986, mid + 0.443, 1.871, 0.147, 0.023, '#749fa7')
  // One plate standing upright on a white plinth, visible on both sides.
  const plate = w * 0.291
  k.box(plate, 1.004, 0.107, 0.249, 0.477, 0.131, ivory)
  k.cyl(plate, 1.396, 0.131, 0.169, 0.169, 0.035, '#af9471', 16, Math.PI / 2)
  ellipse(k, plate, 1.396, 0.151, 0.157, 0.157, '#f5eddb', 16)
  ellipse(k, plate, 1.396, 0.154, 0.1, 0.1, '#463938', 16)
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4
    ellipse(
      k,
      plate + 0.118 * Math.sin(angle),
      1.396 + 0.118 * Math.cos(angle),
      0.157,
      0.026,
      0.026,
      '#463938',
      6
    )
  }
  for (let i = 0; i < 4; i++)
    bar(k, 0.233, 0.886 + i * 0.046, 0.272, 0.161, 0.045, 0.132, i % 2 ? '#bbbaa5' : '#6f7d86')
  // Small hand-thrown wares at the lower left of the gallery window.
  for (const [x, y, h, tint] of [
    [0.073, 0.767, 0.168, '#ae8556'],
    [0.236, 1.045, 0.146, '#e2ccb1'],
    [0.664, 0.865, 0.134, '#96745b'],
  ] as const) {
    k.cyl(x, y + h / 2, 0.236, 0.061, 0.046, h, tint, 8)
    k.cyl(x, y + h + 0.009, 0.236, 0.052, 0.061, 0.02, '#6a4933', 8)
    panel(k, x, y + 0.078, 0.297, 0.059, 0.014, ivory)
  }
  for (const y of [1.052, 1.124]) {
    k.cyl(0.664, y, 0.236, 0.07, 0.034, 0.058, '#ddceb9', 8)
    k.cyl(0.664, y + 0.036, 0.236, 0.069, 0.071, 0.016, '#6a5180', 8)
  }
  for (let i = 0; i < 14; i++) {
    const left = (i * w) / 14
    for (const dir of [0, 1])
      strip(k, left + (dir * w) / 14, 2.718, left + w / 28, 2.529, 0.197, 0.012, '#bdb29c')
  }
  bar(k, w / 2, 2.856, 0.248, w, 0.269, 0.233, '#d4cbb5')
  k.box(w / 2, 1.86, 0.347, w, 2.268, 0.007, 'plateGlass:#9dacb1')
  for (let i = 0; i <= 3; i++) bar(k, (i * w) / 3, 1.853, 0.383, 0.031, 2.289, 0.052, ivory)
}

function gallery(k: Kit, w: number) {
  const left = 0.139,
    bend = w * 0.592,
    doorway = w * 0.708,
    end = w - 0.18
  primaveraRoom(k, w)
  bar(k, w / 2, 3.292, 0.07, w, 0.604, 0.272, blue)
  bar(k, bend / 2, 0.385, 0.232, bend, 0.73, 0.679, '#d5c9ae')
  bar(k, bend / 2, 0.756, 0.269, bend, 0.022, 0.726, ivory)
  function bay(width: number) {
    bar(k, width / 2, 0.315, 0.0, width, 0.69, 0.14, paleBlue)
    bar(k, width / 2, 0.666, 0.031, width, 0.063, 0.152, blue)
    bar(k, width / 2, 0.715, 0.039, width, 0.064, 0.202, ivory)
  }
  k.at(left, 0, 0.346, 0, () => bay(bend - left))
  k.at(left, 0, 0, 0, () => galleryWindow(k, bend - left))
  // Cant the rightmost light back towards the door. Carry the projecting
  // sill and painted masonry round the same corner.
  const run = doorway - bend,
    depth = 0.201,
    diagonal = Math.hypot(run, depth)
  k.at(bend, 0, 0.346, Math.atan2(depth, run), () => {
    bay(diagonal)
    bar(k, diagonal / 2, 0.718, -0.105, diagonal, 0.061, 0.154, ivory)
    k.box(diagonal / 2, 1.86, 0.002, diagonal, 2.268, 0.007, 'plateGlass:#9dacb1')
    bar(k, diagonal - 0.017, 1.85, 0.037, 0.037, 2.282, 0.061, ivory)
  })
  // Continue the gallery behind the canted glass. The white plinth with
  // dark pieces on this return is visible through the end of the bay.
  bar(k, bend + run / 2, 0.392, 0.138, run, 0.75, 0.595, '#d5c9ae')
  bar(k, bend + run / 2, 2.818, 0.121, run, 0.34, 0.081, '#bcb19d')
  bar(k, bend + run / 2, 1.049, 0.13, run, 0.564, 0.402, ivory)
  for (const side of [-1, 1]) {
    const u = bend + run / 2 + side * 0.086
    bar(k, u, 1.379, 0.124, 0.032, 0.099, 0.057, iron)
    k.cyl(u, 1.479, 0.098, 0.022, 0.041, 0.109, '#634533', 7)
  }
  const centre = w * 0.421
  panel(k, centre, 0.259, 0.352, 1.103, 0.494, '#746858')
  for (const x of [-0.202, 0.202]) bar(k, centre + x, 0.249, 0.357, 0.042, 0.456, 0.029, '#ded4c1')
  for (const side of [-1, 1]) {
    bar(k, centre + side * 0.521, 0.255, 0.397, 0.043, 0.506, 0.058, iron)
    bar(k, centre, 0.261 + side * 0.232, 0.397, 1.06, 0.039, 0.052, iron)
    bar(k, centre, 0.261 + side * 0.083, 0.397, 1.041, 0.019, 0.039, iron)
    strip(
      k,
      centre - 0.509,
      0.264 + side * 0.152,
      centre + 0.509,
      0.264 - side * 0.152,
      0.388,
      0.022,
      'metal:#696866'
    )
  }
  bar(k, centre, 0.265, 0.401, 0.036, 0.494, 0.052, iron)
  bar(k, centre, 0.265, 0.406, 1.054, 0.031, 0.058, iron)
  panel(k, 0.351, 0.204, 0.351, 0.19, 0.243, '#303d3e')
  ellipse(k, 0.351, 0.324, 0.352, 0.095, 0.11, '#303d3e')
  bar(k, 0.352, 0.092, 0.369, 0.197, 0.057, 0.048, '#9c6750')

  const door = (doorway + end) / 2,
    span = end - doorway
  k.box(door, 0.052, 0.085, span, 0.095, 0.209, 'stone:#b69f87')
  k.box(door, 0.559, 0.033, span, 0.83, 0.069, blue)
  k.box(door, 1.995, 0.062, span, 1.988, 0.008, 'plateGlass:#9dacb1')
  bar(k, door, 2.205, 0.096, span, 0.118, 0.086, ivory)
  for (const [y, width] of [
    [1.187, 0.195],
    [1.312, 0.127],
    [1.533, 0.229],
  ]) {
    k.box(door + 0.191, y, 0.072, width, 0.094, 0.009, ivory)
    for (const dy of [-0.016, 0.016]) panel(k, door + 0.191, y + dy, 0.08, width * 0.77, 0.009, '#607c83')
  }
  for (const u of [doorway, end]) bar(k, u, 1.516, 0.133, 0.063, 2.934, 0.116, blue)
  for (const y of [0.115, 1.005, 2.143, 2.264, 2.979]) bar(k, door, y, 0.131, span, 0.069, 0.117, blue)
  for (const side of [-1, 1]) {
    bar(k, door + (side * span) / 4, 0.559, 0.081, span / 2 - 0.067, 0.821, 0.055, blue)
    panel(k, door + (side * span) / 4, 0.573, 0.086, span / 2 - 0.169, 0.469, ivory)
    for (let i = 0; i <= 4; i++)
      bar(k, door + side * (0.027 + (i * (span / 2 - 0.059)) / 4), 1.126, 0.168, 0.019, 2.045, 0.042, paleBlue)
  }
  for (let i = 1; i < 5; i++) bar(k, doorway + (i * span) / 5, 2.612, 0.16, 0.018, 0.694, 0.043, blue)
  bar(k, door, 1.006, 0.171, span, 0.022, 0.047, paleBlue)
  bar(k, door, 0.891, 0.178, 0.247, 0.065, 0.038, brass)
  // Returns between the projecting pilasters and the side walls.
  bar(k, 0.069, 1.51, 0.336, 0.14, 3.02, 0.418, blue)
  bar(k, w - 0.093, 1.51, 0.122, 0.186, 3.02, 0.201, blue)
  for (const u of [0.062, w - 0.079]) {
    bar(k, u, 1.745, 0.348, 0.124, 3.478, 0.341, blue)
    bar(k, u, 1.912, 0.357, 0.045, 2.009, 0.025, ivory)
    bar(k, u, 0.195, 0.394, 0.147, 0.421, 0.33, paleBlue)
  }
  bar(k, w / 2, 3.244, 0.353, w, 0.484, 0.337, blue)
  for (const y of [3.015, 3.429, 3.558]) bar(k, w / 2, y, 0.423, w, 0.055, 0.203, paleBlue)
  bar(k, w / 2, 3.613, 0.459, w, 0.07, 0.442, iron)
  k.sign(w * 0.374, 3.197, 0.364, w * 0.657, 0.241, 'P R I M A V E R A', 'transparent', '#3e2519', 0, {
    ...letters,
    weight: 600,
    raised: true,
    tracking: 0.25,
    height: 0.878,
  })
  k.rod(w - 0.253, 3.282, 0.344, w - 0.421, 3.211, 0.531, 0.019, iron, 6)
  k.cyl(w - 0.423, 3.16, 0.524, 0.03, 0.062, 0.111, iron, 8, 0, 0, -0.42)
}

export function paradeGallery(k: Kit, w: number) {
  const split = w * 0.424,
    galleryStart = w * 0.553
  k.box(w / 2, -0.069, 0.11, w, 0.188, 0.35, 'stone:#a2998b')
  fudgeKitchen(k, split)
  k.at(split, 0, 0, 0, () => upperDoor(k, galleryStart - split))
  k.at(galleryStart, 0, 0, 0, () => gallery(k, w - galleryStart))
}
