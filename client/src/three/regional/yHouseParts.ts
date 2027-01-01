import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { along } from './wallFrame'
import { glass, level, pierced, quad } from './wychfieldParts'

// Y House, Chadwick Dryer Clarke Studio. The architect's photographs and
// four elevations distinguish the stepped deck, slats and the canopy from
// the original outline. Wall numbering follows w1050828643. In this frame
// the west wall starts at point 19. U runs south and D east into the house.
// https://cdcstudio.co.uk/projects/y-house/
// https://www.woodleycoles.com/projects/y-house/
const ink = '#25272b',
  pale = '#dbdcd8',
  copper = 'matte:#79c7bc'
const stock = coat('painted:#ece3d5'),
  render = coat('render:#eae8e1')
const head = 6.43,
  split = 2.68
const deck = 0.611
const walls: Vec2[] = [
  [6.734, 4.668],
  [7.73, 7.408],
  [10.533, 7.137],
  [10.621, 8.784],
  [11.407, 8.936],
  [10.593, 14.177],
  [12.123, 20.994],
  [10.831, 21.354],
  [8.566, 23.054],
  [8.407, 22.819],
  [3.742, 23.238],
  [3.71, 24.454],
  [5.307, 29.348],
  [4.629, 30.745],
  [-1.766, 30.624],
  [-1.483, 8.167],
  [2.596, 8.144],
  [2.262, 4.615],
  [-0.072, 4.57],
  [0, 0],
  [6.825, 0],
]
function panel(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  along(k, [a[0], -a[1]], [b[0], -b[1]], paint)
}
function slab(k: Kit, ring: Vec2[], y: number, tint: string, down = false) {
  level(
    k,
    ring.map(([u, d]): Vec2 => [u, -d]),
    y,
    tint,
    down
  )
}
type Light = [from: number, to: number, sill: number, head: number, lights?: number]
function face(
  k: Kit,
  a: Vec2,
  b: Vec2,
  y: number,
  Y: number,
  finish = stock,
  lights: Light[] = [],
  frame = ink
) {
  panel(k, a, b, (w) => {
    const openings = lights.map(([l, r, y, Y]) => ({ l: l * w, r: r * w, y, Y }))
    pierced(k, [0, w], [y, Y], openings, finish.tint, 0.136, finish.gain)
    for (const [i, h] of openings.entries())
      glass(k, h, -0.123, {
        frame,
        tint: 'glass:#43545a',
        lights: lights[i][4] ?? 1,
        bars: h.Y - h.y > 3.8 ? [0.379, 0.731] : h.y >= split && h.Y - h.y > 2.4 ? [0.228, 0.797] : [],
      })
  })
}
// Alternate deep and shallow boards on a dark backing. The slats are
// horizontal, including on the angled wall of the sheltered garden.
function slats(k: Kit, a: Vec2, b: Vec2, y: number, Y: number) {
  panel(k, a, b, (w) => {
    quad(k, 0, w, y, Y, -0.014, ink)
    const pitch = [0.145, 0.062, 0.063, 0.089, 0.136, 0.126, 0.066, 0.164]
    const tones = ['#a46b46', '#996443', '#8e5935', '#a56b40', '#97623b']
    let u = y + 0.008
    for (let j = 0; u < Y - 0.018; j++) {
      const next = Math.min(Y, u + pitch[j % pitch.length])
      quad(k, 0, w, u, next - 0.012, 0.005, tones[j % tones.length])
      u = next
    }
    k.box(w / 2, Y - 0.021, 0.014, w + 0.038, 0.075, 0.081, ink)
  })
}

// The shallow planting over the living room is separate from the
// narrower terrace above the kitchen. Height and planting estimated.
function west(k: Kit) {
  const screen = { l: 3.034, r: 6.782, y: deck, Y: 2.994 }
  pierced(k, [0, 6.825], [-0.363, 3.765], [screen], stock.tint, 0.124, stock.gain)
  quad(k, 3.051, 6.824, 2.99, 3.692, 0.013, render.tint, render.gain)
  k.box(4.943, 3.685, 0.016, 3.78, 0.057, 0.047, pale)
  glass(k, screen, -0.109, { frame: pale, tint: 'plateGlass:#828e91', bar: 0.059 })
  k.box(5.473, 1.801, -0.073, 0.057, 2.414, 0.082, pale)
  k.box(5.425, 1.434, -0.008, 0.029, 0.419, 0.043, pale)
  for (const y of [1.259, 1.611]) k.box(5.446, y, -0.041, 0.067, 0.029, 0.059, pale)

  // A shallow furnished return behind the glass. Leave broad views of
  // the oak floor, back wall and strip light, as in the terrace image.
  k.box(3.416, deck - 0.047, -1.826, 6.676, 0.092, 3.564, '#b99d7b')
  k.box(3.455, 3.049, -1.896, 6.734, 0.116, 3.592, '#dfdbce')
  k.box(6.719, 1.82, -2.274, 0.144, 2.416, 2.638, '#c5c1af')
  // A wood-burning stove sits below the projecting brick stack.
  k.box(6.021, 0.668, -3.265, 1.264, 0.105, 0.721, '#78736c')
  k.box(6.014, 1.165, -3.29, 0.727, 0.806, 0.49, '#312f2c')
  k.box(6.014, 1.21, -3.036, 0.617, 0.451, 0.035, 'glass:#2d2c2b')
  k.cyl(6.014, 2.291, -3.295, 0.084, 0.084, 1.482, 'metal:#343434', 8)
  k.box(4.879, 2.917, -1.863, 2.791, 0.019, 0.039, '#efe0b2')
  face(k, walls[18], walls[19], -0.35, 3.79)
  face(k, walls[20], walls[0], -0.35, 3.756, stock, [[0.025, 0.225, deck, 2.981]], pale)
  slab(k, [walls[18], walls[19], walls[20], walls[0]], 3.751, '#707451')
  // Upright spires in the narrow sedum strip.
  for (let i = 0; i < 26; i++) {
    const x = 1.773 + i * 0.173,
      z = -0.284 - 0.183 * Math.sin(1.64 * i),
      h = 3.887 + 0.106 * Math.cos(i)
    k.cyl(x, h, z, 0.032, 0.102, 0.307, i % 3 ? 'foliage:#708446' : 'foliage:#607238', 5)
    if (i % 3 === 0) {
      k.rod(x, h, z, x + 0.03, h + 0.231, z, 0.008, '#657539', 4)
      k.cyl(x + 0.03, h + 0.253, z, 0.018, 0.033, 0.086, '#965894', 5)
    }
  }
}

// A glimpse along the split-level room. The joists, coved light,
// high window and bowed walnut cabinetry follow Richard Chivers'
// photographs of the living area. Depths and internal screens estimated.
function lounge(k: Kit) {
  const oak = '#956c47'
  for (let i = 0; i < 10; i++) k.box(3.234 + i * 0.363, 2.929, -0.763, 0.071, 0.146, 1.291, oak)
  k.box(1.433, 1.804, -3.644, 2.773, 2.626, 0.102, '#c3bfb4')
  k.box(6.371, 1.804, -3.644, 0.664, 2.626, 0.102, '#c3bfb4')
  for (let i = 0; i < 3; i++) k.box(4.439, 0.52 - 0.174 * i, -3.773 - 0.322 * i, 3.325, 0.176, 0.329, '#bda182')

  const north: Vec2 = [2.756, 4.56],
    back: Vec2 = [2.756, 10.096]
  slab(k, [north, walls[0], walls[1], walls[2], [10.528, 10.096], back], 0.085, 'flags:#aba093')
  // A high light looks out into the open upper court.
  k.box(2.718, 3.137, -7.366, 0.071, 6.249, 5.525, '#dedace')
  k.box(10.423, 1.445, -9.519, 0.083, 2.732, 1.182, '#c5c2b8')
  k.box(8.827, 4.457, -7.655, 2.934, 3.754, 0.102, '#d2cec4')
  k.box(6.571, 1.394, -10.11, 7.756, 2.759, 0.084, '#776b5b')
  k.box(8.789, 2.782, -8.874, 3.042, 0.115, 2.592, '#dedcd1')
  k.box(4.984, 2.782, -9.739, 4.468, 0.126, 0.82, '#dedcd1')
  k.box(4.995, 2.739, -9.33, 4.343, 0.022, 0.042, '#fce4b9')
  k.at(0, 0, -9.315, 0, () => {
    const high = { l: 3.762, r: 6.661, y: 4.116, Y: 5.987 }
    pierced(k, [2.721, 7.459], [2.819, 6.347], [high], '#e2e1d9', 0.103)
    glass(k, high, -0.048, { frame: pale, tint: 'glass:#a8bdca', bar: 0.041 })
  })

  const x = 5.214
  k.box(x, 1.411, -8.627, 1.829, 2.557, 0.973, '#624b3b')
  for (const u of [x - 0.906, x + 0.906]) k.cyl(u, 1.411, -8.627, 0.477, 0.477, 2.557, '#5d4839', 14)
  for (let i = 0; i < 6; i++)
    k.box(x, 0.312 + 0.421 * i, -8.139, 1.811, 0.401, 0.017, i % 3 ? '#77553c' : '#6e513b')
  k.box(x, 1.376, -8.111, 1.243, 1.781, 0.058, '#b0a187')
  k.box(x, 1.376, -8.076, 1.159, 1.699, 0.018, 'glass:#59605e')
  for (const y of [0.939, 1.248, 1.636]) k.box(x, y, -8.062, 1.114, 0.014, 0.013, '#8a8d82')
  k.box(x, 2.669, -8.118, 1.863, 0.026, 0.018, '#f2d69f')
}

// The wide, stepped glazing faces the landscape. Small upper lights
// and deeper reveals face the row of detached houses along the drive.
function court(k: Kit) {
  const [a, b, c, d, e, f, g] = walls
  panel(k, a, b, (w) => {
    const h = { l: 0.073, r: w - 0.048, y: deck, Y: 6.213 }
    pierced(k, [0, w], [-0.29, head], [h], stock.tint, 0.127, stock.gain)
    // The upper lights reflect the sky above the lower, clear view
    // into the split-level room. The white transom is continuous.
    const bar = 2.615
    glass(k, { ...h, Y: bar }, -0.115, { frame: pale, tint: 'plateGlass:#617579', bar: 0.058 })
    glass(k, { ...h, y: bar }, -0.115, { bars: [0.275], frame: pale, tint: 'glass:#618491', bar: 0.061 })
  })
  panel(k, b, c, (w) => {
    const h = { l: 0.463 * w, r: w - 0.043, y: 0.091, Y: split }
    pierced(k, [0, w], [-0.28, head], [h], stock.tint, 0.127, stock.gain)
    glass(k, h, -0.115, { frame: ink, tint: 'plateGlass:#626e70', bar: 0.051, lights: 2 })
  })
  panel(k, c, d, (w) => {
    const h = { l: 0.023, r: w - 0.041, y: 0.089, Y: 2.638 }
    pierced(k, [0, w], [-0.28, split], [h], stock.tint, 0.115, stock.gain)
    glass(k, h, -0.107, { frame: ink, tint: 'plateGlass:#647377', bar: 0.042, lights: 2 })
  })
  const fin: Vec2 = [10.551, 7.493]
  const dark = coat('render:#2d3032')
  face(k, c, fin, split, head)
  face(k, fin, d, split, head, dark, [[0.49, 0.968, 3.023, 6.296]])
  face(k, d, e, -0.28, split, render)
  face(k, d, e, split, head, dark)
  face(k, e, f, -0.294, split, render, [[0.149, 0.943, 0.081, 2.631, 2]])
  panel(k, e, f, () => k.box(0.373, 0.478, 0.039, 0.159, 0.109, 0.098, ink))
  slats(k, e, f, 3.041, head)
  face(k, f, g, -0.294, head, stock, [
    [0.252, 0.553, 0.104, 2.611, 2],
    [0.031, 0.152, 3.031, 6.202],
  ])
  // A dark full-height casement returns under the cedar. The turquoise
  // fascia runs out past it. Its lower face has a recessed strip light.
  // Locate the projecting tip from both the deck and overhang views.
  // The longer diagonal is seen almost end-on from the south garden.
  const apron: Vec2[] = [c, [10.718, 8.342], [14.026, 9.36], [11.083, 13.781], f, e, d]
  slab(k, apron, 3.056, '#69716f')
  slab(k, apron, split, '#d7d1c4', true)
  for (let i = 0; i < 4; i++)
    panel(k, apron[i], apron[i + 1], (w) => {
      quad(k, 0, w, split, 3.056, 0.007, i ? copper : ink)
      for (let x = 0.96; x < w; x += 0.961) k.box(x, 2.866, 0.009, 0.009, 0.37, 0.008, '#375950')
      if (i === 1 || i === 2) k.box(w / 2, 2.671, -0.408, w - 0.171, 0.014, 0.023, '#cfb690')
    })
  k.cyl(13.232, 2.554, -9.606, 0.064, 0.064, 0.268, '#322923', 8)
  panel(k, f, apron[3], (w) => k.box(w / 2, 1.242, 0, w, 2.865, 0.143, stock.tint))
}

// The low garage is separated from the two-storey house by a gated
// court. The local 2019 scan records roughly 2.9 m over the garage and
// 6.3 m over the main roof. The existing footprint encloses both.
const end: Vec2 = [-1.64, 20.651]
const land: Vec2 = [-1.687, 24.467]
const entry: Vec2 = [3.967, 20.541]
function drive(k: Kit) {
  const a = walls[7],
    b = entry
  face(
    k,
    a,
    b,
    -0.326,
    split,
    render,
    [
      [0.171, 0.303, 0.031, 2.529],
      [0.714, 0.793, 0.031, 2.528],
    ],
    ink
  )
  slats(k, a, b, split, head)
  panel(k, a, b, (w) => {
    const x = 0.62 * w
    k.box(x, 1.226, 0.036, 1.091, 2.383, 0.074, ink)
    k.box(x, 1.23, 0.081, 0.954, 2.234, 0.032, '#8b5d3a')
    k.box(x - 0.327, 1.341, 0.135, 0.028, 1.387, 0.059, 'metal:#bab7ab')
  })
  face(k, b, end, -0.338, head, stock, [[0.023, 0.198, 3.111, 6.154]])
  face(k, walls[7], walls[8], -0.301, 2.074, stock)
  face(k, walls[8], walls[9], -0.301, 2.074, stock)
  panel(k, walls[9], walls[10], (w) => {
    for (let i = 0; i <= 32; i++) k.box((i * w) / 32, 0.967, 0, 0.043, 2.119, 0.068, ink)
    for (const h of [0.284, 1.791]) k.box(w / 2, h, -0.041, w, 0.063, 0.036, ink)
  })
  face(k, walls[10], walls[11], -0.288, 2.179, stock)
  face(k, land, end, -0.281, 2.06, stock)
  slab(k, [a, walls[8], walls[9], walls[10], walls[11], land, end, b], 0.009, 'flags:#918f85')

  const garage = 2.985
  for (const [q, r] of [
    [walls[11], walls[12]],
    [walls[12], walls[13]],
    [walls[13], walls[14]],
    [walls[14], land],
    [land, walls[11]],
  ])
    face(k, q, r, -0.293, garage)
  slab(k, [...walls.slice(11, 15), land], garage, '#6c6d67')
  panel(k, walls[11], walls[12], (w) => {
    const mid = w / 2
    k.box(mid, 1.255, 0.038, w - 0.144, 2.541, 0.081, ink)
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 17; j++)
        k.box(
          (i + 0.5) * mid + (i ? -0.035 : 0.035),
          0.117 + j * 0.142,
          0.092,
          mid - 0.129,
          0.134,
          0.026,
          j % 3 ? '#896145' : '#865c3e'
        )
  })
}

function returns(k: Kit) {
  face(k, walls[6], walls[7], -0.32, head, stock, [[0.121, 0.689, 3.49, 6.13]])
  drive(k)
  // Patio doors and lights high on the north return.
  const n = walls[15]
  face(k, end, n, -0.32, head, stock, [
    [0.232, 0.281, 0.155, 2.563],
    [0.232, 0.281, 3.058, 6.167],
    [0.297, 0.495, 0.192, 6.235],
    [0.525, 0.587, 0.084, 2.535],
    [0.525, 0.587, 3.11, 6.161],
  ])
  panel(k, end, n, (w) =>
    k.at(0.621 * w, 0, 0.04, 0, () => {
      const span = w * 0.296
      for (let i = 0; i < 23; i++)
        k.box(span / 2, 3.204 + 0.137 * i, 0, span, 0.123, 0.069, i % 3 ? '#906143' : '#83563c')
    })
  )
  face(k, n, walls[16], -0.32, head, render, [[0.196, 0.827, 3.72, 6.253, 2]])
  face(k, walls[16], walls[17], -0.32, head, render)
  face(k, walls[17], walls[18], -0.32, 3.762)
}

// The court is open all the way down to the upper terrace. Build the
// four sections of roof around it. Most of the roof is below the parapet
// in the photographs. The position of the PV modules is estimated.
function roof(k: Kit) {
  const left: Vec2 = [5.81, 2.852],
    right: Vec2 = [6.803, 2.827]
  slats(k, walls[17], left, 3.608, head)
  face(k, left, right, 3.548, 6.883)
  face(k, right, walls[0], 3.486, 6.882)
  k.box(6.289, 6.869, -3.789, 1.043, 0.087, 1.81, stock.tint)
  k.cyl(6.25, 7.039, -3.367, 0.116, 0.116, 0.317, 'metal:#636965', 10)
  k.cyl(6.25, 7.281, -3.367, 0.163, 0.163, 0.211, 'metal:#303132', 10)

  const a: Vec2 = [5.991, 10.751],
    b: Vec2 = [9.298, 10.465],
    c: Vec2 = [8.763, 15.819],
    d: Vec2 = [6.824, 15.694]
  const felt = '#5f6664'
  slab(k, [walls[15], walls[16], walls[17], left, right, ...walls.slice(0, 5), b, a], head, felt)
  slab(k, [b, walls[4], walls[5], c], head, felt)
  slab(k, [c, ...walls.slice(5, 8), entry, end, d], head, felt)
  slab(k, [d, end, walls[15], a], head, felt)
  slab(k, [a, b, c, d], 3.279, 'flags:#aca699')
  for (const [i, p] of [a, b, c, d].entries())
    face(k, [b, c, d, a][i], p, 3.276, head, render, i % 2 ? [[0.184, 0.784, 3.389, 5.846, 2]] : [])
  for (const [u, v] of [
    [9.68, 9.99],
    [10.144, 17.325],
    [8.633, 19.476],
  ]) {
    k.box(u, 6.499, -v, 1.05, 0.117, 1.739, '#8c8980')
    k.box(u, 6.572, -v, 0.923, 0.047, 1.602, 'glass:#52636a')
  }
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 2; j++) {
      const u = 1.914 + i * 1.776,
        v = 10.72 + 2.21 * j
      k.box(u, head + 0.156, -v, 1.594, 0.071, 1.977, '#232b37', 0.101)
    }
}

export function house(k: Kit) {
  west(k)
  lounge(k)
  court(k)
  returns(k)
  roof(k)
}
