import type { Kit } from '../kit'
import { panel } from './botolphMasonry'
import { bistro, lining } from './displayJoinery'
import { cornerRoom } from './petersfieldBars'
import { bottles } from './regentBars'

// Parker’s Tavern. The library fireplace, glazed bar and brasserie are
// pictured together in Hospitality Interiors, May–June 2019, pp. 50–51.
// https://chelsom.co.uk/site/uploads/2025/04/83-Hospitality-Interiors-May-June-2019-pages-46-57.pdf#page=5
// https://universityarms.com/press/hospitality-design/
// Profiles and sizes are estimates. The library furnishings are inferred.
const walnut = '#482d25'
const oak = '#764327'
const brass = 'metal:#c6a475'
const bronze = 'metal:#826035'
const teal = '#30605a'
const oxblood = '#993029'
const mustard = '#c28d3e'
const blue = '#a6bdb5'
const ivory = '#f6eee1'
const lamp = 'light:#ffe4ae'
const black = '#272727'
const sides = [-1, 1]

function chandelier(k: Kit, ceiling: number, radius: number) {
  const y = ceiling - 0.85
  k.cyl(0, ceiling - 0.026, 0, 0.119, 0.094, 0.052, bronze, 10)
  k.rod(0, ceiling - 0.031, 0, 0, y + 0.4, 0, 0.019, brass)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    const x = radius * Math.cos(a),
      z = radius * Math.sin(a)
    k.rod(x, y, z, radius * Math.cos(a + Math.PI / 6), y, radius * Math.sin(a + Math.PI / 6), 0.024, bronze, 6)
    if (i % 4 === 0) k.rod(x, y, z, 0, y + 0.43, 0, 0.01, brass, 5)
    if (i % 2 === 0) {
      k.cyl(x, y - 0.044, z, 0.037, 0.056, 0.095, brass, 8)
      k.ball(x, y - 0.157, z, 0.105, 0.105, 0.105, lamp)
    }
  }
}

function banker(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.015, z, 0.081, 0.105, 0.03, bronze, 10)
  k.box(x, y + 0.205, z, 0.021, 0.376, 0.021, brass)
  k.cyl(x, y + 0.398, z, 0.078, 0.078, 0.312, brass, 8, 0, 0, Math.PI / 2)
  k.box(x, y + 0.321, z, 0.266, 0.022, 0.095, lamp)
}

function teaTable(k: Kit) {
  for (const x of [-0.36, 0.36]) {
    k.box(x, 0.035, 0, 0.43, 0.07, 0.395, walnut)
    k.cyl(x, 0.221, 0, 0.061, 0.091, 0.347, walnut, 8)
  }
  k.box(0, 0.424, 0, 1.186, 0.088, 0.57, oak)
  k.cyl(0, 0.662, 0, 0.011, 0.011, 0.388, brass, 8)
  for (let row = 0; row < 3; row++) {
    const y = 0.481 + row * 0.139
    const r = 0.171 - row * 0.025
    k.cyl(0, y, 0, r, r - 0.013, 0.026, ivory, 10)
    for (const s of sides)
      k.cyl(s * r * 0.52, y + 0.046, 0, 0.048, 0.047, 0.068, ['#bd7548', '#eca392', '#7e493c'][row], 8)
  }
  for (const s of sides) {
    k.cyl(s * 0.38, 0.477, 0, 0.107, 0.089, 0.018, ivory, 10)
    k.cyl(s * 0.38, 0.525, 0, 0.063, 0.042, 0.085, ivory, 10)
    k.cyl(s * 0.38, 0.568, 0, 0.053, 0.052, 0.005, '#91512c', 10)
  }
}

// A dark panelled hearth with a triangular pediment, stepped mantel and
// a recessed grate. The ember colour uses the shared unlit finish.
function hearth(k: Kit, w: number, d: number, h: number) {
  const z = d / 2
  k.box(0, h / 2, -0.14, w, h, d - 0.28, walnut)
  k.box(0, 0.573, z - 0.254, 1.23, 1.146, 0.092, '#18171a')
  k.box(0, 0.077, z - 0.152, w - 0.126, 0.154, 0.304, 'portland:#b8ab97')
  for (const s of sides) {
    k.box(s * 0.733, 0.682, z - 0.143, 0.237, 1.238, 0.246, oak)
    k.box(s * 0.733, 0.687, z - 0.028, 0.146, 1.078, 0.055, walnut)
    k.box(s * w * 0.436, 1.818, z - 0.205, w * 0.092, 2.776, 0.132, oak)
    k.rod(0, h - 0.122, z - 0.149, s * w * 0.458, h - 0.659, z - 0.149, 0.051, oak, 6)
  }
  k.box(0, 1.202, z - 0.141, 1.767, 0.175, 0.22, walnut)
  k.box(0, 1.329, z - 0.154, 1.883, 0.084, 0.308, oak)
  k.tri([-w * 0.455, h - 0.656, z - 0.185], [w * 0.455, h - 0.656, z - 0.185], [0, h - 0.123, z - 0.185], oak)
  k.box(0, h - 0.658, z - 0.175, w - 0.099, 0.081, 0.2, oak)
  k.box(0, 0.245, z - 0.149, 0.895, 0.157, 0.087, '#562a21')
  k.box(0, 0.317, z - 0.095, 0.732, 0.032, 0.035, 'light:#f98b42')
  for (let i = -3; i <= 3; i++) k.box(i * 0.145, 0.332, z - 0.061, 0.018, 0.356, 0.019, black)
  k.box(0, 0.485, z - 0.061, 0.977, 0.027, 0.03, black)
}

function bookcase(k: Kit) {
  const bindings = [oxblood, teal, '#2c3544', '#b67846', '#864b34', '#484e54', '#aa8c66']
  k.box(0, 1.51, -0.12, 2.08, 3.02, 0.08, walnut)
  k.box(0, 0.3, 0, 2.08, 0.6, 0.35, oak)
  for (const s of sides) k.box(s * 1.012, 1.51, 0, 0.056, 3.02, 0.37, oak)
  for (let row = 0; row < 6; row++) {
    const y = 0.618 + 0.395 * row
    k.box(0, y, 0, 1.97, 0.043, 0.35, oak)
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.16,
        h = 0.265 + 0.018 * ((i + 3 * row) % 5)
      k.box(x, y + 0.022 + h / 2, 0.026, 0.151, h, 0.202, bindings[(i + row * 2) % bindings.length])
      if ((i + row) % 3) panel(k, x, y + 0.094, 0.131, 0.139, 0.015, '#d5b07c')
    }
  }
  k.box(0, 3.009, 0, 2.14, 0.083, 0.42, oak)
}

export function parkersTavern(k: Kit) {
  // Drive-side coordinates. Follow the pavilion's bow under the three
  // rounded windows, stopping short of the return to the garden.
  cornerRoom(
    k,
    [
      [10.62, -0.04],
      [25.39, -0.04],
      [25.36, -1.57],
      [26.05, -4.45],
      [25.93, -7.25],
      [25.29, -9.01],
      [10.62, -9.01],
    ],
    5,
    4.22,
    blue,
    '#a47b58'
  )
  k.at(12.78, 0, -8.66, 0, () => bottles(k, 3.04))
  k.box(12.78, 0.519, -6.99, 3.34, 1.038, 0.74, walnut)
  k.box(12.78, 1.076, -6.99, 3.48, 0.076, 0.814, oak)
  k.sign(12.78, 2.614, -8.88, 2.88, 0.42, 'PARKER’S TAVERN', teal, ivory, 0, { font: 'Georgia,serif' })
  for (const x of [11.58, 13.98]) banker(k, x, 1.114, -6.99)
  // Host stand inside the crossed glass doors.
  k.box(11.52, 0.492, -2.21, 0.97, 0.984, 0.587, teal)
  k.box(11.52, 1.03, -2.21, 1.057, 0.092, 0.644, oak)
  banker(k, 11.18, 1.076, -2.21)
  k.box(11.59, 1.091, -2.21, 0.29, 0.03, 0.21, ivory, 0, -0.13)
  k.at(20.43, 0, -8.46, 0, () => hearth(k, 2.64, 0.72, 3.52))
  for (const x of [17.94, 22.91]) k.at(x, 0, -8.65, 0, () => bookcase(k))
  for (const x of [12.78, 20.43]) k.at(x, 0, -4.37, 0, () => chandelier(k, 4.22, 0.81))
  for (const x of [17.19, 21.24])
    k.at(x, 0, -2.44, 0, () => {
      k.box(0, 0.184, -0.71, 2.29, 0.368, 0.695, walnut)
      k.box(0, 0.389, -0.71, 2.32, 0.18, 0.72, teal)
      k.box(0, 0.657, -1.012, 2.48, 0.574, 0.19, teal)
      for (const s of sides) {
        k.box(s * 1.14, 0.509, -0.71, 0.2, 0.374, 0.749, teal)
        k.box(s * 0.673, 0.662, -0.802, 0.41, 0.417, 0.143, s > 0 ? mustard : oxblood, -0.18, 0, 0.1)
      }
      k.at(0, 0, 0.156, 0, () => teaTable(k))
    })
  for (const z of [-2.48, -5.69]) k.at(24.27, 0, z, Math.PI / 2, () => bistro(k, walnut, mustard))
}

// Mandela House. The public service counter, advice kiosk and seating
// are documented. Finishes and furniture are inferred from the blue
// doors and window notices in w191546285 and the council photographs.
// https://democracy.cambridge.gov.uk/documents/s12281/Customer%20Access%20Strategy.pdf#page=3 (2012)
// https://democracy.cambridge.gov.uk/documents/g610/Public%20reports%20pack%2019th-Sep-2012%2018.00%20Civic%20Affairs.pdf?T=10#page=191
// https://www.cambridge.gov.uk/council-offices (December 2026)
// https://www.citizensadvice.org.uk/about-us/contact-us/local-citizens-advice/001Rz00000oDIwqIAG/
const council = '#294f75'
const silver = 'metal:#acb4b6'

function waiting(k: Kit, w: number, h: number) {
  const n = Math.max(2, Math.floor(w / 0.553))
  const span = (w - 0.042) / n
  k.box(0, h - 0.109, 0, w - 0.128, 0.104, 0.088, silver)
  for (const s of sides) {
    k.box(s * w * 0.378, h / 2 - 0.057, 0, 0.077, h - 0.114, 0.069, silver)
    k.box(s * w * 0.378, 0.03, 0, 0.094, 0.06, 0.473, silver)
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * span
    const fabric = i % 3 ? council : '#347682'
    k.box(x, h - 0.042, 0.033, span - 0.028, 0.084, 0.437, fabric)
    k.box(x, h + 0.172, -0.196, span - 0.028, 0.451, 0.074, fabric, -0.15)
  }
}

function serviceDesk(k: Kit, w: number, h: number) {
  const depth = 0.77
  k.box(0, h - 0.028, 0, w, 0.056, depth, '#d6ba91')
  for (const s of sides)
    k.box(s * (w / 2 - 0.054), (h - 0.056) / 2, 0, 0.092, h - 0.056, depth - 0.035, '#d3d9dc')
  k.box(0, (h - 0.054) / 2, depth / 2 - 0.045, w - 0.104, h - 0.054, 0.052, council)
  k.box(0, h - 0.159, depth / 2 - 0.016, w - 0.183, 0.039, 0.012, '#81b8c2')
}

function screen(k: Kit, h: number) {
  k.box(0, h + 0.015, -0.072, 0.282, 0.03, 0.189, black)
  k.box(0, h + 0.117, -0.101, 0.067, 0.215, 0.037, black)
  k.box(0, h + 0.309, -0.079, 0.496, 0.318, 0.042, black)
  k.box(0, h + 0.313, -0.054, 0.458, 0.269, 0.009, 'light:#e6eeea')
  k.box(0, h + 0.414, -0.048, 0.456, 0.057, 0.004, council)
  for (const s of sides) k.box(s * 0.107, h + 0.29, -0.048, 0.187, 0.103, 0.005, s < 0 ? '#7faabc' : '#cc916e')
  k.box(0, h + 0.013, 0.165, 0.421, 0.026, 0.143, black)
}

function leaflets(k: Kit) {
  const width = 1.46,
    count = 5
  k.box(0, 0.895, -0.09, width, 1.79, 0.045, '#c5cace')
  for (const s of sides) k.box((s * width) / 2, 0.895, 0, 0.048, 1.79, 0.261, silver)
  const paper = ['#90acbc', '#d4c38a', '#b65249', '#5b8684']
  for (let row = 0; row < 4; row++) {
    const y = 0.237 + row * 0.315
    k.box(0, y - 0.021, 0.013, width, 0.042, 0.229, '#9aa6aa')
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5 - count / 2) * (width / count)
      k.box(x, y + 0.126, 0.039, 0.182, 0.252, 0.08, paper[(row + i) % 4])
      k.box(x, y + 0.192, 0.081, 0.141, 0.042, 0.006, ivory)
    }
  }
  k.box(0, 1.646, 0, width, 0.216, 0.19, council)
  k.sign(0, 1.646, 0.098, Math.min(1.36, width), 0.178, 'Citizens Advice', council, ivory, 0, {
    border: false,
  })
}

export function mandelaHouse(k: Kit) {
  // The centre is set back under its curved fascia. The tall side window
  // groups belong to the advice desks, behind suspended notices.
  for (const [x, w] of [
    [10.99, 13.96],
    [35.16, 13.84],
  ]) {
    k.at(x, 0, -0.062, 0, () => lining(k, w, 3.43, 6.18, '#e7e7dc', '#929d9d'))
    for (const s of sides) {
      const u = x + 3.12 * s
      k.at(u, 0, -3.11, 0, () => serviceDesk(k, 1.88, 0.781))
      k.at(u - 0.36, 0, -3.11, 0, () => screen(k, 0.781))
      k.at(u, 0, -4.05, 0, () => waiting(k, 1.16, 0.456))
      k.box(u, 1.35, -6.063, 2.96, 2.7, 0.168, '#cdd8db')
      for (let i = 0; i < 4; i++) {
        const v = u + (i - 1.5) * 0.708
        k.box(v, 1.33, -5.96, 0.688, 2.62, 0.04, '#b3c6c9')
        k.box(v + 0.28, 1.1, -5.918, 0.025, 0.23, 0.048, silver)
      }
    }
    k.at(x, 0, -4.34, 0, () => leaflets(k))
    k.at(x, 0, -1.48, Math.PI, () => waiting(k, 2.9, 0.46))
  }
  k.at(22.95, 0, -1.52, 0, () => lining(k, 8.67, 3.35, 6.92, '#e5e3d9', '#878d94'))
  k.box(23.2, 0.007, -2.47, 2.28, 0.014, 1.7, '#485761')
  for (const x of [22.31, 24.09])
    k.at(x, 0, -6.5, 0, () => {
      serviceDesk(k, 1.758, 0.815)
      screen(k, 0.815)
    })
  k.sign(23.2, 2.01, -8.38, 3.85, 0.493, 'Customer Service Centre', council, ivory, 0, { border: false })
  k.at(19.17, 0, -4.1, Math.PI / 2, () => waiting(k, 3.31, 0.456))
  k.at(20.07, 0, -6.77, 0, () => leaflets(k))
  for (const z of [-3.22, -4.56])
    k.at(26.52, 0, z, -Math.PI / 2, () => {
      serviceDesk(k, 1.24, 0.963)
      screen(k, 0.963)
    })
}
