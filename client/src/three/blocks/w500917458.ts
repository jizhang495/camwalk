import type { Kit } from '../kit'
import { counter, shelves } from './displayJoinery'
import { paradeRoom, plate } from './paradeDisplays'
import type { BuildingDetail } from './types'
import { paradeDormer } from './paradeRoofs'

// https://historicengland.org.uk/listing/the-list/list-entry/1126178
// https://curatingcambridge.co.uk/pages/university-of-cambridge-museums-shop
// https://museums.cam.ac.uk/museum-shops
const timber = '#302c28'
const ivory = '#f6f3e9'
const black = '#1f2223'
const sides = [-1, 1]
const type = { font: 'Arial', weight: 700, height: 0.92, border: false }

function display(k: Kit, x: number, span: number, left: boolean) {
  const covers = ['#697442', '#b35234', '#197079', '#dfa63b', '#9b5769', '#3c4c65']
  k.box(x, 0.327, 0.205, span, 0.516, 0.38, black)
  k.box(x, 0.32, 0.399, span - 0.11, 0.392, 0.028, ivory)
  const labels = left
    ? ['Museum of Classical Archaeology', 'Kettle’s Yard', 'Museum of Zoology']
    : ['Whipple Museum', 'Botanic Garden', 'Sedgwick Museum of Earth Sciences']
  for (let i = 0; i < labels.length; i++)
    k.sign(x, 0.443 - i * 0.12, 0.421, span - 0.161, 0.115, labels[i], ivory, black, 0, type)
  // A narrow stand and twin feet carry the circular racks above the sill.
  for (const s of sides) k.box(x + 0.218 * s, 0.632, 0.219, 0.061, 0.149, 0.094, black)
  // Circular iron display racks with books, ceramics and botanical prints.
  for (const s of sides) {
    const r = 0.729 + s * 0.023
    for (let i = 0; i < 24; i++) {
      const angle = (i * Math.PI) / 12
      k.box(
        x + r * Math.sin(angle),
        1.401 + r * Math.cos(angle),
        0.218,
        0.203,
        0.024,
        0.081,
        black,
        0,
        0,
        -angle
      )
    }
  }
  for (let row = 0; row < 3; row++) {
    const y = 0.941 + row * 0.441
    const width = row === 1 ? 1.453 : 1.208
    k.box(x, y, 0.232, width, 0.033, 0.26, '#c6a578')
    for (let i = 0; i < 5; i++) {
      const u = x + ((i - 2) * width) / 5
      const colour = covers[(i + 2 * row + (left ? 0 : 3)) % covers.length]
      if (row === 2 || (row === 0 && i % 2)) {
        k.cyl(u, y + 0.081, 0.246, 0.068, 0.066, 0.13, colour)
        k.cyl(u, y + 0.148, 0.246, 0.069, 0.069, 0.011, ivory)
        k.ball(u + 0.07, y + 0.089, 0.24, 0.033, 0.04, 0.015, colour)
      } else {
        k.box(u, y + 0.169, 0.216, 0.213, 0.307, 0.053, colour, -0.123)
        k.box(u, y + 0.167, 0.251, 0.173, 0.26, 0.016, ivory, -0.123)
        if (left || i % 2) k.rod(u - 0.041, y + 0.073, 0.281, u + 0.037, y + 0.242, 0.266, 0.007, '#677946')
        if (left || i % 2) {
          k.ball(u + 0.037, y + 0.216, 0.27, 0.042, 0.051, 0.011, colour)
          k.box(u - 0.014, y + 0.152, 0.283, 0.022, 0.061, 0.009, '#597243', 0, 0, 0.744)
        } else {
          for (const s of sides) k.ball(u + 0.039 * s, y + 0.196, 0.275, 0.034, 0.054, 0.013, colour)
          k.box(u, y + 0.193, 0.29, 0.019, 0.075, 0.009, black)
        }
      }
    }
  }
}

function museumShop(k: Kit, w: number) {
  paradeRoom(k, w, 2.624, 5.51, 0.155, '#f0e9db', 'weatheredOak:#c09d7e')
  const covers = ['#7a883b', '#bb6243', '#27525d', '#ce9847', '#834760']
  k.at(-2.319, 0, -2.254, Math.PI / 2 + 0.154, () => shelves(k, 2.821, ivory, covers, 5))
  k.at(-1.281, 0, -4.478, 0, () => counter(k, 2.354, black, '#c5a176'))
  // A set of framed botanical plates at the back of the print section.
  for (let i = 0; i < 4; i++) {
    const x = -2.456 + 1.064 * i
    k.box(x, 1.707, -5.479, 0.834, 1.091, 0.052, timber)
    k.box(x, 1.707, -5.448, 0.779, 1.031, 0.019, ivory)
    k.box(x, 1.605, -5.433, 0.021, 0.636, 0.012, '#66703e')
    for (const s of sides)
      k.box(x + s * 0.086, 1.555 + s * 0.055, -5.421, 0.097, 0.231, 0.015, '#607b4d', 0, 0, -s * 0.78)
    k.cyl(x, 1.93, -5.419, 0.148, 0.148, 0.02, covers[i], 8, Math.PI / 2)
    k.cyl(x, 1.93, -5.405, 0.061, 0.061, 0.014, '#edd598', 8, Math.PI / 2)
  }
  // Graduated plinths of studio ceramics behind the circular window racks.
  for (let i = 0; i < 3; i++) {
    const x = 1.085 - 0.235 * i
    const z = -1.062 - 0.792 * i
    const y = 0.732 + 0.189 * i
    k.box(x, y / 2, z, 0.671, y, 0.661, ivory)
    k.box(x, y + 0.021, z, 0.728, 0.042, 0.712, '#c6a578')
    k.cyl(x, y + 0.18, z, 0.185, 0.119, 0.276, covers[i + 1], 12)
    k.cyl(x, y + 0.397, z, 0.091, 0.185, 0.158, covers[i + 1], 12)
    k.cyl(x, y + 0.512, z, 0.089, 0.091, 0.073, covers[i + 1], 12)
    k.cyl(x, y + 0.55, z, 0.072, 0.072, 0.006, timber, 12)
  }
}

function museums(k: Kit, w: number, h: number) {
  paradeDormer(k, 0, h)
  k.box(0, (3.31 + h) / 2, 0.042, w, h - 3.31, 0.096, ivory)
  for (const y of [3.409, 5.763, h - 0.123]) k.box(0, y, 0.126, w, 0.214, 0.182, timber)
  for (const s of sides) {
    for (const x of [1.451, w / 2 - 0.094]) k.box(s * x, (h + 3.35) / 2, 0.13, 0.18, h - 3.35, 0.157, timber)
    for (const y of [4.6, 6.861]) k.box(s * 1.945, y, 0.142, 0.136, 2.251, 0.142, timber, 0, 0, s * 0.42)
  }
  for (const y of [4.632, 6.886]) {
    k.box(0, y, 0.128, 2.824, 1.629, 0.148, timber)
    k.box(0, y, 0.206, 2.623, 1.454, 0.048, 'leaded:#68747b')
    for (let i = -2; i <= 2; i++) k.box(i * 0.656, y, 0.258, 0.074, 1.501, 0.11, timber)
    k.box(0, y + 0.335, 0.251, 2.703, 0.069, 0.106, timber)
    k.box(0, y - 0.822, 0.229, 2.969, 0.125, 0.312, timber)
  }
  k.at(0, 0.106, 0, 0, () => museumShop(k, w))
  k.box(0, 1.566, 0.146, 1.142, 2.317, 0.009, plate)
  k.box(0, 0.053, 0.224, w, 0.106, 0.462, '#a49f92')
  k.box(0, 3.016, 0.191, w, 0.6, 0.405, black)
  // The lettering runs across the dark fascia above the display hoops.
  // https://www.geograph.org.uk/photo/7393546
  k.sign(0, 3.016, 0.401, w - 0.449, 0.281, 'UNIVERSITY OF CAMBRIDGE MUSEUMS SHOP', 'transparent', ivory, 0, {
    ...type,
    tracking: 0.018,
    weight: 500,
    font: 'Georgia, serif',
  })
  for (const s of sides) {
    k.box(s * (w / 2 - 0.094), 1.424, 0.201, 0.188, 2.754, 0.449, black)
    k.box(s * 0.616, 1.433, 0.21, 0.104, 2.712, 0.398, black)
    const span = w / 2 - 0.856
    const centre = s * (0.668 + span / 2)
    display(k, centre, span, s < 0)
    k.box(centre, 1.652, 0.376, span, 2.154, 0.009, plate)
    k.box(centre, 2.257, 0.361, span, 0.076, 0.064, black)
    k.box(centre, 2.645, 0.122, span - 0.112, 0.061, 0.105, 'light:#ffebba')
  }
  k.box(0, 2.267, 0.209, w, 0.088, 0.361, black)
  k.box(0, 0.261, 0.153, 1.143, 0.327, 0.158, black)
  k.rod(0.442, 0.918, 0.269, 0.442, 1.459, 0.269, 0.024, 'metal:#c0ab81')
  for (const y of [0.958, 1.419]) k.box(0.442, y, 0.178, 0.041, 0.042, 0.179, black)
}

export default {
  id: 'w500917458',
  // The shared building outline covers the frontage of No. 19 as well.
  shopOpenings: [
    { from: [22.13, -97.69], to: [21.27, -92.68], head: 2.73 },
    { from: [22.98, -102.44], to: [22.13, -97.69], head: 2.89, districtOnly: true },
  ],
  name: 'University Museums Shop',
  aliases: ['18 King’s Parade', 'University of Cambridge Museums Shop'],
  view: [15.07, -96.28, 21.7, -95.18, 3.4],
  facade(k, { w, h, x, yaw, b }) {
    if (x > 23 || Math.sin(yaw) > -0.95) return false
    // Straightening merges the frontage of 18 with the overlapping footprint
    // of 19. Measure from the southern corner back to the shared jamb.
    if (b[1] > -97.69) {
      const span = Math.hypot(b[0] - 22.13, b[1] + 97.69)
      k.at((w - span) / 2, 0, 0, 0, () => museums(k, span, h))
    }
    return true
  },
} satisfies BuildingDetail
