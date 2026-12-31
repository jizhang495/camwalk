import type { Kit } from '../kit'
import { iron, ivory, sans, slate } from '../regional/millCoopShops'
import { vinyl } from '../regional/millLettering'
import { ellipse, jamb, panel, quad, slates } from '../regional/millPanels'
import type { Point } from '../regional/millParadeRoof'
import { banquette, diningTable } from '../regional/millRoadTables'
import { black, glazedDoor, pot, surround, windmillShop } from '../regional/millWindmillRow'
import { bistro, counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Fig. 23 in the September 2015 Mill Road History Project report resolves
// the stepped gable, tall centre light and hipped roofs over the two bays.
// https://capturingcambridge.org/wp-content/uploads/2015/09/The-Mill-in-Mill-Road-first_edn_rev-2015-09-24.pdf#page=27
// https://capturingcambridge.org/mill-road-area/mill-road/54-mill-road/
// https://capturingcambridge.org/wp-content/uploads/2023/12/Mill-Road-South-Side.pdf#page=78
const stock = 'stock:#ddd2b3',
  cream = '#eee9db',
  putty = '#b7afa0',
  lead = '#655f5b',
  green = '#345047',
  red = '#b32d2a',
  eaves = 6.556

function gable(k: Kit, w: number) {
  // Follow the convex crown and the two concave shoulders. The coping
  // wraps over the face with a continuous shadow line under its nose.
  const half = [
    [w / 2, eaves],
    [w / 2, 6.746],
    [2.906, 6.746],
    [2.889, 7.046],
    [2.664, 7.086],
    [2.476, 7.222],
    [2.33, 7.413],
    [2.283, 7.651],
  ]
  for (let i = 0; i <= 9; i++) {
    const t = (i * Math.PI) / 18
    half.push([1.424 * Math.cos(t), 7.651 + 1.424 * Math.sin(t)])
  }
  for (const s of [-1, 1]) {
    // Each half rises towards the centre. A single fan on each face
    // preserves the brick courses and the outline under the coping.
    for (let i = 0; i < half.length - 1; i++) {
      const [x, y] = half[i],
        [u, v] = half[i + 1],
        a = s * x,
        b = s * u
      for (const z of [0, -0.266]) k.tri([0, eaves, z], [b, v, z], [a, y, z], stock)
      if (i === 0) continue
      quad(k, [a, y, -0.331], [b, v, -0.331], [b, v, 0.107], [a, y, 0.107], putty)
      quad(
        k,
        [a, y - 0.124, 0.107],
        [b, v - 0.124, 0.107],
        [b, v, 0.107],
        [a, y, 0.107],
        i % 4 === 0 ? '#d3cbb8' : '#e5d8bf'
      )
      quad(k, [a, y - 0.124, 0], [b, v - 0.124, 0], [b, v - 0.124, 0.107], [a, y - 0.124, 0.107], lead)
    }
    k.box(s * (w / 2 - 0.04), 6.588, -0.117, 0.084, 0.191, 0.309, putty)
    slates(
      k,
      [s * 3.386, eaves, -0.221],
      [s * 3.386, eaves, -8.218],
      [0, 7.573, -8.218],
      slate,
      [0, 7.573, -0.221]
    )
  }
  k.tri([-3.386, eaves, -8.218], [0, 7.573, -8.218], [3.386, eaves, -8.218], stock)
  k.box(0, 7.574, -4.27, 0.102, 0.073, 8.004, lead)
  // Splayed keys and individual radial brick faces around a deep oculus.
  ellipse(k, 0, 7.492, 0.013, 0.274, 0.274, '#302f32', 24)
  for (let i = 0; i < 24; i++) {
    const key = i % 6 === 0,
      radius = key ? 0.584 : 0.426,
      depth = key ? 0.122 : 0.077
    const edge = (step: number) => {
      const angle = (step * Math.PI) / 12,
        x = Math.sin(angle),
        y = Math.cos(angle)
      const point = (r: number, z: number): Point => [r * x, 7.492 + r * y, z]
      const inner = point(0.258, depth),
        outer = point(radius, depth)
      if (key) quad(k, point(0.258, 0.07), inner, outer, point(radius, 0.004), putty)
      return [point(0.258, 0.009), inner, outer, point(radius, 0)]
    }
    const [a, b, c, d] = edge(i - 0.5),
      [a1, b1, c1, d1] = edge(i + 0.5)
    quad(k, a, a1, b1, b, '#45322b')
    quad(k, b, b1, c1, c, key ? cream : i % 2 ? '#ab5f43' : '#904e35')
    quad(k, c, c1, d1, d, key ? putty : '#783b2d')
  }
  panel(k, 0, 4.917, 0.017, 0.891, 1.951, '#514640')
  k.box(0, 4.908, 0.048, 0.831, 1.856, 0.079, cream)
  for (const s of [-1, 1])
    panel(k, 0, 4.915 + s * 0.445, 0.094, 0.716, 0.813, s > 0 ? 'glass:#8599aa' : 'glass:#687782')
  k.box(0, 4.971, 0.098, 0.749, 0.065, 0.079, cream)
  k.box(0, 3.942, 0.063, 1.04, 0.099, 0.218, putty)
  panel(k, 0, 6.019, 0.015, 0.919, 0.276, '#843c2b')
  for (let i = -5; i <= 5; i++) panel(k, i * 0.081, 6.019, 0.024, 0.073, 0.269, i % 2 ? '#b66443' : '#c5714f')
}

function oriel(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    const shape = (h: number, scale: number): Point[] => [
      [-1.248 * scale, h, 0],
      [-0.718 * scale, h, 0.621 * scale],
      [0.718 * scale, h, 0.621 * scale],
      [1.248 * scale, h, 0],
    ]
    const apron = shape(3.567, 0.955),
      base = shape(3.776, 1.016),
      sill = shape(3.864, 1.067),
      head = shape(5.957, 1.043),
      crown = shape(6.056, 1.107),
      cap = shape(6.277, 0.721)
    const band = (a: Point[], b: Point[], paint: string) => {
      for (let j = 0; j < 3; j++) quad(k, a[j], a[j + 1], b[j + 1], b[j], paint)
    }
    band(apron, base, cream)
    band(base, sill, putty)
    band(sill, shape(3.91, 0.947), cream)
    band(shape(5.903, 0.957), head, cream)
    band(head, crown, putty)
    for (let i = 0; i < 3; i++) slates(k, crown[i], crown[i + 1], cap[i + 1], slate, cap[i])
    quad(k, cap[0], cap[1], cap[2], cap[3], lead)
    quad(k, apron[0], apron[1], apron[2], apron[3], putty)
    const line = shape(0, 1)
    for (let j = 0; j < 3; j++) {
      const [a, , z] = line[j],
        [b, , v] = line[j + 1],
        span = Math.hypot(b - a, v - z)
      k.at((a + b) / 2, 0, (z + v) / 2, Math.atan2(z - v, b - a), () => {
        panel(k, 0, 4.895, 0, span, 2.058, cream)
        for (const s of [-1, 1]) {
          const u = s * (span / 2 - 0.068)
          jamb(k, u, 4.901, 0.024, 0.093, 2.057, 0.081, cream)
          panel(k, u - s * 0.052, 4.911, 0.018, 0.024, 1.901, putty)
          const front = j === 1
          panel(
            k,
            0,
            4.923 + s * 0.473,
            0.009,
            span - 0.252,
            0.873,
            front ? (s > 0 ? 'glass:#8e9daa' : 'glass:#798482') : 'glass:#6e7a83'
          )
          panel(k, 0, 4.928 + s * 0.919, 0.024, span - 0.17, 0.036, putty)
        }
        k.box(0, 4.923, 0.035, span - 0.166, 0.082, 0.064, cream)
        panel(k, 0, 4.864, 0.025, span - 0.214, 0.026, '#8c8479')
      })
    }
    for (const j of [1, 2]) {
      const [x0, y, z] = crown[j],
        [x1, h, v] = cap[j]
      quad(
        k,
        [x0 - 0.024, y + 0.011, z],
        [x0 + 0.024, y + 0.011, z],
        [x1 + 0.018, h + 0.013, v],
        [x1 - 0.018, h + 0.013, v],
        lead
      )
    }
  })
}

// 17/1909/FUL describes a 9.3 m deep extension with an asymmetric slate
// pitch. Fit it to the taper of the surveyed return and the rear wall.
// https://democracy.cambridge.gov.uk/documents/s41622/171909FUL%20-%20Report.pdf
function rearRoof(k: Kit) {
  const front: Point[] = [
    [-4.324, eaves, -14.896],
    [-1.038, 7.787, -14.896],
    [1.586, eaves, -14.896],
  ]
  const back: Point[] = [
    [-4.308, eaves, -24.103],
    [-1.038, 7.787, -24.258],
    [0.849, eaves, -24.347],
  ]
  for (const row of [front, back]) k.tri(row[0], row[1], row[2], stock)
  for (const i of [0, 2]) slates(k, front[i], back[i], back[1], slate, front[1])
  k.box(-1.038, 7.787, -19.578, 0.124, 0.104, 9.462, lead)
  // Clear the western sash and the rain pipe. The elbow returns into
  // the wall below the sill, keeping the duct outboard of the gutter.
  k.box(0.435, 5.643, -24.579, 0.208, 4.713, 0.216, '#898985')
  k.box(0.435, 3.327, -24.461, 0.218, 0.198, 0.458, '#848480')
  k.box(0.435, 5.934, -24.469, 0.241, 0.064, 0.463, lead)
  k.box(0.435, 8.001, -24.579, 0.285, 0.092, 0.275, lead)
  // The tall pot at the join with No 52 is above the roof behind the west bay.
  k.at(3.674, 0, -1.489, 0, () => {
    k.box(0, 7.295, 0, 0.641, 1.583, 0.62, stock)
    for (const y of [7.936, 8.113]) k.box(0, y, 0, 0.747, 0.092, 0.731, '#ad8061')
    pot(k, 0, 8.142, 0)
  })
}

function terrace(k: Kit, x: number) {
  k.cyl(x, 0.713, 0.787, 0.315, 0.315, 0.044, '#bd996c', 14)
  k.cyl(x, 0.336, 0.787, 0.031, 0.048, 0.727, iron)
  k.cyl(x, 0.009, 0.787, 0.207, 0.239, 0.054, iron)
  for (const s of [-1, 1]) {
    k.at(x + s * 0.529, 0, 0.779, -s * 1.334, () => {
      k.box(0, 0.423, 0, 0.367, 0.041, 0.386, green)
      for (const d of [-1, 1]) {
        k.rod(d * 0.151, -0.04, 0.168, d * 0.151, 0.823, -0.217, 0.018, iron)
        k.rod(d * 0.151, -0.04, -0.164, d * 0.151, 0.428, 0.169, 0.018, iron)
      }
      for (const y of [0.711, 0.815]) k.box(0, y, -0.193, 0.387, 0.083, 0.039, green)
    })
  }
}

// The party wall against No. 52 turns inward by 0.77 m over 8.42 m.
// Taper the room with it, keeping the straight passage next to the café.
function mrHo(k: Kit, w: number, door: number) {
  const depth = 6.24,
    right = w / 2 - 0.204,
    inside = right - 0.584
  for (const y of [0.031, 2.866])
    quad(
      k,
      [-right, y, 0.041],
      [right, y, 0.041],
      [inside, y, -depth],
      [-right, y, -depth],
      y < 1 ? '#514443' : cream
    )
  k.box(0.02 - right, 1.442, -3.1, 0.04, 2.865, 6.3, '#7b5344')
  k.box((right + inside) / 2, 1.442, -3.1, 0.042, 2.865, 6.318, '#b58b74', 0, 0.093)
  k.box(-0.292, 1.442, 0.019 - depth, right + inside, 2.865, 0.04, '#91533b')
  k.box(door, 1.179, -6.176, 1.027, 2.355, 0.053, '#3c302d')
  k.box(door, 1.436, -6.139, 0.777, 1.213, 0.044, '#262326')
  for (const z of [-0.716, -2.596, -4.814]) {
    k.box(door, 2.619, z, 1.049, 0.492, 0.898, '#d4bc9d')
    for (const s of [-1, 1]) k.cyl(door + s * 0.224, 2.366, z, 0.062, 0.062, 0.02, 'light:#ffd98e', 8)
  }
  // Booths face one another behind the strip of printed dishes.
  for (const [i, z] of [-1.167, -3.151].entries()) {
    const x = 0.471 - i * 0.147
    k.at(x, 0.031, z, 0, () => {
      for (const s of [-1, 1]) k.at(0, 0, s * 0.668, s > 0 ? Math.PI : 0, () => banquette(k, 1.777, '#493941'))
      diningTable(k, 1.352, '#906344')
    })
  }
  k.at(0.199, 0.031, -5.193, 0, () => counter(k, 1.834, '#753829', '#412b27'))
  k.box(0.199, 1.614, -6.117, 1.834, 0.815, 0.09, '#4d2d2a')
  for (const s of [-1, 0, 1]) {
    const x = 0.199 + s * 0.529
    panel(k, x, 1.617, -6.064, 0.427, 0.67, '#dac399')
    for (let i = 0; i < 4; i++) panel(k, x, 1.418 + i * 0.132, -6.057, i % 2 ? 0.293 : 0.201, 0.037, '#982f25')
    k.cyl(x, 2.554, -3.16, 0.012, 0.012, 0.624, iron, 6)
    k.cyl(x, 2.174, -3.16, 0.089, 0.089, 0.218, 'light:#ff8a68', 8)
  }
}

// October 2024 panorama looking across the pharmacy towards No. 54.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZjMfwG0d5X1PcZJ76K9M_Q&heading=142&pitch=10
// The close photograph resolves the traditional characters and the
// frameless entry under the left end of the sign.
// https://www.feinfood.com/restaurant/ff80808177728ed4017e34af6e443a7d.xhtml
function restaurant(k: Kit, w: number) {
  const x = 0.516,
    pane = w - 1.461,
    door = 0.721 - w / 2
  surround(k, w, 0.214, 3.548, '#e6dfd1', '#aba492', true)
  k.box(0, 3.144, 0.226, w - 0.479, 0.647, 0.076, '#33343d')
  k.sign(-0.414, 3.215, 0.28, 1.456, 0.362, '闔 家 飯 館', 'transparent', '#ef3739', 0, {
    font: '"Noto Serif CJK TC",serif',
    height: 0.871,
    raised: true,
  })
  k.sign(-0.408, 2.987, 0.273, 1.504, 0.132, 'CHINESE RESTAURANT', 'transparent', ivory, 0, {
    height: 0.907,
    tracking: 0.021,
  })
  k.sign(0.892, 3.148, 0.28, 0.882, 0.308, 'MR HO', 'transparent', '#fffaf0', 0, {
    ...sans,
    font: '"Arial Rounded MT Bold", Arial',
    height: 1.016,
    raised: true,
  })
  ellipse(k, -1.514, 3.155, 0.278, 0.216, 0.198, '#b73733', 14)
  ellipse(k, -1.53, 3.137, 0.282, 0.149, 0.112, '#f2d7b5', 12)
  ellipse(k, -1.549, 3.273, 0.288, 0.144, 0.061, ivory, 10)
  for (const s of [-1, 1]) ellipse(k, -1.541 + s * 0.047, 3.172, 0.289, 0.015, 0.026, black, 6)
  ellipse(k, -1.549, 3.112, 0.292, 0.046, 0.027, '#c9695c', 8)
  panel(k, -1.582, 3.055, 0.295, 0.228, 0.027, '#edb042')
  vinyl(k, 1.569, 3.201, 0.276, 0.263, 0.064, '01223', ivory)
  vinyl(k, 1.569, 3.095, 0.276, 0.333, 0.064, '359777', ivory)
  mrHo(k, w, door)
  // Successive cream ceiling drops behind the entrance, with a pair
  // of spots visible in the underside of each.
  panel(k, 0, 2.584, 0.035, w - 0.403, 0.321, '#d1c7b4')
  panel(k, 0, 2.416, 0.039, w - 0.403, 0.071, '#aea998')
  panel(k, door, 2.315, 0.034, 1.012, 0.161, '#8a8074')
  for (const s of [-1, 1]) {
    ellipse(k, door + s * 0.207, 2.537, 0.043, 0.038, 0.013, '!#f9d68e', 6)
    ellipse(k, door + s * 0.139, 2.316, 0.042, 0.026, 0.009, '!#ddb376', 6)
  }
  // The door is set behind a frameless return. Keep the opening at the
  // existing west-shop entrance with no sill on the pedestrian route.
  k.box(door, 0.007, 0.091, 1.031, 0.049, 0.19, '#7f7b77')
  k.box(door, 1.37, 0.061, 0.994, 2.671, 0.009, 'plateGlass:#bfcacc')
  k.box(door, 2.195, 0.075, 1.034, 0.048, 0.073, '#9d9994')
  k.box(door + 0.442, 1.215, 0.094, 0.036, 0.473, 0.043, '#c6c1ae')
  k.box(x - pane / 2 + 0.014, 1.385, 0.137, 0.037, 2.717, 0.229, '#888683')
  k.box(x, 1.421, 0.237, pane - 0.051, 2.551, 0.013, 'plateGlass:#cbdee9')
  k.box(x, 0.1, 0.134, pane, 0.219, 0.247, '#505054')
  // A low band of small menu photographs, below the line of sight.
  panel(k, x, 0.954, 0.2, pane - 0.06, 0.303, '#efeadc')
  const colours = ['#ab6d38', '#80523a', '#d4ac71', '#995338', '#8f8655']
  for (let i = 0; i < 11; i++) {
    const px = x + (i - 5) * 0.25
    for (const j of [-1, 1]) {
      const y = 0.955 + j * 0.072
      panel(k, px, y, 0.207, 0.235, 0.133, colours[(i + (j + 1) * 2) % 5])
      ellipse(k, px - 0.012, y, 0.212, 0.078, 0.044, colours[(i + 2 + j) % 5], 6)
    }
  }
  // Cylindrical pendants over the booth with narrow dark vertical ribs.
  for (const j of [-1, 0, 1]) {
    const px = x + j * 0.893,
      y = 2.21 - 0.056 * j
    k.cyl(px, (2.866 + y) / 2, -1.128, 0.009, 0.009, 2.866 - y, black, 6)
    k.cyl(px, y, -1.128, 0.093, 0.093, 0.272, 'light:#fa7864', 10)
    for (const s of [-1, 1]) {
      k.box(px + s * 0.041, y, -1.042, 0.008, 0.271, 0.012, '#d34836')
      k.cyl(px, y + s * 0.142, -1.128, 0.096, 0.096, 0.031, '#aa7137', 10)
    }
  }
  panel(k, x + 0.746, 1.601, 0.166, 0.494, 0.677, ivory)
  for (let i = 0; i < 8; i++)
    panel(k, x + 0.729, 1.392 + i * 0.064, 0.172, 0.372, i % 3 ? 0.021 : 0.036, i % 3 ? '#998d80' : '#b74237')
}

function misu(k: Kit, width: number) {
  lining(k, width, 2.82, 5.682, '#d5ba98', '#90674f')
  k.at(0.819, 0, -1.781, Math.PI / 2, () => bistro(k, '#bd9466', green))
  k.at(1.603, 0, -3.554, -Math.PI / 2, () => banquette(k, 1.994, green))
  k.at(0.853, 0, -3.554, Math.PI / 2, () => diningTable(k, 0.984, '#c79b69'))
  k.at(-0.659, 0, -4.654, 0, () => {
    counter(k, 2.21, '#873e31', '#e2c9af')
    // Stainless espresso machine with two groups, drip tray and cups.
    k.box(-0.504, 1.177, 0, 0.826, 0.461, 0.398, '#3f3433')
    k.box(-0.504, 1.342, 0.063, 0.859, 0.189, 0.426, 'metal:#beb5aa')
    k.box(-0.504, 0.975, 0.235, 0.856, 0.049, 0.205, 'metal:#aaa396')
    for (const x of [-0.69, -0.326]) {
      k.cyl(x, 1.219, 0.24, 0.057, 0.035, 0.079, iron, 8)
      k.box(x + 0.076, 1.204, 0.268, 0.169, 0.022, 0.024, black)
      k.cyl(x, 1.057, 0.239, 0.069, 0.038, 0.114, ivory, 8)
    }
    for (let i = 0; i < 5; i++) k.cyl(-0.783 + i * 0.139, 1.502, 0.047, 0.039, 0.058, 0.133, cream, 8)
  })
  // Warm globe lights and two shelves of coffee bags.
  for (const x of [-0.732, 0.806]) {
    k.cyl(x, 2.504, -2.062, 0.01, 0.01, 0.633, iron, 6)
    k.ball(x, 2.158, -2.062, 0.112, 0.112, 0.112, 'light:#ffd59d')
  }
  for (const y of [1.32, 1.964]) {
    k.box(-0.576, y, -5.472, 2.249, 0.052, 0.317, '#6b4131')
    for (let i = 0; i < 7; i++) {
      const x = -1.464 + i * 0.295
      k.box(x, y + 0.163, -5.475, 0.223, 0.274, 0.149, i % 2 ? '#a57652' : green)
      panel(k, x, y + 0.159, -5.395, 0.124, 0.086, cream)
    }
  }
  k.box(1.061, 1.143, -5.614, 1.021, 2.286, 0.055, '#6e4a37')
}

// Red joinery and number in April 2026, looking from Emery Street.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=pvJ2yjfgDhL-BJsuU7FSsw&heading=232&pitch=7
function cafe(k: Kit, w: number) {
  const x = -0.516,
    pane = w - 1.461
  surround(k, w, 0.205, 3.548, red, '#df5650', true)
  k.box(0, 3.143, 0.22, w - 0.479, 0.638, 0.086, '#30292d')
  panel(k, -1.642, 2.929, 0.272, 0.383, 0.168, red)
  vinyl(k, -1.642, 2.929, 0.279, 0.159, 0.059, '54A', ivory)
  // Crop 80 transparent columns per side, keeping room for script flourishes.
  k.sign(0, 3.101, 0.285, (2.773 * 575) / 735, 0.543, 'Misù', 'transparent', ivory, 0, {
    font: '"Segoe Script", "Brush Script MT", "Z003", cursive',
    height: 1.133,
    raised: true,
  })
  k.at(0, 0.044, 0.051, 0, () => misu(k, w - 0.381))
  glazedDoor(k, w / 2 - 0.721, 1.033, red, -1, 0.408)
  k.box(x, 0.261, 0.084, pane, 0.612, 0.19, red)
  k.box(x, 0.58, 0.118, pane + 0.024, 0.076, 0.241, '#962521')
  k.box(x, 2.288, 0.157, pane, 0.07, 0.114, red)
  k.box(x, 2.52, 0.118, pane - 0.036, 0.398, 0.012, 'plateGlass:#c2d7d2')
  k.box(x, 1.442, 0.218, pane - 0.036, 1.662, 0.012, 'plateGlass:#b6d8d7')
  for (const s of [-1, 1]) {
    k.box(x + s * (pane / 2 - 0.041), 1.45, 0.151, 0.078, 2.607, 0.169, red)
    k.box(x + (s * pane) / 6, 2.516, 0.154, 0.05, 0.399, 0.081, red)
    panel(k, x + (s * pane) / 4, 0.294, 0.189, pane / 2 - 0.179, 0.315, '#88211e')
    panel(k, x + (s * pane) / 4, 0.294, 0.196, pane / 2 - 0.213, 0.285, '#bc3530')
  }
  // Glass pastry case with five trays of layered cakes.
  k.box(x - 0.31, 0.45, -0.179, 1.802, 0.812, 0.596, '#926847')
  k.box(x - 0.31, 0.884, -0.153, 1.836, 0.059, 0.66, '#e5d2af')
  for (let i = 0; i < 5; i++) {
    const u = x - 1.017 + i * 0.357
    k.box(u, 0.93, -0.118, 0.314, 0.032, 0.445, ivory)
    k.box(u, 1.039, -0.118, 0.285, 0.185, 0.376, i % 2 ? '#b8783e' : '#ce9e66')
    for (const j of [-1, 1]) k.box(u, 1.039 + j * 0.045, -0.118, 0.29, 0.024, 0.383, '#f1dcad')
    k.box(u, 1.14, -0.118, 0.289, 0.017, 0.385, i % 2 ? '#77362d' : '#694128')
  }
  k.box(x - 0.31, 1.209, -0.15, 1.853, 0.024, 0.639, 'plateGlass:#c6dbd7')
  k.box(x - 0.31, 1.19, 0.152, 1.853, 0.039, 0.042, '#706455')
  for (const s of [-1, 1]) k.box(x - 0.31 + s * 0.894, 1.054, 0.152, 0.028, 0.303, 0.031, '#786d5a')
  panel(k, x + 0.953, 1.578, 0.092, 0.45, 0.466, '#342e29')
  for (let i = 0; i < 5; i++) panel(k, x + 0.953, 1.437 + i * 0.065, 0.104, 0.297, 0.018, '#ece1ce')
  terrace(k, x)
}

const model: BuildingDetail = {
  id: 'w135033205',
  name: 'Mr Ho and Misù',
  aliases: ['54 Mill Road', '54A Mill Road', 'Mr Ho', 'Mr Ho Chinese Restaurant', 'Misù', 'Misu'],
  view: [1234.61, 361.4, 1228.6, 368.05, 4.02],
  shopOpenings: [
    { from: [1232.2, 370.5], to: [1225, 365.6], span: [0.02, 0.48], head: 2.72 },
    { from: [1232.2, 370.5], to: [1225, 365.6], span: [0.52, 0.98], head: 2.72 },
  ],
  ...windmillShop([1232.2, 370.5], stock, eaves, (k, w) => {
    gable(k, w)
    rearRoof(k)
    for (const s of [-1, 1]) {
      oriel(k, s * 2.655)
      k.box(s * (w / 2 - 0.111), 5.119, 0.068, 0.079, 3.167, 0.112, lead)
      k.box(s * (w / 2 - 0.111), 6.624, 0.104, 0.196, 0.18, 0.211, putty)
      k.at((s * w) / 4, 0, 0, 0, () => (s < 0 ? cafe(k, w / 2) : restaurant(k, w / 2)))
    }
  }),
}
export default model
