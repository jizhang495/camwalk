import type { Kit } from '../kit'
import { coat, panel } from '../regional/homeFinish'
import { glazed, sheet, stack, walls, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// July 2024, John Sutton. A curved, lettered pediment crowns the club's
// entrance bay. The round arches belong to the adjoining half of the villa.
// https://www.geograph.org.uk/photo/7831969
const cream = 'matte:#e5ded1'
const buff = 'matte:#c4b8a0'
const sashes = '#f1eee2'
const clay = 'brick:#a96348'
const slate = 'slate:#69676b'
const dark = '#46352d'
const gold = '#e9deb5'
const roman = { font: 'Georgia,serif', tracking: 0.047, border: false }
const stock = coat('gault:#ad9b79')

// Low segmental pediments with a second projecting course above the infill.
// The same profile, in brick, forms the two small round heads of the villa.
function head(k: Kit, y: number, half: number, rise: number, inside: string, rim: string, moulded = false) {
  const steps = 14
  const at = (i: number) => [
    half * Math.sin(Math.PI * (i / steps - 0.5)),
    y + rise * Math.sin((Math.PI * i) / steps),
  ]
  for (let i = 0; i < steps; i++) {
    const [a, b] = at(i)
    const [c, d] = at(i + 1)
    k.tri([0, y, 0.118], [c, d, 0.118], [a, b, 0.118], inside)
    const length = Math.hypot(c - a, d - b)
    const tilt = Math.atan2(d - b, c - a)
    k.box((a + c) / 2, (b + d) / 2, 0.068, length + 0.024, 0.147, 0.244, rim, 0, 0, tilt)
    if (moulded) k.box((a + c) / 2, (b + d) / 2 + 0.121, 0.094, length + 0.03, 0.062, 0.341, cream, 0, 0, tilt)
  }
}

// The hood over the two leaves and the larger curved parapet are on
// the same centre line, offset towards the villa.
function entrance(k: Kit, base: number) {
  k.box(0, (2.94 + base) / 2, 0.04, 2.48, 2.94 - base, 0.111, cream)
  k.box(0, (2.34 + base) / 2, 0.118, 1.928, 2.34 - base, 0.054, '#3f2c25')
  for (const s of [-1, 1]) {
    const x = s * 0.468
    for (const y of [0.622, 1.711]) {
      k.box(x, y, 0.151, 0.802, 0.906, 0.058, '#563c32')
      k.box(x, y, 0.184, 0.68, 0.784, 0.025, '#47332e')
    }
    k.box(s * 0.073, 1.087, 0.219, 0.034, 0.297, 0.045, 'metal:#c8b792')
    k.box(s * 1.162, 1.45, 0.106, 0.245, 2.915, 0.213, cream)
    k.box(s * 1.16, 0.204, 0.13, 0.323, 0.51, 0.25, buff)
  }
  k.at(0, 0, 0.106, 0, () => head(k, 2.324, 0.932, 0.446, 'glass:#383332', cream))
  k.box(0, 2.918, 0.101, 2.827, 0.105, 0.345, cream)
  head(k, 2.984, 1.32, 0.518, cream, buff, true)
  k.box(0, 3.069, 0.046, 2.626, 0.218, 0.106, cream)
  k.box(0, 7.04, 0.077, 2.636, 0.862, 0.219, cream)
  k.box(0, 7.026, 0.213, 2.332, 0.719, 0.048, dark)
  for (const s of [-1, 1]) {
    k.box(s * 1.27, 7.169, 0.221, 0.172, 0.724, 0.129, cream, 0, 0, s * 0.507)
    for (const [r, z, c] of [
      [0.221, 0.219, cream],
      [0.167, 0.253, buff],
      [0.123, 0.281, cream],
      [0.063, 0.301, buff],
    ] as const)
      k.cyl(s * 1.211, 6.84, z, r, r, 0.049, c, 16, Math.PI / 2)
  }
  k.sign(0, 7.195, 0.266, 1.985, 0.232, 'CONSTITUTIONAL', 'transparent', '#ddd6c6', 0, roman)
  k.sign(0, 6.896, 0.266, 1.023, 0.259, 'CLUB', 'transparent', '#ddd6c6', 0, roman)
  k.at(0, 0, 0.06, 0, () => head(k, 7.431, 1.347, 0.639, cream, buff, true))
  k.box(0, 7.423, 0.127, 2.878, 0.082, 0.322, cream)
  k.cyl(0, 8.54, -0.223, 0.016, 0.025, 3.117, 'metal:#787271', 6)
}

function boards(k: Kit) {
  // Keep the club's two contemporary sporting tenants separate.
  // https://www.cambridgefightcentre.co.uk/contact
  // https://www.albionboxingacademy.co.uk/contact-us
  for (const s of [-1, 1]) {
    const x = s * 1.262
    k.box(x, 5.253, 0.075, 0.964, 1.653, 0.069, '#f5f3ea')
    const lines = s < 0 ? ['CAMBRIDGE', 'FIGHT', 'CENTRE'] : ['BJJ', 'MMA', 'BOXING', 'MUAY THAI', 'FITNESS']
    for (const [i, t] of lines.entries())
      k.sign(
        x,
        5.79 - i * (s < 0 ? 0.327 : 0.247),
        0.121,
        0.856,
        i === 1 || (!i && s === 1) ? 0.28 : 0.19,
        t,
        'transparent',
        s < 0 && i === 1 ? '#b63b32' : '#132338',
        0,
        { font: 'Arial,sans-serif', border: false }
      )
    for (let j = -1; j <= 1; j++)
      k.box(x + j * 0.231, 4.571, 0.113, 0.166, 0.163, 0.017, j ? '#b23b2b' : '#153364', 0, 0, j * 0.132)
    const u = s * 2.511
    k.box(u, 3.584, 0.052, 1.606, 1.047, 0.084, '#ece5cc')
    k.box(u, 3.188, 0.102, 1.598, 0.207, 0.021, '#304335')
    k.sign(u, 3.894, 0.116, 1.363, 0.187, s < 0 ? 'THE ALBION' : 'ALBION BOXING', 'transparent', dark, 0, roman)
    k.sign(u, 3.691, 0.116, 0.92, 0.192, s < 0 ? 'ROOMS' : 'ACADEMY', 'transparent', dark, 0, roman)
    k.sign(u, 3.194, 0.122, 1.373, 0.131, s < 0 ? 'MEMBERS CLUB' : 'CAMBRIDGE', 'transparent', gold, 0, roman)
  }
}

function villaBay(k: Kit, base: number) {
  const face = (w: number, g: number) => {
    panel(k, -w / 2, w / 2, base, 5.69, 0, stock)
    for (const y of [0.927, 3.432]) {
      glazed(k, 0, y, g, 1.691, { lights: 1, transom: 0.51, frame: sashes, sill: buff })
      k.box(0, y - 0.054, 0.048, w + 0.033, 0.102, 0.183, buff)
      k.box(0, y + 1.801, 0.045, w + 0.053, 0.184, 0.158, buff)
    }
    k.box(0, 3.073, 0.023, w + 0.031, 0.14, 0.09, clay)
    k.box(0, 5.661, 0.014, w + 0.047, 0.128, 0.162, slate)
  }
  k.at(0, 0, 0.789, 0, () => face(1.274, 0.826))
  for (const s of [-1, 1]) k.at(s * 0.925, 0, 0.3945, s * 0.94, () => face(0.983, 0.541))
  sheet(
    k,
    [
      [-1.22, 5.71, -0.03],
      [-0.654, 5.71, 0.823],
      [0.654, 5.71, 0.823],
      [1.22, 5.71, -0.03],
    ],
    slate
  )
  // Slate cheeks flank the single light above the canted bay.
  k.box(0, 6.744, -0.813, 1.718, 2.104, 2.014, slate)
  k.at(0, 0, 0.209, 0, () => {
    panel(k, -0.857, 0.857, 5.704, 7.779, 0, stock)
    glazed(k, 0, 6.502, 0.73, 1.036, { lights: 1, frame: sashes, sill: buff })
    k.tri([-0.861, 7.779, 0], [0.861, 7.779, 0], [0, 8.543, 0], stock.tint)
    for (const s of [-1, 1]) {
      const x = s * 0.906
      const roof: P3[] = [
        [x, 7.72, 0.167],
        [0, 8.552, 0.167],
        [0, 8.552, -3.83],
        [x, 7.72, -2.08],
      ]
      sheet(k, s < 0 ? roof : roof.reverse(), slate)
      k.box(s * 0.452, 8.122, 0.171, 1.237, 0.101, 0.144, cream, 0, 0, -s * 0.734)
    }
    k.cyl(0, 8.622, 0.118, 0.049, 0.103, 0.221, buff, 8)
  })
}

function villa(k: Kit, base: number) {
  for (const y of [2.988, 5.743]) k.box(3.15, y, 0.016, 6.26, 0.137, 0.067, clay)
  k.box(1.431, (2.092 + base) / 2, 0.031, 0.938, 2.092 - base, 0.094, '#714a2e')
  for (const x of [1.223, 1.639])
    for (const y of [0.579, 1.525]) k.box(x, y, 0.089, 0.344, 0.787, 0.048, '#89623e')
  k.at(1.431, 0, 0, 0, () => {
    glazed(k, 0, 3.622, 0.711, 1.31, { lights: 1, frame: sashes, transom: 0.631, sill: buff })
    head(k, 4.932, 0.423, 0.409, 'glass:#64717b', clay)
    head(k, 2.103, 0.55, 0.517, 'glass:#434246', clay)
  })
  k.at(4.144, 0, 0, 0, () => villaBay(k, base))
  k.cyl(5.869, 2.881, 0.063, 0.052, 0.052, 5.824, '#3e3b35', 6)
  stack(k, 6.87, -1.119, 6.28, 8.877, 'stock:#c0aa88', 2)
}

export default {
  id: 'w172228374',
  name: 'Cherry Hinton Constitutional Club',
  aliases: ['Cherry Cons Club'],
  // From the north pavement, just west of the turn into Old Swiss.
  view: [1785.6, 1754.48, 1782.2, 1774.4, 3.51],
  extra(k, site, h) {
    walls(k, site, h, ({ w }, base, i) => {
      if (i !== 5) return
      k.at(-w / 2, 0, 0, 0, () => {
        villa(k, base)
        const centre = (6.32 + w) * 0.5
        k.box(centre, 6.773, 0.055, w - 6.32, 0.653, 0.183, cream)
        for (const y of [6.437, 7.085]) k.box(centre, y, 0.049, w - 6.25, 0.114, 0.267, buff)
        for (const u of [6.472, 12.552, 17.19]) k.box(u, 7.141, 0.055, 0.313, 0.269, 0.319, buff)
        for (const u of [7.527, 9.964, 12.474, 14.651, 16.459]) {
          k.box(u, 6.239, 0.043, 1.467, 0.24, 0.133, buff)
          if (u !== 9.964) k.box(u, 3.006, 0.046, 1.462, 0.239, 0.133, buff)
        }
        k.at(9.964, 0, 0, 0, () => {
          entrance(k, base)
          boards(k)
        })
      })
    })
  },
} satisfies BuildingDetail
