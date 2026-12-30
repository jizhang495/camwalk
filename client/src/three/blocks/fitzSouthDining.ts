import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { Plot } from '../regional/fitzroyParts'
import { toward } from '../regional/fitzroySouthPlan'
import { bistro, counter } from './displayJoinery'
import { hanging, pane, room, stripLight } from './fitzSouthRooms'

const cream = '#f8eddb',
  ink = '#2e2624',
  brass = 'metal:#bd915b'
const oak = 'weatheredOak:#aa8057'

function pendant(k: Kit, x: number, h: number, d: number, shade: string) {
  const drop = h - 2.13
  k.cyl(x, h - drop / 2, -d, 0.012, 0.012, drop, ink, 6)
  k.cyl(x, 2.046, -d, 0.087, 0.207, 0.179, shade, 10)
  k.cyl(x, 1.951, -d, 0.192, 0.192, 0.017, 'light:#ffd68e', 10)
}

function backBar(k: Kit) {
  k.box(0, 0.47, -1.72, 4.06, 0.94, 0.51, '#6f4228')
  k.box(0, 0.962, -1.72, 4.1, 0.044, 0.587, ink)
  k.box(0, 1.829, -1.963, 4.033, 1.69, 0.048, '#af8059')
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.742
    k.box(x, 2.112, -1.902, 0.699, 0.854, 0.04, ink)
    for (let j = 0; j < 6; j++) {
      k.box(
        x - 0.044,
        2.401 - j * 0.118,
        -1.879,
        j % 2 === 0 ? 0.483 : 0.389,
        j === 0 ? 0.068 : 0.022,
        0.008,
        cream
      )
    }
  }
  k.box(-0.559, 1.245, -1.662, 1.229, 0.533, 0.49, 'metal:#a6a49c')
  k.box(-0.559, 1.205, -1.408, 1.139, 0.287, 0.041, ink)
  for (let i = 0; i < 7; i++) k.cyl(-1.037 + i * 0.162, 1.566, -1.679, 0.044, 0.061, 0.115, cream, 7)
  for (const x of [0.56, 1.023]) {
    k.box(x, 1.185, -1.688, 0.304, 0.406, 0.407, ink)
    k.cyl(x, 1.516, -1.677, 0.167, 0.085, 0.26, '#513c31', 8)
  }
}

// Two tiers lit inside the top rail. The Sicilian counter has round
// arancini and pizza slices, the coffee bar has iced cakes and bakes.
function bakery(k: Kit, sicilian: boolean) {
  const wood = sicilian ? '#703920' : '#644534'
  k.at(1.326, 0, 0, 0, () => counter(k, 1.415, wood, ink))
  k.box(-0.709, 0.435, 0, 2.649, 0.87, 0.678, wood)
  for (let i = 0; i < 16; i++) k.box(-1.952 + 0.166 * i, 0.456, 0.341, 0.054, 0.828, 0.031, '#966440')
  k.box(-0.709, 0.904, 0, 2.65, 0.068, 0.738, ink)
  for (const x of [-2, 0.582]) k.box(x, 1.24, 0, 0.047, 0.604, 0.716, brass)
  k.box(-0.709, 1.226, 0.351, 2.55, 0.58, 0.012, pane)
  k.box(-0.709, 1.521, 0, 2.574, 0.016, 0.68, pane)
  k.box(-0.709, 1.494, 0.312, 2.56, 0.046, 0.068, 'light:#ffedbd')
  for (let row = 0; row < 2; row++) {
    const y = 0.956 + row * 0.293
    k.box(-0.709, y - 0.01, -0.011, 2.571, 0.02, 0.574, cream)
    for (let j = 0; j < 6; j++) {
      const x = -1.741 + 0.414 * j
      if (sicilian && row) {
        for (const s of [-1, 1]) k.cyl(x + s * 0.086, y + 0.083, 0.076, 0.044, 0.089, 0.16, '#d68a32', 7)
      } else if (sicilian) {
        k.box(x, y + 0.043, -0.045, 0.371, 0.083, 0.342, '#d8974e')
        k.box(x, y + 0.089, -0.045, 0.35, 0.025, 0.316, j % 2 ? '#c24a22' : '#f3cf84')
        for (const s of [-1, 1])
          k.cyl(x + s * 0.074, y + 0.111, 0.002, 0.054, 0.054, 0.018, j % 2 ? cream : '#698037', 7)
      } else {
        const tint = (j + row) % 2 ? '#925320' : '#653424'
        k.cyl(x, y + 0.064, 0.039, 0.161, 0.163, 0.128, tint, 10)
        k.cyl(x, y + 0.137, 0.039, 0.161, 0.161, 0.022, j % 2 ? cream : '#cc9157', 10)
      }
      k.box(x, y + 0.044, 0.234, 0.146, 0.085, 0.02, ink, -0.198)
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = 0.816 + i * 0.139
    k.cyl(x, 1.085, 0, 0.049, 0.034, 0.299, cream, 8)
    k.cyl(x, 1.167, 0, 0.05, 0.05, 0.024, sicilian ? '#ac4828' : '#13543b', 8)
  }
  backBar(k)
}

// Estimate the booth runs from the old dividing walls and the long rear
// counter in the December 2025 Nawaab photographs at cambridgefoodies.me.uk.
export function joud(k: Kit, p: Plot) {
  const y = p.grade(20.6) + 0.153,
    green = '#345c53'
  k.at(0, y, 0, 0, () => {
    const h = 3.16 - y
    room(
      k,
      [
        [15.21, 0.127],
        [22.397, 0.127],
        [27.392, 11.312],
        [20.199, 11.312],
      ],
      1,
      h,
      '#d4b792',
      oak
    )
    for (const s of [-1, 1]) {
      const d = 4.287
      k.at(20.66 + s * 2.97, 0, -d, (-s * Math.PI) / 2 - 0.419, () => {
        k.box(0, 0.221, 0, 7.837, 0.442, 0.546, ink)
        k.box(0, 0.477, 0, 7.837, 0.087, 0.551, green)
        k.box(0, 0.784, -0.219, 7.837, 0.648, 0.094, green, -0.084)
        for (let i = 0; i < 4; i++) {
          const x = (i - 1.5) * 1.876
          k.box(x, 0.374, 0.797, 0.145, 0.748, 0.145, ink)
          k.box(x, 0.727, 0.797, 1.25, 0.057, 0.741, '#b88851')
          for (const t of [-1, 1]) {
            k.cyl(x + t * 0.341, 0.776, 0.84, 0.152, 0.123, 0.041, cream, 9)
            k.cyl(x + t * 0.437, 0.845, 0.606, 0.042, 0.03, 0.175, '#a9b9ac', 6)
          }
          k.box(x, 0.225, 1.553, 0.455, 0.45, 0.454, ink)
          k.box(x, 0.674, 1.77, 0.462, 0.571, 0.069, green)
          k.box(x, 1.777, -0.231, 1.43, 1.117, 0.068, brass)
          k.box(x, 1.777, -0.189, 1.309, 1.009, 0.023, i % 2 ? '#665441' : '#8f6341')
          // Brass inlay on the framed panels above the banquettes.
          for (const s of [-1, 1]) {
            const u = x + 0.26 * s
            k.tri([u - 0.237, 1.777, -0.172], [u, 1.42, -0.172], [u + 0.237, 1.777, -0.172], brass)
            k.tri([u - 0.237, 1.777, -0.172], [u + 0.237, 1.777, -0.172], [u, 2.134, -0.172], brass)
            k.box(u, 1.777, -0.168, 0.204, 0.204, 0.008, green, 0, 0, Math.PI / 4)
          }
          pendant(k, x, h, -0.844, brass)
        }
      })
    }
    k.at(23.341, 0, -9.68, 0, () => {
      counter(k, 4.839, green, cream)
      for (let i = 0; i < 5; i++) {
        const x = i * 0.53 - 1.982
        k.box(x, 1.01, 0, 0.487, 0.14, 0.457, 'metal:#c6c1b3')
        k.box(x, 1.078, 0, 0.438, 0.028, 0.387, ['#6b7f37', '#a54d32', '#af7734', '#e2bd69', '#82994b'][i])
      }
      k.box(-0.934, 1.18, 0.283, 2.75, 0.472, 0.009, pane)
      k.box(-0.934, 1.417, 0, 2.75, 0.031, 0.586, brass)
      k.box(0, 1.622, -1.486, 4.781, 1.864, 0.108, ink)
      for (let i = 0; i < 19; i++) k.box((i - 9) * 0.249, 1.616, -1.416, 0.07, 1.854, 0.058, '#95714e')
      hanging(k, 0, h, 0, 1.976, 'J O U D', green)
    })
  })
}

// The splayed door and both returns look into one room. Follow the bend
// onto Eden Street and stop before the back entrance to the service rooms.
export function aromi(k: Kit, p: Plot, a: Vec2, b: Vec2, y: number) {
  const r = p.ring
  k.at(0, y, 0, 0, () => {
    const h = 3.066 - y
    room(
      k,
      [[4.657, 0.143], a, b, r[2], toward(r[2], r[3], 8.013), [5.461, 14.331]],
      4,
      h,
      '#d9bc92',
      '#9c846f'
    )
    // A low credenza and open shelves along the party wall behind
    // the front tables. Group the preserves separately from the cups.
    k.at(5.189, 0, -2.677, 1.514, () => {
      k.box(0, 0.395, 0, 3.892, 0.79, 0.508, '#71472d')
      k.box(0, 0.818, 0, 3.996, 0.056, 0.575, cream)
      for (let i = 0; i < 3; i++) {
        const y = 1.163 + i * 0.42
        k.box(0, y, -0.127, 3.916, 0.047, 0.297, oak)
        for (let j = 0; j < 12; j++) {
          const x = (j - 5.5) * 0.309
          const colour = ['#9e4326', '#959947', '#de9e45'][(Math.floor(j / 4) + i) % 3]
          if (i === 0 && j < 5) {
            k.cyl(x, y + 0.103, -0.078, 0.079, 0.052, 0.155, cream, 7)
            k.box(x + 0.087, y + 0.114, -0.074, 0.058, 0.079, 0.032, cream)
          } else {
            k.cyl(x, y + 0.135, -0.091, 0.092, 0.09, 0.217, colour, 7)
            k.cyl(x, y + 0.251, -0.091, 0.096, 0.097, 0.029, brass, 7)
            k.box(x, y + 0.148, -0.002, 0.124, 0.087, 0.014, cream)
          }
        }
      }
    })
    k.at(8.335, 0, -4.274, 0.598, () => {
      bakery(k, true)
      for (const x of [-1.453, 0, 1.453]) pendant(k, x, h, -0.12, '#794127')
    })
    for (const [x, d, angle] of [
      [6.709, 1.119, 0.061],
      [8.532, 1.147, -0.103],
      [11.319, 3.734, 1.383],
      [11.726, 5.946, 1.383],
      [13, 10.944, 1.284],
      [13.57, 13.019, 1.284],
      [8.24, 8.33, 0.097],
      [9.074, 10.839, -0.149],
      [8.612, 13.114, 0.234],
    ]) {
      k.at(x, 0, -d, angle, () => bistro(k, '#976d48', '#4a3932'))
      pendant(k, x, h, d, '#80412a')
    }
    stripLight(k, 10.94, h, 10.583, 5.836)
    k.box(8.235, 0.546, -13.976, 4.694, 1.092, 0.382, '#784329')
    k.box(8.235, 1.114, -13.976, 4.713, 0.054, 0.439, cream)
  })
}

export function starbucks(k: Kit, left: Vec2, from: Vec2, to: Vec2, end: Vec2, back: Vec2, y: number) {
  k.at(0, y, 0, 0, () => {
    const h = 3.069 - y,
      green = '#225441'
    room(k, [left, from, to, end, back], 3, h, '#c5ac8e', oak)
    k.at(7.201, 0, -6.71, -0.54, () => {
      bakery(k, false)
      for (const x of [-1.53, 0, 1.53]) pendant(k, x, h, 0, ink)
      k.box(1.317, 0.471, 0.298, 1.296, 0.714, 0.038, green)
    })
    // Loose seating by the windows on Burleigh Street and City Road.
    for (const [x, d, angle] of [
      [2.83, 5.471, 0.93],
      [4.096, 7.59, 0.885],
      [5.544, 10.095, 0.944],
      [3.194, 1.421, 1.187],
      [5.612, 1.013, 0],
      [8.718, 1.071, 0],
      [11.259, 2.547, 0.31],
      [13.76, 2.947, 0.1],
    ]) {
      k.at(x, 0, -d, angle, () => bistro(k, '#9b7049', green))
      pendant(k, x, h, d, ink)
    }
    stripLight(k, 6.518, h, 3.03, 3.095)
    k.box(15.342, 0.543, -2.464, 0.387, 1.086, 4.027, '#684027')
    for (const x of [0.872, 2.348, 3.824]) {
      k.box(15.518, 1.993, -x, 0.066, 1.38, 0.941, ink)
      k.box(15.476, 1.993, -x, 0.028, 1.262, 0.84, cream)
      k.box(15.45, 1.993, -x, 0.032, 1.122, 0.721, x > 2 ? green : '#af643c')
    }
  })
}
