import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { panel, stroke, trim } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { door, gutter, hip, light, pitch, stack } from './westRoadVillas'

// Finella, south garden and east entrance. The casements and their very
// shallow canted parapets are distinct from the sashes of Newnham Cottage.
// https://historicengland.org.uk/listing/the-list/list-entry/1268344
// https://www.cambridge2000.com/cambridge2000/html/0004/P4070622.html
// https://commons.wikimedia.org/wiki/File:Finella,_Cambridge.JPG
const wash = 'paintedStock:#df9e74',
  cornice = '#eadcb7',
  frame = '#f2f1e7'
const stocks = 'stock:#bcb29e'

function casement(k: Kit, x: number, sill: number, head: number, w: number, lights: number) {
  light(k, x, sill, head, w, lights, 4, 3, frame)
  for (let i = 1; i < lights; i++)
    panel(k, x + (i / lights - 0.5) * (w - 0.116), (sill + head) / 2, 0.072, 0.07, head - sill, frame)
}

function bay(k: Kit, x: number) {
  // The transom runs through all three faces of the bay. Its tall
  // panelled head conceals the flat roof and the lower sash box.
  const section = (left: number, near: number, right: number, far: number, lights: number) => {
    const w = Math.hypot(left - right, near - far)
    k.at(x + (left + right) / 2, 0, (near + far) / 2, Math.atan2(near - far, right - left), () => {
      panel(k, 0, 1.909, 0, w, 4.216, trim)
      casement(k, 0, 0.473, 3.117, w - 0.096, lights)
      k.box(0, 3.613, 0.012, w + 0.034, 0.607, 0.118, '#d2d0c0')
      panel(k, 0, 3.663, 0.077, w - 0.144, 0.337, frame, 0.92, 1)
      for (const y of [3.225, 3.389, 3.929]) k.box(0, y, 0.039, w + 0.063, 0.082, 0.176, frame)
      k.box(0, 0.179, 0.017, w, 0.414, 0.074, '#ddd9c5')
    })
  }
  section(-1.592, 0, -0.973, 0.495, 1)
  section(-0.973, 0.495, 0.973, 0.495, 3)
  section(0.973, 0.495, 1.592, 0, 1)
  k.box(x, 3.931, 0.247, 1.971, 0.094, 0.494, 'metal:#969991')
}

// Painted garden trellises. The narrow uprights beside the upper
// casements carry the same chevrons as the two broad panels below.
function trellis(k: Kit, x: number, base: number, top: number, w: number, n: number) {
  const h = top - base
  for (const dx of [-w / 2, 0, w / 2]) k.box(x + dx, base + h / 2, 0.064, 0.046, h, 0.084, trim)
  for (const y of [base, top]) k.box(x, y, 0.074, w, 0.051, 0.065, trim)
  for (const side of [-1, 1]) {
    for (let i = 0; i < n; i++) {
      const y = base + ((i + 0.39) * (h - (w > 1 ? 0.654 : 0.166))) / n
      stroke(k, x, y, x + (side * w) / 2, y + (w > 1 ? 0.663 : 0.142), 0.088, 0.042, trim)
    }
    if (w > 1) {
      const end = x + side * (w / 2 - 0.307)
      panel(k, end, base + h / 2, 0.091, 0.051, h, trim)
      for (let i = 1; i < 16; i++) panel(k, end + side * 0.147, base + (h * i) / 16, 0.093, 0.304, 0.044, trim)
    }
  }
}

function garden(k: Kit) {
  for (const x of [-6.485, 0, 6.485]) bay(k, x)
  for (const x of [-3.243, 3.243]) trellis(k, x, 0.19, 3.935, 2.993, 11)
  for (const x of [-6.747, -2.355, 2.163, 6.615]) {
    casement(k, x, 4.532, 6.473, 1.759, 3)
    for (const side of [-1, 1]) trellis(k, x + side * 1.269, 4.524, 6.516, 0.642, 6)
  }
}

function entrance(k: Kit) {
  // Queen's Road. A small projecting entrance stands left of a wide
  // five-light window with a basement vent directly beneath it.
  for (const x of [-2.179, 1.925]) casement(k, x, 4.713, 6.544, 1.516, 3)
  casement(k, 1.925, 1.064, 3.708, 2.446, 5)
  k.box(1.925, 0.361, 0.036, 1.486, 1.153, 0.082, '#a89c89')
  for (const x of [1.589, 2.261]) {
    panel(k, x, 0.36, 0.084, 0.588, 1.073, '#555750')
    for (let i = 0; i < 11; i++) panel(k, x, -0.117 + i * 0.091, 0.097, 0.563, 0.047, '#c6c4b2')
  }
  k.at(-2.179, 0, 0, 0, () => {
    door(k, 0, 0.634, 1.459, '#3c4b48', false)
    panel(k, 0, 3.287, 0.044, 1.806, 0.778, 'glass:#3f4956')
    for (const x of [-0.443, 0, 0.443]) panel(k, x, 3.297, 0.062, 0.047, 0.789, trim)
    for (const s of [-1, 1]) {
      k.box(s * 1.065, 2.17, 0.092, 0.152, 3.558, 0.205, trim)
      k.box(s * 1.065, 3.804, 0.209, 0.225, 0.214, 0.433, trim)
    }
    k.box(0, 4.016, 0.268, 2.538, 0.275, 0.729, trim)
    k.box(0, 4.157, 0.268, 2.618, 0.071, 0.778, 'metal:#acaaa1')
    k.box(0, -0.124, 0.118, 2.33, 0.558, 0.25, 'stone:#ac9e87')
    for (let i = 1; i < 4; i++)
      k.box(0, 0.072 + i * 0.164, 0.118 - i * 0.02, 2.33 - i * 0.136, 0.166, 0.25 - i * 0.021, 'stone:#ac9e87')
  })
}

export default {
  id: 'w137040679',
  name: 'Finella garden trellises',
  view: [-378.959, 304.474, -384.424, 282.262, 3.876],
  wall: wash,
  roof: pitch,
  eaves: 7.4,
  roofRise: 0,
  shell(b) {
    // Move only the visual wall behind the three garden bays. The surveyed
    // garden line marks the forward face of their ground-floor windows.
    const points = b.points.slice()
    const yaw = yawOf(points[5], points[4])
    for (const i of [4, 5])
      points[i] = [points[i][0] - 0.425 * Math.sin(yaw), points[i][1] - 0.425 * Math.cos(yaw)]
    return { ...b, points }
  },
  facade(k, { x, z, w }) {
    k.box(0, 6.936, 0.064, w + 0.067, 0.662, 0.21, cornice)
    k.box(0, 6.627, 0.116, w + 0.082, 0.086, 0.227, trim)
    if (w > 18) garden(k)
    else if (x > -377) entrance(k)
    else {
      const back = z < 268
      const count = w > 9.8 ? 3 : 2
      for (let n = 0; n < count; n++) {
        const u = ((n + 0.5 - count / 2) * w) / count
        if (back && n === 0 && w > 10) door(k, u, -0.246, 1.131, '#474d46')
        else casement(k, u, back ? 1.217 : 0.905, back ? 3.243 : 3.392, back ? 1.24 : 1.764, back ? 2 : 3)
        casement(k, u, 4.772, 6.45, back ? 1.186 : 1.497, back ? 2 : 3)
      }
    }
    k.box(w / 2 - 0.296, 3.118, 0.07, 0.071, 7.005, 0.091, gutter)
    return true
  },
  extra(k, b, h) {
    const a = b.points[5]
    k.at(a[0], 0, a[1], yawOf(a, b.points[4]), () => {
      hip(k, -0.567, -10.378, 20.469, 0.024, h + 0.045, 8.9, cornice, 'slate:#8b969f')
      hip(k, -1.395, -18.744, 7.303, -7.281, h + 0.069, 8.731, cornice)
      hip(k, 6.5, -17.64, 18.939, -8.067, h + 0.083, 8.813, cornice)
      stack(k, 6.234, -7.081, 7.921, 10.234, 2, stocks)
      stack(k, 9.479, -8.316, 7.603, 9.823, 2, stocks)
      stack(k, 11.271, -7.769, 7.676, 9.958, 3, stocks)
    })
  },
} satisfies BuildingDetail
