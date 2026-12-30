import { masonry, opening, panel, sash, sheet, stroke } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { shadedReveal } from './trinityReveal'

// No. 31, west side of Trinity Street. Michael Garlick, Geograph 7532934,
// 4 July 2023. The earlier view by Julian Paren (7569985) locates the two
// upstairs sashes and the junction with No. 30. Depths and stock are estimates.
const plum = '#a474b1',
  edge = '#d49fde',
  shade = '#593952',
  gold = 'metal:#d4ac6a',
  lettering = '#ffe5ad',
  pane = 'plateGlass:#abc2cd'

// Tapered leather sides, a folded flap and an open loop handle. Local Y=0
// is the shelf. Thin faces keep the small straps inexpensive.
function bag(k: Kit, w: number, colour: string, tall = false) {
  const a = w / 2,
    b = a * (tall ? 0.76 : 0.94),
    h = w * (tall ? 0.86 : 0.67),
    d = w * 0.21
  // Grade the front under the cabinet lights. Returns remain in street light.
  const lit = '!' + colour
  sheet(k, [-a, 0, d], [a, 0, d], [b, h, d], [-b, h, d], lit, 0.47, 1.15)
  sheet(k, [a, 0, -d], [-a, 0, -d], [-b, h, -d], [b, h, -d], colour)
  sheet(k, [-b, h, d], [b, h, d], [b, h, -d], [-b, h, -d], colour, 0.59)
  for (const s of [-1, 1]) {
    const x = a * s,
      u = b * s
    sheet(k, [x, 0, d * s], [x, 0, -d * s], [u, h, -d * s], [u, h, d * s], colour, 0.56, 0.8)
  }
  const flap = h * (tall ? 0.82 : 0.54)
  k.tri([-b, h, d + 0.003], [0, flap, d + 0.009], [b, h, d + 0.003], lit, undefined, [1.48, 0.38, 1.2])
  k.box(0, flap, d + 0.01, 0.032, 0.022, 0.01, gold)
  panel(k, 0, flap + 0.003, d + 0.016, 0.024, 0.01, '!#f3d395', 0.54, 1.3)
  const loop = (i: number): [number, number] => {
    const t = (i * Math.PI) / 8
    return [0.49 * a * Math.cos(t), h + a * (tall ? 0.81 : 0.55) * Math.sin(t)]
  }
  for (let i = 0; i < 8; i++) stroke(k, ...loop(i), ...loop(i + 1), 0, 0.012, lit)
}

function returnCase(k: Kit) {
  k.box(1.868, 1.712, -0.097, 0.449, 2.332, 0.234, ivory)
  // Pale divided cabinet behind the return, with a bag hung on its face.
  panel(k, 1.868, 1.712, 0.025, 0.449, 2.332, '!#fbe4c0', 0.38, 1.12)
  panel(k, 1.867, 1.765, 0.033, 0.38, 0.609, 'glass:#79665b')
  for (const x of [1.68, 1.868, 2.056]) k.box(x, 1.451, 0.054, 0.027, 1.336, 0.049, '#fff8df')
  for (const y of [1.253, 1.448, 1.665, 1.86, 2.076])
    panel(k, 1.868, y, 0.081, 0.407, 0.019, '!#e6dfd0', 0.61, 1)
  k.at(1.876, 1.034, 0.172, -0.39, () => bag(k, 0.248, '#278851', true))
}

function backCabinet(k: Kit) {
  // The rear shelves run only down the right, leaving warm timber visible
  // behind the suspended display. The small leather goods face out edge-on.
  panel(k, 3.072, 1.753, 0.018, 1.993, 2.368, '!#aa6036', 0.048, 0.86)
  panel(k, 2.246, 1.724, 0.027, 0.263, 2.242, 'brick:#ffdab3', 0.78, 2.05)
  for (const x of [2.072, 2.389, 3.077, 3.95]) k.box(x, 1.705, 0.061, 0.024, 2.222, 0.088, '#b88053')
  for (const [i, y] of [0.753, 1.117, 1.478, 1.834, 2.225].entries()) {
    panel(k, 3.52, y + 0.173, 0.031, 0.852, 0.341, '!#874822', 0.054, i % 2 ? 0.49 : 0.82)
    k.box(3.52, y, 0.101, 0.893, 0.028, 0.155, '#d69c67')
    panel(k, 3.52, y, 0.182, 0.893, 0.027, '!#deb080', 0.46, 1.2)
    if (i === 2) {
      const spines = ['#ad5b36', '#a93124', '#306c65', '#855138', '#282539']
      for (let j = 0; j < 15; j++) {
        const h = 0.147 + (j % 4) * 0.011
        const x = 3.137 + 0.053 * j
        panel(k, x, y + 0.014 + h / 2, 0.138, 0.042, h, '!' + spines[j % 5], 0.4, 1.12)
      }
    } else {
      const colours = ['#74412b', '#48323b', '#956344', '#362723', '#673b3f']
      for (let j = 0; j < 4; j++)
        k.at(3.207 + j * 0.201, y + 0.014, 0.098, 0.12 - j * 0.07, () =>
          bag(k, 0.175, colours[(i + j) % 5], j % 2 === 0)
        )
    }
  }
  for (let i = 0; i < 5; i++) k.box(2.279 + i * 0.386, 2.747, 0.18, 0.044, 0.016, 0.051, '!#ffeac5')
}

const ivory = '#f2dfc3'
const walnut = '#75452f'
const leather = ['#973d2b', '#cb9254', '#743a55', '#405b48', '#323644', '#d26d43']

// The blade of the south party wall runs diagonally back towards the
// window. Keep the aisle and the shelving on our side of that line.
function leatherRoom(k: Kit) {
  const rear = -5.56
  sheet(
    k,
    [0.297, 0.366, 0.036],
    [4.06, 0.366, 0.036],
    [4.06, 0.366, rear],
    [0.94, 0.366, rear],
    'weatheredOak:#b3875e'
  )
  sheet(k, [0.297, 3.013, 0.03], [4.06, 3.013, 0.03], [4.06, 3.013, rear], [0.94, 3.013, rear], ivory)
  sheet(k, [0.297, 0.29, 0.036], [0.94, 0.29, rear], [0.94, 3.02, rear], [0.297, 3.02, 0.036], walnut)
  k.box(4.065, 1.65, -2.77, 0.058, 2.79, 5.61, walnut)
  k.box(2.493, 1.65, rear - 0.027, 3.14, 2.79, 0.062, walnut)
  k.at(0, 0, rear, 0, () => backCabinet(k))
  k.box(1.524, 1.688, rear + 0.058, 0.982, 2.382, 0.105, '#5d3d2e')
  k.box(1.524, 1.647, rear + 0.119, 0.854, 2.18, 0.021, '#845036')
  k.sign(1.524, 2.31, rear + 0.134, 0.711, 0.183, 'SageBrown', 'transparent', lettering, 0, {
    font: 'Georgia',
    weight: 400,
  })
  k.cyl(1.841, 1.403, rear + 0.155, 0.022, 0.022, 0.32, gold, 7)

  // Illuminated walnut wall cases. Each has a deeper lower cupboard and
  // a run of brass-edged shelves with room for a pair of larger bags.
  for (const [i, x, d, angle] of [
    [0, 0.563, -2.23, 1.456],
    [1, 4.021, -1.407, -Math.PI / 2],
    [2, 4.021, -3.127, -Math.PI / 2],
  ]) {
    k.at(x, 0, d, angle, () => {
      k.box(0, 1.731, 0, 1.68, 2.64, 0.071, '#633722')
      k.box(0, 0.662, 0.163, 1.68, 0.594, 0.335, '#976042')
      for (const u of [-0.806, 0.806]) k.box(u, 1.922, 0.147, 0.053, 1.944, 0.294, walnut)
      for (const [j, y] of [0.965, 1.428, 1.891, 2.354, 2.807].entries()) {
        k.box(0, y, 0.168, 1.616, 0.034, 0.334, '#c18956')
        panel(k, 0, y, 0.337, 1.61, 0.017, gold)
        if (j === 4) break
        panel(k, 0, y + 0.228, 0.04, 1.564, 0.42, '!#92542d', 0.163, 0.89)
        for (const h of [-1, 0, 1]) {
          const n = i + 2 * j + h + 1
          k.at(h * 0.492, y + 0.017, 0.171, -h * 0.172, () =>
            bag(k, n % 2 ? 0.348 : 0.317, leather[n % 6], n % 2 === 0)
          )
        }
      }
    })
  }
  // Small goods on the freestanding counter, with a clear sightline
  // past its left end to the staff door.
  k.box(2.659, 0.818, -4.105, 1.723, 0.904, 0.624, walnut)
  k.box(2.659, 1.278, -4.105, 1.773, 0.055, 0.678, '#c58a58')
  for (const x of [2.249, 3.069]) {
    k.box(x, 0.845, -3.78, 0.737, 0.644, 0.036, '#9b603d')
    k.box(x, 0.845, -3.763, 0.653, 0.558, 0.018, '#855032')
  }
  k.at(2.234, 1.306, -4.02, 0.285, () => bag(k, 0.329, '#a53d30'))
  k.box(3.101, 1.391, -4.12, 0.066, 0.21, 0.126, gold)
  k.box(3.101, 1.556, -4.12, 0.413, 0.266, 0.043, '#322524', -0.158)
  for (const x of [1.292, 3.384]) {
    k.box(x, 2.986, -2.729, 0.043, 0.063, 5.213, walnut)
    for (const d of [-0.461, -1.792, -3.284, -4.889]) {
      k.cyl(x, 2.906, d, 0.051, 0.064, 0.12, gold, 7)
      k.cyl(x, 2.843, d, 0.057, 0.057, 0.01, '!#ffe9ba', 7)
    }
  }
}

function display(k: Kit) {
  returnCase(k)
  const shelves = [
    ['#ff9553', '#ef8fa5'],
    ['#51c598', '#fff6df', '#48b784'],
    ['#e07935', '#df4d71'],
  ]
  shelves.forEach((bags, i) => {
    const x = 2.99 + (i - 1) * 0.506
    for (const s of [-1, 1]) {
      const low = i === 1 ? 1.174 : 1.365
      k.box(x + s * 0.21, (low + 2.89) / 2, 0.254, 0.005, 2.89 - low, 0.005, gold)
    }
    bags.forEach((colour, j) => {
      const y = i === 1 ? 1.174 + j * 0.396 : 1.365 + j * 0.466
      k.box(x, y, 0.302, 0.452, 0.032, 0.217, '#eac099')
      panel(k, x, y, 0.413, 0.452, 0.031, '!#f4cb9f', 0.61, 1)
      if (j === 0 && i !== 1) {
        k.at(x - 0.105, y + 0.016, 0.305, 0.16, () => bag(k, 0.184, i ? colour : '#49be83'))
        k.at(x + 0.105, y + 0.016, 0.309, -0.2, () => bag(k, 0.179, i ? '#36c2af' : colour, true))
      } else if (i === 1 && j < 2) {
        // Two upright accessory packs flank the central bags on opposite sides.
        const s = j ? 1 : -1,
          u = x - s * 0.143
        k.at(x + s * 0.074, y + 0.016, 0.307, -s * 0.13, () => bag(k, 0.219, colour))
        k.box(u, y + 0.136, 0.297, 0.132, 0.24, 0.075, '#573437')
        panel(k, u, y + 0.136, 0.337, 0.132, 0.24, j ? '!#c7313d' : '!#55b260', 0.21, 1.16)
        panel(k, u, y + 0.133, 0.34, 0.087, 0.073, '#371e2e')
        panel(k, u, y + 0.133, 0.345, 0.023, 0.019, '!#f6c899')
      } else {
        k.at(x, y + 0.016, 0.306, (1 - i) * 0.18, () => bag(k, j === 2 ? 0.328 : 0.229, colour, j === 2))
      }
    })
  })
  for (const [i, colour] of ['#a24532', '#cd865b', '#ec5771', '#b95229', '#37beae'].entries())
    k.at(2.019 + i * 0.437, 0.671, 0.209, 0.46 - i * 0.19, () => bag(k, 0.267, colour, i % 2 === 0))
  const wallets = ['#f18b6e', '#51ae65', '#b54144', '#e9ab68', '#44bfae']
  for (let i = 0; i < 13; i++) {
    const x = 2.218 + i * 0.137
    const h = [0.067, 0.104, 0.176, 0.089, 0.053][i % 5]
    const z = 0.382 + (i % 3) * 0.013
    k.box(x, 0.671 + h / 2, z - 0.036, 0.122, h, 0.065, wallets[i % 5])
    panel(k, x, 0.671 + h / 2, z, 0.119, h, '!' + wallets[i % 5], 0.36, 0.97)
    panel(k, x, 0.671 + h * 0.58, z + 0.003, 0.026, 0.012, gold)
  }
  k.sign(3.017, 0.765, 0.455, 1.287, 0.14, 'www.sagebrown.co.uk', 'transparent', '#fff2ce', 0, {
    height: 0.92,
    weight: 500,
  })

  // Keep the coloured pennants above the stock, omit the dated sale posters.
  const cord = (i: number): [number, number] => [2.109 + 0.21 * i, 2.742 - 0.13 * Math.sin((Math.PI * i) / 9)]
  const flags = ['#e16833', '#e0b938', '#a82f25', '#469559']
  for (let i = 0; i < 9; i++) {
    const a = cord(i),
      b = cord(i + 1)
    stroke(k, ...a, ...b, 0.394, 0.006, '#f5dcc1')
    k.tri(
      [a[0] + 0.018, a[1], 0.393],
      [a[0] + 0.09, a[1] - 0.166, 0.405],
      [b[0], b[1], 0.393],
      '!' + flags[i % 4],
      undefined,
      [1.3, 0.71, 1]
    )
  }
}

// Both panes, the carved stallriser and the grille turn back towards the door.
function bay(k: Kit, w: number) {
  const x = w / 2
  k.box(x, 0.334, -0.071, w, 0.674, 0.144, plum)
  // The four broad bevels of the raised panel catch light differently.
  panel(k, x, 0.384, 0.023, w - 0.219, 0.113, plum, 0.84, 1.12)
  for (const s of [-1, 1]) {
    const y = 0.384 + s * 0.113,
      v = 0.384 + s * 0.0565
    const a = x + s * (x - 0.045),
      b = x + s * (x - 0.1095)
    sheet(k, [a, y, 0.004], [w - a, y, 0.004], [w - b, v, 0.023], [b, v, 0.023], plum, 1 - s * 0.5, 1)
    sheet(k, [a, 0.768 - y, 0.004], [a, y, 0.004], [b, v, 0.023], [b, 0.768 - v, 0.023], plum, 0.74, 1)
  }
  for (const y of [0.141, 0.532, 0.586, 0.654, 2.841, 3.021])
    k.box(x, y, -0.018, w + 0.015, 0.034, 0.112, y === 0.586 ? edge : plum)
  panel(k, x, 1.756, 0, w, 2.19, pane)
  for (const y of [0.548, 0.667, 2.826]) panel(k, x, y, 0.04, w, 0.012, '#f2d7f1')
  panel(k, x, 2.934, 0, w, 0.156, '#211c28')
  const diamonds = Math.round(w / 0.091)
  for (let i = 0; i < diamonds; i++) {
    const a = (i * w) / diamonds,
      b = ((i + 1) * w) / diamonds
    for (const y of [2.857, 2.934]) {
      stroke(k, a, y, b, y + 0.077, 0.008, 0.009, '#c2b5c3')
      stroke(k, b, y, a, y + 0.077, 0.008, 0.009, '#908898')
    }
  }
  for (const s of [-1, 1]) {
    const u = x - s * (x - 0.024)
    k.box(u, 1.787, 0.014, 0.044, 2.496, 0.066, plum)
    panel(k, u + s * 0.018, 1.589, 0.049, 0.008, 1.831, '#ebcdec')
    for (const y of [0.685, 1.586, 2.52]) k.box(u, y, 0.024, 0.079, 0.03, 0.08, edge)
    const r = Math.min(0.3, w * 0.44)
    const arc = (i: number): [number, number, number] => {
      const t = (i * Math.PI) / 12
      return [u + s * r * (1 - Math.cos(t)), 2.52 + 0.322 * Math.sin(t), 0.019]
    }
    for (let i = 0; i < 6; i++) {
      const a = arc(i),
        b = arc(i + 1)
      k.tri([u, 2.842, 0.019], s > 0 ? a : b, s > 0 ? b : a, plum)
      stroke(k, a[0], a[1], b[0], b[1], 0.025, 0.018, edge)
    }
  }
}

// The white board sits on the upper tread to the left of the door. Use a
// simple illustrated handbag in place of the July 2023 discount announcement.
function easel(k: Kit) {
  k.box(0, 0.364, 0, 0.476, 0.728, 0.029, '#fff7e9')
  for (const s of [-1, 1]) k.box(s * 0.196, 0.332, -0.099, 0.033, 0.686, 0.027, '#d7cfba', 0.24)
  panel(k, 0, 0.364, 0.018, 0.472, 0.724, '!#fff8ec', 0.67, 0.95)
  panel(k, 0, 0.369, 0.021, 0.373, 0.552, '!#a42134', 0.12, 1.15)
  k.sign(0, 0.554, 0.025, 0.358, 0.087, 'SageBrown', 'transparent', '#fff6dc', 0, { weight: 400 })
  sheet(k, [-0.124, 0.2, 0.025], [0.124, 0.2, 0.025], [0.106, 0.35, 0.025], [-0.106, 0.35, 0.025], '!#f6645e')
  for (const s of [-1, 1]) {
    stroke(k, s * 0.063, 0.348, s * 0.048, 0.414, 0.027, 0.012, '!#ffd0a4')
    stroke(k, s * 0.048, 0.414, 0, 0.436, 0.027, 0.012, '!#ffd0a4')
    stroke(k, s * 0.101, 0.347, 0, 0.276, 0.027, 0.009, '!#ffd0a4')
  }
  panel(k, 0, 0.276, 0.031, 0.039, 0.022, '!#ffe9ca')
}

function doorway(k: Kit) {
  // Two stone treads and a splayed recess behind the projecting window.
  k.box(1.13, 0.08, 0.312, 1.824, 0.21, 0.615, 'honedStone:#aa9f8e')
  k.box(1.071, 0.249, 0.247, 1.666, 0.158, 0.472, '#353035')
  k.box(1.071, 0.347, 0.259, 1.688, 0.038, 0.499, 'honedStone:#bfb6ac')
  k.at(0.691, 0.366, 0.439, 0.051, () => easel(k))
  shadedReveal(k, 0.973, [0.619, -0.425], [0.704, 0.36], 3.014, shade, 0.51)
  k.box(0.976, 0.292, -0.203, 1.329, 0.145, 0.48, 'honedStone:#bfb6ac')
  k.box(0.251, 1.608, 0.17, 0.097, 2.816, 0.376, plum)
  k.box(1.616, 1.62, 0.104, 0.108, 2.803, 0.217, shade)
  k.box(0.974, 2.894, 0.071, 1.276, 0.238, 0.126, shade)
  // A narrow lit return is visible obliquely at the left of the recess.
  k.at(0.293, 0, 0.355, 1.058, () => {
    panel(k, 0.117, 1.404, 0.005, 0.228, 1.553, '!#93673b', 0.12, 1.15)
    for (const [i, tint] of ['#a24231', '#25464d', '#d09c6b'].entries()) {
      const y = 1.009 + i * 0.35
      k.box(0.116, y, 0.035, 0.216, 0.019, 0.055, '#fee5b8')
      panel(k, 0.115, y + 0.074, 0.04, 0.161, 0.134, '!' + tint, 0.46, 1.23)
    }
    panel(k, 0.114, 1.404, 0.065, 0.23, 1.553, pane)
    for (const x of [0, 0.228]) k.box(x, 1.404, 0.064, 0.018, 1.574, 0.027, gold)
  })
  // Three small shelves occupy only the fixed sidelight. The closed leaf
  // beside them looks along the full length of the shop.
  k.at(0, 0, -0.415, 0, () => {
    k.box(0.574, 1.312, -0.251, 0.439, 1.9, 0.037, '#986239')
    panel(k, 0.574, 1.413, -0.229, 0.423, 1.593, '!#c38948', 0.08, 1.1)
    for (const [i, tint] of ['#452c29', '#b36536', '#24485a'].entries()) {
      const y = 0.936 + i * 0.402
      k.box(0.571, y, -0.119, 0.415, 0.024, 0.223, '#c19b74')
      k.at(0.571, y + 0.012, -0.127, 0, () => bag(k, 0.274, tint, i === 1))
    }
    k.box(0.574, 2.165, -0.104, 0.286, 0.019, 0.051, '!#fff1cc')
    panel(k, 0.572, 1.424, 0, 0.437, 1.62, pane)
    k.box(0.572, 0.493, 0, 0.437, 0.274, 0.084, shade)
    for (const x of [0.36, 0.791, 1.599]) k.box(x, 1.312, 0, 0.054, 1.921, 0.094, shade)
    panel(k, 1.197, 1.303, 0, 0.785, 1.873, pane)
    for (const x of [0.835, 1.554]) k.box(x, 1.303, 0, 0.036, 1.873, 0.055, ivory)
    for (const y of [0.403, 2.206]) k.box(1.197, y, 0, 0.785, 0.074, 0.062, ivory)
    for (const d of [-0.077, 0.077]) k.cyl(0.946, 1.289, d, 0.016, 0.016, 0.47, gold, 8)
    for (const y of [1.089, 1.489]) k.box(0.946, y, 0, 0.024, 0.024, 0.159, gold)
  })
  for (const x of [0.361, 1.588]) k.box(x, 2.599, -0.416, 0.084, 0.804, 0.094, shade)
  for (const y of [2.249, 2.316, 2.798]) k.box(0.973, y, -0.416, 1.195, 0.074, 0.106, shade)
  k.box(0.973, 2.902, -0.416, 1.262, 0.226, 0.096, shade)
  panel(k, 0.973, 2.556, -0.416, 1.174, 0.472, pane)
  for (const x of [0.61, 0.973, 1.336]) {
    for (const s of [-1, 1]) {
      stroke(k, x + s * 0.182, 2.334, x + s * 0.15, 2.528, -0.398, 0.027, shade)
      stroke(k, x + s * 0.15, 2.528, x + s * 0.103, 2.661, -0.398, 0.027, shade)
      stroke(k, x + s * 0.103, 2.661, x - s * 0.046, 2.778, -0.398, 0.027, shade)
    }
  }
  k.cyl(1.055, 2.839, 0.336, 0.01, 0.01, 0.373, shade, 6)
  k.box(0.97, 3.002, 0.234, 1.317, 0.032, 0.284, '!#cfb79e')
  for (const x of [0.443, 0.732, 1.021, 1.31]) k.box(x, 2.983, 0.23, 0.018, 0.019, 0.276, '#fff6db')
  k.ball(1.055, 2.542, 0.336, 0.126, 0.133, 0.126, '!#ffe9b1')
  k.cyl(1.055, 2.531, 0.336, 0.13, 0.13, 0.022, shade, 12)
  for (const s of [-1, 1]) {
    const x = 1.055 + s * 0.085
    k.rod(x, 2.448, 0.369, x, 2.54, 0.448, 0.006, shade, 6)
    k.rod(x, 2.54, 0.448, x, 2.637, 0.374, 0.006, shade, 6)
    k.cyl(1.055, 2.53 + s * 0.024, 0.336, 0.13, 0.13, 0.009, gold, 12)
  }
}

function fascia(k: Kit, w: number) {
  const x = w / 2
  k.box(x, 3.23, 0.206, w, 0.439, 0.441, '#ac88a4')
  for (const y of [3.047, 3.412]) {
    k.box(x, y, 0.431, w - 0.213, 0.048, 0.074, shade)
    k.box(x, y, 0.471, w - 0.33, 0.009, 0.014, gold)
  }
  k.box(x, 3.079, 0.434, w - 0.416, 0.015, 0.029, '#f9e4cc')
  k.box(x, 3.469, 0.21, w, 0.063, 0.565, plum)
  const type = { font: 'Georgia', weight: 400, raised: true, height: 0.94 }
  k.sign(x, 3.248, 0.432, 0.698, 0.176, 'SageBrown', 'transparent', lettering, 0, type)
  k.sign(x + 0.169, 3.143, 0.432, 0.385, 0.06, 'FineLeather', 'transparent', lettering, 0, {
    ...type,
    tracking: 0.102,
  })
  for (const s of [-1, 1]) {
    const u = x + s * (x - 0.109)
    k.sign(x + s * (x - 0.329), 3.231, 0.432, 0.143, 0.119, '31', 'transparent', lettering, 0, type)
    k.box(u - 0.093 * s, 3.23, 0.436, 0.044, 0.361, 0.066, shade)
    k.box(u - 0.091 * s, 3.23, 0.473, 0.012, 0.361, 0.014, gold)
    k.box(u, 1.719, 0.204, 0.218, 3.465, 0.435, plum)
    k.box(u, 1.615, 0.424, 0.122, 2.66, 0.024, '#b47ebf')
    for (const y of [1.692, 1.807]) k.box(u, y, 0.424, 0.076, 0.076, 0.057, edge, 0, 0, Math.PI / 4)
    for (const y of [0.157, 3.069, 3.171, 3.418])
      k.box(u, y, 0.431, 0.168, 0.035, 0.089, y === 3.171 ? edge : plum)
  }
  // Small hanging nameboard at the Monsoon end, readable along the street.
  const iron = 'metal:#47434b',
    post = 0.183
  k.box(post, 2.887, 0.651, 0.031, 0.026, 0.661, iron)
  k.at(post, 2.887, 0.432, -Math.PI / 2, () => {
    for (const x of [0.131, 0.389]) {
      const curl = (i: number): [number, number] => {
        const a = (i * Math.PI) / 6
        const r = 0.113 - i * 0.0055
        return [x + r * Math.sin(a), 0.113 - r * Math.cos(a)]
      }
      for (let i = 0; i < 14; i++) stroke(k, ...curl(i), ...curl(i + 1), 0, 0.026, iron)
    }
  })
  k.cyl(post, 2.631, 0.718, 0.218, 0.218, 0.053, '#b080ab', 20, 0, 0, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.box(post, 2.834, 0.718 + s * 0.122, 0.014, 0.119, 0.015, iron)
    const face = post + s * 0.031,
      yaw = (s * Math.PI) / 2
    k.sign(face, 2.707, 0.718, 0.108, 0.139, 'S', 'transparent', lettering, yaw, type)
    k.sign(face, 2.595, 0.718, 0.386, 0.081, 'SageBrown', 'transparent', lettering, yaw, type)
  }
}

export function sageBrown(k: Kit, w: number, floor: number, eaves: number) {
  // The shop cornice is lower than the shared shopTop datum. Keep the three
  // upper storeys aligned with No. 30 and continue the brick down to meet it.
  k.at(w / 2, 0, 0.096, 0, () => {
    const lights = []
    const h = (eaves - floor) / 3
    for (let i = 0; i < 3; i++) {
      const base = floor + i * h
      for (const t of [0.289, 0.834])
        lights.push(opening(w * (t - 0.5), 1.107, base + 0.645, base + h - 0.25, 0.077))
    }
    masonry(k, w, 3.453, eaves, 'mixedStock:#867f7c:#796559:0.72', lights, '#a96f50')
    for (const o of lights) {
      sash(k, o, '#3e4a53')
      for (const s of [-1, 1])
        panel(k, o.x + s * 0.607, (o.sill + o.head) / 2, 0.006, 0.107, o.head - o.sill, 'brick:#ffded3')
    }
  })
  leatherRoom(k)
  doorway(k)
  const turn = Math.atan2(0.217 - 0.449, 2.096 - 1.663)
  k.at(1.663, 0, 0.217, turn, () => bay(k, Math.hypot(2.096 - 1.663, 0.449 - 0.217)))
  k.at(2.096, 0, 0.449, 0, () => bay(k, w - 2.277))
  k.box(2.98, 0.322, 0.163, 2.155, 0.698, 0.311, plum)
  k.box(2.839, 0.512, -0.229, 2.442, 0.311, 0.492, '#956646')
  display(k)
  fascia(k, w)
}
