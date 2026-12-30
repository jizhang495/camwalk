import type { Kit } from '../kit'
import { sheet } from './botolphMasonry'
import { counter } from './displayJoinery'
import { clothesRail, plate } from './paradeDisplays'
import type { BuildingDetail } from './types'

// https://www.ryderamies.co.uk/contact-us/
// https://www.varsity.co.uk/interviews/31069
// https://www.gpsmycity.com/attractions/ryder-amies-32582.html
// https://historicengland.org.uk/listing/the-list/list-entry/1100341
// Hugh Venables, 2 June 2016. Hats, collegiate colours and shield badges.
// https://commons.wikimedia.org/wiki/File:Ryder_%5E_Amies,_King%27s_Parade_-_geograph.org.uk_-_4994983.jpg
const oak = '#5b392a'
const polish = '#774e38'
const shadow = '#3e241c'
const gold = '#ffda84'
const stone = '#d9c6ab'
const white = '#f6efda'
const sides = [-1, 1]
const letters = { font: 'Georgia, serif', tracking: 0.037, height: 0.86, border: false }
const colours = ['#943734', '#323b62', '#e2be72', '#327069', '#a0d2ca', '#663252']

function sash(k: Kit, x: number, y: number, h: number) {
  k.box(x, y, 0.036, 1.319, h, 0.117, '#513e37')
  k.box(x, y, 0.096, 1.234, h - 0.04, 0.052, 'glass:#525b5f')
  for (const dx of [-0.592, 0.592]) k.box(x + dx, y, 0.146, 0.089, h, 0.078, white)
  for (const f of [-0.479, 0, 0.479]) k.box(x, y + f * h, 0.163, 1.264, 0.081, 0.058, white)
  k.box(x, y - h / 2 - 0.073, 0.12, 1.522, 0.146, 0.31, stone)
  for (let j = -5; j <= 5; j++)
    k.box(x + j * 0.134, y + h / 2 + 0.15, 0.055, 0.126, 0.294, 0.106, j ? '#a35337' : stone, 0, 0, -j * 0.061)
}

function ties(k: Kit, x: number, width: number) {
  for (let row = 0; row < 2; row++) {
    const y = 0.632 + 0.314 * row
    k.box(x, y, 0.219, width, 0.031, 0.223, polish)
    for (let i = 0; i < 8; i++) {
      const u = x + ((i - 3.5) * width) / 8
      const colour = colours[(row * 3 + i) % 6]
      k.box(u, y + 0.156, 0.211, width / 8 - 0.028, 0.27, 0.086, colour)
      k.box(u, y + 0.16, 0.264, width / 8, 0.041, 0.019, i % 2 ? gold : white, 0, 0, 0.52)
    }
  }
}

function blazer(k: Kit, x: number, colour: string) {
  k.cyl(x, 1.036, 0.219, 0.021, 0.021, 0.951, 'metal:#bc956e')
  k.cyl(x, 1.933, 0.215, 0.072, 0.089, 0.199, '#d4ae84')
  k.box(x, 1.473, 0.206, 0.412, 0.788, 0.159, colour)
  for (const side of sides) {
    k.box(x + side * 0.256, 1.501, 0.207, 0.124, 0.699, 0.129, colour, 0, 0, side * 0.129)
    k.box(x + side * 0.052, 1.73, 0.293, 0.102, 0.308, 0.026, white, 0, 0, -side * 0.27)
  }
  k.box(x, 1.719, 0.312, 0.052, 0.269, 0.021, '#952e39')
  for (const y of [1.31, 1.412, 1.514]) k.ball(x, y, 0.292, 0.019, 0.019, 0.017, gold)
}

function bay(k: Kit, x: number, width: number, legend: string, door = false) {
  const sill = door ? 0.107 : 0.591
  k.box(x, (3.05 + sill) / 2, door ? 0.106 : 0.355, width - 0.258, 3.05 - sill, 0.009, plate)
  k.box(x, -0.083, -0.065, width, 0.391, 0.136, shadow)
  k.box(x, 3.297, 0.203, width, 0.512, 0.413, oak)
  k.sign(x, 3.299, 0.424, width - 0.353, door ? 0.221 : 0.188, legend, 'transparent', gold, 0, letters)
  for (const s of sides) {
    const u = x + s * (width / 2 - 0.068)
    k.box(u, 1.747, 0.234, 0.134, 3.493, 0.436, oak)
    k.box(u, 1.481, 0.453, 0.105, 2.644, 0.051, '#73645a')
    k.box(u, 2.838, 0.4, 0.148, 0.084, 0.21, polish)
    k.box(u, 3.284, 0.247, 0.141, 0.484, 0.472, polish, 0.107)
    for (let i = 0; i < 6; i++) {
      const a = ((i + 0.5) * Math.PI) / 12
      k.box(
        u - s * (0.408 - 0.392 * Math.cos(a)),
        2.649 + 0.392 * Math.sin(a),
        0.315,
        0.137,
        0.133,
        0.181,
        polish,
        0,
        0,
        s * a
      )
    }
  }
  if (door) {
    k.sign(x, 2.751, 0.125, width - 0.411, 0.211, 'OLD SCHOOL COLOURS', shadow, gold, 0, letters)
    k.box(x, 0.056, 0.227, width - 0.252, 0.112, 0.463, stone)
    k.box(x, 2.442, 0.193, width - 0.24, 0.101, 0.181, oak)
    for (const y of [0.896, 1.485]) k.box(x + 0.386, y, 0.147, 0.033, 0.033, 0.097, 'metal:#c39957')
    k.rod(x + 0.386, 0.863, 0.19, x + 0.386, 1.518, 0.19, 0.027, 'metal:#c39957')
    return
  }
  k.box(x, 0.291, 0.19, width - 0.239, 0.58, 0.394, oak)
  k.box(x, 0.307, 0.395, width - 0.337, 0.38, 0.036, polish)
  k.box(x, 0.307, 0.418, width - 0.409, 0.308, 0.026, oak)
  k.box(x, 0.58, 0.232, width - 0.211, 0.065, 0.442, polish)
  // Small enamel shields on the display sills.
  const count = Math.floor(width / 0.248)
  for (let i = 0; i < count; i++) {
    const u = x + ((i + 0.5) / count - 0.5) * (width - 0.348)
    k.box(u, 0.487, 0.447, 0.111, 0.098, 0.027, gold)
    k.tri([u - 0.056, 0.438, 0.46], [u, 0.389, 0.46], [u + 0.056, 0.438, 0.46], gold)
    k.box(u, 0.487, 0.465, 0.077, 0.071, 0.014, colours[i % 6])
  }
  if (legend.startsWith('HOSIERS')) {
    ties(k, x, width - 0.261)
    k.box(x, 2.388, 0.091, width - 0.216, 0.104, 0.067, polish)
    for (let i = -1; i <= 1; i++) {
      const u = x + i * 0.419
      k.cyl(u, 2.369, 0.132, 0.172, 0.172, 0.026, '#c7a06b', 12, Math.PI / 2)
      k.cyl(u, 2.394, 0.179, 0.109, 0.115, 0.123, '#dfbc81', 12, Math.PI / 2)
      k.cyl(u, 2.39, 0.171, 0.117, 0.119, 0.046, shadow, 12, Math.PI / 2)
    }
    k.box(x, 1.246, 0.189, width - 0.279, 0.051, 0.291, polish)
    for (const s of sides) {
      const u = x + s * 0.303
      const fabric = s > 0 ? '#782e44' : '#31596a'
      k.box(u, 1.565, 0.151, 0.392, 0.593, 0.185, fabric)
      k.cyl(u, 1.877, 0.151, 0.095, 0.098, 0.103, white, 8)
      for (const d of sides) k.box(u + d * 0.214, 1.743, 0.151, 0.134, 0.209, 0.157, fabric, 0, 0, 0.367 * d)
      k.box(u, 1.681, 0.249, 0.287, 0.05, 0.013, gold)
      k.box(u, 1.607, 0.249, 0.191, 0.031, 0.013, white)
    }
  } else for (const s of sides) blazer(k, x + (s * (width - 0.199)) / 4, s < 0 ? '#212c3a' : '#3e5947')
}

// Both elevations look into the same room. The four left-hand windows
// follow the full oblique return along St Mary's Passage.
function outfitters(k: Kit) {
  const h = 2.938
  sheet(k, [-2.475, 0, 0], [2.198, 0, 0], [1.627, 0, -11.472], [-2.68, 0, -10.978], 'weatheredOak:#a56f47')
  sheet(k, [-2.475, h, 0], [-2.68, h, -10.978], [1.627, h, -11.472], [2.198, h, 0], '#ebe0c8')
  k.box(-0.496, h / 2, -11.05, 4.425, h, 0.088, stone, 0, 0.159)
  k.box(1.93, h / 2, -5.718, 0.091, h, 11.482, stone, 0, 0.049)
  k.box(2.324, h / 2, -0.022, 0.302, h, 0.089, oak)
  for (let i = 0; i < 4; i++) {
    const z = -1.371 - 2.741 * i
    const left = -2.475 + 0.019 * z
    const right = 2.198 + 0.049 * z
    k.box((left + right) / 2, h - 0.063, z, right - left, 0.126, 0.15, oak)
    for (const s of sides) {
      const x = -0.34 + s * 0.986
      k.cyl(x, 2.601, z, 0.016, 0.016, 0.431, 'metal:#c99857', 6)
      k.cyl(x, 2.328, z, 0.085, 0.183, 0.146, 'metal:#af8747', 10)
      k.ball(x, 2.227, z, 0.109, 0.078, 0.109, 'light:#ffe4ae')
    }
  }
  // Gowns run along the party wall and club blazers hang behind the till.
  k.at(1.692, 0, -2.732, -1.521, () => clothesRail(k, 3.65, ['#2b292c', '#181e2b', '#383742'], 0.233))
  k.at(-0.366, 0, -10.452, 0.159, () => clothesRail(k, 3.243, colours, 0.736))
  k.at(-0.334, 0, -8.876, 0.065, () => counter(k, 3.051, oak, polish))
  k.sign(-0.42, 2.189, -10.923, 2.821, 0.458, 'ACADEMIC ROBES', oak, gold, 0.159, letters)
  // Two low tables of striped college scarves with mortarboards above.
  for (const z of [-3.066, -6.433]) {
    k.box(-0.536, 0.385, z, 0.759, 0.77, 1.87, oak)
    k.box(-0.536, 0.803, z, 0.841, 0.066, 1.968, polish)
    for (let i = 0; i < 4; i++) {
      const v = z + 0.69 - i * 0.461
      k.box(-0.536, 0.966, v, 0.679, 0.26, 0.378, colours[i + (z < -4 ? 2 : 0)])
      for (const s of sides) k.box(-0.536, 0.968, v + s * 0.112, 0.687, 0.268, 0.047, i % 2 ? gold : white)
    }
    k.cyl(-0.536, 1.174, z, 0.157, 0.142, 0.147, '#262429', 10)
    k.box(-0.536, 1.266, z, 0.411, 0.037, 0.411, '#262429', 0, 0.694)
    k.rod(-0.536, 1.299, z, -0.806, 1.287, z, 0.009, gold, 6)
    k.rod(-0.806, 1.287, z, -0.832, 1.137, z, 0.014, gold, 6)
  }
}

export default {
  id: 'w134387872',
  shopOpenings: [
    { from: [23.76, -117.6], to: [23.46, -112.66], head: 3.05 },
    { from: [34.73, -117.14], to: [23.76, -117.6], head: 3.05 },
  ],
  name: '22 King’s Parade · Ryder & Amies',
  view: [17.75, -117.42, 23.61, -115.13, 3.414],
  wall: 'brick:#c47f62',
  roof: 'slate:#a66851',
  facade(k, { w, h, yaw }) {
    const west = Math.sin(yaw) < -0.9
    if (!west && Math.cos(yaw) > -0.9) return false
    const count = west ? 2 : 5
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count - 0.5) * w
      sash(k, x, 5.396, 2.103)
      sash(k, x, 8.817, 1.79)
    }
    for (const y of [3.612, 3.783, h - 0.964, h - 0.849, h - 0.064])
      k.box(0, y, 0.127, w + 0.123, 0.123, 0.413, stone)
    for (let i = 0; i < w / 0.24; i++)
      k.box(i * 0.24 - w / 2 + 0.087, h - 1.112, 0.118, 0.111, 0.194, 0.245, stone)
    if (west) {
      k.at(0, 0.112, 0, 0, () => outfitters(k))
      k.box(0, 2.731, 0.082, 1.17, 0.479, 0.048, shadow)
      k.cyl(0, 6.78, 0.189, 0.066, 0.066, 6.097, '#443a35')
      k.cyl(0, 9.968, 0.183, 0.191, 0.077, 0.288, '#443a35', 8)
      const span = (w - 1.451) / 2
      bay(k, -(w - span) / 2, span, 'HOSIERS & SHIRTMAKERS')
      bay(k, 0, 1.451, 'RYDER & AMIES', true)
      bay(k, (w - span) / 2, span, 'CLUB OUTFITTERS')
    } else {
      const legends = ['ROBE MAKERS', 'GENERAL TAILORS', 'RYDER & AMIES', 'CLUB OUTFITTERS']
      legends.forEach((legend, i) => bay(k, ((i - 1.5) * w) / 4, w / 4, legend))
      k.box(w / 2 + 0.16, 1.774, 0.184, 0.446, 3.548, 0.438, oak)
    }
    return true
  },
} satisfies BuildingDetail
