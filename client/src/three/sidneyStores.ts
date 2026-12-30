import type { Kit } from './kit'
import { opening, panel } from './blocks/botolphMasonry'
import { counter, lining, shelves } from './blocks/displayJoinery'
import { dressForm } from './blocks/displayForms'
import { book, bookcase } from './blocks/pressDisplay'
import { BookPrints } from './blocks/pressPrints'

const white = '#f3f0e5',
  black = 'metal:#282624',
  gold = 'metal:#c7aa68',
  nickel = 'metal:#aaa499',
  glass = 'plateGlass:#b5cad0',
  wood = '#ae7950',
  lamp = 'light:#fff2c8'
const sides = [-1, 1]

// Little Cambridge. Geograph 7961608 and 7781282 show a raised window
// with two forms, shelves full of mugs and a separate stepped entrance.
function souvenirs(k: Kit) {
  const navy = '#283754',
    burgundy = '#862334',
    inks = [navy, '#466d78', white, burgundy, '#bb7847']
  // Two exposed stone risers above the sloping pavement. Keep the old
  // lower footing and bring the top landing up to the glazed leaves.
  const floor = 0.401
  k.at(1.339, floor, 0.116, 0, () => lining(k, 6.486, 2.594, 8.15, '#965f37', 'weatheredOak:#a57651'))
  for (let i = 0; i < 2; i++) {
    const y = floor - 0.122 * i,
      z = 0.213 + 0.241 * i
    k.box(3.233, y - 0.076, z - 0.123, 2.649, 0.152, 0.246, '#5e554d')
    k.box(3.233, y - 0.014, z - 0.114, 2.655, 0.028, 0.246, '#b6ada0')
    k.box(3.233, y - 0.043, z, 2.639, 0.023, 0.009, '#312823')
  }
  // The old step edges meet the rebated pair of glazed doors.
  k.box(3.233, 0.414, -0.388, 2.501, 0.026, 0.783, '#5d4334')
  for (const x of [-1.91, 1.91, 4.562]) k.box(x, 1.598, 0.151, 0.081, 2.821, 0.294, black)
  k.box(0, 0.235, 0.159, 3.83, 0.467, 0.333, '#846650')
  k.box(0, 0.465, 0.195, 3.911, 0.084, 0.31, black)
  panel(k, 0, 1.744, 0.316, 3.797, 2.49, glass)
  for (const s of sides) {
    k.box(0, 1.746 + s * 1.225, 0.301, 3.751, 0.029, 0.032, lamp)
    k.box(s * 1.871, 1.747, 0.3, 0.029, 2.476, 0.031, lamp)
    k.box(s * 1.879, 1.753, -0.167, 0.011, 2.482, 0.948, glass)
  }
  k.box(3.233, 2.872, -0.28, 2.642, 0.238, 0.93, black)
  panel(k, 3.233, 1.492, -0.656, 2.633, 2.55, glass)
  for (const s of sides) {
    for (const u of [0.018, 1.277]) k.box(3.233 + s * u, 1.49, -0.658, 0.049, 2.57, 0.065, black)
    k.box(3.233 + s * 0.134, 1.404, -0.587, 0.031, 0.531, 0.096, gold)
  }
  k.box(0, 0.354, -0.413, 3.722, 0.302, 1.354, '#664e3b')
  k.at(0, 0.508, -0.614, 0, () => {
    for (const s of sides) {
      const x = s * 1.454
      dressForm(k, x, 0, s < 0 ? white : navy, 'jacket')
      k.box(x + 0.045, 1.18, 0.372, 0.101, 0.539, 0.027, s < 0 ? '#b99a6d' : burgundy)
      for (let i = 0; i < 4; i++)
        panel(k, x + 0.045, 1.027 + i * 0.082, 0.388, 0.099, 0.019, s > 0 ? '#deb65d' : navy)
    }
  })
  // Open black shelving and differently glazed mugs with little loop handles.
  for (const u of [-1.048, 0, 1.048]) k.box(u, 1.135, -0.028, 0.029, 1.267, 0.31, black)
  for (let j = 0; j < 5; j++) {
    const y = 0.53 + 0.304 * j
    k.box(0, y, -0.024, 2.112, 0.031, 0.352, black)
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 0.251
      const ink = inks[(i + j * 3) % inks.length]
      k.cyl(x, y + 0.101, 0.042, 0.073, 0.065, 0.17, ink, 8)
      k.cyl(x, y + 0.187, 0.042, 0.064, 0.063, 0.005, '#45352e', 8)
      k.ball(x + 0.077, y + 0.11, 0.04, 0.037, 0.044, 0.014, ink)
      panel(k, x, y + 0.112, 0.117, 0.067, 0.055, ink === white ? navy : white)
    }
  }
  // Hanging college tops above the low shelves, with clear space to the till.
  k.box(0, 2.575, -2.041, 3.719, 0.034, 0.041, gold)
  for (const s of sides) k.box(s * 1.819, 1.385, -2.041, 0.042, 2.376, 0.051, black)
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 0.556
    const fabric = inks[(i + 2) % inks.length]
    k.box(x, 2.188, -2.041, 0.391, 0.584, 0.112, fabric)
    k.box(x, 2.513, -2.041, 0.034, 0.101, 0.031, gold)
    for (const s of sides) k.box(x + s * 0.213, 2.31, -2.041, 0.111, 0.318, 0.113, fabric, 0, 0, s * 0.32)
    panel(k, x + 0.07, 2.311, -1.982, 0.081, 0.096, fabric === white ? navy : white)
  }
  // Warm pendants and spotlights above the window rail and aisle.
  for (const x of [-1.73, -0.786, 0.623, 1.756, 3.409]) {
    k.box(x, 2.849, -0.883, 0.018, 0.282, 0.018, black)
    k.cyl(x, 2.71, -0.883, 0.056, 0.131, 0.144, gold, 8)
    k.cyl(x, 2.626, -0.883, 0.093, 0.069, 0.083, 'light:#ffd68e', 8)
  }
  for (const z of [-2.443, -4.537, -6.663]) k.box(3.232, 2.896, z, 1.476, 0.066, 0.29, 'light:#ffebad')
  // Packed rails on both cheeks. Short coloured straps hang from
  // hooks next to the postcard rack on the right.
  for (const side of sides) {
    const x = side > 0 ? 4.441 : -1.768
    k.at(x, floor, -1.698, (-side * Math.PI) / 2, () => {
      k.box(0, 1.26, -0.026, 2.387, 2.518, 0.103, '#663e29')
      for (let j = 0; j < 3; j++) {
        const y = 0.561 + j * 0.731
        k.box(0, y + 0.309, 0.096, 2.395, 0.041, 0.181, gold)
        for (let i = 0; i < 14; i++) {
          const u = (i - 6.5) * 0.162
          k.box(u, y, 0.121, 0.112, 0.573, 0.134, inks[(i * 3 + j) % 5])
          panel(k, u, y - 0.136, 0.193, 0.108, 0.066, i % 2 ? '#edbb67' : white)
        }
      }
    })
  }
  k.at(4.259, floor, -4.41, -Math.PI / 2, () => shelves(k, 2.687, wood, inks, 5))
  k.at(0.098, floor, -3.038, 0, () => shelves(k, 2.911, '#683b2a', inks, 4))
  k.at(2.885, floor, -6.237, 0, () => counter(k, 2.74, wood, white))
  for (const x of [-0.207, 2.648]) k.at(x, floor, -7.813, 0, () => shelves(k, 2.8, wood, inks))
  k.at(-1.665, floor, -4.576, Math.PI / 2, () => shelves(k, 3.275, wood, inks, 5))
  // Postcards on a freestanding rotating rack beside the steps.
  k.cyl(2.416, 1.38, -1.771, 0.024, 0.024, 1.96, black, 7)
  k.cyl(2.416, 0.439, -1.771, 0.281, 0.305, 0.076, black, 9)
  for (let i = 0; i < 4; i++)
    k.at(2.416, floor, -1.771, (i * Math.PI) / 2, () => {
      for (let j = 0; j < 6; j++) {
        k.box(0, 0.608 + j * 0.237, 0.217, 0.358, 0.211, 0.062, '#ece7d9')
        panel(k, 0, 0.644 + j * 0.237, 0.252, 0.327, 0.124, inks[(j + i) % inks.length])
      }
    })
}

function holiday(k: Kit, x: number, y: number, z: number, width: number, i: number) {
  const h = width * 1.477
  k.box(x, y, z, width, h, 0.019, lamp)
  panel(k, x, y + h * 0.099, z + 0.011, width * 0.921, h * 0.727, i % 2 ? '#7fcede' : '#89b8cd')
  k.cyl(
    x + width * 0.231,
    y + h * 0.308,
    z + 0.016,
    width * 0.096,
    width * 0.096,
    0.007,
    '#ffe09a',
    9,
    Math.PI / 2
  )
  k.tri(
    [x - width * 0.458, y - h * 0.178, z + 0.015],
    [x + width * 0.372, y - h * 0.178, z + 0.015],
    [x - width * 0.136, y + h * 0.17, z + 0.015],
    i % 2 ? '#6b8971' : '#58698e'
  )
  panel(k, x, y - h * 0.219, z + 0.018, width * 0.921, h * 0.101, '#409495')
  panel(k, x, y - h * 0.356, z + 0.012, width * 0.683, h * 0.042, '#44547e')
}

// White recessed doors between two displays, Geograph 7781282. The
// return of the narrower window and desk layout are estimates.
function premier(k: Kit) {
  const blue = '#233564'
  k.at(-0.566, 0.241, 0.068, 0, () => lining(k, 5.203, 3.098, 7.913, '#9e927f', '#655445'))
  k.box(0, 0.227, -0.672, 2.101, 0.064, 1.472, '#372f2a')
  k.box(0, 3.158, -0.665, 2.103, 0.261, 1.457, '#665c50')
  k.box(0, 0.249, -2.252, 2.146, 0.016, 1.656, '#443934')
  for (const x of [-0.888, 0.888])
    for (let i = 0; i < 4; i++) k.cyl(x, 3.025, -0.21 - i * 0.324, 0.042, 0.042, 0.013, lamp, 8)
  for (const s of sides) {
    const edge = s < 0 ? -3.152 : 2.026
    const width = Math.abs(edge) - 1.051
    const x = edge - (s * width) / 2
    k.box(edge, 1.654, 0.081, 0.103, 3.34, 0.156, white)
    k.box(x, 0.25, 0.077, width, 0.493, 0.164, white)
    k.box(x, 0.527, 0.099, width, 0.174, 0.092, blue)
    panel(k, x, 1.952, 0.112, width, 2.702, glass)
    k.box(1.051 * s, 0.311, -0.67, 0.097, 0.616, 1.551, white)
    k.box(1.051 * s, 1.945, -0.661, 0.015, 2.713, 1.535, glass)
    k.box(1.051 * s, 1.679, -1.417, 0.083, 3.32, 0.102, white)
    k.box(1.051 * s, 1.914, 0.114, 0.031, 2.697, 0.049, nickel)
    k.box(0.518 * s, 1.512, -1.403, 1.023, 2.827, 0.018, 'plateGlass:#40403a')
    for (const post of [0.055, 0.526]) k.box(post * s, 1.496, -1.394, 0.122, 2.783, 0.094, white)
    k.box(0.092 * s, 1.31, -1.318, 0.047, 0.538, 0.074, nickel)
    panel(k, s * 0.272, 1.132, -1.389, 0.192, 0.218, white)
    panel(k, s * 0.272, 1.161, -1.384, 0.165, 0.119, s < 0 ? '#679182' : blue)
    // Slim cable-hung fare cards, with a single larger scenic poster on the left.
    const row = s < 0 ? -1.421 : x
    for (const u of [row - 0.183, row + 0.183]) k.box(u, 1.983, -0.21, 0.009, 2.624, 0.01, nickel)
    for (let j = 0; j < 4; j++) {
      const y = 0.977 + j * 0.56
      k.box(row, y, -0.209, 0.393, 0.486, 0.023, blue)
      panel(k, row, y, -0.192, 0.353, 0.443, white)
      const ink = ['#329299', '#9b4b46', '#617344', '#384b74'][(j + (s < 0 ? 0 : 2)) % 4]
      panel(k, row, y + 0.119, -0.189, 0.313, 0.165, ink)
      for (let l = 0; l < 3; l++)
        panel(k, row, y - 0.013 - 0.054 * l, -0.187, l === 1 ? 0.164 : 0.251, 0.014, blue)
    }
    const desk = s < 0 ? -1.966 : 0.95
    k.at(desk, 0.241, -4.877, 0, () => {
      k.box(0, 0.727, 0, 1.591, 0.059, 0.71, white)
      for (const u of [-0.71, 0.71]) k.box(u, 0.357, 0, 0.087, 0.714, 0.662, wood)
      k.box(0, 0.913, 0, 0.061, 0.318, 0.062, black)
      k.box(0, 1.106, 0, 0.538, 0.321, 0.042, black)
      for (const v of [-0.726, 0.726]) {
        k.cyl(0, 0.217, v, 0.038, 0.069, 0.432, black)
        k.box(0, 0.446, v, 0.482, 0.064, 0.431, blue)
        k.box(0, 0.683, v * 1.239, 0.421, 0.43, 0.068, blue)
      }
    })
    k.at(desk, 0.241, -7.627, 0, () => shelves(k, 1.72, '#4b3f35', [blue, '#729099', white], 4))
  }
  holiday(k, -2.389, 1.974, -0.452, 0.871, 1)
  for (const x of [-2.743, -2.035]) k.box(x, 2.947, -0.452, 0.012, 0.656, 0.012, nickel)
  k.box(-2.691, 0.473, 0.165, 0.799, 0.423, 0.023, blue)
  k.sign(-2.691, 0.567, 0.183, 0.623, 0.155, 'TRAVEL', 'transparent', white, 0, { border: false })
  k.sign(-2.691, 0.39, 0.183, 0.623, 0.155, 'MONEY', 'transparent', white, 0, { border: false })
  k.box(-1.667, 0.574, 0.161, 1.236, 0.102, 0.024, '#98372d')
  k.box(0, 3.098, -1.401, 2.109, 0.402, 0.105, white)
  k.box(0, 0.226, -1.401, 2.109, 0.289, 0.105, white)
  // Keep the upper trim below the photographed fascia and the corner
  // downlights on the underside of the recessed soffit.
  k.box(-0.561, 3.294, 0.056, 5.269, 0.068, 0.096, white)
  panel(k, -1.663, 0.394, 0.166, 1.224, 0.249, '#c3d1d4')
  for (let j = 0; j < 3; j++) {
    const u = -2.036 + j * 0.383
    panel(k, u, 0.421, 0.171, 0.226, 0.027, blue)
    panel(k, u, 0.361, 0.171, 0.169, 0.013, blue)
  }
  // A sloping bank of brochures along the return of the main window.
  k.at(-2.981, 0.241, -2.133, Math.PI / 2, () => {
    k.box(0, 0.389, 0, 2.735, 0.778, 0.276, '#4b3f35')
    for (let i = 0; i < 3; i++) {
      const y = 0.819 + i * 0.246
      const z = 0.192 - i * 0.091
      k.box(0, y, z, 2.742, 0.068, 0.205, blue)
      for (let j = 0; j < 11; j++) {
        const x = (j - 5) * 0.241
        k.box(
          x,
          y + 0.117,
          z - 0.021,
          0.221,
          0.236,
          0.067,
          ['#6f9eac', '#466a88', '#ac7651', '#617344'][(i + j) % 4],
          -0.24
        )
        panel(k, x, y + 0.195, z + 0.013, 0.162, 0.014, white)
      }
    }
  })
}

// Oxfam, Geograph 1727370. Slim left fanlight and divided door, white
// rounded right display over a Gault stallriser and a rack of face-out books.
function oxfam(k: Kit) {
  const prints = new BookPrints()
  k.at(0, 0.107, 0.068, 0, () => lining(k, 4.483, 3.278, 6.957, '#f7e4ba', '#947354'))
  panel(k, -1.382, 1.739, 0.114, 1.727, 3.266, glass)
  panel(k, 0.823, 2.163, 0.114, 2.809, 2.407, glass)
  k.box(0.823, 0.493, 0.072, 2.818, 0.984, 0.129, 'mixedStock:#b7a58b:#958574:0.88')
  for (const x of [-2.232, -0.562, 2.231]) k.box(x, 1.693, 0.123, 0.102, 3.408, 0.133, white)
  k.box(-1.799, 1.154, 0.132, 0.082, 2.283, 0.106, white)
  k.box(0.822, 0.962, 0.113, 2.811, 0.113, 0.194, white)
  k.box(0, 3.36, 0.121, 4.481, 0.121, 0.163, white)
  for (const y of [0.13, 0.699, 2.263])
    k.box(-1.388, y, 0.119, 1.681, y === 0.699 ? 0.272 : 0.126, 0.142, white)
  k.box(-1.171, 0.717, 0.198, 0.361, 0.094, 0.035, nickel)
  k.box(-0.714, 1.208, 0.194, 0.031, 0.425, 0.067, nickel)
  for (const s of sides) {
    for (const t of sides) {
      const x = 0.835 + s * 1.346,
        y = 2.147 + t * 1.149
      for (let j = 0; j < 7; j++) {
        const a = ((j + 0.5) * Math.PI) / 14
        k.box(
          x + s * 0.232 * (Math.cos(a) - 1),
          y + t * 0.232 * (Math.sin(a) - 1),
          0.143,
          0.047,
          0.072,
          0.056,
          white,
          0,
          0,
          s * t * a
        )
      }
    }
  }
  // Door notices and the green sash at the foot of the window.
  const green = '#45742d',
    red = '#b72127'
  const type = { border: false, pixelsPerMetre: 160 }
  k.sign(0.812, 3.016, 0.123, 2.294, 0.174, 'Oxfam Books in Cambridge', 'transparent', green, 0, type)
  k.box(0.822, 1.136, 0.091, 2.138, 0.263, 0.024, '#84a337')
  k.sign(0.446, 1.18, 0.123, 1.273, 0.103, 'Climate change costs lives.', 'transparent', '#283722', 0, type)
  k.sign(0.446, 1.088, 0.123, 1.218, 0.084, 'Let’s sort it. Here & Now.', 'transparent', white, 0, type)
  k.sign(1.469, 1.138, 0.123, 0.778, 0.126, 'NO CYCLES', 'transparent', white, 0, type)
  panel(k, -1.195, 1.343, 0.125, 0.536, 0.688, red)
  panel(k, -1.195, 1.249, 0.13, 0.269, 0.264, white)
  k.cyl(-1.195, 1.246, 0.138, 0.091, 0.091, 0.008, '#373239', 10, Math.PI / 2)
  for (let i = 0; i < 3; i++)
    panel(k, -1.195, 1.617 - i * 0.074, 0.132, i === 2 ? 0.311 : 0.422, 0.033, '#411f26')
  for (const x of [-2.002, -0.776]) {
    panel(k, x, 1.958, 0.126, 0.239, 0.309, white)
    k.cyl(x, 1.991, 0.134, 0.081, 0.081, 0.009, red, 12, Math.PI / 2)
    panel(k, x, 1.991, 0.143, 0.107, 0.027, white)
  }
  for (const [x, y] of [
    [-2.002, 1.552],
    [-1.192, 1.929],
  ]) {
    panel(k, x, y, 0.122, 0.257, 0.352, green)
    for (let i = 0; i < 5; i++) panel(k, x, y + 0.105 - i * 0.053, 0.126, 0.171, 0.013, white)
  }
  // Slatted wall and a tier of stock just inside the window. The low
  // central stand keeps sightlines through to the longer bookcases.
  k.box(-2.141, 1.464, -0.865, 0.073, 2.681, 1.569, '#e3cb92')
  for (let j = 0; j < 15; j++) k.box(-2.101, 0.254 + 0.167 * j, -0.865, 0.017, 0.012, 1.568, '#9d773f')
  k.box(0.133, 0.69, -0.988, 0.902, 1.166, 0.42, wood)
  for (let j = 0; j < 3; j++) {
    const y = 1.277 + j * 0.351
    k.box(0.133, y, -0.974, 0.891, 0.039, 0.431, '#c8ae77')
    for (let i = 0; i < 3; i++)
      book(k, prints, -0.142 + i * 0.264, y + 0.02, -0.822, 0.189, 0.271, 7 * i + 4 * j + 1)
  }
  for (const x of [-0.286, 0.552]) k.box(x, 1.654, -1.116, 0.041, 1.014, 0.116, wood)
  k.box(0.701, 2.277, 0.037, 0.64, 0.901, 0.014, red)
  for (let j = 0; j < 5; j++) panel(k, 0.7, 2.174 - j * 0.04, 0.048, j % 2 ? 0.369 : 0.473, 0.009, '#802226')
  for (let j = 0; j < 4; j++) panel(k, 0.7, 2.569 - j * 0.089, 0.048, j % 2 ? 0.334 : 0.456, 0.024, '#572c26')
  for (const s of sides) k.box(1.422 + s * 0.561, 1.227, -0.337, 0.025, 2.245, 0.031, nickel)
  for (let j = 0; j < 3; j++) {
    const y = 1.258 + j * 0.37
    k.box(1.422, y, -0.306, 1.148, 0.024, 0.25, nickel)
    for (let i = 0; i < 4; i++)
      book(k, prints, 1.006 + i * 0.275, y + 0.012, -0.231, 0.199, 0.288, 3 * i + 5 * j)
  }
  prints.hang(k)
  for (const s of sides)
    k.at(s * 1.956, 0.107, -3.935, (-s * Math.PI) / 2, () => {
      bookcase(k, opening(0, 4.532, 0, 2.641, 0.077), 3 + s, 6)
      for (let j = 0; j < 7; j++) k.box(0, 0.353 + j * 0.362, -0.071, 4.591, 0.033, 0.348, wood)
    })
  bookcase(k, opening(0, 3.911, 0.111, 2.791, 6.815), 3, 6)
  k.at(-0.85, 0.107, -5.612, 0, () => counter(k, 1.951, wood, '#684c36'))
  k.at(0.879, 0.107, -2.296, 0, () => {
    k.box(0, 0.607, -0.224, 1.422, 1.214, 0.62, wood)
    bookcase(k, opening(0, 1.366, -0.219, 1.184, -0.098), 7, 3)
    k.box(0, 1.873, -0.289, 1.416, 1.321, 0.079, '#694633')
    bookcase(k, opening(0, 1.366, 0.999, 2.529, 0.231), 5, 3)
    for (let j = 0; j < 4; j++) k.box(0, 1.346 + j * 0.362, -0.125, 1.433, 0.036, 0.276, wood)
  })
}

export function sidneyStores(k: Kit) {
  k.at(-16.018, 0, 0, 0, () => souvenirs(k))
  k.at(-7.391, 0, 0, 0, () => premier(k))
  k.at(-2.378, 0, 0, 0, () => oxfam(k))
}
