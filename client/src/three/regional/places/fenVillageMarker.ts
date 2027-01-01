import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pitched, sheet, stack } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { cabinet, first, firstYaw, sign, signYaw, three, threeYaw, yard } from './plans/fenVillageMarker'

// n13812536211 stands on the grass between the path and High Street.
// The 2022 views show the new coping and the western carving. The
// opposite side has a boat and dark timber building in the 2008 and
// 2021 photographs. These are simplified reliefs at the scale of a sign.
// https://www.geograph.org.uk/photo/7346694
// https://www.geograph.org.uk/photo/673598
// https://villagesignscambridge.blogspot.com/2021/02/
const iron = 'metal:#41352b'
const timber = 'weatheredOak:#4d372c'
const stone = '#e5d5b6'
const grey = '#a79678'
const lead = '#4d5152'
const glass = '#364153'

function relief(k: Kit, z: number, tint: string, points: Vec2[]) {
  sheet(
    k,
    points.map(([x, y]) => [x, y, z]),
    tint
  )
}
function stroke(k: Kit, z: number, tint: string, r: number, p: Vec2[]) {
  for (let i = 1; i < p.length; i++) {
    const [x, y] = p[i - 1],
      [u, v] = p[i]
    k.rod(x, y, z, u, v, z, r, tint, 4)
  }
}

// An arched opening with one or more narrow lights.
function arch(k: Kit, x: number, y: number, w: number, h: number, n = 1) {
  const spring = y + h - w * 0.57
  relief(k, 0.039, glass, [
    [x - w / 2, y],
    [x + w / 2, y],
    [x + w / 2, spring],
    [x, y + h],
    [x - w / 2, spring],
  ])
  stroke(k, 0.043, grey, 0.003, [
    [x - w / 2, y],
    [x - w / 2, spring],
    [x, y + h],
    [x + w / 2, spring],
    [x + w / 2, y],
  ])
  for (let i = 1; i < n; i++) {
    const u = x + (i / n - 0.5) * w
    k.box(u, (y + spring) * 0.5, 0.042, 0.0043, spring - y, 0.006, '#b39f76')
  }
  if (n > 1)
    for (const s of [-1, 1])
      stroke(k, 0.043, '#b39f76', 0.002, [
        [x + s * w * 0.34, spring - 0.014],
        [x - s * w * 0.13, spring + 0.015],
      ])
}

function church(k: Kit) {
  relief(k, 0.032, stone, [
    [-0.392, 2.632],
    [-0.164, 2.663],
    [0.025, 2.659],
    [0.406, 2.709],
    [0.409, 2.769],
    [-0.409, 2.765],
  ])
  // The buttresses and high windows of St Mary's recede towards the tower.
  relief(k, 0.034, lead, [
    [-0.366, 2.827],
    [-0.108, 2.899],
    [-0.072, 2.961],
    [-0.314, 2.888],
  ])
  relief(k, 0.035, lead, [
    [-0.128, 2.863],
    [0.174, 2.944],
    [0.252, 3.149],
    [-0.089, 2.958],
  ])
  for (let j = 0; j < 8; j++) {
    const x = -0.067 + j * 0.041
    stroke(k, 0.037, j % 2 ? '#676563' : '#393c41', 0.003, [
      [x, 2.958 + j * 0.023],
      [x - 0.034 - j * 0.005, 2.875 + j * 0.011],
    ])
  }
  stroke(k, 0.043, grey, 0.005, [
    [-0.408, 2.79],
    [-0.118, 2.854],
    [0.177, 2.935],
    [0.258, 3.14],
    [0.383, 2.9],
  ])
  relief(k, 0.034, '#cdbd9d', [
    [-0.36, 2.87],
    [-0.313, 2.881],
    [-0.313, 3.005],
    [-0.357, 2.96],
  ])
  k.box(-0.244, 2.991, 0.033, 0.138, 0.012, 0.011, grey)
  arch(k, -0.261, 2.916, 0.032, 0.056)
  arch(k, 0.267, 2.779, 0.118, 0.267, 4)
}
function plough(k: Kit) {
  const wood = '#623f2d'
  stroke(k, 0.049, wood, 0.009, [
    [-0.264, 2.546],
    [-0.113, 2.582],
    [-0.044, 2.59],
    [0.017, 2.571],
    [0.099, 2.591],
    [0.193, 2.669],
    [0.253, 2.714],
    [0.314, 2.727],
  ])
  stroke(k, 0.052, '#4e3128', 0.006, [
    [0.105, 2.585],
    [0.241, 2.687],
    [0.292, 2.709],
    [0.349, 2.71],
  ])
  stroke(k, 0.052, wood, 0.006, [
    [-0.051, 2.63],
    [-0.076, 2.481],
    [0.013, 2.555],
  ])
  relief(k, 0.054, '#a4a6a2', [
    [-0.088, 2.477],
    [0.059, 2.51],
    [0.133, 2.539],
    [0.149, 2.567],
    [0.126, 2.581],
    [0.013, 2.548],
  ])
  const wheel: Vec2[] = []
  for (let i = 0; i <= 12; i++) {
    const a = (Math.PI * i) / 6
    const tip: Vec2 = [-0.191 + 0.046 * Math.cos(a), 2.494 + 0.052 * Math.sin(a)]
    wheel.push(tip)
    if (i % 2 === 1) stroke(k, 0.052, '#997b57', 0.003, [[-0.191, 2.494], tip])
  }
  stroke(k, 0.054, iron, 0.004, wheel)
  k.box(0.204, 2.513, 0.045, 0.099, 0.084, 0.031, '#573929')
  for (let i = 0; i < 6; i++) {
    const y = 2.475 + 0.015 * i
    k.box(0.204, y, 0.061, 0.098 + i * 0.002, 0.008, 0.006, '#684631')
    for (let j = 0; j < 4; j++) panel(k, 0.16 + 0.025 * j + (i % 2) * 0.012, y, 0.066, 0.006, 0.013, '#956949')
  }
}
function westFace(k: Kit) {
  for (const [x, h, w, y, n] of [
    [-0.332, 0.086, 0.012, 2.701, 1],
    [-0.298, 0.087, 0.011, 2.704, 1],
    [-0.199, 0.119, 0.049, 2.692, 2],
    [-0.133, 0.107, 0.022, 2.715, 1],
    [-0.031, 0.12, 0.03, 2.742, 1],
    [0.076, 0.129, 0.044, 2.752, 2],
  ])
    arch(k, x, y, w, h, n)
  for (const [x, y, h] of [
    [-0.267, 2.647, 0.154],
    [-0.096, 2.665, 0.197],
    [0.016, 2.664, 0.224],
    [0.168, 2.684, 0.251],
  ]) {
    k.box(x, y + h / 2, 0.037, 0.023, h, 0.017, '#d2bd9c')
    k.box(x + 0.012, y + h / 2, 0.041, 0.004, h, 0.008, grey)
    for (let v = h - 0.018; v > h / 3; v -= 0.034) panel(k, x, y + v, 0.047, 0.023, 0.003, '#85674c')
  }
  stroke(k, 0.039, grey, 0.005, [
    [-0.4, 2.629],
    [-0.14, 2.665],
    [0.005, 2.657],
    [0.384, 2.714],
  ])
  plough(k)
}
function riverFace(k: Kit) {
  relief(k, 0.035, '#4a6344', [
    [-0.386, 2.611],
    [-0.351, 2.554],
    [0.356, 2.55],
    [0.38, 2.592],
    [0.332, 2.676],
    [-0.341, 2.692],
  ])
  relief(k, 0.046, '#514d45', [
    [-0.058, 2.619],
    [0.265, 2.605],
    [0.252, 2.815],
    [0.042, 2.974],
    [-0.085, 2.859],
  ])
  relief(k, 0.049, '#393f42', [
    [-0.094, 2.85],
    [0.038, 2.989],
    [0.269, 2.82],
    [0.263, 2.765],
    [0.05, 2.923],
  ])
  for (let i = 0; i < 6; i++) k.box(0.101, 2.646 + i * 0.029, 0.049, 0.296, 0.007, 0.006, '#635e54')
  k.box(0.039, 2.811, 0.053, 0.054, 0.062, 0.008, '#292b2d')
  // A boat foreshortened towards the near bank.
  relief(k, 0.054, '#44362f', [
    [-0.104, 2.448],
    [0.061, 2.427],
    [0.254, 2.496],
    [0.121, 2.512],
    [-0.081, 2.477],
  ])
  for (let i = 0; i < 8; i++) {
    const x = i * 0.029 - 0.049,
      y = 2.469 + 0.0066 * i
    const d = i % 2 ? -0.092 : 0.107
    k.rod(x, y, 0.059, x - 0.014, y + 0.033, 0.059, 0.012, i % 2 ? '#a24c38' : '#7f4138', 5)
    k.ball(x - 0.011, y + 0.042, 0.061, 0.009, 0.011, 0.01, '#583d31')
    k.rod(x, y + 0.019, 0.068, x + d, y - 0.043, 0.068, 0.004, '#4d4031', 4)
  }
}

function carving(k: Kit) {
  const crest: Vec2[] = [
    [-0.417, 2.747],
    [-0.41, 2.802],
    [-0.37, 2.828],
    [-0.356, 2.964],
    [-0.31, 3.004],
    [-0.177, 3.004],
    [-0.177, 2.922],
    [-0.081, 2.958],
    [0.191, 3.075],
    [0.257, 3.165],
    [0.32, 3.05],
    [0.39, 2.917],
    [0.41, 2.832],
    [0.417, 2.747],
  ]
  // A common cut edge runs around the church and the curved field below it.
  for (let i = 0; i < crest.length - 1; i++) {
    const [x, y] = crest[i],
      [u, v] = crest[i + 1]
    sheet(
      k,
      [
        [x, y, -0.03],
        [u, v, -0.03],
        [u, v, 0.03],
        [x, y, 0.03],
      ],
      timber
    )
    sheet(
      k,
      [
        [-0.237, 2.747, 0.03],
        [u, v, 0.03],
        [x, y, 0.03],
      ],
      stone
    )
    sheet(
      k,
      [
        [-0.237, 2.747, -0.03],
        [x, y, -0.03],
        [u, v, -0.03],
      ],
      stone
    )
  }
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 20,
      b = ((i + 1) * Math.PI) / 20
    const x = 0.417 * Math.cos(a),
      y = 2.747 - 0.409 * Math.sin(a)
    const u = 0.417 * Math.cos(b),
      v = 2.747 - 0.409 * Math.sin(b)
    sheet(
      k,
      [
        [x, y, -0.03],
        [u, v, -0.03],
        [u, v, 0.03],
        [x, y, 0.03],
      ],
      timber
    )
    k.tri([0, 2.747, 0.03], [u, v, 0.03], [x, y, 0.03], '#677445')
    k.tri([0, 2.747, -0.03], [x, y, -0.03], [u, v, -0.03], '#728d9b')
  }
  church(k)
  westFace(k)
  // Turn the church round and add the river to the side seen from the road.
  k.at(0, 0, 0, Math.PI, () => {
    relief(k, 0.032, stone, [
      [-0.371, 2.59],
      [0.364, 2.581],
      [0.411, 2.749],
      [-0.408, 2.751],
    ])
    arch(k, -0.27, 2.739, 0.112, 0.292, 4)
    arch(k, 0.267, 2.909, 0.031, 0.054)
    relief(k, 0.036, lead, [
      [-0.251, 3.143],
      [0.097, 2.955],
      [0.126, 2.855],
      [-0.169, 2.941],
    ])
    riverFace(k)
  })
}

function nameboard(k: Kit) {
  k.rod(-0.429, 2.12, 0, 0.429, 2.12, 0, 0.078, '#4d372c', 14)
  k.box(0, 2.12, 0, 0.78, 0.137, 0.18, '#705344')
  for (const s of [-1, 1]) {
    k.rod(s * 0.43, 2.12, 0, s * 0.462, 2.12, 0, 0.071, 'weatheredOak:#38291f', 14)
    // Wrought iron curls between the two carvings.
    const curl: Vec2[] = [
      [0.074, 2.281],
      [0.219, 2.38],
      [0.255, 2.392],
      [0.283, 2.386],
      [0.298, 2.358],
      [0.295, 2.327],
      [0.273, 2.308],
      [0.242, 2.311],
      [0.223, 2.334],
      [0.238, 2.353],
      [0.257, 2.349],
      [0.261, 2.333],
    ]
    stroke(
      k,
      0.009,
      iron,
      0.0046,
      curl.map(([x, y]) => [x * s, y])
    )
    stroke(k, 0.009, iron, 0.0046, [
      [s * 0.069, 2.208],
      [s * 0.133, 2.197],
      [s * 0.167, 2.217],
      [s * 0.17, 2.249],
      [s * 0.141, 2.26],
      [s * 0.12, 2.239],
      [s * 0.134, 2.222],
      [s * 0.149, 2.233],
    ])
    k.sign(0, 2.12, 0.094 * s, 0.736, 0.125, 'Fen Ditton', 'transparent', '#170f0e', s > 0 ? 0 : Math.PI, {
      font: '"Old English Text MT", Georgia, serif',
      weight: 600,
      border: false,
      height: 0.86,
      tracking: 0.038,
      pixelsPerMetre: 625,
    })
  }
}

function marker(k: Kit) {
  k.box(0, 0.183, 0, 0.904, 0.688, 0.539, 'mixedStock:#b27b65:#d8bba0:0.365')
  k.box(0, 0.064, 0, 0.908, 0.146, 0.542, 'mixedStock:#988369:#ccbda3:0.21')
  k.box(0, 0.522, 0, 0.968, 0.028, 0.573, 'stone:#6b6359')
  for (let j = 0; j < 3; j++)
    for (const i of [-1, 1]) {
      k.box((j - 1) * 0.323, 0.549, i * 0.146, 0.318, 0.048, 0.288, 'stone:#b8ab95')
    }
  k.box(0, 0.581, 0, 0.407, 0.018, 0.296, iron)
  for (const x of [-0.162, 0.162])
    for (const z of [-0.114, 0.114]) k.cyl(x, 0.595, z, 0.014, 0.014, 0.018, iron, 6)
  // Keep the vertical oak grain in metres, including the short length
  // exposed above the nameboard.
  k.box(0, 1.497, 0, 0.152, 1.826, 0.152, '#493627')
  for (let j = 0; j < 4; j++)
    k.at(0, 0, 0, (j * Math.PI) / 2, () => panel(k, 0, 1.497, 0.079, 0.158, 1.826, timber))
  carving(k)
  nameboard(k)
}

const slate = 'slate:#646563'
const white = 'render:#f4f0df'
const bone = '#f2efe3'
const gault = 'stock:#d2bd93'
const greyLead = 'metal:#413e3a'
const angle = Math.PI / 2

function endHouse(k: Kit) {
  // The broad rendered end above the cabinet is plain, right up to the
  // gault chimney. Altered ground and upper lights face Horningsea Road.
  k.box(2.729, 2.183, -6.491, 5.458, 5.13, 12.982, white)
  k.at(2.729, 0, -4.498, 0, () =>
    pitched(k, {
      w: 2.729,
      d: 4.498,
      eaves: 4.748,
      ridge: 7.814,
      wall: white,
      finish: slate,
      over: 0.142,
      verge: 0.059,
      trim: '#736f61',
    })
  )
  stack(k, 0.289, -4.498, 7.116, 8.462, gault, 1)
  k.at(2.729, 0, -9.31, angle, () =>
    pitched(k, {
      w: 3.672,
      d: 2.729,
      eaves: 4.748,
      ridge: 6.94,
      wall: white,
      finish: slate,
      over: 0.109,
      verge: 0.076,
      trim: '#726c61',
    })
  )
  // The returns fall away at the back, before the end of the mapped plot.
  k.box(2.729, 1.072, -14.149, 5.458, 2.842, 2.334, white)
  k.box(2.729, 2.495, -14.149, 5.596, 0.163, 2.448, '#676457')
  for (const sill of [0.703, 3.23]) {
    k.box(2.106, sill + 0.627, 0.016, 1.273, 1.362, 0.084, '#756958')
    k.at(0, 0, 0.056, 0, () =>
      glazed(k, 2.106, sill, 1.17, 1.283, { frame: bone, lights: 2, transom: sill < 2 ? 0.745 : 0 })
    )
    k.box(2.106, sill + 1.355, 0.079, 1.402, 0.087, 0.16, 'stone:#c6bda6')
  }
  houseDoor(k, 4.042, 0.098, '#353a36', bone, false)
  k.box(4.042, 2.312, 0.088, 1.204, 0.101, 0.257, 'stone:#c3b89f')
  k.box(4.761, 1.619, 0.043, 0.104, 0.184, 0.102, '#4c4135')
  k.box(1.736, 0.143, 0.028, 3.491, 0.229, 0.085, 'stone:#c9bfa6')
  k.box(5.022, 0.143, 0.028, 0.879, 0.229, 0.085, 'stone:#c9bfa6')
  for (const u of [0.091, 5.361]) downpipe(k, u, 0.066, 4.603, greyLead)
  k.at(5.458, 0, 0, angle, () => {
    for (const u of [3.235, 7.911, 11.942]) glazed(k, u, 3.171, 1.126, 1.141, { frame: bone, lights: 2 })
    for (const u of [8.212, 11.822]) glazed(k, u, 0.876, 1.438, 1.172, { frame: bone, lights: 2 })
  })
  k.at(2.729, 0, -15.316, Math.PI, () => glazed(k, 0, 0.732, 2.314, 1.291, { frame: bone, lights: 3 }))
}

function gardenHouse(k: Kit) {
  const face = 'mixedStock:#d5b78a:#bfa27d:0.248'
  const oak = '#56453a'
  k.box(5.369, 2.359, -4.571, 10.738, 5.49, 9.142, face)
  k.at(5.369, 0, -4.571, 0, () =>
    pitched(k, {
      w: 5.369,
      d: 4.571,
      eaves: 5.104,
      ridge: 8.022,
      wall: face,
      finish: slate,
      over: 0.179,
      verge: 0.162,
      trim: oak,
    })
  )
  for (const x of [1.51, 5.003, 8.911]) {
    glazed(k, x, 3.212, x === 5.003 ? 0.712 : 1.451, 1.348, { frame: oak, lights: x === 5.003 ? 1 : 2 })
  }
  glazed(k, 1.426, 0.87, 1.878, 1.288, { frame: oak, lights: 3 })
  houseDoor(k, 4.021, 0.112, oak, '#c8b898')
  garageDoor(k, 8.112, 0.081, 2.813, '#503628', oak)
  for (const x of [0.157, 10.588]) downpipe(k, x, 0.128, 4.934, greyLead)
  k.at(5.369, 0, -9.142, Math.PI, () => {
    for (const x of [-3.131, 0.02, 3.17])
      for (const y of [0.918, 3.189]) glazed(k, x, y, 1.477, 1.287, { frame: oak, lights: 2 })
  })
}

function greenBox(k: Kit) {
  const casing = 'metal:#86978c'
  k.box(0, 0.421, 0, 1.12, 1.074, 0.444, casing)
  k.box(0, 0.934, 0, 1.145, 0.066, 0.467, 'metal:#747e72')
  k.box(0, 0.111, 0.009, 1.124, 0.178, 0.447, 'metal:#707769')
  for (const x of [-0.274, 0.274]) {
    k.box(x, 0.562, 0.222, 0.538, 0.692, 0.016, casing)
    k.box(x - Math.sign(x) * 0.215, 0.593, 0.237, 0.016, 0.062, 0.018, greyLead)
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    rigid(k, 7.767, () => k.at(sign[0], 0, sign[1], signYaw, () => marker(k)))
    yield
    rigid(k, 7.883, () => k.at(cabinet[0], 0, cabinet[1], firstYaw - angle, () => greenBox(k)))
  },
  homes: {
    w211733114: (k) => rigid(k, 7.951, () => k.at(first[0], 0, first[1], firstYaw, () => endHouse(k))),
    w211733125: (k) => rigid(k, 8.126, () => k.at(three[0], 0, three[1], threeYaw, () => gardenHouse(k))),
  },
} satisfies Place
