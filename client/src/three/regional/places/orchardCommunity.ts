import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { bench } from '../kiteFurniture'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { alongParts, pave, sheet } from '../placeParts'
import plan, {
  at,
  yaw,
  park,
  seats,
  lamp,
  bin,
  table,
  climbing,
  rope,
  slide,
  roundabout,
  spinner,
  rocker,
  beam,
  spring,
} from './plans/orchardCommunity'

// The hire page and council homepage show the same table and planters.
// Put the table just inside w206275201, leaving the paved through walk.
const steel = 'metal:#a5a9a6'
const rubber = '#24252b'
const gold = 'enamel:#edae16'
const blue = 'enamel:#325b78'

function forecourt(k: Kit) {
  pave(
    k,
    [at(-14.9, 26.65), at(-6.73, 26.65), at(-6.73, 0.05), at(6.91, 0.05), at(6.91, -3.89), at(-14.9, -3.89)],
    -0.008,
    'flags:#dfcfab'
  )
  for (const p of seats) bench(k, p, yaw, 2.42)
  stand(k, bin, yaw, () => {
    k.box(0, 0.329, 0, 0.458, 0.716, 0.462, 'metal:#868b80')
    k.box(0, 0.626, 0.023, 0.36, 0.117, 0.469, '#323735')
    k.box(0, 0.718, 0, 0.493, 0.06, 0.495, 'metal:#8d9287')
    k.box(0.126, 0.39, 0.235, 0.124, 0.164, 0.025, '#ddd4ba')
  })
  stand(k, lamp, yaw, () => {
    k.cyl(0, 2.968, 0, 0.061, 0.104, 6.093, 'metal:#485768', 9)
    k.cyl(-0.18, 6.022, 0, 0.205, 0.294, 0.111, 'metal:#425364', 10)
    k.cyl(-0.18, 5.945, 0, 0.243, 0.209, 0.063, '#e1e0c9', 10)
  })
  stand(k, table, yaw, () => {
    const silver = 'metal:#d1d4d1'
    k.box(0, 0.723, 0, 1.526, 0.084, 2.74, silver)
    k.box(0, 0.766, 0, 1.48, 0.011, 2.694, '#355e91')
    k.box(0, 0.774, 0, 0.009, 0.008, 2.695, '#f8f8eb')
    for (const s of [-1, 1]) {
      k.box(s * 0.571, 0.319, 0, 0.091, 0.738, 1.576, silver)
      k.box(0, 0.361, s * 0.745, 1.143, 0.636, 0.077, silver)
      k.box(0, 0.623, s * 1.292, 1.471, 0.117, 0.074, silver)
      k.box(s * 0.772, 0.835, 0, 0.042, 0.226, 0.054, silver)
    }
    for (let i = 0; i <= 6; i++) k.box(0, 0.786 + i * 0.022, 0, 1.575, 0.009, 0.012, silver)
    for (let i = -23; i <= 23; i++) k.box(i * 0.033, 0.853, 0, 0.011, 0.144, 0.012, silver)
  })
  for (const [t, w, h] of [
    [0.72, 1.035, 0.77],
    [12.21, 1.68, 0.47],
  ]) {
    stand(k, at(-7.197, t), yaw - Math.PI / 2, () => {
      k.box(0, h * 0.56, 0, w - 0.03, h * 0.763, 0.536, '#493829')
      for (const s of [-1, 1])
        for (const j of [-1, 1])
          k.box(s * (w / 2 - 0.028), h * 0.473, j * 0.267, 0.065, h * 1.067, 0.071, 'weatheredOak:#845330')
      for (let i = 0; i < 5; i++)
        k.box(0, h * (0.212 + 0.163 * i), 0.28, w - 0.11, h * 0.151, 0.035, 'weatheredOak:#96603a')
      for (let j = -1; j <= 1; j++)
        leafyShrub(
          k,
          [j * w * 0.278, h - 0.064, 0.027],
          0.46,
          0.465 + 0.167 * Math.cos(j + t),
          foliage('#526331'),
          { size: 0.152, seed: t + j, cards: 29 }
        )
    })
  }
}

// The yellow gates in the 2023 photograph and September 2026 council
// view are swung back here. The open ends face the mapped footways.
function* boundary(k: Kit) {
  for (const [name, line] of plan.walls) {
    const gate = name.endsWith('gate')
    const paint = gate ? gold : 'enamel:#234835'
    yield* alongParts(k, line, 2.44, (width, i, last) => {
      for (const x of last ? [-width / 2, width / 2] : [-width / 2])
        k.box(x, 0.501, 0, 0.078, 1.137, 0.079, paint)
      for (const y of [0.108, 1.023]) k.box(0, y, 0, width, 0.058, 0.058, paint)
      const n = Math.round(width / 0.123)
      for (let j = 1; j < n; j++) k.box(width * (j / n - 0.5), 0.572, 0, 0.021, 0.909, 0.022, paint)
      if (i === 0 && !gate) {
        k.box(0, 0.811, 0, 0.296, 0.247, 0.039, '#c7c4ad')
        for (let j = 0; j < 5; j++) k.box(0, 0.88 - 0.032 * j, 0, 0.207, j ? 0.009 : 0.023, 0.047, '#383933')
      }
    })
  }
  // Bright hedge behind the far rail, with a lower run of weeds at its base.
  for (let i = 0; i < 9; i++) {
    const [x, z] = at(-9.894 - i * 0.588, -6.115 + i * 0.004)
    stand(k, [x, z], yaw, () =>
      leafyShrub(k, [0, -0.029, 0], 1.124, 1.499 + Math.cos(i * 2) * 0.148, foliage('#8c9d38'), {
        cards: 73,
        seed: i + 1,
      })
    )
  }
  const [[x, z], [u, v]] = park
  for (let i = 3; i < 35; i++) {
    const t = (i + Math.sin(i) * 0.37) / 36
    stand(k, [x + (u - x) * t - 0.138, z + (v - z) * t], yaw, () => {
      leafyShrub(k, [0, -0.018, 0], 0.283, 0.169 + Math.sin(i * 2) * 0.061, foliage('#738237'), {
        size: 0.097,
        cards: 11,
        seed: i,
      })
    })
  }
  for (const p of [at(4.35, -8.977), at(4.95, -9.296), at(5.264, -8.669)])
    stand(k, p, yaw, () => {
      leafyShrub(k, [0, -0.036, 0], 2.042, 2.327, foliage('#485c2d'), { size: 0.36, cards: 81, seed: p[0] })
    })
}

function tiles(k: Kit) {
  pave(k, park, 0.003, 'asphalt:#3c393e')
  // The inlaid pattern is made of little three-colour cubes seen
  // in projection. Use independent triangles on the sloping mat.
  for (const [x, t, r, turn] of [
    [-14.09, -22.792, 0.789, 0.165],
    [-16.554, -19.14, 0.853, 0.04],
    [-13.27, -17.08, 0.829, -0.22],
    [-15.103, -14.965, 0.558, -0.42],
    [-14.891, -12.933, 0.411, -0.54],
    [-19.27, -10.214, 0.645, 0.81],
    [-12.947, -8.289, 1.548, 0.146],
    [-26.83, -11.17, 1.87, -0.16],
    [-22.61, -15.452, 0.964, 0.339],
    [-21.07, -8.686, 1.149, -0.36],
    [-19.696, -22.164, 1.751, -0.792],
    [-24.83, -18.642, 0.912, 0.364],
  ]) {
    const p = (a: number, b: number) =>
      at(x + r * (a * Math.cos(turn) - b * Math.sin(turn)), t + r * (a * Math.sin(turn) + b * Math.cos(turn)))
    const tint = t > -10 || x < -24 ? '#984737' : '#5393bc'
    pave(k, [p(-0.64, 0.45), p(0.64, 0.45), p(0.64, -0.686), p(-0.64, -0.686)], 0.011, 'asphalt:' + tint)
    pave(k, [p(-0.64, 0.45), p(0.64, 0.45), p(0.925, 0.855), p(-0.356, 0.855)], 0.011, 'asphalt:#c9c0af')
    pave(k, [p(0.64, -0.686), p(0.925, -0.28), p(0.925, 0.855), p(0.64, 0.45)], 0.011, 'asphalt:#88847f')
  }
}

type Point = [number, number, number]
function link(k: Kit, points: Point[], radius: number, tint = steel) {
  for (let i = 1; i < points.length; i++) k.rod(...points[i - 1], ...points[i], radius, tint, 6)
}

// The two climbing frames have the same three legs, a curved triangular
// rail between the caps and dark rubber collars at the climbing holds.
// Near the gate the suspended, perforated seat faces the path. The second
// frame has a climbing wall and a web on the opposite side.
function tower(k: Kit, seat: boolean) {
  const legs: [Point, Point][] = [
    [
      [-0.689, -0.036, 0.179],
      [-0.472, 3.001, 0.162],
    ],
    [
      [0.737, -0.035, -0.162],
      [0.556, 2.978, -0.102],
    ],
    [
      [-0.021, -0.04, -0.896],
      [-0.038, 2.933, -0.693],
    ],
  ]
  for (const [[a, b, c], [x, y, z]] of legs) {
    k.rod(a, b, c, x, y, z, 0.055, steel, 9)
    k.cyl(x, y, z, 0.046, 0.057, 0.129, rubber, 8)
    for (const f of [0.166, 0.35, 0.526, 0.732, 0.956]) {
      k.cyl(a + (x - a) * f, b + (y - b) * f, c + (z - c) * f, 0.084, 0.088, 0.093, f > 0.9 ? steel : rubber, 8)
    }
  }
  link(
    k,
    [
      [-0.484, 2.895, 0.161],
      [0.016, 2.837, 0.172],
      [0.566, 2.886, -0.107],
      [0.325, 2.84, -0.514],
      [-0.041, 2.802, -0.722],
      [-0.322, 2.856, -0.52],
      [-0.484, 2.895, 0.161],
    ],
    0.019
  )
  if (seat) {
    link(
      k,
      [
        [-0.527, 2.255, 0.166],
        [-0.05, 2.186, -0.734],
        [0.611, 2.172, -0.129],
      ],
      0.032,
      rubber
    )
    // The long diagonal tube crosses both front posts and continues
    // over a hanging trapeze, beyond the edge of the Geograph view.
    link(
      k,
      [
        [-2.096, 2.918, 0.287],
        [-0.527, 2.26, 0.166],
        [0.714, 1.826, 0.098],
      ],
      0.049
    )
    link(
      k,
      [
        [0.611, 1.815, -0.12],
        [0.714, 1.826, 0.098],
      ],
      0.036,
      rubber
    )
    link(
      k,
      [
        [-2.045, 2.898, 0.277],
        [-2.242, 1.441, -0.225],
        [-2.189, 0.394, -0.545],
      ],
      0.014,
      rubber
    )
    link(
      k,
      [
        [-1.922, 2.865, 0.262],
        [-1.737, 1.411, 0.055],
        [-1.711, 0.42, -0.227],
      ],
      0.014,
      rubber
    )
    link(
      k,
      [
        [-2.189, 0.394, -0.545],
        [-1.954, 0.341, -0.391],
        [-1.711, 0.42, -0.227],
      ],
      0.033,
      rubber
    )
    k.rod(-1.953, 0.343, -0.392, -2.004, -0.038, -0.453, 0.041, steel, 7)
    link(
      k,
      [
        [-0.6, 1.713, 0.17],
        [-0.343, 1.804, 0.151],
        [-0.19, 1.609, 0.13],
        [0.347, 1.696, 0.071],
        [0.609, 1.823, -0.118],
      ],
      0.029,
      rubber
    )
    link(
      k,
      [
        [0.307, 2.869, 0.074],
        [0.312, 2.154, 0.097],
        [0.31, 1.398, -0.001],
        [0.508, 0.287, 0.084],
      ],
      0.014,
      rubber
    )
    k.cyl(0.316, 2.783, 0.074, 0.046, 0.033, 0.113, '#d26e13', 7)
    k.rod(-0.279, 1.679, 0.113, 0.312, 1.692, 0.075, 0.039, rubber, 7)
    k.rod(-0.015, 0.745, -0.821, -0.02, 1.145, -0.81, 0.029, rubber, 7)
    sheet(
      k,
      [
        [-0.441, 0.332, 0.112],
        [-0.354, 0.577, 0.037],
        [0, 0.775, -0.288],
        [0.361, 0.571, -0.026],
        [0.431, 0.331, 0.076],
      ],
      '#555c68'
    )
    sheet(
      k,
      [
        [-0.441, 0.332, 0.112],
        [0.431, 0.331, 0.076],
        [0.293, 0.239, 0.201],
        [-0.295, 0.232, 0.247],
      ],
      '#444958'
    )
    link(
      k,
      [
        [-0.666, 0.441, 0.177],
        [-0.435, 0.312, 0.13],
        [-0.301, 0.231, 0.228],
        [-0.028, 0.211, 0.274],
        [0.307, 0.239, 0.201],
        [0.446, 0.321, 0.079],
        [0.706, 0.447, -0.156],
      ],
      0.036,
      rubber
    )
    link(
      k,
      [
        [-0.447, 0.331, 0.108],
        [-0.358, 0.582, 0.039],
        [0, 0.785, -0.286],
        [0.361, 0.578, -0.028],
        [0.441, 0.33, 0.083],
      ],
      0.029,
      rubber
    )
    for (const s of [-1, 1]) {
      k.cyl(s * 0.423, 0.316, 0.114, 0.049, 0.055, 0.06, gold, 7)
      k.rod(s * 0.443, 0.332, 0.091, -0.023, 0.521, -0.858, 0.018, rubber, 6)
    }
    // Rivets flush with the slope of the seat.
    for (let row = 0; row < 3; row++) {
      const y = 0.394 + 0.121 * row,
        z = 0.072 - 0.107 * row
      for (let i = row - 2; i <= 2 - row; i++)
        k.rod(i * 0.121, y, z - 0.022, i * 0.121, y + 0.008, z + 0.013, 0.015, rubber, 6)
    }
    // The sprung steel rungs arch down to a second foot, about 3.5 m away.
    for (const x of [-0.665, -0.391]) {
      link(
        k,
        [
          [x, 2.202, 0.022],
          [x - 0.029, 2.544, -0.929],
          [x - 0.108, 2.592, -1.886],
          [x - 0.156, 2.114, -2.992],
          [x - 0.19, 1.24, -3.441],
          [x - 0.191, -0.028, -3.644],
        ],
        0.034
      )
    }
    k.rod(-0.665, 2.202, 0.022, -0.391, 2.202, 0.022, 0.041, steel, 7)
    for (let i = 0; i < 6; i++) {
      const t = i / 5,
        x = -0.773 - t * 0.048,
        y = 2.592 - t * 0.478,
        z = -1.886 - t * 1.106
      k.rod(x, y, z, x + 0.274, y, z, 0.023, steel, 6)
    }
  } else {
    sheet(
      k,
      [
        [-0.617, 0.221, 0.171],
        [-0.573, 2.131, 0.162],
        [-0.041, 2.47, -0.689],
        [-0.019, 0.263, -0.868],
      ],
      blue
    )
    for (let j = 0; j < 6; j++) {
      const x = j % 2 ? -0.241 : -0.401
      k.rod(
        x,
        0.475 + j * 0.293,
        -0.832 - 1.49 * x,
        x - 0.092,
        0.475 + j * 0.293,
        -0.889 - 1.49 * x,
        0.063,
        '#c2b898',
        7
      )
    }
    for (const h of [0.35, 1.07, 1.74, 2.19]) k.rod(-0.563, h, 0.174, 0.656, h, -0.139, 0.014, rubber, 5)
    for (const x of [-0.352, 0.046, 0.371]) {
      const z = 0.024 - x * 0.257
      k.rod(x, 0.342, z, x, 2.895, z, 0.014, rubber, 5)
    }
    // Net spans finish on the arch. Set both web ropes and handrail
    // by the same shoulder points rather than a rectangular grid.
    const arch: Point[] = [
      [-0.291, 1.397, -0.331],
      [-0.366, 2.224, -1.431],
      [-0.349, 2.443, -2.696],
      [-0.322, 2.154, -3.886],
      [-0.29, 1.268, -5.002],
      [-0.221, -0.062, -5.74],
    ]
    link(k, arch, 0.046)
    k.rod(-0.626, 1.416, 0.174, -0.026, 1.379, -0.808, 0.03, steel, 7)
    for (const h of [0.431, 1.139]) k.rod(-0.285, h, -0.414, -0.29, h, -5.002, 0.014, rubber, 5)
    for (let i = 1; i <= 4; i++) {
      const [a, b, c] = arch[i - 1],
        [x, y, z] = arch[i]
      for (const t of [0.5, 1]) {
        const p = c + (z - c) * t
        k.rod(a + (x - a) * t, b + (y - b) * t, p, -0.285, 0.431, p, 0.013, rubber, 5)
        k.rod(-0.285, 0.431, p, -0.289, 1.139, p + (c - z) / 2, 0.013, rubber, 5)
      }
    }
    k.cyl(0.387, 1.736, -0.074, 0.124, 0.117, 0.074, blue, 9)
    // A curved black tread stretches from the upright to the low anchor.
    const tread: Point[] = [
      [0.628, 1.952, -0.123],
      [1.041, 1.722, -0.162],
      [1.341, 1.305, -0.274],
      [1.858, 0.983, -0.146],
      [2.302, 0.512, 0.047],
    ]
    link(k, tread, 0.093, rubber)
    link(
      k,
      [
        [0.568, 2.159, -0.11],
        [1.283, 3.017, 0.099],
        [1.337, 2.291, 0.089],
        [2.302, 0.512, 0.047],
        [2.555, -0.043, 0.112],
      ],
      0.021,
      rubber
    )
    k.rod(0.568, 2.159, -0.11, 1.283, 3.017, 0.099, 0.055, steel, 8)
    for (const [j, z] of [-0.291, -0.041].entries()) {
      const x = j ? 0.308 : -0.241
      k.rod(x, 2.885, 0.024 - x * 0.257, x, 0.552 + j * 0.716, z, 0.014, rubber, 5)
      k.cyl(x, 0.552 + j * 0.716, z, 0.107, 0.124, 0.046, j ? blue : gold, 8)
    }
  }
}

function smallPlay(k: Kit) {
  stand(k, slide, yaw, () => {
    k.box(0, 1.047, 0, 2.361, 0.145, 1.916, '#a19071')
    for (const s of [-1, 1])
      for (const t of [-1, 1]) {
        k.cyl(s * 1.081, 1.258, t * 0.876, 0.056, 0.056, 2.711, steel, 8)
        k.cyl(s * 1.081, 2.601, t * 0.876, 0.079, 0.081, 0.124, rubber, 8)
      }
    k.box(0.541, 1.528, 0.889, 1.061, 0.872, 0.086, '#29697d')
    k.box(0, 1.528, -0.89, 2.12, 0.872, 0.086, '#256178')
    for (const x of [-1.081, 1.081]) {
      k.rod(x, 1.97, -0.876, x, 1.97, 0.876, 0.039, steel, 7)
      for (let i = -3; i <= 3; i++) k.cyl(x, 1.526, i * 0.211, 0.018, 0.018, 0.886, steel, 6)
    }
    k.cyl(0.035, 1.731, 0.885, 0.041, 0.041, 1.288, steel, 7)
    for (let i = -2; i <= 2; i++) {
      const a = i * 0.181
      k.box(Math.sin(a) * 2.64, 0.196 + Math.cos(a) * 2.618, 0, 0.492, 0.073, 1.996, '#447365', 0, 0, -a)
    }
    k.box(-0.506, 0.562, 1.969, 0.982, 0.093, 2.55, '#c6beb0', 0.442)
    for (let i = 1; i <= 6; i++) {
      const z = 1.079 + i * 0.269
      k.cyl(
        i % 2 ? -0.691 : -0.329,
        1.514 - 0.474 * z,
        z,
        0.063,
        0.086,
        0.066,
        i % 2 ? '#957061' : blue,
        7,
        0.442
      )
    }
  })
  stand(k, roundabout, yaw, () => {
    k.cyl(0, 0.354, 0, 1.053, 1.021, 0.122, '#253553', 24)
    k.cyl(0, 0.419, 0, 0.887, 0.914, 0.021, rubber, 20)
    for (let i = 0; i < 3; i++) {
      const t = (i * 2 * Math.PI) / 3
      k.cyl(0.688 * Math.cos(t), 0.148, 0.688 * Math.sin(t), 0.042, 0.05, 0.343, steel, 7)
    }
  })
  stand(k, spinner, yaw, () => {
    k.cyl(0, 0.242, 0, 0.042, 0.061, 0.55, steel, 8)
    k.cyl(0, 0.481, 0, 0.219, 0.188, 0.073, rubber, 10)
    k.rod(0.124, 0.435, 0, 0.284, 1.437, -0.104, 0.048, steel, 7)
    k.cyl(0.278, 1.429, -0.104, 0.072, 0.068, 0.096, rubber, 8)
  })
  stand(k, beam, yaw, () => {
    k.cyl(0, 0.768, 0, 0.04, 0.071, 1.626, steel, 7)
    for (const s of [-1, 1]) {
      k.rod(0, 1.421, 0, s * 1.381, 1.591, 0.023, 0.045, blue, 6)
      k.rod(s * 1.169, 1.577, 0.023, s * 1.384, 1.591, 0.023, 0.068, gold, 7)
      k.cyl(s * 0.839, 0.298, 0, 0.144, 0.131, 0.117, rubber, 8)
      k.rod(0, 0.23, 0, s * 0.839, 0.234, 0, 0.052, steel, 7)
    }
  })
  for (const [p, n] of [
    [rocker, 2],
    [spring, 1],
  ] as const)
    stand(k, p, yaw, () => {
      k.cyl(0, 0.134, 0, 0.055, 0.06, 0.318, steel, 6)
      for (let i = 0; i < 4; i++) k.cyl(0, 0.051 + i * 0.072, 0, 0.131, 0.121, 0.049, rubber, 7)
      k.box(0, 0.314, 0, n === 2 ? 1.811 : 0.713, 0.093, 0.371, steel)
      for (let j = 0; j < n; j++) {
        const x = n === 2 ? j * 1.448 - 0.724 : 0
        k.cyl(x, 0.446, 0, 0.216, 0.289, 0.197, 'enamel:#b43e2c', 8)
        k.rod(x - 0.12, 0.502, -0.046, x - 0.187, 0.711, 0.03, 0.027, blue, 6)
        k.rod(x - 0.186, 0.702, -0.143, x - 0.186, 0.702, 0.166, 0.026, blue, 6)
      }
    })
}

export default {
  *paint(k) {
    forecourt(k)
    yield
    tiles(k)
    yield
    yield* boundary(k)
    stand(k, climbing, yaw, () => tower(k, true))
    yield
    stand(k, rope, yaw, () => tower(k, false))
    yield
    smallPlay(k)
  },
} satisfies Place
