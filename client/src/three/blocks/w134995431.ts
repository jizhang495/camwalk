import type { Kit } from '../kit'
import { cresting, fasciaFrame, field, millGables } from '../regional/millGables'
import { ellipse, panel, quad, strip } from '../regional/millPanels'
import type { Point } from '../regional/millParadeRoof'
import type { BuildingDetail } from './types'

// 92A. Ian Olsson's March 2021 photographs show the splayed entrance,
// navy joinery, gold rule, yellow fittings and glazed display stands.
// The July 2024 panorama confirms the cornice cresting and pale bay.
// https://taank.co.uk/a-warm-welcome-to-your-new-taank-practice/
// https://taank.co.uk/wp-content/uploads/2021/03/taank-exterior-refurb-640x400.jpg
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ABQnXom55oYItXA6mqk1ag&heading=236&pitch=12&fov=48
// https://docs.planning.org.uk/20250307/179/SSNS3RDXI4B00/xyr94ivz1w0l0541.pdf#page=4
// https://docs.planning.org.uk/20250307/179/SSNS3RDXI4B00/xyr94ivz1w0l0541.pdf#page=18
// https://www.cheffins.co.uk/ugc-1/1/11/0/march_2024.pdf#page=7
const navy = { body: '#24324b', shade: '#131d2d', edge: '#405676' },
  plaster = 'render:#fff6e5',
  walnut = '#614636',
  brass = '#dcb977',
  door = -0.364

// Three tapering bands round the lower rim more than the brow.
function rounded(k: Kit, x: number, y: number, z: number, w: number, h: number, cut: number, tint: string) {
  const base = w * (0.5 - cut)
  let left: Point = [x - base, y, z],
    right: Point = [x + base, y, z]
  function band(t: number, inset: number) {
    const half = w * (0.5 - inset)
    const a: Point = [x - half, y + t * h, z],
      b: Point = [x + half, y + t * h, z]
    quad(k, left, right, b, a, tint)
    left = a
    right = b
  }
  band(cut, 0.03)
  band(1 - cut * 0.79, 0)
  band(1, cut * 0.67)
}

function display(k: Kit, x: number, y: number, h: number, frame: string, lens: string) {
  const sill = y + 0.0115,
    w = h > 0.061 ? 0.071 : 0.078,
    cut = 0.21 + (h - 0.05) * 4.2
  for (const d of [-1, 1]) {
    panel(k, x + d * 0.124, (y + 0.557) / 2, 0.23, 0.011, y - 0.557, brass)
    const c = x + d * (w / 2 + 0.008),
      arm = c + d * (w / 2 - 0.003)
    rounded(k, c, sill, 0.257, w, h, cut, frame)
    rounded(k, c, sill + 0.006, 0.26, w - 0.013, h - 0.014, cut, lens)
    k.tri(
      [c - 0.019, sill + h - 0.017, 0.262],
      [c - 0.009, sill + h - 0.014, 0.262],
      [c - 0.021, sill + h - 0.026, 0.262],
      '#b4b9ad'
    )
    // Temple runs back from the hinge to the shelf behind the lens.
    quad(
      k,
      [arm, sill + h * 0.67, 0.257],
      [arm, sill + h * 0.81, 0.257],
      [arm - d * 0.011, sill + 0.006, 0.182],
      [arm - d * 0.011, sill, 0.184],
      frame
    )
  }
  panel(k, x, sill + h * 0.59, 0.259, 0.028, 0.008, frame)
  k.box(x, y, 0.23, 0.314, 0.023, 0.103, '#eee5cc')
}

function plant(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.085, z, 0.102, 0.077, 0.17, '#d5cabb', 8)
  for (let i = 0; i < 9; i++) {
    const a = 2.4 * i,
      r = i * 0.027
    const tip: Point = [x + Math.sin(a) * r, y + 0.54 - r * 0.94, z + Math.cos(a) * r]
    const u = (x + tip[0]) / 2,
      v = (z + tip[2]) / 2
    const dx = 0.058 * Math.cos(a),
      dz = 0.058 * Math.sin(a)
    quad(
      k,
      [x, y + 0.15, z],
      [u - dx, y + 0.29, v + dz],
      tip,
      [u + dx, y + 0.29, v - dz],
      i % 2 ? '#657b41' : '#365644'
    )
  }
}

// At browsing distance the round recesses and the slim frame bridges
// read more clearly than individual temples. Use full frames in the window.
function frames(k: Kit, x: number, y: number, z: number, tint: string) {
  for (const s of [-1, 1]) {
    ellipse(k, x + s * 0.04, y, z, 0.035, 0.028, tint, 8)
    ellipse(k, x + s * 0.04, y, z + 0.003, 0.028, 0.022, '#d1b791', 8)
  }
  panel(k, x, y + 0.009, z, 0.021, 0.008, tint)
}

function cabinets(k: Kit, side: number) {
  const centre = -side * 1.82
  k.box(centre, 0.47, 0.155, 2.98, 0.776, 0.31, walnut)
  k.box(centre, 0.87, 0.165, 3.01, 0.042, 0.35, '#b7926c')
  for (let i = -1; i <= 1; i++) {
    const x = centre + i * 0.98
    for (const y of [0.332, 0.658]) {
      panel(k, x, y, 0.315, 0.961, 0.312, '#765440')
      panel(k, x, y + 0.086, 0.32, 0.167, 0.014, brass)
    }
    if (side < 0) {
      // Stagger the backlit displays over the drawers on the left.
      const centreY = 1.68 - 0.142 * i
      ellipse(k, x, centreY, 0.012, 0.368, 0.368, '#d9b377', 24)
      ellipse(k, x, centreY, 0.019, 0.34, 0.34, '!#ffdf9d', 24)
      for (const row of [-1, 0, 1]) {
        const y = centreY + 0.172 * row
        k.box(x, y - 0.037, 0.089, row ? 0.538 : 0.661, 0.02, 0.137, walnut)
        for (const s of [-1, 1]) frames(k, x + s * 0.121, y, 0.144, row === s ? walnut : navy.shade)
      }
    } else {
      // Narrow black frames around the modern prints on the right.
      k.box(x, 1.717, 0.024, 0.547, 0.851, 0.044, navy.shade)
      panel(k, x, 1.717, 0.05, 0.506, 0.81, '#f8efdd')
      ellipse(k, x + i * 0.07, 1.8, 0.055, 0.12, 0.12, i ? '#e6b758' : '#af7864', 16)
      strip(k, x - 0.105, 1.479, x + i * 0.093, 1.826, 0.058, 0.018, navy.body)
    }
  }
  plant(k, centre - 1.21, 0.891, 0.176)
  if (side > 0) plant(k, -0.701, 0.891, 0.17)
}

function reception(k: Kit) {
  // White overhanging bar and two high saffron seats, backs to Mill Road.
  k.box(-0.104, 0.566, -3.473, 1.341, 0.978, 0.56, '#dfcba8')
  k.box(-0.104, 1.077, -3.412, 1.545, 0.081, 0.775, '#fff9eb')
  k.box(-0.104, 1.021, -3.179, 1.34, 0.026, 0.026, '!#ffdfa7')
  for (const x of [-0.47, 0.261]) {
    k.cyl(x, 0.11, -2.753, 0.209, 0.216, 0.064, navy.shade, 10)
    k.cyl(x, 0.421, -2.753, 0.043, 0.043, 0.581, navy.shade, 8)
    k.box(x, 0.729, -2.753, 0.452, 0.107, 0.441, '#ffc446')
    k.box(x, 0.876, -2.544, 0.449, 0.356, 0.082, '#e89b1e', 0.12)
    for (const d of [-1, 1]) k.box(x + d * 0.201, 0.841, -2.732, 0.052, 0.204, 0.374, '#f4af38')
    k.box(x, 1.201, -3.657, 0.062, 0.171, 0.051, '#7e7a71')
    k.box(x, 1.357, -3.663, 0.451, 0.27, 0.043, '#4e5153')
  }
  // Desk lamp cluster and the two individual drops over the right display.
  for (const [x, y, z] of [
    [-0.77, 1.892, -3.4],
    [-0.56, 2.157, -3.22],
    [-0.42, 1.981, -3.43],
    [1.421, 1.814, -1.414],
    [1.503, 1.836, -0.432],
  ]) {
    k.cyl(x, (2.72 + y) / 2, z, 0.007, 0.007, 2.72 - y, navy.shade, 5)
    k.cyl(x, y, z, 0.035, 0.035, 0.089, brass, 8)
    k.ball(x, y - 0.105, z, 0.076, 0.086, 0.076, '!#fff2cc')
  }
}

function practice(k: Kit) {
  // The two party walls converge at different angles. Keep the lining
  // inside both masonry skins down to the partition behind the stairs.
  for (const [h, tint] of [
    [0.077, 'herringbone:#e1b687'],
    [2.72, plaster],
  ] as const)
    quad(k, [-1.97, h, 0.064], [1.97, h, 0.064], [1.65, h, -7], [-1.05, h, -7], tint)
  panel(k, 0.3, 1.36, -7, 2.7, 2.72, plaster)
  for (const s of [-1, 1]) {
    const taper = s < 0 ? 0.92 : 0.32
    const len = Math.hypot(7, taper)
    k.at(s * 1.97, 0, 0, Math.atan2(-7 * s, taper), () => {
      panel(k, (-s * len) / 2, 1.36, 0, len, 2.72, plaster)
      k.box((-s * len) / 2, 2.63, 0.036, len, 0.075, 0.074, '#e7dac4')
      k.box((-s * len) / 2, 0.139, 0.016, len, 0.136, 0.034, '#d2b998')
      cabinets(k, s)
    })
    for (const z of [-0.96, -2.6, -4.22]) k.cyl(s * 0.752, 2.713, z, 0.062, 0.062, 0.022, '!#ffefce', 8)
  }
  // Low tables behind the display legs, clear of the recessed door.
  for (const x of [-1.234, 0.808]) {
    k.cyl(x, 0.709, -0.284, 0.271, 0.271, 0.031, '#eee6d4', 12)
    k.cyl(x, 0.39, -0.284, 0.025, 0.025, 0.624, '#c9c4b9', 6)
    k.cyl(x, 0.093, -0.284, 0.172, 0.172, 0.032, walnut, 10)
  }
  plant(k, -1.234, 0.725, -0.284)
  reception(k)
  // The dark frame cabinet is visible through the door, beyond reception.
  k.box(-0.406, 1.264, -6.704, 1.215, 2.374, 0.475, navy.shade)
  for (const x of [-0.963, -0.406, 0.151]) k.box(x, 1.498, -6.411, 0.021, 1.759, 0.151, brass)
  for (let i = 0; i < 7; i++) {
    const y = 0.757 + i * 0.232
    k.box(-0.406, y, -6.384, 1.147, 0.022, 0.171, '#bb945e')
    for (const s of [-1, 1]) frames(k, -0.406 + s * 0.27, y + 0.041, -6.327, brass)
  }
  // Only the lower flight is seen through the right-hand window.
  k.box(0.515, 1.36, -5.757, 0.187, 2.72, 2.486, plaster)
  panel(k, 1.123, 1.36, -6.989, 1.043, 2.72, '#fbb341')
  for (let i = 0; i < 10; i++) {
    const z = -4.58 - i * 0.25,
      h = 0.17 * (i + 1)
    k.box(1.122, 0.077 + h / 2, z, 1.046, h, 0.252, '#e9a23d')
    k.box(1.122, 0.077 + h, z, 1.046, 0.039, 0.27, '#ffd991')
  }
  k.rod(1.683, 1.014, -4.43, 1.56, 2.59, -6.819, 0.032, walnut)
}

function optician(k: Kit, w: number) {
  fasciaFrame(k, w, navy)
  practice(k)
  k.sign(-1.042, 3.035, 0.384, 1.302, 0.346, 'TAANK', 'transparent', '#f8d998', 0, {
    weight: 400,
    tracking: 0.216,
    height: 0.805,
    raised: true,
  })
  // Trim the 14 blank rows above and below the smaller type only.
  k.sign(0.628, 3.035, 0.384, 2.03, (0.346 * 64) / 92, 'OPTOMETRISTS', 'transparent', '#f8d998', 0, {
    font: 'Arial',
    weight: 400,
    tracking: 0.184,
    height: (0.614 * 92) / 64,
    raised: true,
  })
  panel(k, 0, 2.862, 0.382, w - 0.51, 0.027, '!#ffe3a0')
  cresting(k, 15, 0.124, 0.039, 3.446, 3.558, 0.477, navy.shade)
  // The head rail bridges the windows and the inset transom.
  k.box(0, 2.702, 0.155, w - 0.38, 0.082, 0.333, navy.shade)
  for (const [x, span, n] of [
    [-1.403, 1.239, 2],
    [1.034, 1.975, 3],
  ]) {
    k.box(x, 0.265, 0.163, span, 0.64, 0.317, navy.body)
    for (let j = 0; j < n; j++)
      field(k, x + span * ((j + 0.5) / n - 0.5), 0.275, 0.326, span / n - 0.066, 0.298, navy)
    k.box(x, 0.569, 0.248, span + 0.013, 0.077, 0.221, navy.edge)
    panel(k, x, 1.635, 0.308, span, 2.066, 'plateGlass:#aec0d6')
  }
  // Small yellow warning triangle in the lower left pane.
  panel(k, -1.879, 0.703, 0.312, 0.139, 0.149, '#fbf8eb')
  k.tri([-1.94, 0.651, 0.315], [-1.818, 0.651, 0.315], [-1.879, 0.761, 0.315], '#ebbd1e')
  panel(k, -1.879, 0.708, 0.318, 0.011, 0.032, navy.shade)
  display(k, -1.711, 1.346, 0.064, navy.shade, '#745e50')
  display(k, -1.103, 1.116, 0.053, '#602f20', '#b3aa8b')
  display(k, 0.334, 1.206, 0.059, '#26222a', '#536069')
  display(k, 1.646, 1.423, 0.066, '#593523', '#726147')
  for (const x of [-0.777, 0.047, 1.18]) {
    k.box(x, 1.652, 0.292, 0.049, 2.16, 0.101, navy.body)
    for (const y of [0.645, 2.651]) panel(k, x, y, 0.346, 0.083, 0.097, navy.edge)
  }
  // Angled reveals converge on the unchanged doorway centre.
  for (const d of [-1, 1]) {
    const a = door + d * 0.407,
      b = door + d * 0.328
    quad(k, [a, 0.031, 0.308], [b, 0.031, 0.126], [b, 0.607, 0.126], [a, 0.607, 0.308], navy.body)
    quad(k, [a, 0.607, 0.308], [b, 0.607, 0.126], [b, 2.67, 0.126], [a, 2.67, 0.308], 'plateGlass:#aec0d6')
    k.box(b, 1.347, 0.107, 0.067, 2.694, 0.075, navy.shade)
    k.box(d * 2.005, 1.35, 0.145, 0.1, 2.7, 0.32, navy.body)
  }
  panel(k, door, 1.375, 0.107, 0.615, 1.474, 'plateGlass:#adc3dc')
  panel(k, door, 2.43, 0.107, 0.615, 0.368, 'plateGlass:#adc3dc')
  k.box(door, 2.177, 0.104, 0.639, 0.155, 0.066, navy.body)
  k.box(door, 2.675, 0.104, 0.639, 0.131, 0.066, navy.body)
  k.box(door, 0.365, 0.105, 0.647, 0.585, 0.066, navy.body)
  field(k, door, 0.225, 0.147, 0.515, 0.203, navy)
  panel(k, door, 0.497, 0.157, 0.269, 0.089, '#c5c8c5')
  for (const z of [0.054, 0.163]) k.box(door - 0.261, 1.301, z, 0.026, 0.705, 0.026, 'metal:#d1cdc0')
  for (const y of [1, 1.6]) k.box(door - 0.261, y, 0.108, 0.023, 0.022, 0.111, 'metal:#bcb9a8')
  k.box(door, 0.021, 0.172, 0.838, 0.111, 0.365, 'stone:#d7ccbc')
}

const model: BuildingDetail = {
  id: 'w134995431',
  shopOpenings: [{ from: [1437.9, 505.1], to: [1433.8, 503.3], head: 2.73 }],
  name: 'Taank Optometrists',
  aliases: ['92A Mill Road'],
  view: [1442, 495.5, 1435.85, 504.2, 4.05],
  ...millGables({
    front: [1437.9, 505.1],
    wing: 'optician',
    shop: optician,
    downpipe: '#383536',
    bays: [{ timber: '#3a3030', plaster: 'plaster:#f6f1e4', glass: 'glass:#869bb4' }],
    dormers: [0.231],
  }),
}
export default model
