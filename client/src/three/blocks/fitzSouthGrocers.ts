import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { side, type Plot } from '../regional/fitzroyParts'
import { counter, shelves } from './displayJoinery'
import { hanging, room, stripLight } from './fitzSouthRooms'

const white = '#f7efdc',
  dark = '#303030',
  pine = '#9d6c44'
const boxes = ['#9c4b42', '#cba54a', '#79915b', '#83443b', '#cea95f', '#ad997d', '#5d7a8d']

// Open chilled drinks, with a high illuminated header and ticket strips.
function chilled(k: Kit, w: number) {
  k.box(0, 1.035, 0, w, 2.07, 0.22, dark)
  k.box(0, 2.061, 0.094, w, 0.111, 0.418, 'light:#fff1c9')
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.026), 1.013, 0.12, 0.052, 2.026, 0.447, '#6c7573')
  for (let i = 0; i < 4; i++) {
    const y = 0.322 + 0.423 * i
    k.box(0, y, 0.205, w - 0.08, 0.053, 0.305, '#b2b5b4')
    for (let j = 0; j < 8; j++) {
      const x = ((j - 3.5) * (w - 0.104)) / 8
      const col = ['#668775', '#c99c4f', '#973830', '#6696ad'][(Math.floor(j / 2) + i) % 4]
      k.cyl(x, y + 0.143, 0.231, 0.075, 0.079, 0.238, col, 6)
      k.cyl(x, y + 0.285, 0.231, 0.043, 0.043, 0.058, white, 6)
      k.box(x, y + 0.17, 0.303, 0.105, 0.069, 0.013, white)
    }
  }
}

// Postcard spinner just inside the corner glass. The street photograph
// shows a tall rack of small cards near the advertising stand. Keep the
// pavement clear, and show the cards from both sides of the corner.
// https://www.geograph.org.uk/photo/3815342
function postcards(k: Kit) {
  const frame = 'metal:#a7aaa5'
  k.cyl(0, 0.047, 0, 0.279, 0.329, 0.094, dark, 8)
  k.cyl(0, 0.992, 0, 0.027, 0.027, 1.903, frame, 6)
  k.box(0, 1.88, 0, 0.568, 0.174, 0.063, '#1f5079')
  k.sign(0, 1.88, 0.038, 0.508, 0.132, 'Cambridge', 'transparent', white, 0, { border: false })
  for (let i = 0; i < 4; i++) {
    k.at(0, 0, 0, 0.27 + (i * Math.PI) / 2, () => {
      k.box(0, 1.097, 0.168, 0.36, 1.34, 0.024, frame)
      for (let j = 0; j < 7; j++) {
        const y = 0.534 + j * 0.18
        for (const s of [-1, 1]) {
          const x = s * 0.086
          const sky = ['#92aebe', '#e1b88b', '#6291b3', '#aba985'][(j + i + s + 1) % 4]
          k.box(x, y, 0.201, 0.156, 0.158, 0.039, sky, -0.174)
          k.box(x, y - 0.035, 0.228, 0.143, 0.071, 0.008, boxes[(j + i * 2 + (s + 1) * 2) % 7], -0.174)
        }
        k.box(0, y - 0.057, 0.245, 0.366, 0.018, 0.018, white)
      }
    })
  }
}

export function newsagent(k: Kit, p: Plot, turn: Vec2) {
  const y = p.grade(1.35) + 0.086
  k.at(0, y, 0, 0, () => {
    const h = 3.16 - y
    room(k, [[0.057, 0.092], [p.w, 0.071], turn, [9.11, 6.86], [3.079, 6.86]], 2, h, '#d8d6c9', '#999a94')
    for (const x of [2.71, 5.27]) stripLight(k, x, h, 2.846, 4.296)
    stripLight(k, 7.35, h, 4.38, 3.62)
    // Follow the oblique party wall beside the entrance. The short
    // right-hand chiller faces the glass instead of exposing its back.
    k.at(1.836, 0, -3.346, 1.151, () => {
      shelves(k, 3.875, '#48626b', ['#e1a23e', '#c5533a', '#507c42', '#7e5682', '#bd692e', '#5f94ab'], 5)
      k.box(0, 2.167, 0.019, 3.875, 0.139, 0.28, '#235879')
      k.box(0, 2.123, 0.153, 3.84, 0.021, 0.021, 'light:#fff3c3')
    })
    k.at(5.665, 0, -0.675, 0, () => postcards(k))
    // N Chadwick's second view, 12 November 2017, also shows the blue
    // machine on the return. Sink the cabinet into the side glazing.
    // https://www.geograph.org.uk/photo/5716625
    const blue = '#233875'
    side(k, p.ring[1], turn, () => {
      k.at(1.065, 0, 0, 0, () => {
        k.box(0, 0.819, -0.333, 0.941, 1.638, 0.516, blue)
        k.box(0, 0.438, -0.021, 0.954, 0.876, 0.132, blue)
        k.box(0, 1.234, -0.053, 0.939, 0.794, 0.082, 'metal:#9ea8ad')
        k.box(0, 1.302, -0.008, 0.511, 0.371, 0.043, dark)
        k.box(0, 1.311, 0.019, 0.424, 0.284, 0.018, '#5087a0')
        k.box(0, 0.977, 0.013, 0.376, 0.052, 0.064, dark)
        k.box(0.355, 1.202, 0.004, 0.139, 0.056, 0.056, '#416247')
        k.box(0, 1.683, -0.045, 0.986, 0.227, 0.151, blue)
        k.sign(0, 1.687, 0.034, 0.606, 0.151, 'CASH', 'transparent', white, 0, { border: false })
      })
    })
    k.box(p.w - 0.558, 3.699 - y, 0.265, 0.088, 0.308, 0.502, blue)
    for (const s of [-1, 1])
      k.cyl(p.w - 0.558 + s * 0.048, 3.7 - y, 0.304, 0.103, 0.103, 0.014, white, 12, 0, 0, Math.PI / 2)
    k.at(5.982, 0, -6.504, 0, () => shelves(k, 5.49, '#465960', boxes, 5))
    k.at(6.58, 0, -4.984, 0, () => counter(k, 2.727, '#23678a', dark))
    k.at(6.548, 0, -3.47, -0.59, () => chilled(k, 1.76))
    k.at(4.098, 0, -2.975, 0, () => chilled(k, 1.894))
    hanging(k, 3.355, h, 2.097, 1.86, 'COLD DRINKS', '#237395')
    // A shallow basket stack beside the rack. Nest the red rims.
    k.box(2.858, 0.227, -1.274, 0.455, 0.449, 0.362, '#9a3028')
    for (let i = 0; i < 8; i++) k.box(2.858, 0.186 + i * 0.051, -1.274, 0.51, 0.024, 0.42, '#dc4b38')
    k.box(2.858, 0.46, -1.274, 0.432, 0.03, 0.349, '#602d28')
    // The slanted newspaper rack is low enough to see the chillers behind it.
    k.at(4.173, 0, -0.631, 0, () => {
      k.box(0, 0.476, -0.082, 2.086, 0.952, 0.274, '#4a4641')
      k.box(0, 0.273, 0.142, 2.112, 0.352, 0.166, '#254f77')
      k.sign(0, 0.294, 0.231, 1.273, 0.158, 'Newspapers', 'transparent', white, 0, { border: false })
      for (const s of [-1, 1]) k.box(s * 1.053, 0.727, 0.035, 0.039, 0.757, 0.493, dark)
      for (let i = 0; i < 3; i++) {
        const y = 0.476 + 0.235 * i,
          z = 0.221 - 0.136 * i
        k.box(0, y - 0.037, z, 2.084, 0.085, 0.242, dark)
        for (let j = 0; j < 6; j++) {
          const x = (j - 2.5) * 0.334
          const issue = i * 6 + j
          k.box(x, y + 0.181, z, 0.319, 0.378, 0.068, issue % 3 === 0 ? '#eadccd' : white, -0.248)
          k.box(x, y + 0.313, z + 0.005, 0.291, 0.07, 0.009, boxes[(i + j) % 7], -0.248)
          const left = issue % 2 === 0 ? 1 : -1
          k.box(x - left * 0.052, y + 0.198, z + 0.036, 0.161, 0.126, 0.012, boxes[(issue * 3 + 4) % 7], -0.248)
          for (const line of [0.19, 0.23])
            k.box(x + left * 0.093, y + line, z + 0.089 - line * 0.25, 0.088, 0.018, 0.012, dark, -0.248)
          k.box(x, y + 0.312, z + 0.011, j % 2 ? 0.214 : 0.175, 0.021, 0.011, white, -0.248)
        }
      }
    })
  })
}

// Green stackable produce trays. The sides and the lip of each tray
// project above the loose fruit, leaving a small chalk ticket in front.
function fruit(k: Kit, colours: string[]) {
  const green = '#33574a'
  k.box(0, 0.344, 0, 2.08, 0.688, 0.884, green)
  k.box(0, 0.697, 0, 2.121, 0.056, 0.928, pine)
  colours.forEach((t, i) => {
    const x = (i - 1) * 0.697
    k.box(x, 0.811, 0, 0.676, 0.176, 0.866, '#624632')
    for (const s of [-1, 1]) k.box(x + s * 0.327, 0.86, 0, 0.022, 0.268, 0.866, pine)
    k.box(x, 0.921, 0.426, 0.674, 0.071, 0.027, pine)
    k.box(x, 0.822, 0.452, 0.213, 0.148, 0.016, dark)
    k.box(x, 0.825, 0.463, 0.134, 0.032, 0.008, white)
    for (let n = 0; n < 6; n++) {
      k.ball(
        x + ((n % 3) - 1) * 0.189,
        0.936 + (n % 2) * 0.043,
        0.226 - Math.floor(n / 3) * 0.264,
        0.1,
        0.092,
        0.127,
        t
      )
    }
  })
}

// The 2010 branch history describes a self-service bakery. The positions
// of the produce displays, self-checkouts and chillers are estimates.
// https://waitrosememorystore.org.uk/content/new-contributions/fitzroy-street-cambridge-opening
export function waitrose(k: Kit, p: Plot) {
  const y = p.grade(27.8) + 0.192
  k.at(0, y, 0, 0, () => {
    const h = 3.165 - y
    room(
      k,
      [
        [22.434, 0.128],
        [p.w, 0.125],
        [39.66, 10.14],
        [26.98, 10.14],
      ],
      1,
      h,
      '#c8c4a9',
      '#928e80'
    )
    stripLight(k, 24.93, h, 2.756, 3.864)
    for (const x of [27.55, 30.1, 32.74, 35.34]) stripLight(k, x, h, 4.91, x > 34 ? 6.28 : 8.67)
    // The pale lettering is set straight onto the stone. The lime
    // visibility band stops at the central pair beneath it.
    // N Chadwick, 19 February 2014, https://www.geograph.org.uk/photo/3951708
    for (const [word, x, rise, w, height] of [
      ['little', 26.939, 3.822, 0.59, 0.218],
      ['Waitrose', 28.183, 3.727, 1.905, 0.352],
    ] as const) {
      k.sign(x, rise - y, 0.059, w, height, word, 'transparent', '#efefe4', 0, {
        border: false,
        weight: 400,
        height: 0.94,
        raised: true,
      })
    }
    for (const [a, b] of [
      [22.432, 26.865],
      [28.735, p.w - 0.032],
    ]) {
      k.box((a + b) / 2, 0.964 + p.grade((a + b) / 2) - y, -0.111, b - a, 0.154, 0.006, '#9ebd3b')
    }
    const green = '#415e32'
    for (const [x, w] of [
      [29.613, 4.361],
      [34.41, 4.927],
    ])
      k.at(x, 0, -9.776, 0, () => shelves(k, w, dark, boxes, 4))
    // Bread shelves under the timber canopy, baskets stacked at the end.
    k.at(24.539, 0, -1.123, 0, () => {
      k.box(0, 0.416, 0, 2.32, 0.832, 0.701, pine)
      for (let i = 0; i < 3; i++) {
        const y = 0.847 + i * 0.333
        k.box(0, y, 0, 2.373, 0.056, 0.74, '#b78951')
        k.box(0, y + 0.042, 0.342, 2.373, 0.088, 0.048, dark)
        const count = i === 2 ? 9 : 5
        for (let j = 0; j < count; j++) {
          const x = ((j + 0.5 - count / 2) * 2.19) / count
          const crust = (i + j) % 3 === 0 ? '#dda85c' : '#b87536'
          if (i === 2) k.cyl(x, y + 0.135, -0.035, 0.074, 0.086, 0.561, crust, 7, 1.358)
          else {
            k.cyl(x, y + 0.131, 0.05, 0.108, 0.111, 0.349, crust, 7, 0, 0, Math.PI / 2)
            k.box(x, y + 0.04, 0.37, 0.134, 0.055, 0.012, white)
          }
        }
      }
      for (const s of [-1, 1]) k.box(s * 1.149, 1.427, 0, 0.066, 1.206, 0.734, pine)
      k.box(0, 2.037, 0, 2.384, 0.091, 0.768, pine)
      k.box(0, 1.981, 0.275, 2.214, 0.024, 0.076, 'light:#ffdf9e')
      for (let i = 0; i < 9; i++)
        k.box(1.61, 0.161 + i * 0.069, 0, 0.563, 0.237, 0.457, i % 2 ? '#76913f' : green)
    })
    hanging(k, 24.539, h, 1.1, 2.081, 'Bakery', green)
    k.at(26.161, 0, -4.6, 0.426, () => chilled(k, 2.114))
    for (const [i, x] of [28.463, 31.163, 34.11].entries()) {
      k.at(x, 0, -4.07 - i * 0.404, 0, () =>
        fruit(k, i === 1 ? ['#86a244', '#496e3f', '#c5b840'] : ['#b93b2a', '#e48e25', '#8ea146'])
      )
    }
    hanging(k, 30.814, h, 4.417, 2.84, 'Fruit & vegetables', green)
    for (let i = 0; i < 4; i++) {
      const x = 29.913 + i * 1.284
      k.box(x, 0.431, -1.093, 1.118, 0.862, 0.644, '#7f817d')
      k.box(x, 0.887, -1.093, 1.174, 0.054, 0.69, 'metal:#b2b6b3')
      k.box(x - 0.211, 1.097, -1.079, 0.432, 0.37, 0.335, dark)
      k.box(x - 0.211, 1.443, -1.061, 0.483, 0.364, 0.11, green, -0.219)
      k.box(x - 0.211, 1.452, -0.994, 0.389, 0.246, 0.027, '#8fab8b', -0.219)
    }
    hanging(k, 32.041, h, 1.116, 2.373, 'Self checkout', green)
    k.at(37.554, 0, -7.477, -1.996, () => chilled(k, 2.365))
  })
}

// The deeper nut and seed displays follow the slope of the plot at No.36.
// Flat bottoms and pinched, sealed tops distinguish the bags from cartons.
function nuts(k: Kit, count: number) {
  k.box(0, 0.341, 0, 1.523, 0.682, 0.715, '#835630')
  const stack = 0.379 * (count - 1)
  if (stack > 0) {
    k.box(0, 0.682 + stack / 2, -0.315, 1.478, stack, 0.092, '#784523')
    for (const s of [-1, 1]) k.box(s * 0.748, 0.682 + stack / 2, 0, 0.042, stack, 0.708, pine)
  }
  for (let i = 0; i < count; i++) {
    const y = 0.703 + 0.379 * i
    k.box(0, y, 0, 1.593, 0.064, 0.769, pine)
    for (let j = 0; j < 7; j++) {
      const x = (j - 3) * 0.216
      const label = (i + Math.floor(j / 3)) % 2 ? '#a7382b' : '#617931'
      k.box(x, y + 0.174, 0.196, 0.184, 0.294, 0.18, boxes[(i + j * 2) % 7])
      k.box(x, y + 0.33, 0.18, 0.185, 0.054, 0.036, '#d7c58c')
      k.box(x, y + 0.201, 0.29, 0.15, 0.109, 0.012, label)
      k.box(x, y + 0.218, 0.298, 0.095, 0.025, 0.007, white)
    }
  }
}

export function grapeTree(k: Kit, p: Plot) {
  const y = p.grade(p.w / 2) + 0.092
  k.at(0, y, 0, 0, () => {
    const h = 3.093 - y
    room(
      k,
      [
        [0.706, 0.157],
        [p.w - 0.676, 0.157],
        [9.275, 10.116],
        [2.783, 10.116],
      ],
      1,
      h,
      '#e3d3ae',
      'weatheredOak:#a88c63'
    )
    for (const x of [2.761, 5.716]) stripLight(k, x, h, 4.963, 8.471)
    k.at(5.192, 0, -9.75, 0, () => shelves(k, 4.474, pine, boxes, 5))
    k.at(7.377, 0, -7.87, 0, () => counter(k, 2.624, '#5f772f', pine))
    k.at(6.274, 0, -1.098, 0, () => nuts(k, 2))
    k.at(1.891, 0, -0.962, 0, () => nuts(k, 3))
    for (const [x, d] of [
      [3.533, 4.185],
      [5.791, 4.185],
      [4.208, 6.437],
    ])
      k.at(x, 0, -d, 0.382, () => nuts(k, 2))
    k.at(1.968, 0, -4.501, 1.366, () =>
      shelves(k, 4.043, pine, ['#976441', '#ba713c', '#ad9559', '#837941'], 4)
    )
    k.at(7.753, 0, -4.681, -1.762, () => shelves(k, 3.442, pine, boxes, 4))
    hanging(k, 2.186, h, 1.028, 1.624, 'Nuts & seeds', '#567132')
    hanging(k, 6.241, h, 1.529, 1.614, 'Dried fruit', '#567132')
  })
}
