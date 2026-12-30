import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bistro, counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// The former Red Cow. The chamfer is the entrance bay. Its tower stands
// between the red-brick return and the gabled wing on Guildhall Street.
// https://britishlistedbuildings.co.uk/101265272-the-red-cow-public-house-cambridge-market-ward
// https://honestburgers.co.uk/locations/cambridge/
const green = '#264638',
  timber = '#312a2b',
  chalk = '#e9dec8',
  zinc = 'metal:#7ea798',
  glass = 'glass:#756d5f',
  clear = 'plateGlass:#b8c4bd',
  oak = '#ae7953'

// One room seen round all three sides of the chamfer. Its back is an
// estimated chord between the two window jambs, in the door's axes.
function kitchen(k: Kit, half: number) {
  const outline = [
    [-8.316, -6.02],
    [-half, 0],
    [half, 0],
    [6.765, -5.52],
  ]
  for (let i = 0; i < outline.length; i++) {
    const [x, z] = outline[i],
      [u, v] = outline[(i + 1) % outline.length]
    k.tri([0, 0, -3], [x, 0, z], [u, 0, v], '#805e47')
    k.tri([0, 2.72, -3], [u, 2.72, v], [x, 2.72, z], '#695349')
  }
  k.at(-0.776, 0, -5.77, -0.0331, () => {
    k.box(0, 1.36, 0.06, 15.1, 2.72, 0.12, 'brick:#b67b62')
    k.box(0, 1.28, 0.14, 5.3, 2.22, 0.045, chalk)
    k.box(0, 1.585, 0.18, 4.63, 0.96, 0.05, timber)
    k.box(0, 2.134, 0.392, 4.87, 0.245, 0.491, 'metal:#8b8d87')
    k.box(0, 1.972, 0.57, 4.46, 0.052, 0.053, '!#ffe3ac')
    k.at(0, 0, 1.32, 0, () => counter(k, 5.32, green, oak))
    for (const s of [-1, 1]) {
      k.sign(3.8 * s, 1.73, 0.154, 1.53, 0.51, s < 0 ? 'BURGERS' : 'BEER', timber, chalk)
      // Chalk menus face out towards the two return windows.
      k.box(s * 5.487, 1.862, 0.165, 1.39, 1.158, 0.074, oak)
      k.box(s * 5.487, 1.862, 0.218, 1.296, 1.056, 0.038, '#26322f')
      for (let j = 0; j < 5; j++) {
        const y = 2.231 - j * 0.177
        k.box(s * 5.487 - 0.14, y, 0.242, 0.727 - (j % 3) * 0.117, 0.039, 0.016, chalk)
        k.box(s * 5.487 + 0.433, y, 0.242, 0.125, 0.036, 0.016, '#e9b765')
      }
      k.box(s * 5.487, 2.493, 0.243, 1.198, 0.083, 0.249, green)
      k.box(s * 5.487, 2.448, 0.326, 1.059, 0.027, 0.047, '!#fce4b5')
      k.box(s * 4.6, 0.583, 0.149, 3.49, 1.166, 0.05, green)
      k.box(s * 4.6, 1.182, 0.188, 3.52, 0.046, 0.134, oak)
    }
    // Heat lamps and stacks of takeaway cartons at the kitchen pass.
    k.box(0, 1.068, 0.394, 4.838, 0.086, 0.548, 'metal:#a2a19a')
    for (const x of [-1.76, -0.58, 0.59, 1.78]) {
      k.cyl(x, 1.854, 0.442, 0.045, 0.152, 0.309, 'metal:#be7342', 8)
      k.cyl(x, 1.695, 0.442, 0.129, 0.129, 0.02, '!#ffc07f', 8)
      for (let i = 0; i < (x < 0 ? 2 : 3); i++) {
        k.box(x, 1.16 + i * 0.105, 0.328, 0.214, 0.098, 0.181, '#d6b183')
        k.box(x, 1.207 + i * 0.105, 0.328, 0.225, 0.018, 0.196, '#ba8d62')
      }
      k.cyl(x + 0.266, 1.152, 0.437, 0.117, 0.089, 0.082, '#bdb4a5', 8)
    }
  })
}

function table(k: Kit) {
  bistro(k, oak, green)
  k.cyl(-0.094, 0.765, 0, 0.149, 0.129, 0.029, '#ddd8bd', 10)
  k.cyl(-0.094, 0.814, 0, 0.093, 0.084, 0.074, '#68382b', 8)
  k.box(-0.094, 0.853, 0, 0.181, 0.014, 0.181, '#e6ac40', 0, 0.36)
  k.cyl(-0.094, 0.89, 0, 0.073, 0.098, 0.064, '#c27e39', 10)
  for (const s of [-1, 1]) {
    const colour = s < 0 ? '#b53324' : '#d6a638'
    k.cyl(s * 0.054, 0.836, -0.226, 0.033, 0.042, 0.172, colour, 7)
    k.cyl(s * 0.054, 0.953, -0.226, 0.007, 0.033, 0.062, colour, 7)
  }
  k.box(0, 2.448, 0, 0.019, 0.554, 0.019, timber)
  k.cyl(0, 2.113, 0, 0.061, 0.203, 0.175, green, 10)
  k.cyl(0, 2.019, 0, 0.172, 0.172, 0.022, '!#ffe4aa', 10)
}

export default {
  id: 'w137152219',
  name: 'Honest Burgers · Corn Exchange Street',
  aliases: ['The Red Cow'],
  view: [148.84, -55.78, 157.91, -58.625, 3.368],
  wall: 'brick:#ddada0',
  roof: 'slate:#c98167',
  eaves: 6.43,
  shopOpenings: [
    { from: [165.34, -65.71], to: [158.21, -60.25], head: 2.69 },
    { from: [158.21, -60.25], to: [157.61, -57], head: 2.69 },
    { from: [157.61, -57], to: [162.11, -50.97], head: 2.69 },
  ],
  facade(k, { w, x, z }) {
    if (x > 162.2) return false
    const corner = x < 159
    if (!corner) k.box(0, 2.579, 0.064, w, 0.218, 0.146, timber)
    for (const [y, d, h, m] of [
      [0.139, 0.201, 0.281, timber],
      [2.897, 0.274, 0.422, green],
      [3.159, 0.36, 0.118, green],
      [6.411, 0.257, 0.133, timber],
    ] as const)
      k.box(0, y, d / 2, w, h, d, m)
    for (let i = 0; i < Math.floor(w / 0.286); i++)
      k.box(-w / 2 + i * 0.286 + 0.139, 6.281, 0.139, 0.105, 0.151, 0.198, timber)
    if (corner) {
      kitchen(k, w / 2)
      for (const s of [-1, 1]) {
        const u = s * w * 0.24
        k.box(u, 0.394, 0.203, 1.366, 0.651, 0.176, green)
        for (const j of [-1, 1]) k.box(u + j * 0.623, 1.331, 0.203, 0.121, 1.233, 0.176, green)
        panel(k, u, 1.331, 0.259, 1.127, 1.223, clear)
        k.box(u, 1.978, 0.291, 1.246, 0.123, 0.126, green)
        for (const j of [-1, 1]) k.box(u + j * 0.264, 0.438, 0.308, 0.424, 0.346, 0.061, '#1e392f')
        k.box(s * (w / 2 - 0.088), 1.339, 0.064, 0.18, 2.678, 0.146, timber)
        k.box(s * 0.063, 1.339, 0.064, 0.128, 2.678, 0.146, timber)
        for (const j of [-1, 1]) k.box(u + j * 0.645, 2.347, 0.094, 0.091, 0.681, 0.143, timber)
        k.box(u, 0.114, 0.032, 1.36, 0.231, 0.1, timber)
        for (let j = 0; j <= 10; j++) {
          const a = (Math.PI * j) / 10,
            b = a + Math.PI / 10
          const px = u + 0.602 * Math.cos(a),
            py = 1.971 + 0.602 * Math.sin(a)
          if (j < 10) {
            const qx = u + 0.602 * Math.cos(b),
              qy = 1.971 + 0.602 * Math.sin(b)
            k.rod(px, py, 0.303, qx, qy, 0.303, 0.061, timber)
            k.tri([u, 1.971, 0.228], [px, py, 0.228], [qx, qy, 0.228], clear)
            k.tri([px, py, 0.137], [px, 2.686, 0.137], [qx, qy, 0.137], timber)
            k.tri([qx, qy, 0.137], [px, 2.686, 0.137], [qx, 2.686, 0.137], timber)
          }
          if (j % 2 === 0) k.rod(px, py, 0.299, u, 1.971, 0.299, 0.013, green)
        }
      }
      for (const p of [-0.46, 0, 0.46]) {
        k.cyl(w * p, 1.278, 0.269, 0.103, 0.128, 2.519, green)
        k.cyl(w * p, 0.181, 0.269, 0.149, 0.152, 0.291, timber)
        k.cyl(w * p, 2.634, 0.269, 0.173, 0.102, 0.218, timber)
      }
      // Three stages of the oriel. Preserve a dark timber lattice between
      // the plaster middle panels, leaded top lights and the copper cap.
      const r = 0.976
      k.cyl(0, 3.542, 0.02, 1.041, 0.214, 0.603, chalk, 8)
      for (const [y, h, mat] of [
        [4.507, 1.444, glass],
        [5.947, 1.377, chalk],
        [7.352, 1.445, 'leaded:#90938a'],
      ] as const) {
        k.cyl(0, y, 0.019, r, r, h, mat, 8)
        for (let j = -2; j <= 2; j++) {
          const a = (Math.PI * j) / 4
          k.cyl(r * Math.sin(a), y, 0.019 + r * Math.cos(a), 0.072, 0.072, h, timber, 6)
        }
        for (const sy of [-1, 1]) k.cyl(0, y + sy * h * 0.488, 0.019, 1.082, 1.068, 0.13, timber, 8)
      }
      k.cyl(0, 8.203, 0.02, 1.045, 1.197, 0.34, zinc, 8)
      k.cyl(0, 8.667, 0.02, 0.813, 1.045, 0.602, zinc, 8)
      k.cyl(0, 9.083, 0.02, 0.174, 0.824, 0.249, zinc, 8)
      k.ball(0, 9.335, 0.02, 0.136, 0.188, 0.136, zinc)
      k.cyl(0, 9.981, 0.02, 0.019, 0.061, 1.229, zinc, 8)
      return true
    }
    const bays = z < -60 ? 4 : 3
    const span = w / bays
    if (z > -60) {
      // White street plate below the first sash and the grouped attic
      // casements under the arched dormer on Corn Exchange Street.
      k.sign(-span, 3.547, 0.073, 1.354, 0.149, 'CORN EXCHANGE ST', '#f4eedf', timber, 0, {
        weight: 600,
        height: 0.773,
        border: false,
      })
      k.box(0, 6.996, -0.55, 2.637, 1.239, 0.873, timber)
      k.box(0, 6.988, -0.081, 2.491, 1.103, 0.105, chalk)
      for (const i of [-1, 0, 1]) {
        const h = i === 0 ? 1.234 : 0.913
        k.box(i * 0.796, 6.516 + h / 2, 0.005, 0.697, h, 0.089, glass)
        k.box(i * 0.796, 6.999, 0.057, 0.697, 0.038, 0.036, chalk)
      }
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 12,
          b = a + Math.PI / 12
        k.rod(
          0.654 * Math.cos(a),
          7.577 + 0.338 * Math.sin(a),
          -0.032,
          0.654 * Math.cos(b),
          7.577 + 0.338 * Math.sin(b),
          -0.032,
          0.091,
          timber
        )
      }
    }
    panel(k, 0, 1.521, 0.143, w - 0.18, 1.898, clear)
    k.box(0, 0.394, 0.064, w, 0.289, 0.146, timber)
    for (let i = 0; i < bays; i++) {
      if (z < -60 ? i === 0 : i === bays - 1) continue
      k.at((i + 0.5) * span - w / 2, 0, -0.866, 0, () => table(k))
    }
    k.box(0, 0.544, 0.178, w, 0.13, 0.241, green)
    k.box(0, 2.295, 0.211, w, 0.08, 0.137, timber)
    k.sign(0, 2.927, 0.295, 1.142, 0.183, 'HONEST', green, '#f4f0df', 0, {
      border: false,
      height: 0.793,
      weight: 800,
      font: 'Arial',
    })
    k.sign(0, 2.794, 0.294, 0.513, 0.071, 'BURGERS', green, '#f4f0df', 0, {
      border: false,
      height: 0.811,
      weight: 600,
      font: 'Arial',
    })
    for (let i = 0; i <= bays; i++) {
      const u = (i - bays / 2) * span
      k.box(u, 1.467, 0.218, 0.221, 2.681, 0.19, green)
      k.box(u, 0.213, 0.268, 0.263, 0.42, 0.209, timber)
      if (i === bays) continue
      const v = u + span / 2
      k.box(v, 4.883, 0.063, 1.293, 1.953, 0.178, chalk)
      k.box(v, 4.883, 0.153, 1.142, 1.789, 0.053, glass)
      for (const dx of [-0.372, 0, 0.372]) k.box(v + dx, 4.883, 0.193, 0.041, 1.81, 0.066, chalk)
      for (const dy of [0.229, 0.481]) k.box(v, 4.883 + dy, 0.192, 1.169, 0.036, 0.064, chalk)
      for (const dy of [-1, 1]) k.box(v, 4.883 + dy, 0.085, 1.479, 0.129, 0.231, 'portland:#e3d6be')
    }
    if (z < -60) {
      k.rod(-2.456, 4.467, 0.069, -2.456, 4.467, 1.106, 0.031, timber)
      k.box(-2.456, 3.941, 0.673, 0.139, 0.814, 0.792, timber)
      for (const s of [-1, 1])
        k.sign(-2.456 + s * 0.076, 3.94, 0.673, 0.716, 0.159, 'HONEST', timber, chalk, (s * Math.PI) / 2, {
          border: false,
          height: 0.779,
        })
    }
    return true
  },
} satisfies BuildingDetail
