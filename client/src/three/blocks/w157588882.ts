import type { Kit } from '../kit'
import { buildingLevel } from '../foundations'
import { apron, ashlar, attic, cornice, lights, pediment } from './cathsCourts'
import { drain } from './garretWindows'
import { counter, lining, shelves } from './displayJoinery'
import { coatStand, knitTable, pendant } from './trinityOutfitters'
import type { BuildingDetail } from './types'

// One survey outline from the tailor's corner to the lodge. The street
// changes from white brick with carved hoods at 70 to two taller fronts
// in Gault, ending in Woodlark's red brick and Portland cross windows.
// https://historicengland.org.uk/listing/the-list/list-entry/1402090
// https://www.geograph.org.uk/photo/7532826
// https://commons.wikimedia.org/wiki/File:1402090_II_70_Trumpington_Street_Cambridge_20260523_0003.jpg
// https://www.geograph.org.uk/photo/3781047 (Woodlark, despite the caption)
const id = 'w157588882'
const milk = '#f6f0df',
  umber = 'paintedStock:#54473e',
  mint = '#b4ccbc',
  spruce = '#212824',
  gilt = 'metal:#d6ad69',
  whiteBrick = 'stock:#cebe9f',
  plate = 'plateGlass:#a1b7be',
  red = 'brick:#d69077'
const sides = [-1, 1]

function sash(k: Kit, x: number, y: number, w: number, h: number, frame = milk) {
  k.box(x, y, 0.066, w + 0.144, h + 0.164, 0.127, frame)
  k.box(x, y, 0.136, w, h, 0.038, 'glass:#71808a')
  k.box(x, y, 0.171, w, 0.071, 0.062, frame)
  k.box(x, y, 0.165, 0.034, h, 0.045, frame)
  k.box(x, y - h / 2 - 0.087, 0.118, w + 0.256, 0.117, 0.229, frame)
}

// Slender shop glazing bars with a round head, below the fascia.
function arcade(k: Kit, x: number, y: number, r: number, trim: string) {
  let a = x - r,
    b = y
  for (let i = 1; i <= 7; i++) {
    const angle = (Math.PI * i) / 7
    const c = x - r * Math.cos(angle),
      d = y + r * Math.sin(angle)
    k.box(
      (a + c) / 2,
      (b + d) / 2,
      0.226,
      Math.hypot(c - a, d - b) + 0.009,
      0.047,
      0.037,
      trim,
      0,
      0,
      Math.atan2(d - b, c - a)
    )
    a = c
    b = d
  }
}

// Robes stand on brass poles, while the gift displays use shorter jersey forms.
function garment(k: Kit, x: number, y: number, colour: string, suit = false) {
  const top = y + (suit ? 0.962 : 0.605)
  if (suit) k.cyl(x, y - 0.255, 0.115, 0.023, 0.028, 0.71, gilt, 6)
  k.box(x, (top + y) / 2, 0.109, 0.421, top - y, 0.086, colour)
  k.cyl(x, top + 0.039, 0.116, 0.079, 0.071, 0.102, '#d4b996', 7)
  for (const s of sides) {
    k.box(x + s * 0.244, top - 0.273, 0.104, 0.123, suit ? 0.697 : 0.389, 0.091, colour, 0, 0, s * 0.16)
    if (suit) k.tri([x + s * 0.139, top, 0.166], [x, top - 0.422, 0.166], [x, top, 0.166], milk)
  }
  if (suit) k.tri([x - 0.029, top, 0.176], [x + 0.029, top, 0.176], [x, top - 0.331, 0.176], '#74413c')
  else {
    k.box(x, top - 0.217, 0.159, 0.25, 0.049, 0.012, milk)
    k.box(x, top - 0.298, 0.159, 0.123, 0.037, 0.012, milk)
  }
}

function tailor(k: Kit, w: number) {
  // The arched carriage entrance is immediately north of the separately
  // mapped two-oriel corner. The six lights continue its dark timber band.
  const width = w - 2.933
  const green = '#182320'
  k.at(-width / 2, 0, 0, 0, () => {
    k.box(0, 1.958, 0.052, 2.933, 4.008, 0.141, ashlar)
    k.box(0, 1.207, 0.137, 2.277, 2.549, 0.087, spruce)
    k.cyl(0, 2.428, 0.149, 1.14, 1.14, 0.058, spruce, 24, Math.PI / 2)
    for (const s of sides) {
      for (const y of [0.572, 1.647]) k.box(s * 0.546, y, 0.184, 0.864, 0.881, 0.053, green)
      k.box(s * 0.089, 1.053, 0.211, 0.062, 0.312, 0.059, gilt)
      for (const y of [0.522, 1.041, 1.562, 2.081])
        k.box(s * 1.299, y, 0.122, 0.299, 0.027, 0.051, 'stone:#a79a7c')
    }
    for (let i = -4; i <= 4; i++) {
      const a = (i * Math.PI) / 9
      k.box(
        1.261 * Math.sin(a),
        2.43 + 1.261 * Math.cos(a),
        0.133,
        0.432,
        i === 0 ? 0.396 : 0.281,
        0.177,
        ashlar,
        0,
        0,
        -a
      )
    }
  })
  k.at(1.4665, 0, 0, 0, () => {
    const cloth = ['#433b37', '#303039', '#3b4244', '#665647']
    // Hold the stock clear of the carriage gates and the college return.
    k.at(0, 0.22, 0.036, 0, () => lining(k, width - 0.153, 3.057, 4.824, '#e1cba7', 'weatheredOak:#865c3c'))
    for (const side of sides) {
      coatStand(k, side * 2.186, -4.297, 0, cloth)
      pendant(k, side * 1.812, -1.489, 3.277, green)
      k.box(side * (width / 2 - 0.083), 1.91, 0.03, 0.175, 2.593, 0.117, spruce)
    }
    knitTable(k, 0, -2.622, 0.21, cloth)
    k.box(0, 0.26, 0.024, width, 0.637, 0.089, spruce)
    k.box(0, 0.606, -0.245, width, 0.086, 0.59, '#946940')
    k.box(0, 3.203, 0.046, width, 0.093, 0.143, spruce)
    k.at(0, 0, -0.367, 0, () => {
      for (let i = 0; i < 4; i++) garment(k, (i - 1.5) * 1.523, 1.253, cloth[i], true)
    })
    k.box(0, 1.917, 0.196, width - 0.362, 2.52, 0.014, plate)
    const pitch = (width - 0.391) / 6
    for (let i = -3; i <= 3; i++) {
      k.box(i * pitch, 1.85, 0.209, Math.abs(i) === 3 ? 0.195 : 0.041, 2.718, 0.071, spruce)
      if (i === 3) continue
      const x = (i + 0.5) * pitch
      arcade(k, x, 2.621, pitch / 2, gilt)
      k.box(x, 0.28, 0.084, pitch - 0.084, 0.431, 0.082, green)
    }
    k.box(0, 0.609, 0.153, width, 0.111, 0.175, spruce)
    k.box(0, 3.479, 0.143, width, 0.552, 0.137, spruce)
    k.sign(0, 3.477, 0.222, width * 0.774, 0.353, 'EDE & RAVENSCROFT', '#171d1c', '#d5ac66', 0, {
      font: 'Georgia,serif',
      border: false,
      weight: 600,
      tracking: 0.017,
    })
    k.box(0, 3.836, 0.11, width, 0.172, 0.473, spruce)
  })
  // Pediments below a row of square-headed sashes and dentils.
  for (const y of [4.081, 7.288, 9.942]) k.box(0, y, 0.064, w, 0.204, 0.174, ashlar)
  cornice(k, w, 10.589, ashlar, true)
  for (const i of [-1, 0, 1]) {
    const x = (i * w) / 3
    k.at(x, 0, 0.047, 0, () => {
      sash(k, 0, 5.526, 1.268, 2.086)
      sash(k, 0, 8.668, 1.246, 1.493)
      for (const s of sides) {
        k.box(s * 0.819, 5.521, 0.094, 0.223, 2.259, 0.158, ashlar)
        for (const y of [4.857, 5.615, 6.295]) k.box(s * 0.965, y, 0.109, 0.153, 0.172, 0.155, ashlar)
      }
      k.box(0, 6.708, 0.149, 1.878, 0.212, 0.21, ashlar)
      pediment(k, 6.895, 0.224, 2.151, false, ashlar, 0.338)
    })
    attic(k, x, 10.727, 'flat')
  }
  apron(k, w, 10.654, 2.286)
}

function shopDoor(k: Kit, x: number, top: number) {
  for (const s of sides) k.box(x + 0.495 * s, top / 2, 0.133, 0.114, top, 0.115, mint)
  k.box(x, 0.229, 0.133, 0.88, 0.458, 0.115, mint)
  k.box(x, (top + 2.812) / 2, 0.133, 0.88, top - 2.812, 0.115, mint)
  k.box(x, 1.425, 0.188, 0.88, 1.935, 0.012, plate)
  k.box(x, 0.261, 0.193, 0.827, 0.156, 0.049, milk)
  k.box(x, 2.446, 0.133, 0.88, 0.111, 0.115, mint)
  k.box(x, 2.443, 0.198, 0.982, 0.073, 0.057, milk)
  k.box(x, 2.657, 0.18, 0.886, 0.312, 0.012, plate)
  k.box(x + 0.389, 1.111, 0.224, 0.044, 0.292, 0.049, gilt)
  k.box(x, 0.058, 0.115, 1.226, 0.116, 0.246, 'stone:#9e927c')
}

function souvenirs(k: Kit, w: number, arched: boolean) {
  const colours = ['#4e5c78', '#b29562', '#f0e7d8', '#426a5b', '#8e3e36']
  lining(k, w - 0.269, 3.127, 5.627, arched ? '#d5c49f' : '#bdc8bc', 'weatheredOak:#947456')
  for (const s of sides) {
    k.at(2.116 * s, 0, -5.386, 0, () => shelves(k, 2.289, spruce, colours, 5))
    k.at(3.127 * s, -0.22, -2.391, (-s * Math.PI) / 2, () => coatStand(k, 0, 0, 0, colours))
  }
  if (arched) {
    k.at(-1.437, -0.22, -1.971, 0.118, () => knitTable(k, 0, 0, 0, colours))
    k.at(1.742, 0, -3.426, 0, () => counter(k, 2.128, spruce, '#bc996a'))
  } else {
    k.at(0.661, 0, -3.168, 0, () => counter(k, 2.553, '#60392a', '#cea076'))
    // Freestanding four-sided rack of landscape-format postcards.
    k.cyl(-1.331, 0.044, -1.573, 0.258, 0.27, 0.088, spruce, 8)
    k.cyl(-1.331, 0.913, -1.573, 0.037, 0.037, 1.756, gilt, 6)
    k.at(-1.331, 0, -1.573, 0.31, () => {
      for (let i = 0; i < 4; i++)
        k.at(0, 0, 0, (i * Math.PI) / 2, () => {
          k.box(0, 1.285, 0.182, 0.356, 1.054, 0.021, spruce)
          for (let j = 0; j < 6; j++) {
            const y = 0.863 + j * 0.17
            k.box(0, y, 0.204, 0.316, 0.153, 0.017, milk)
            k.box(0, y, 0.218, 0.29, 0.134, 0.014, ['#b7c9cd', '#d99662', '#a5b4a2'][(i + j) % 3])
            k.box(0, y - 0.041, 0.226, 0.29, 0.048, 0.008, '#5b7b80')
          }
        })
    })
  }
}

function gifts(k: Kit, w: number, arched: boolean) {
  const head = arched ? 3.354 : 3.039
  // The blue fascias of July 2023 had been repainted by May 2026.
  k.at(0, 0.116, 0.029, 0, () => souvenirs(k, w, arched))
  k.box(0, head + 0.232, 0.079, w, 0.494, 0.139, mint)
  k.box(0, head + 0.549, 0.121, w, 0.148, 0.296, arched ? mint : umber)
  k.sign(
    arched ? -2.526 : -1.209,
    head + 0.235,
    0.162,
    arched ? 1.195 : 4.338,
    arched ? 0.2 : 0.332,
    arched ? '68–69' : 'SAMUEL SMILEY',
    '#b4ccbc',
    '#21332e',
    0,
    { font: 'Georgia,serif', border: false, weight: 600 }
  )
  if (!arched)
    k.sign(2.376, head + 0.171, 0.162, 1.93, 0.133, 'CAMBRIDGE GIFTS', '#b4ccbc', '#21332e', 0, {
      border: false,
    })
  const door = arched ? 0.481 : 2.801
  shopDoor(k, door, head)
  const spans = arched
    ? [
        [-2.836, 0.886],
        [-1.203, 2.063],
        [2.257, 2.053],
      ]
    : [
        [-2.83, 0.897],
        [0.177, 3.279],
      ]
  // Maintain the painted piers between door and lights. Each pair of
  // displays has its own sill and blind but a shared room behind it.
  let edge = -w / 2
  const gaps = [...spans, [door, 1.103]].sort(([a], [b]) => a - b)
  for (const [x, width] of [...gaps, [w / 2, 0]]) {
    const end = x - width / 2
    if (end > edge) {
      k.box((edge + end) / 2, head / 2, 0.031, end - edge, head + 0.113, 0.087, arched ? mint : umber)
      k.box((edge + end) / 2, 0.229, 0.059, end - edge, 0.546, 0.104, spruce)
    }
    edge = x + width / 2
  }
  for (const [x, width] of spans) {
    const sill = 0.489
    k.box(x, 0.229, 0.059, width, 0.546, 0.104, spruce)
    k.box(x, 0.493, -0.197, width, 0.106, 0.504, '#836144')
    k.box(x, head - 0.437, 0.102, width - 0.04, 0.827, 0.034, arched ? '#c4c1ab' : '#8f9086')
    k.box(x, head - 0.879, 0.201, width, 0.066, 0.055, milk)
    k.box(x, sill, 0.148, width + 0.12, 0.108, 0.198, mint)
    if (width > 1) {
      // The vertical glazing bars divide the bays into two lights. Centre
      // the forms in those lights and set folded stock on the shared sill.
      const jerseys = !arched ? ['#3a5164', '#437870'] : x < 0 ? ['#774141', '#637474'] : ['#26354d', '#853746']
      for (const i of sides) {
        const u = x + i * width * 0.25
        const z = -0.181
        k.box(u, 0.613, z, 0.374, 0.135, 0.26, '#594536')
        k.at(0, 0, z - 0.113, 0, () => garment(k, u, 0.679, jerseys[i < 0 ? 0 : 1]))
        const v = u - i * (arched ? 0.343 : 0.46)
        for (let j = 0; j < (i < 0 ? 3 : 2); j++)
          k.box(
            v,
            0.579 + j * 0.066,
            -0.124,
            0.288,
            0.066,
            0.329,
            ['#ba9968', '#b4c9bd', '#c38b81'][j],
            0,
            i * 0.067 * j
          )
      }
    } else {
      for (const s of sides) k.box(x + s * 0.397, 0.982, -0.152, 0.027, 0.912, 0.311, milk)
      for (let i = 0; i < 3; i++) {
        const y = 0.576 + i * 0.342
        k.box(x, y, -0.133, 0.811, 0.048, 0.379, milk)
        for (let j = -1; j <= 1; j++) {
          const u = x + 0.231 * j,
            tint = [milk, '#507375', '#b98968'][(i + j + 1) % 3]
          k.cyl(u, y + 0.121, -0.101, 0.082, 0.064, 0.19, tint, 8)
          k.box(u + 0.082, y + 0.134, -0.101, 0.072, 0.08, 0.031, tint)
          k.box(u, y + 0.126, -0.026, 0.091, 0.046, 0.016, j === 0 ? '#e8b656' : spruce)
        }
      }
    }
    k.box(x, (head + sill) / 2, 0.206, width, head - sill, 0.012, plate)
    if (arched) {
      const n = width > 1 ? 2 : 1
      for (let i = 0; i < n; i++)
        arcade(k, x + width * ((i + 0.5) / n - 0.5), head - 0.593, width / (2 * n), milk)
      if (n === 2) k.box(x, (head + sill - 0.539) / 2, 0.222, 0.046, head - sill - 0.539, 0.047, milk)
    } else if (width > 1) k.box(x, 1.738, 0.22, 0.043, 2.465, 0.042, milk)
  }
  if (arched) {
    for (const x of [-2.304, -0.069, 1.126]) {
      k.cyl(x, 1.808, 0.145, 0.079, 0.101, 2.909, mint, 8)
      // Flared capitals of the 1852 Egyptian half-columns (NHLE 1125484).
      k.cyl(x, 3.172, 0.14, 0.168, 0.083, 0.213, mint, 8)
      for (const y of [0.362, 3.291]) k.box(x, y, 0.128, 0.278, 0.137, 0.215, mint)
    }
    arcade(k, door, 2.729, 0.55, milk)
  }
}

function gault(k: Kit, w: number, arched: boolean) {
  const wall = arched ? 'stock:#cabc98' : 'stock:#d9c297'
  // Build up to the parapets which cut the line of the lower roof.
  k.box(0, 8.43, -0.241, w, 10.117, 0.556, wall)
  k.box(0, 13.507, 0.105, w, 0.109, 0.246, 'stone:#b4a586')
  if (arched) {
    k.box(0, 10.488, 0.128, w, 0.107, 0.196, milk)
    k.box(0, 12.883, 0.096, w, 0.111, 0.149, 'stock:#b6a483')
  }
  for (let i = -1; i <= 1; i++) {
    const x = i * (arched ? 2.008 : 2.249)
    for (const [y, h] of [
      [5.587, 2.026],
      [8.694, 1.737],
      [11.67, 1.368],
    ]) {
      sash(k, x, y, 1.081, h)
      k.box(x, y + h / 2 + 0.171, 0.061, 1.366, 0.191, 0.154, arched ? 'stock:#a48e71' : 'stone:#c4aa7f')
    }
  }
}

function woodlark(k: Kit, w: number, n: number) {
  k.box(0, 5.41, 0.006, w, 10.907, 0.065, red)
  k.box(0, 1.091, 0.066, w, 0.125, 0.162, ashlar)
  cornice(k, w, 10.86, ashlar, true)
  apron(k, w, 10.826, 1.973)
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    lights(k, x, 3.282, 1.447, 2.407, 2, ashlar)
    lights(k, x, 7.682, 1.412, 2.303, 2, ashlar, false)
    for (const s of sides) k.box(x + s * 0.366, 0.571, 0.112, 0.509, 0.686, 0.073, 'leaded:#575343')
    attic(k, x, 10.861, 'flat')
  }
}

function collegeSide(k: Kit, w: number, stair: boolean) {
  if (!stair) k.box(0, 5.413, 0.007, w, 10.913, 0.061, red)
  cornice(k, w, 10.842, ashlar)
  const n = stair ? 5 : w > 4 ? 2 : 1
  for (let i = 0; i < n; i++) {
    const u = w * ((i + 0.5) / n - 0.5)
    // The college plan places H and G on the west wall facing Johns’.
    if (stair && (i === 1 || i === 3)) {
      k.box(u, 1.543, 0.06, 1.675, 3.142, 0.138, ashlar)
      k.box(u, 1.466, 0.139, 1.363, 2.966, 0.071, '#51372c')
      k.box(u, 1.778, 0.183, 1.055, 1.847, 0.051, 'leaded:#5b6165')
      k.box(u + 0.477, 1.13, 0.211, 0.103, 0.198, 0.051, gilt)
    } else lights(k, u, 1.957, 1.292, 1.947, 2, ashlar)
    lights(k, u, 5.741, 1.292, 1.947, 2, ashlar)
    lights(k, u, 8.923, 1.292, 1.476, 2, ashlar)
  }
}

export default {
  id,
  name: 'Woodlark and the Trumpington Street shop row',
  view: [23.887, 157.032, 7.54, 152.31, 6.359],
  wall: whiteBrick,
  roof: 'slate:#936b59',
  shopOpenings: [
    { from: [9.84, 165.57], to: [5.18, 138.59], head: 3.35, span: [2.933 / 27.379, 24.625 / 27.379] },
  ],
  facade(k, { w, x, z, yaw }) {
    if (w > 25) {
      // Measure north from the party wall with 71–72. The first gift
      // shop doorway lands on the mapped approach at (7.03, 149.31).
      const suit = 10.039,
        south = 7.341,
        north = 7.245
      const last = w - suit - south - north
      k.at((suit - w) / 2, 0, 0, 0, () => tailor(k, suit))
      for (const arched of [false, true]) {
        const size = arched ? north : south
        const u = -w / 2 + suit + (arched ? south : 0) + size / 2
        k.at(u, 0, 0, 0, () => {
          gault(k, size, arched)
          const foot = k.scope === 'district' ? k.ground(0, 0.236) - buildingLevel(id) : 0
          k.at(0, foot, 0, 0, () => gifts(k, size, arched))
        })
      }
      drain(k, suit - w / 2, 10.677)
      k.at((w - last) / 2, 0, 0, 0, () => woodlark(k, last, 1))
    } else if (Math.sin(yaw) > 0.9) woodlark(k, w, 3)
    else if (Math.sin(yaw) < -0.9 && (z < 155 || x > 3)) {
      collegeSide(k, w, w > 10)
      if (w > 10) drain(k, -w / 2 + 0.221, 10.69)
    } else if (w > 3 && w < 4) collegeSide(k, w, false)
    return true
  },
} satisfies BuildingDetail
