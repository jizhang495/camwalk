import type { Kit } from '../kit'
import type { Plot } from '../regional/fitzroyParts'
import { counter, shelves } from './displayJoinery'
import { hanging, pane, phones, room, stripLight } from './fitzSouthRooms'
import { mannequin } from './shopDisplays'

const black = '#292627',
  white = '#eeeade',
  steel = 'metal:#a1a1a1',
  sides = [-1, 1]

function bench(k: Kit, width: number, seat: string) {
  k.box(0, 0.204, 0, width - 0.08, 0.408, 0.387, black)
  k.box(0, 0.441, 0, width, 0.113, 0.549, seat)
  k.box(0, 0.709, -0.246, width, 0.568, 0.109, seat, -0.098)
  for (const s of sides) k.box(s * (width / 2 - 0.042), 0.539, 0, 0.088, 0.325, 0.466, seat)
}

function bottles(k: Kit, w: number, tint: string[], levels: number) {
  for (const s of sides) k.box(s * (w / 2 - 0.031), 0.978, 0, 0.062, 1.956, 0.328, black)
  k.box(0, 0.258, 0, w, 0.516, 0.346, black)
  for (let i = 0; i < levels; i++) {
    const y = 0.529 + i * 0.352
    k.box(0, y, 0, w, 0.034, 0.354, steel)
    for (let j = 0; j < 10; j++) {
      const x = ((j - 4.5) * (w - 0.114)) / 10,
        h = 0.184 + ((i + Math.floor(j / 3)) % 3) * 0.031
      const colour = tint[(Math.floor(j / 3) + i) % tint.length]
      k.cyl(x, y + 0.016 + h / 2, 0.039, 0.05, 0.056, h, colour, 6)
      k.cyl(x, y + 0.039 + h, 0.039, 0.033, 0.033, 0.05, black, 6)
      k.box(x, y + h * 0.712, 0.09, 0.069, 0.074, 0.008, white)
    }
  }
  k.box(0, 1.96, 0, w, 0.052, 0.343, black)
  k.box(0, 1.924, 0.116, w - 0.14, 0.029, 0.081, 'light:#fff5d0')
}

function stylist(k: Kit) {
  // Mirror, illuminated uprights, shelf, swivel chair and foot rest.
  k.box(0, 1.581, -0.003, 1.03, 1.735, 0.06, black)
  k.box(0, 1.609, 0.031, 0.906, 1.613, 0.022, 'glass:#9da8a5')
  for (const s of sides) k.box(s * 0.467, 1.624, 0.053, 0.028, 1.631, 0.042, 'light:#fff1cf')
  k.box(0, 0.863, 0.101, 1.106, 0.086, 0.364, black)
  k.cyl(0, 0.036, 0.841, 0.263, 0.326, 0.071, steel, 10)
  k.cyl(0, 0.251, 0.841, 0.064, 0.064, 0.372, steel, 8)
  k.box(0, 0.506, 0.842, 0.623, 0.154, 0.614, black)
  k.box(0, 0.768, 1.108, 0.641, 0.528, 0.102, black, 0.114)
  for (const s of sides) {
    k.box(s * 0.304, 0.642, 0.806, 0.058, 0.213, 0.077, steel)
    k.box(s * 0.304, 0.764, 0.805, 0.088, 0.057, 0.463, black)
    k.rod(s * 0.179, 0.444, 0.646, s * 0.179, 0.152, 0.348, 0.026, steel, 6)
  }
  k.box(0, 0.151, 0.331, 0.435, 0.026, 0.106, steel)
}

// Product shelves and the two lines of white lettering are visible in
// https://www.geograph.org.uk/photo/6221757 (3 May 2019). The mirror
// positions and wash stations farther into the room are estimates.
export function rush(k: Kit, p: Plot) {
  const y = p.grade(13.4) + 0.08
  k.at(0, y, 0, 0, () => {
    const h = 3.136 - y
    room(
      k,
      [
        [10.102, 0.155],
        [16.71, 0.155],
        [18.631, 10.462],
        [12.68, 10.462],
      ],
      1,
      h,
      '#dcd8c6',
      'weatheredOak:#715543'
    )
    for (const x of [13.31, 15.967]) stripLight(k, x, h, 5.078, 8.996)
    for (const x of [11.365, 15.446]) {
      k.at(x, 0, -0.765, 0, () => bottles(k, 1.742, ['#cda876', '#9c5144', '#d3d8d3', '#7393a0'], 4))
    }
    k.at(14.059, 0, -2.544, 0, () => {
      counter(k, 1.835, black, white)
      k.sign(0, 0.575, 0.326, 0.929, 0.253, 'RUSH', 'transparent', white, 0, { border: false, tracking: 0.067 })
    })
    for (const d of [3.85, 5.627, 7.404]) {
      k.at(10.223 + d * 0.25, 0, -d, 1.324, () => stylist(k))
      k.at(16.52 + d * 0.186, 0, -d, -1.755, () => stylist(k))
    }
    k.at(14.853, 0, -5.873, 1.329, () => bench(k, 2.205, black))
    for (const x of [13.283, 14.741, 16.199, 17.657]) {
      k.box(x, 0.417, -9.787, 0.456, 0.834, 0.465, black)
      k.cyl(x, 0.876, -9.78, 0.397, 0.223, 0.216, white, 10)
      k.cyl(x, 0.988, -9.78, 0.302, 0.302, 0.01, '#a69587', 10)
      k.box(x, 0.332, -9.056, 0.637, 0.665, 0.762, black)
    }
  })
}

// Amplifon. A low glazed counter with paired demonstration earpieces,
// a hearing chart, waiting seats and a closed consulting room.
export function amplifon(k: Kit, p: Plot) {
  const y = p.grade(3.5) + 0.092,
    red = '#b52e33'
  k.at(0, y, 0, 0, () => {
    const h = 3.027 - y
    room(
      k,
      [
        [0.472, 0.156],
        [4.312, 0.156],
        [4.441, 7.033],
        [1.418, 7.033],
      ],
      1,
      h,
      '#e3dac8',
      '#a19b8e'
    )
    stripLight(k, 2.766, h, 3.64, 5.766)
    // Display the battery packs on the sloping wall, apart from
    // the samples in the centre case.
    k.at(1.141, 0, -3.441, 1.434, () => {
      k.box(0, 1.474, 0, 2.046, 1.334, 0.076, white)
      k.box(0, 2.071, 0.041, 2.048, 0.151, 0.032, red)
      for (let row = 0; row < 3; row++) {
        const y = 1.065 + row * 0.344
        k.box(0, y - 0.131, 0.143, 2.016, 0.037, 0.233, '#b3a896')
        for (let col = 0; col < 8; col++) {
          const x = (col - 3.5) * 0.235
          k.box(
            x,
            y,
            0.134,
            0.164,
            0.231,
            0.058,
            ['#cec4a6', '#b69660', '#ad5242', '#648f95'][Math.floor(col / 2)]
          )
          k.cyl(x, y, 0.174, 0.059, 0.059, 0.025, white, 7, Math.PI / 2)
        }
      }
    })
    k.at(2.736, 0, -5.121, 0, () => counter(k, 2.354, white, red))
    k.box(3.639, 1.143, -6.918, 1.061, 2.286, 0.063, '#995f3c')
    k.box(3.293, 1.048, -6.871, 0.16, 0.041, 0.068, steel)
    k.at(3.945, 0, -2.881, -Math.PI / 2, () => bench(k, 2.181, red))
    k.at(1.801, 0, -0.953, 0, () => {
      k.box(0, 0.418, 0, 1.963, 0.836, 0.534, white)
      k.box(0, 0.848, 0, 1.999, 0.031, 0.567, red)
      k.box(0, 1.118, 0.266, 1.962, 0.526, 0.008, pane)
      k.box(0, 1.379, 0, 1.974, 0.012, 0.548, pane)
      for (const s of sides) k.box(s * 0.97, 1.113, 0, 0.035, 0.53, 0.542, steel)
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.358
        k.box(x, 0.941, 0, 0.312, 0.148, 0.346, white)
        k.box(x, 0.956, 0.18, 0.22, 0.047, 0.006, red)
        for (const s of sides) {
          const u = x + s * 0.063
          k.box(u, 1.083, -0.031, 0.016, 0.147, 0.014, steel)
          k.cyl(u, 1.174, -0.036, 0.044, 0.026, 0.112, i % 2 ? '#70665a' : '#aaa8aa', 7, 0, 0, -0.411 * s)
          k.rod(u, 1.217, -0.035, u + s * 0.045, 1.186, 0.034, 0.008, '#817462', 5)
        }
      }
      hanging(k, 0, h, 0, 1.667, 'amplifon', red)
    })
    k.box(2.174, 1.741, -6.899, 1.152, 1.385, 0.078, white)
    for (let i = 0; i < 6; i++) {
      k.box(2.174, 1.248 + i * 0.186, -6.852, 0.904, 0.018, 0.014, '#c48b8a')
      k.box(1.724 + i * 0.181, 1.713, -6.852, 0.016, 0.948, 0.013, '#b4b8b0')
    }
    for (const s of sides)
      for (let j = 0; j < 4; j++) {
        const x = 1.778 + j * 0.183,
          yp = 1.983 + 0.124 * s - j * j * 0.032
        k.rod(x, yp, -6.838, x + 0.185, yp - (2 * j + 1) * 0.032, -6.838, 0.021, s > 0 ? red : '#30568d', 5)
      }
  })
}

function rail(k: Kit, width: number) {
  const stock = ['#954334', '#41737d', '#c8975c', '#54425e', '#a29a94', '#73413e', '#555849']
  for (const s of sides) {
    k.box((s * width) / 2, 0.874, 0, 0.042, 1.748, 0.042, steel)
    k.box((s * width) / 2, 0.032, 0, 0.12, 0.064, 0.599, black)
  }
  k.box(0, 1.743, 0, width, 0.04, 0.042, steel)
  for (let j = 0; j < 13; j++) {
    const x = ((j - 6) * width) / 14,
      h = 0.76 + 0.11 * (j % 4)
    k.box(x, 1.649, 0, 0.02, 0.182, 0.025, steel)
    k.box(x, 1.573 - h / 2, 0, width / 16, h, 0.41, stock[j % 7], 0, ((j % 3) - 1) * 0.085)
    k.box(x, 1.451, 0.209, width / 19, 0.164, 0.094, stock[j % 7])
  }
}

export function each(k: Kit, p: Plot) {
  const y = p.grade(7) + 0.076
  k.at(0, y, 0, 0, () => {
    const h = 3.031 - y
    room(
      k,
      [
        [5.435, 0.156],
        [11.646, 0.156],
        [13.741, 11.606],
        [7.598, 11.606],
      ],
      1,
      h,
      '#e4d5bb',
      'weatheredOak:#a58162'
    )
    for (const x of [7.91, 10.286]) stripLight(k, x, h, 5.549, 9.385)
    k.at(9.641, 0, -0.826, 0, () => {
      k.box(0, 0.19, 0, 3.31, 0.38, 0.644, '#c7ac86')
      mannequin(k, -0.686, '#a94638', true, 0.38)
      mannequin(k, 0.802, '#405e69', false, 0.38)
      for (let i = 0; i < 4; i++)
        k.box(0, 0.422 + i * 0.082, 0.121, 0.441, 0.08, 0.292, ['#503d36', '#d5983a', white, '#866a85'][i])
    })
    // Donated books face the entrance. A handbag tops the folded clothes.
    k.at(6.621, 0, -4.613, 1.385, () => {
      k.box(0, 1.01, -0.105, 4.66, 2.02, 0.092, '#725039')
      const colours = ['#814936', '#b5a038', '#5b773c', '#7f4837', '#427077', white]
      for (let i = 0; i < 4; i++) {
        const y = 0.204 + 0.441 * i
        k.box(0, y, 0.071, 4.692, 0.052, 0.354, '#987245')
        for (let j = 0; j < 17; j++) {
          const h = 0.233 + ((i * 3 + j) % 4) * 0.036
          k.box((j - 8) * 0.268, y + 0.026 + h / 2, 0.097, 0.243, h, 0.223, colours[(i + j * 5) % 6])
        }
      }
    })
    k.at(9.635, 0.748, -0.737, 0.176, () => {
      k.box(0, 0.133, 0, 0.389, 0.266, 0.156, '#70412d')
      k.box(0, 0.201, 0.077, 0.385, 0.101, 0.024, '#996643')
      k.box(0, 0.156, 0.094, 0.065, 0.055, 0.008, 'metal:#c8a05c')
      for (const s of sides) k.rod(s * 0.114, 0.248, 0, s * 0.073, 0.396, 0, 0.013, '#70412d', 5)
      k.box(0, 0.392, 0, 0.149, 0.025, 0.027, '#70412d')
    })
    k.at(10.214, 0, -2.485, Math.PI, () => counter(k, 2.43, '#a76741', white))
    for (const [x, d, angle] of [
      [8.64, 4.682, 1.39],
      [9.419, 8.075, 1.387],
      [10.427, 10.195, 0.172],
    ])
      k.at(x, 0, -d, angle, () => rail(k, 2.577))
    k.at(12.351, 0, -6.421, -1.762, () =>
      shelves(k, 4.722, '#70523f', ['#924b41', '#4b6456', '#896837', '#4e4c54', '#595457', '#839486'], 5)
    )
    hanging(k, 8.821, h, 4.095, 1.905, 'EACH', '#77446c')
  })
}

export function itech(k: Kit, p: Plot) {
  const y = p.grade(2.75) + 0.068
  k.at(0, y, 0, 0, () => {
    const h = 3.033 - y
    room(
      k,
      [
        [0.534, 0.156],
        [5.017, 0.156],
        [6.627, 8.488],
        [1.944, 8.488],
      ],
      1,
      h,
      '#c7c6c4',
      '#70696b'
    )
    stripLight(k, 3.202, h, 4.38, 6.78)
    k.at(4.24, 0, -6.771, 0, () => counter(k, 3.753, '#624d70', black))
    k.at(4.256, 0, -8.354, 0, () => phones(k, 3.698))
    hanging(k, 4.123, h, 6.411, 2.27, 'Mobile repairs', '#533e69')
    for (const x of [1.35, 4.114]) {
      k.at(x, 0, -0.795, 0, () => {
        k.box(0, 0.412, 0, 1.238, 0.824, 0.591, '#413446')
        k.box(0, 0.852, 0, 1.271, 0.063, 0.634, white)
        for (let j = 0; j < 5; j++) {
          const u = (j - 2) * 0.239
          k.box(u, 0.99, 0.103, 0.113, 0.2, 0.026, black, -0.272)
          k.box(u, 0.992, 0.119, 0.099, 0.167, 0.012, j % 2 ? '#3e7f8f' : '#4580c1', -0.272)
          k.box(u, 0.926, 0.224, 0.126, 0.081, 0.014, white, -0.304)
          k.box(u, 0.941, 0.232, 0.091, 0.012, 0.007, '#9e3438', -0.304)
          k.box(u, 1.029, 0.116, 0.067, 0.032, 0.012, '#bbd8dc', -0.272)
        }
        k.at(0, 0.568, -0.148, 0, () => phones(k, 1.219))
        for (const s of sides) k.box(s * 0.576, 1.034, -0.147, 0.045, 0.322, 0.046, steel)
      })
    }
    k.at(1.361, 0, -3.513, 1.401, () => phones(k, 3.825))
    // Pull-up handles and paired rollers on the luggage beside the queue.
    for (let j = 0; j < 4; j++) {
      const d = 2.466 + j * 0.724,
        x = 4.861 + j * 0.124
      k.at(x, 0, -d, -1.764, () => {
        k.box(0, 0.474, 0, 0.529, 0.774, 0.317, ['#325775', '#7d3534', '#69516d', '#897c64'][j])
        for (const s of sides) {
          k.box(s * 0.137, 0.999, 0, 0.027, 0.315, 0.028, steel)
          k.cyl(s * 0.2, 0.066, 0, 0.059, 0.059, 0.108, black, 7, 0, 0, Math.PI / 2)
        }
        k.box(0, 1.148, 0, 0.304, 0.059, 0.051, black)
      })
    }
  })
}
