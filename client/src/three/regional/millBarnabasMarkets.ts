import { counter } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar } from './kingstonTerraces'
import { cornerRoom, wineRack } from './millBarnabasFittings'
import { quad } from './millPanels'
import { taper } from './millSpiceWindows'
import { pane, room, type Point } from './millTenisonShops'

const oak = '#916440'
const chalk = '#f9eed1'
const iron = '#373634'
const packets = ['#cd822c', '#c03925', '#dcb443', '#559884', '#e3dbc9', '#985036', '#385576']

// Tight courses of cartons between the two ends of each shelf. Give the
// shorter window displays deeper ledges and a staggered top edge.
function packetsStand(k: Kit, w: number, tint: string, seed: number, rows = 3) {
  const tall = rows === 4
  const end = w / 2 - 0.03
  const top = tall ? 2.1 : 1.36
  const front = tall ? 0.17 : 0.297
  const groups = tall || w > 1.4 ? 4 : 3
  const pitch = (2 * end) / groups
  k.box(0, top / 2, -0.147, w, top, 0.046, tint)
  for (const x of [-end - 0.015, end + 0.015]) {
    bar(k, [x - 0.015, x + 0.015], [0, top], [-0.124, front], tint, 'lrt')
  }
  bar(k, [-end, end], [0, 0.128], [-0.124, front - 0.025], iron)
  for (let j = 0; j < rows; j++) {
    const y = 0.168 + j * (tall ? 0.486 : 0.411)
    const height = (tall ? 0.31 : 0.235) + ((j + seed) % 3) * 0.04
    bar(k, [-end, end], [y - 0.04, y], [-0.124, front], tint, 'tb')
    for (let i = 0; i < groups; i++) {
      const x = pitch * (i + 0.5) - end
      const n = (i + 3 * j + seed) % packets.length
      const raised = !tall && i === (seed + j) % groups
      const h = raised ? height + 0.046 : height
      bar(
        k,
        [x - pitch / 2, x + pitch / 2],
        [y, y + h],
        [-0.124, front - 0.042],
        packets[n],
        raised ? 'lrt' : 't'
      )
      panel(k, x, y + h * 0.56, front - 0.04, pitch * 0.56, 0.069, chalk)
      if (!tall) panel(k, x, y - 0.02, front + 0.003, 0.083, 0.029, chalk)
    }
  }
}

function bottleStand(k: Kit, w: number, tint: string) {
  k.box(0, 0.383, 0, w, 0.766, 0.51, tint)
  k.box(0, 1.194, -0.24, w, 0.868, 0.02, tint)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.025), 1.194, 0, 0.05, 0.868, 0.46, tint)
  for (const [i, y] of [0.787, 1.202, 1.616].entries()) {
    bar(k, [0.05 - w / 2, w / 2 - 0.05], [y - 0.021, y + 0.021], [-0.23, 0.23], tint, 'tb')
    if (i === 2) break
    for (let j = 0; j < 7; j++) {
      const x = (j - 3) * w * 0.128
      const colour = ['#53271e', '#616a32', '#412726', '#ce8b2f'][Math.floor((j + i) / 2)]
      taper(k, x, y + 0.13, 0.086, 0.064, 0.067, 0.218, colour)
      quad(
        k,
        [x - 0.064, y + 0.239, 0.086],
        [x - 0.032, y + 0.239, 0.141],
        [x + 0.032, y + 0.239, 0.141],
        [x + 0.064, y + 0.239, 0.086],
        colour
      )
      panel(k, x, y + 0.277, 0.112, 0.054, 0.076, colour)
      panel(k, x, y + 0.333, 0.113, 0.062, 0.036, (j + i) % 3 ? '#b02a24' : '#ebc342')
      panel(k, x, y + 0.139, 0.146, 0.064, 0.094, j % 4 ? chalk : '#de4c25')
    }
  }
}

// Dark oak and cheese wheels on nested boards under the service glass.
function deli(k: Kit, w: number) {
  k.box(0, 0.412, 0, w, 0.824, 0.78, '#5e4735')
  for (const y of [0.85, 1.35]) k.box(0, y, 0, w, 0.052, 0.826, y === 0.85 ? chalk : iron)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.017), 1.1, 0.372, 0.034, 0.45, 0.034, iron)
  k.box(0, 1.1, 0.384, w, 0.45, 0.009, pane)
  panel(k, 0, 1.1, -0.107, w, 0.45, '#725b48')
  panel(k, 0, 1.303, 0.32, w - 0.14, 0.022, 'light:#ffefbc')
  const n = Math.floor(w / 0.55)
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    const rind = ['#be5331', '#f3d382', '#e6ae51', '#e7dac0'][i % 4]
    taper(k, x, 0.953, -0.107, 0.19, 0.19, 0.154, rind)
    const top = i % 2 ? chalk : rind
    taper(k, x, 1.098, -0.107, 0.19, 0.19, 0.136, top)
    quad(
      k,
      [x - 0.19, 1.166, -0.107],
      [x - 0.095, 1.166, 0.058],
      [x + 0.095, 1.166, 0.058],
      [x + 0.19, 1.166, -0.107],
      top
    )
    bar(k, [x - 0.141, x + 0.141], [0.876, 0.988], [0.068, 0.244], '#ebcf89', 'lrt')
    panel(k, x, 0.914, 0.302, 0.144, 0.075, iron)
    panel(k, x, 0.922, 0.312, 0.084, 0.018, chalk)
  }
}

// The former bank faces Mill Road across its short edge. Use metres
// along the longer St Barnabas Road frontage, with the corner at zero.
// Counter positions and stock are estimates.
// https://culinaris.co.uk/cambridge-store/
export function culinaris(k: Kit, h: number) {
  cornerRoom(
    k,
    [
      [-0.82, 9.64],
      [-1.843, 2.292],
      [0, 0],
      [15.367, 0],
      [14.49, 9.64],
    ],
    h,
    '#d2ba91',
    '#b2a18a'
  )
  for (const x of [1.76, 5.69, 9.56, 13.42]) {
    for (const z of [-2.19, -6.67]) {
      k.box(x, h - 0.052, z, 0.164, 0.104, 3.25, iron)
      quad(
        k,
        [x - 0.065, h - 0.113, z - 1.58],
        [x + 0.065, h - 0.113, z - 1.58],
        [x + 0.065, h - 0.113, z + 1.58],
        [x - 0.065, h - 0.113, z + 1.58],
        'light:#fff1dc'
      )
    }
  }
  k.at(0.52, 0, -6.45, 0.96, () => counter(k, 2.165, '#62452e', '#272c28'))
  k.at(2.51, 0, -8.22, 0, () => deli(k, 3.22))
  k.at(12.92, 0, -2.85, 0, () => deli(k, 3.21))
  for (const x of [1.94, 6.28, 10.64, 13.08]) k.at(x, 0, -9.487, 0, () => wineRack(k, 2.12, '#5d3e2d'))
  // Low front islands leave a view through to the deli and wine.
  for (const [i, x] of [2.28, 6.03, 9.81].entries()) {
    k.at(x, 0, -1.056, 0, () => (i === 1 ? bottleStand(k, 1.71, oak) : packetsStand(k, 1.7, oak, i)))
    k.at(x + 0.024, 0, -4.15, -Math.PI / 2, () => packetsStand(k, 2.884, oak, i, 4))
    k.at(x + 0.024, 0, -2.37, 0, () => packetsStand(k, 1.29, oak, i + 2))
  }
  k.at(-0.806, 0, -4.304, -1.432, () => bottleStand(k, 1.892, oak))
  k.at(6.58, 0, -7.12, 0, () => packetsStand(k, 2.74, oak, 3, 4))
  k.at(10.44, 0, -7.12, 0, () => packetsStand(k, 2.74, oak, 4, 4))
  k.at(13.45, 0, -5.02, 0, () => packetsStand(k, 2.21, oak, 5, 4))
}

// Low crates over a stack of cartons in the last window before the corner.
function crates(k: Kit) {
  k.box(0, 0.378, 0, 1.877, 0.756, 0.686, '#785939')
  for (const [i, colour] of ['#7fad52', '#eb9b39', '#b54228'].entries()) {
    const x = (i - 1) * 0.627
    k.box(x, 0.836, 0, 0.599, 0.16, 0.636, '#4c6854')
    for (let j = 0; j < 6; j++) {
      // Only the rounded crown of each fruit breaks the rim of the crate.
      const u = x + ((j % 3) - 1) * 0.174
      const z = j < 3 ? -0.111 : 0.131
      const y = j < 3 ? 1.058 : 1.018
      const edge = (a: number, radius: number, h: number): Point => [
        u + radius * Math.cos(a),
        h,
        z + radius * Math.sin(a),
      ]
      for (let a = 0; a < 6; a++) {
        const t = (a * Math.PI) / 3,
          v = ((a + 1) * Math.PI) / 3
        const left = edge(v, 0.069, y - 0.034),
          right = edge(t, 0.069, y - 0.034)
        quad(k, edge(v, 0.087, 0.916), edge(t, 0.087, 0.916), right, left, colour)
        k.tri([u, y, z], left, right, colour)
      }
    }
    k.box(x, 0.833, 0.325, 0.6, 0.041, 0.024, '#9e966b')
    panel(k, x, 0.824, 0.339, 0.154, 0.076, chalk)
  }
}

// Matching fronts with a single open shop floor. The arrangement of the
// grocery aisles and the goods in the second window are estimates.
// https://capturingcambridge.org/mill-road-area/mill-road/108-mill-road/
export function choMeeMarket(k: Kit, w: number, head: number) {
  room(k, { l: 0.131, r: w - 0.12, skew: 0.205, depth: 7.15, head, tint: '#d6c9a7', floor: '#c9ba9f' })
  const green = '#416b52'
  for (const x of [1.711, 4.874, 7.468, 9.9]) {
    for (const z of [-1.17, -5.93]) k.box(x, head - 0.047, z, 0.033, 0.094, 0.029, iron)
    k.box(x, head - 0.128, -3.55, 0.133, 0.068, 5.88, '#90877a')
    k.box(x, head - 0.17, -3.55, 0.088, 0.017, 5.8, 'light:#ffefcf')
  }
  k.at(1.36, 0.025, -0.606, 0, () => packetsStand(k, 1.683, green, 6))
  k.at(4.935, 0.025, -0.574, 0, () => bottleStand(k, 1.574, green))
  k.at(10.831, 0.025, -0.698, 0, () => crates(k))
  k.at(1.414, 0.025, -2.231, Math.PI / 2, () => counter(k, 1.925, green, '#e3d9be'))
  // Interlock the pale sacks under two contrasting bands.
  k.box(7.588, 0.306, -0.624, 1.82, 0.562, 0.65, '#89693e')
  for (let j = 0; j < 4; j++) {
    for (const s of [-1, 1]) {
      const x = 7.6 + s * 0.411 + (j % 2 ? 0.043 : -0.045)
      k.box(x, 0.687 + j * 0.2, -0.579, 0.795, 0.2, 0.552, chalk)
      panel(k, x, 0.691 + j * 0.2, -0.301, 0.423, 0.113, s > 0 ? '#b53a29' : '#347355')
    }
  }
  for (const [i, x] of [1.548, 4.285, 7, 9.544].entries()) {
    k.at(x, 0.025, -6.89, 0, () => packetsStand(k, 2.45, green, i, 4))
    if (!i) continue
    k.at(x, 0.025, -4.276, -Math.PI / 2, () => packetsStand(k, 2.61, '#a4a597', i + 3, 4))
    k.at(x, 0.025, -2.621, 0, () => packetsStand(k, 1.092, green, i))
    // Bold aisle markers above the stocked shelving.
    k.box(x, 2.161, -2.978, 0.064, 0.121, 0.067, iron)
    k.box(x, 2.309, -2.945, 1.046, 0.232, 0.071, '#b83228')
    k.box(x, 2.303, -2.903, 0.744, 0.039, 0.016, '#e2c88b')
  }
}
