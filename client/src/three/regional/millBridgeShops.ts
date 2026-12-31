import type { Kit } from '../kit'
import { counter, lining } from '../blocks/displayJoinery'
import { spray } from '../blocks/planting'
import { bar } from './kingstonTerraces'
import { ellipse, panel, quad } from './millPanels'
import { taper } from './millSpiceWindows'
import { cup, shelves } from './shopProps'
import { turned, type Profile } from './turnedStone'

const cream = '#ede6d3'
const oak = '#ad8058'
const sage = '#69837b'
const green = '#285d46'
const dark = '#353b3b'
const steel = 'metal:#a7afb1'
const quarter = Math.PI / 2
const stock = ['#ce713f', '#347573', '#d7b056', '#ae3737', '#789349', '#425c89', '#eadbb8']

// The three double chillers share a plinth and shelves across the back
// of the shop. Only the front halves of the drinks show down the aisle.
function chillers(k: Kit) {
  k.box(0, 1.06, -0.16, 4.55, 2.12, 0.18, dark)
  k.box(0, 0.106, 0.11, 4.55, 0.212, 0.371, steel)
  for (const i of [-1, 0, 1]) {
    const centre = i * 1.52
    k.box(centre, 2.02, 0.115, 1.51, 0.204, 0.372, i ? green : '#8e3932')
    panel(k, centre, 1.901, 0.27, 1.43, 0.026, 'light:#e5f2f5')
    for (const x of [-0.068, 0.068]) k.box(centre + x, 1.1, 0.328, 0.033, 0.42, 0.062, dark)
  }
  for (let i = -3; i <= 3; i++)
    bar(k, [i * 0.75 - 0.017, i * 0.75 + 0.017], [0.212, 1.918], [-0.07, 0.289], steel, 'lr')
  for (let row = 0; row < 4; row++) {
    const y = 0.25 + row * 0.416
    bar(k, [-2.25, 2.25], [y - 0.04, y], [-0.07, 0.27], cream, 'tb')
    for (let i = 0; i < 24; i++) {
      const x = (i - 11.5) * 0.1875
      taper(k, x, y + 0.131, 0.155, 0.052, 0.076, 0.262, stock[Math.floor((i % 8) / 2) + row])
      panel(k, x, y + 0.286, 0.18, 0.058, 0.048, cream)
      panel(k, x, y + 0.136, 0.22, 0.096, 0.086, cream)
    }
  }
}

// Five courses of cartons, with lit headers above the side aisles.
function grocery(k: Kit, w: number, tint: string) {
  shelves(k, w, cream, stock, 5)
  k.box(0, 2.16, 0.025, w, 0.151, 0.312, tint)
  panel(k, 0, 2.09, 0.185, w - 0.1, 0.017, 'light:#fff2db')
}

function bottles(k: Kit, x: number, y: number, z: number, window: boolean) {
  const hues = ['#443a2e', '#414931', '#343532', '#714034']
  const count = window ? 8 : 7
  for (let i = 0; i < count; i++) {
    const u = x + (i - (count - 1) / 2) * 0.143,
      h = 0.207 + (i % 3) * 0.012,
      tint = hues[i % 4]
    if (window) {
      const bottle: Profile = [
        [0.048, 0],
        [0.048, h - 0.023],
        [0.019, h],
        [0.019, h + 0.094],
        [0, h + 0.094],
      ]
      turned(k, bottle, u, y, z, 1, tint, 6)
    } else {
      taper(k, u, y + h / 2, z, 0.046, 0.048, h, tint)
      taper(k, u, y + h + 0.047, z, 0.019, 0.019, 0.094, tint)
    }
    panel(k, u, y + 0.107, z + 0.045, 0.072, 0.097, i % 3 ? '#eddeb2' : '#ad704c')
  }
}

// Both rooms fit between the existing side walls and stop short of the
// shared rear yard. The origin is the left jamb, at the foot of the glass.
// The shutter in Hugh Venables' August 2025 photograph is lowered.
// https://www.geograph.org.uk/photo/8157695
// The off-licence particulars separate the warehouse from the shop.
// https://www.rightbiz.co.uk/buy_business/for_sale/505406_cambridgeshire.html
// The public aisle, chiller bank and checkout positions are inferred.
export function mrGeorge(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w, h, 9.25, '#d8d6c7', '#a39685'))
  k.at(w / 2, 0, -8.9, 0, () => chillers(k))
  for (const z of [-1.91, -4.54, -7.17]) k.at(0.231, 0, z, quarter, () => grocery(k, 2.59, green))
  k.at(w - 0.228, 0, -6.97, -quarter, () => grocery(k, 2.95, '#a05029'))

  // The checkout is behind the right window, facing across the aisle.
  k.at(w - 1.151, 0, -2.392, -quarter, () => counter(k, 1.59, green, dark))
  k.at(w - 0.245, 0, -2.95, -quarter, () => {
    k.box(0, 1.045, -0.178, 4.66, 2.09, 0.04, '#6d5943')
    for (let row = 0; row < 4; row++) {
      const y = 0.31 + row * 0.44
      k.box(0, y - 0.025, 0, 4.66, 0.05, 0.35, oak)
      for (const x of [-1.55, 0, 1.55]) bottles(k, x, y, 0.024, false)
    }
  })

  // Low cartons down the middle leave the illuminated fridges visible.
  k.box(w / 2, 0.3, -5.62, 0.792, 0.6, 3.004, green)
  const hues = ['#c78836', '#b04331', '#3f7456', '#355682', '#dabb5f']
  for (let j = 0; j < 6; j++)
    for (const side of [-1, 1])
      k.box(w / 2 + 0.19 * side, 0.73, -4.38 - j * 0.49, 0.36, 0.26, 0.457, hues[(j + side + 1) % hues.length])

  // A low drinks display and stacked tins behind the shutter guides.
  for (const [i, x] of [0.842, w - 0.842].entries()) {
    k.box(x, 0.252, -0.304, 1.29, 0.504, 0.453, i ? oak : green)
    k.box(x, 0.518, -0.304, 1.34, 0.028, 0.469, cream)
    if (i) {
      bottles(k, x, 0.532, -0.152, true)
      k.box(x, 0.643, -0.392, 1.27, 0.222, 0.202, oak)
      bottles(k, x, 0.754, -0.384, true)
    } else {
      for (let row = 0; row < 3; row++)
        for (let j = 0; j < 8 - 2 * row; j++) {
          const u = x + (j + row - 3.5) * 0.142
          const y = 0.631 + row * 0.198
          cup(k, u, y - 0.009, -0.2, 0.069, 0.069, 0.18, hues[(row + (j >> 1)) % 5], 8)
          cup(k, u, y + 0.09, -0.2, 0.07, 0.069, 0.018, steel, 8)
          panel(k, u, y, -0.129, 0.077, 0.059, cream)
        }
    }
  }
}

const petal = ['#de8f9a', '#ffe6b2', '#af4957', '#db9e38', '#be95bc', '#f8ece4']

// Folded, outward-facing heads. Fan the stems from the necks of the
// buckets, alternating tall stems with lower flowers and trailing leaves.
function bunch(k: Kit, x: number, y: number, z: number, seed: number, wrapped = false) {
  cup(k, x, y + 0.1325, z, 0.135, 0.099, 0.265, wrapped ? '#c79e6b' : steel, 8)
  cup(k, x, y + 0.2785, z, 0.14, 0.135, 0.027, wrapped ? '#94704b' : dark, 8)
  spray(k, x, y + 0.415, z - 0.083, 0.203)
  for (let j = 0; j < 7; j++) {
    const angle = seed + j * 2.4
    const u = x + Math.sin(angle) * 0.167
    const top = y + 0.539 + 0.121 * Math.cos(angle) + (seed % 3) * 0.042
    const v = z + 0.039 + (j % 3) * 0.039
    const flower = petal[(seed + (j % 3)) % petal.length]
    quad(
      k,
      [x - 0.007, y + 0.26, z],
      [x + 0.007, y + 0.26, z],
      [u + 0.007, top, v],
      [u - 0.007, top, v],
      '#42603d'
    )
    // A tilted cup, with a dipped petal between each pair of raised tips.
    const rim = (i: number): [number, number, number] => {
      const a = angle + (i * Math.PI) / 4
      const r = i % 2 ? 0.052 : 0.07
      return [u + r * Math.cos(a), top + 0.014 + 0.86 * r * Math.sin(a), v + 0.024 - 0.51 * r * Math.sin(a)]
    }
    for (let i = 0; i < 8; i++) k.tri([u, top, v], rim(i), rim(i + 1), flower)
    ellipse(k, u, top + 0.01, v + 0.03, 0.026, 0.022, '#ad6c28', 6)
  }
}

function plant(k: Kit, x: number, y: number, z: number, tint: string) {
  cup(k, x, y + 0.094, z, 0.123, 0.094, 0.188, tint, 7)
  cup(k, x, y + 0.208, z, 0.144, 0.123, 0.04, tint, 7)
  spray(k, x, y + 0.279, z - 0.056, 0.239)
}

function stand(k: Kit, x: number, top: number, z: number, w: number, depth: number) {
  k.box(x, top - 0.024, z, w, 0.048, depth, oak)
  for (const u of [-1, 1])
    for (const v of [-1, 1])
      k.box(x + u * (w / 2 - 0.064), top / 2, z + v * (depth / 2 - 0.054), 0.062, top, 0.062, '#78583c')
}

// Fresh flowers, plants, cards and vases. The low display stays below
// the transom in the three fixed panes, clear of the door on the right.
// https://cambsedition.co.uk/property/in-bloom/
export function flowerProject(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w, h, 9.22, '#e5dcca', '#927457'))
  stand(k, 1.746, 0.375, -0.282, 2.58, 0.401)
  stand(k, 1.746, 0.712, -0.748, 2.58, 0.458)
  for (let j = 0; j < 5; j++) {
    const x = 0.67 + j * 0.534
    if (j % 2) plant(k, x, 0.375, -0.265, j === 1 ? cream : '#bf6648')
    else bunch(k, x, 0.375, -0.265, j + 2)
    bunch(k, x, 0.712, -0.744, j, j % 2 === 0)
  }

  // Two planted shelves, a low central table and a wall of bud vases.
  for (const y of [0.55, 1.205]) {
    k.box(0.23, y - 0.029, -3.03, 0.377, 0.058, 3.32, oak)
    for (let i = 0; i < 6; i++)
      plant(k, 0.25, y, -1.69 - i * 0.536, [sage, '#ae5d3e', cream][(i + Math.round(y)) % 3])
  }
  stand(k, w / 2, 0.652, -4.746, 0.968, 2.762)
  for (let j = 0; j < 4; j++)
    for (const s of [-1, 1]) bunch(k, w / 2 + s * 0.232, 0.652, -3.735 - j * 0.674, j + s + 2, s > 0)
  const vase: Profile = [
    [0.103, 0],
    [0.089, 0.204],
    [0.046, 0.275],
    [0.046, 0.323],
  ]
  k.at(w - 0.24, 0, -3.7, -quarter, () => {
    for (const y of [0.63, 1.17]) {
      k.box(0, y - 0.022, 0, 3.4, 0.044, 0.385, oak)
      for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 0.365
        const tint = [cream, sage, '#c68770', '#e0b880'][i % 4]
        turned(k, vase, x, y, 0, 1, tint, 7)
      }
    }
  })

  // Wrapping station, rolls of kraft paper and greeting cards at the rear.
  k.at(w / 2, 0, -7.735, 0, () => counter(k, 3.11, sage, oak))
  for (let i = 0; i < 4; i++) {
    const x = w / 2 - 1.18 + 0.169 * i
    cup(k, x, 1.128, -7.77, 0.071, 0.071, 0.376, i % 2 ? '#a5794e' : '#d0a06a', 8)
  }
  for (let row = 0; row < 3; row++) {
    const y = 1.114 + row * 0.298
    k.box(w / 2, y, -9.094, 2.9, 0.031, 0.124, oak)
    for (let i = 0; i < 11; i++) {
      const x = w / 2 + (i - 5) * 0.253
      panel(k, x, y + 0.125, -9.094, 0.172, 0.219, petal[(i + row) % petal.length])
    }
  }
}
