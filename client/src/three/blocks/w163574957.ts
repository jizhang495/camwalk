import type { Vec2 } from '../../geo'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  along,
  blue,
  buff,
  concrete,
  cornExchange,
  iron,
  louvres,
  plinth,
  rail,
  storey,
  walk,
  zinc,
} from './cornExchangeWalk'
import type { BuildingDetail } from './types'

// The City and Greater Cambridge's 2019 baseline report (p85, image 82)
// show the suspended headroom bars and the splay where the gallery turns
// towards the hotel. The northbound view on p16 of Camcycle 78 gives the
// spacing of the recesses in the cycle lane retaining wall.
const id = 'w163574957'
const white = 'enamel:#eeeae1'
const frame = 'metal:#404953'
const soffit = 'metal:#777d82'
const ribs = 'stock:#eccb9e'
const entry = 23.1
const lane = 7.5
const end = entry + 3 * lane
const blade = 'enamel:#2b2b37'

function retainingWall(k: Kit) {
  const pitch = (entry - 2.5) / 8
  k.box(entry / 2, 0.14, -0.42, entry, 1.59, 0.74, plinth)
  k.box(entry / 2, 2.808, -0.42, entry, 1.415, 0.74, plinth)
  k.box(entry / 2, 1.5, -0.51, entry, 1.24, 0.12, iron)
  k.box(entry / 2, 0.914, -0.36, entry, 0.084, 0.754, concrete)
  for (let i = 0; i < 8; i++) {
    const x = 1.25 + (i + 0.5) * pitch
    k.box(x - pitch / 2, 1.52, -0.426, 0.97, 1.17, 0.755, plinth)
    for (const d of [-0.475, -0.16, 0.16, 0.475]) k.box(x + d, 1.525, -0.23, 0.052, 1.15, 0.065, frame)
  }
  k.box(0.392, 1.52, -0.426, 0.79, 1.17, 0.755, plinth)
  k.box(entry - 0.85, 1.52, -0.426, 1.76, 1.17, 0.755, plinth)
}

function parkingSign(k: Kit) {
  // White advance board and two blue P symbols in the council's 2017
  // photograph. Leave the variable vacancy displays unlit.
  k.box(0, 1.966, 0, 1.67, 2.058, 0.109, iron)
  k.box(0, 1.966, 0.056, 1.57, 1.96, 0.014, white)
  for (const y of [1.595, 2.692]) {
    k.sign(0.49, y, 0.072, 0.354, 0.354, 'P', '#2363bc', '#ffffff', 0, {
      font: 'Arial,sans-serif',
      height: 0.91,
      border: false,
    })
    k.box(0.39, y - 0.292, 0.081, 0.63, 0.169, 0.042, '#1e322e')
  }
  k.box(-0.54, 1.875, 0.072, 0.045, 1.326, 0.015, iron)
  k.box(-0.197, 1.805, 0.072, 0.048, 1.186, 0.015, iron)
  k.box(-0.089, 1.631, 0.072, 0.231, 0.041, 0.015, iron)
  k.box(-0.092, 2.513, 0.072, 0.048, 0.335, 0.015, iron, 0, 0, -0.73)
  k.tri([-0.64, 2.49, 0.09], [-0.44, 2.49, 0.09], [-0.54, 2.67, 0.09], iron)
  k.tri([-0.02, 1.53, 0.09], [0.115, 1.63, 0.09], [-0.02, 1.73, 0.09], iron)
  k.tri([-0.119, 2.66, 0.09], [0.039, 2.5, 0.09], [0.092, 2.713, 0.09], iron)
}

function boom(k: Kit, x: number, floor: number) {
  k.box(x, floor + 0.608, -0.421, 0.28, 1.23, 0.35, 'enamel:#dfa223')
  k.box(x, floor + 1.172, -0.412, 0.31, 0.316, 0.378, iron)
  k.box(x, floor + 1.184, -0.211, 0.207, 0.11, 0.032, '!#489a7c')
  k.box(x + 2.28, floor + 0.882, -0.394, 4.56, 0.093, 0.09, white)
  for (let j = 1; j <= 4; ++j) k.box(x + j * 0.98, floor + 0.882, -0.342, 0.393, 0.096, 0.023, 'enamel:#cd3e28')
}

function entrances(k: Kit) {
  // Recesses end at a second line of posts, behind the closed barriers.
  const width = end - entry
  k.box(entry + width / 2, 1.399, -6.66, width, 4.202, 0.322, '#14181b')
  k.box(entry + width / 2, 3.304, -3.435, width, 0.402, 6.621, concrete)
  for (let i = 0; i <= 3; ++i) {
    const x = entry + lane * i
    // The raised islands meet the ends of the closed arms at the mapped
    // wall. Keep the view through to the second line of supports.
    const paving = k.scope === 'district' ? k.ground(x, -0.24) - buildingLevel(id) : 0
    const half = i === 0 || i === 3
    const centreLine = x + (i === 0 ? 0.602 : i === 3 ? -0.602 : 0)
    k.box(centreLine, paving, -1.504, half ? 1.328 : 2.532, 0.664, 2.806, concrete)
    if (i === 0 || i === 3) k.box(x, 1.256, -3.512, 0.63, 4.11, 6.698, plinth)
    else {
      k.box(x, 1.256, -0.666, 0.811, 4.11, 0.961, plinth)
      k.box(x, 1.256, -4.379, 0.67, 4.11, 0.77, 'stone:#746e66')
      k.box(x, 3.004, -3.47, 0.82, 0.246, 6.41, concrete)
    }
    if (i === 3) break
    const centre = x + lane / 2
    const floor = k.scope === 'district' ? k.ground(centre, 0) - buildingLevel(id) : 0
    const y = floor + 2.112
    boom(k, centre - 2.232, floor)
    k.box(centre, y, -1.011, 4.846, 0.211, 0.139, white)
    for (const side of [-1, 1]) {
      k.box(centre + side * 1.912, (y + 3.12) / 2, -1.011, 0.025, 3.12 - y, 0.025, frame)
      k.box(centre + side * 1.391, 3.081, -3.21, 0.148, 0.059, 1.943, '!#ffefca')
      for (let n = 0; n < 3; n++)
        k.box(centre + side * (2.289 - 0.197 * n), y, -0.932, 0.084, 0.217, 0.021, '#ae2a21', 0, 0, 0.451)
    }
    k.box(centre, 2.331, -5.536, 4.216, 0.473, 0.234, blue)
    k.box(centre, 2.328, -5.403, 2.163, 0.084, 0.043, '#57818f')
    k.box(centre + 2.127, 1.382, -2.783, 0.154, 2.637, 0.147, iron)
    k.box(centre + 2.127, 2.194, -2.765, 0.279, 0.528, 0.28, iron)
    k.box(centre + 2.127, 2.099, -2.614, 0.128, 0.129, 0.044, '!#44b672')
  }
  k.box(entry - 0.67, 1.35, -0.197, 0.106, 3.99, 0.113, frame)
  k.at(entry - 0.266, 0, -0.011, -0.087, () => parkingSign(k))
}

function hangingSign(k: Kit, x: number) {
  k.box(x, 10.781, -2.337, 0.119, 5.743, 1.392, blade)
  k.box(x, 10.781, -1.614, 0.135, 5.751, 0.06, zinc)
  for (const s of [-1, 1])
    k.sign(x + s * 0.071, 10.79, -2.34, 5.604, 1.27, 'GRAND ARCADE', '#2c2936', '#ece9e6', (s * Math.PI) / 2, {
      font: 'Arial,sans-serif',
      weight: 400,
      height: 0.424,
      vertical: true,
      border: false,
      tracking: 0.045,
    })
}

function upperWall(k: Kit) {
  // Deep piers stop at the gallery edge, giving way to the recessed lobby
  // over the south lanes. The taller glass screen has a second dark rail.
  const pitch = 7.362
  for (let i = 0; i <= 6; ++i) {
    const x = 0.77 + i * pitch
    k.box(x, 12.07, -4.758, 1.532, 9.525, 3.624, buff)
    k.box(x, 5.773, -3.822, 1.509, 2.692, 1.764, buff)
    k.box(x, 4.119, -3.822, 1.572, 0.616, 1.828, concrete)
    if (i === 0 || i === 6) hangingSign(k, x)
    if (i === 6) break
    const w = pitch - 1.526
    k.at(x + 0.763, 0, 0, 0, () => {
      k.box(w / 2, 12.045, -5.027, w, 9.252, 3.52, iron)
      louvres(k, w, 7.458, 15.34, -3.228, 'enamel:#9dbdc2', 'metal:#89a3ac')
      for (const y of [7.543, 12.094, 15.344]) k.box(w / 2, y, -3.121, w, 0.1, 0.246, frame)
      if (i < 4) {
        louvres(k, w, 3.922, 7.17, -3.807, 'metal:#8d9e9a', 'metal:#667476')
        k.box(w / 2, 3.917, -3.834, w, 0.189, 0.291, frame)
      } else {
        k.box(w / 2, 5.377, -6.602, w + 1.552, 3.188, 0.313, iron)
        k.box(w / 2, 5.251, -6.416, w - 0.389, 2.721, 0.096, 'glass:#465456')
        for (let m = 0; m <= 4; ++m) k.box(0.2 + (m * (w - 0.4)) / 4, 5.16, -6.312, 0.082, 2.712, 0.142, zinc)
        k.box(w / 2, 6.432, -6.322, w - 0.34, 0.098, 0.142, zinc)
        k.box(w / 2, 4.853, -6.283, w - 0.42, 0.074, 0.054, zinc)
      }
    })
  }
  k.box(22.866, 16.274, -4.945, 45.729, 1.858, 3.841, buff)
  k.box(22.854, 17.179, -4.922, 45.762, 0.153, 4.038, zinc)
}

function gallery(k: Kit, p: Vec2[]) {
  storey(
    k,
    [p[16], p[17], p[18], p[0], p[1], [67.06, -7.84], [-0.196, -7.84]],
    3.46,
    walk,
    concrete,
    'flags:#9f9a90'
  )
  for (const [a, b] of [
    [16, 17],
    [17, 18],
    [18, 0],
  ])
    along(k, p[a], p[b], (w) => {
      rail(k, w)
      k.box(w / 2, 3.431, -0.169, w, 0.13, 0.326, plinth)
    })
  k.box(67.654, 4.345, -1.995, 0.093, 1.125, 0.109, iron)
  const cap: Vec2[] = [[0, -0.08], p[17], [51.9, -0.094], [51.9, -6.98], [-0.16, -6.98]]
  storey(k, cap, 7.11, 7.498, soffit)
  for (let i = 0; i < 2; i++)
    along(k, cap[i], cap[i + 1], (w) => {
      k.box(w / 2, 7.31, -0.024, w, 0.334, 0.128, zinc)
      k.box(w / 2, 7.526, -0.046, w, 0.067, 0.221, frame)
    })
  for (let i = 0; i < 22; i++) {
    const x = 1.181 + i * 2.362
    k.cyl(x, 7.099, -1.371, 0.089, 0.089, 0.031, '!#fff0cf', 8)
    if (i > 12) k.cyl(x, 7.099, -3.631, 0.085, 0.085, 0.031, '!#ffedc5', 8)
  }
}

function mass(k: Kit, p: Vec2[]) {
  // Only the part west of the mall has an exposed wall. w273015950
  // already closes the overlap between points 8 and 13 on St Tibb's Row.
  const curve: Vec2[] = []
  for (let i = 0; i <= 10; ++i) {
    const angle = (i * Math.PI) / 20
    curve.push([45.66 + 21.28 * Math.sin(angle), -8.4 + 5.296 * Math.cos(angle)])
  }
  const outline: Vec2[] = [[-0.169, -6.81], [45.66, -6.81], ...curve, ...p.slice(2, 9), ...p.slice(13, 16)]
  storey(k, outline, -0.72, 17.072, buff, 'metal:#888582')
  // The ramp has a single horizontal joint and projecting header bands
  // immediately below its thin metal coping, continuing around the curve.
  for (let i = 0; i < curve.length - 1; ++i)
    along(k, curve[i], curve[i + 1], (w) => {
      k.box(w / 2, 11.843, 0.002, w + 0.011, 0.04, 0.013, '#886f57')
      if (i === 3 || i === 6) k.box(0, 8.314, 0.002, 0.037, 9.01, 0.016, '#927558')
      for (let j = 0; j < 8; ++j) k.box(w / 2, 13.121 + j * 0.476, 0.023, w + 0.046, 0.155, 0.158, ribs)
      k.box(w / 2, 17.068, 0.001, w + 0.06, 0.152, 0.199, zinc)
    })
  // Set-back deck and screened services rise towards the mall.
  k.box(24.21, 18.239, -16.831, 75.79, 2.378, 12.806, buff)
  k.box(24.21, 19.403, -16.831, 75.863, 0.167, 12.909, zinc)
  k.box(19.922, 20.924, -19.768, 57.337, 2.94, 6.856, soffit)
  for (const x of [0.372, 37.931]) {
    k.box(x, 23.493, -20.426, 9.978, 2.242, 5.084, frame)
    for (const y of [22.89, 23.34, 23.79, 24.24, 24.69]) k.box(x, y, -20.44, 10.08, 0.107, 5.245, zinc)
  }
  storey(
    k,
    [[end, -0.128], [p[18][0], -0.054], [67.732, -2.038], p[1], [66.94, -8.4], [end, -8.4]],
    -0.72,
    3.466,
    plinth
  )
  retainingWall(k)
  entrances(k)
  gallery(k, p)
  upperWall(k)
}

export default {
  id,
  name: 'Corn Exchange Street car park',
  view: [198.742, 33.084, 215.394, 18.476, 7.18],
  mass(k, b) {
    cornExchange(k, b.points, 16, 18, (p) => mass(k, p))
    return true
  },
} satisfies BuildingDetail
