import type { Kit } from '../kit'
import { counter } from '../blocks/displayJoinery'
import { spray } from '../blocks/planting'
import { tube } from './homeBlockProfiles'
import { paintWall, type Hole } from './homeFronts'
import { terraceOpening } from './homeTerrace'
import { panel, quad, strip } from './millPanels'
import { bench } from './millRoadWindowRooms'
import { hangingSign } from './mitreParts'
import { cup, disc } from './shopProps'
import type { HomeWallPainter } from './suburbanHome'

// The Alma from Russell Court, 30 November 2024.
// https://www.geograph.org.uk/photo/7934203 and /photo/7939619
const green = '#10352a',
  ivory = '#f3f1e9',
  ink = '#232522',
  wood = '#432a24',
  red = '#a93832'
const glass = 'plateGlass:#a9c4c4'
const sides = [-1, 1]

function casements(k: Kit, { x, w, low, top, deep, lights }: Hole) {
  const h = top - low
  panel(k, x, (top + low) / 2, -deep, w, h, glass)
  for (let i = 0; i <= lights; i++)
    k.box(x + (i / lights - 0.5) * (w - 0.066), (top + low) / 2, -deep + 0.043, 0.066, h, 0.088, ivory)
  for (const y of [low + 0.036, top - 0.414, top - 0.036]) k.box(x, y, -deep + 0.052, w, 0.074, 0.082, ivory)
  k.box(x, low - 0.036, 0, w + 0.097, 0.076, 0.296, ivory)
  k.box(x, top + 0.116, 0.012, w + 0.28, 0.229, 0.041, ivory)
}

function doubleDoors(k: Kit, { x, w, low, top, deep }: Hole) {
  const h = top - low
  k.box(x, low - 0.069, 0, w + 0.12, 0.138, 0.34, 'stone:#999282')
  k.box(x, top - 0.049, -0.036, w, 0.102, 0.091, green)
  for (const s of sides) {
    const u = x + (s * w) / 4
    k.box(u, low + 0.53, -deep, w / 2, 1.06, 0.088, green)
    for (const y of [0.33, 0.779]) k.box(u, low + y, -deep + 0.052, w / 2 - 0.165, 0.367, 0.035, '#1f4238')
    panel(k, u, low + (1.05 + h) / 2, -deep, w / 2, h - 1.05, glass)
    for (const a of sides)
      k.box(u + a * (w / 4 - 0.042), low + (1.05 + h) / 2, -deep + 0.017, 0.084, h - 1.05, 0.074, green)
    k.box(u, low + 1.56, -deep + 0.02, 0.039, 0.94, 0.042, green)
    k.box(x + s * 0.108, low + 1.071, -deep + 0.096, 0.041, 0.331, 0.051, 'metal:#b69a60')
  }
}

// Six glass lights to a lantern, with black uprights following the taper.
function lantern(k: Kit, x: number) {
  const z = 0.476
  k.box(x, 3.455, z / 2, 0.031, 0.031, z, ink)
  tube(k, x, z, 3.007, 3.335, 0.082, 0.139, 6, 'light:#e9dfc4')
  cup(k, x, 3.396, z, 0.033, 0.173, 0.132, ink, 6)
  cup(k, x, 2.982, z, 0.097, 0, 0.058, ink, 6)
  for (let i = 0; i < 6; i++) {
    k.at(x, 0, z, (i * Math.PI) / 3, () => {
      quad(k, [-0.01, 3.007, 0.084], [0.01, 3.007, 0.084], [0.01, 3.335, 0.141], [-0.01, 3.335, 0.141], ink)
    })
  }
}

function fascia(k: Kit, w: number) {
  const centre = w / 2
  k.box(centre, 2.838, 0.106, w - 0.35, 0.628, 0.255, green)
  for (const y of [2.54, 3.18]) k.box(centre, y, 0.155, w - 0.24, 0.073, 0.339, ink)
  k.sign(7.225, 2.847, 0.24, 3.686, 0.5, 'THE ALMA', 'transparent', ivory, 0, {
    font: 'Arial,sans-serif',
    height: 1,
    weight: 600,
    tracking: 0.08,
    border: false,
    raised: true,
  })
  k.box(centre, 3.285, 0.142, w - 0.95, 0.195, 0.254, green)
  for (let i = 0; i < 18; i++) spray(k, 0.46 + (i * (w - 0.92)) / 17, 3.42 + (i % 3) * 0.028, 0.124, 0.38)
  for (const x of [0.82, 4.741, 9.286, w - 0.65]) {
    lantern(k, x)
    if (x < w - 1) {
      k.box(x, 2.439, 0.178, 0.024, 0.024, 0.356, ink)
      k.box(x, 2.254, 0.316, 0.016, 0.37, 0.016, ink)
      k.cyl(x, 1.959, 0.316, 0.2, 0.08, 0.2, '#5b4431', 8)
      for (const s of sides) spray(k, x + s * 0.092, 2.069, 0.316, 0.268)
    }
  }
  for (const [x, text] of [
    [0.839, 'Curry night'],
    [4.723, 'Six real ales'],
    [9.145, 'Live sport'],
  ] as const) {
    k.box(x, 1.564, 0.031, 0.684, 0.895, 0.06, ink)
    k.sign(x, 1.56, 0.066, 0.625, 0.81, text, x < 1 ? '#844935' : green, ivory, 0, { height: 0.17 })
  }
  const x = 6.16
  hangingSign(k, x, 4.235, 0.92, 1.166, green, ink)
  k.box(x, 5.012, 0.72, 0.069, 0.462, 0.977, green)
  for (const s of sides) {
    const yaw = (s * Math.PI) / 2
    k.sign(x + 0.046 * s, 5.139, 0.72, 0.985, 0.324, 'GREENE KING', green, ivory, yaw, {
      border: false,
      height: 0.5,
    })
    k.sign(x + 0.047 * s, 3.818, 0.72, 0.842, 0.226, 'THE ALMA', green, ivory, yaw, {
      border: false,
      height: 0.6,
    })
    k.at(x + 0.036 * s, 4.339, 0.72, yaw, () => {
      k.box(0, 0, 0, 0.819, 0.751, 0.012, '#bead8a')
      k.rod(-0.239, -0.348, 0.018, 0.091, 0.342, 0.018, 0.024, wood, 5)
      k.tri([0.064, 0.31, 0.021], [-0.046, 0.075, 0.021], [0.376, 0.235, 0.021], red)
    })
  }
}

function team(k: Kit) {
  const y = 1.65,
    z = 0.07
  for (let j = -1; j <= 1; j++) {
    const x = j * 0.833,
      shirt = [red, ivory, '#355483'][j + 1]
    k.box(x, y, z - 0.026, 0.708, 0.935, 0.061, wood)
    panel(k, x, y, z + 0.01, 0.645, 0.866, '#cfb48d')
    panel(k, x, y, z + 0.027, 0.341, 0.524, shirt)
    for (const s of sides) {
      strip(k, x + s * 0.26, y + 0.016, x + s * 0.164, y + 0.222, z + 0.023, 0.151, shirt)
      panel(k, x, y + s * 0.189, z + 0.032, 0.342, 0.041, j ? ivory : '#355483')
    }
    disc(k, x, y + 0.242, z + 0.04, 0.055, ink)
    k.sign(x, y, z + 0.047, 0.176, 0.151, ['10', '7', '15'][j + 1], 'transparent', j ? ivory : '#355483', 0, {
      border: false,
    })
  }
}

function darts(k: Kit) {
  const z = 0.163,
    y = 1.73
  k.box(0, y, z - 0.067, 1.13, 0.709, 0.132, wood)
  for (const s of sides) panel(k, s * 0.409, y, z + 0.003, 0.232, 0.57, '#22332a')
  disc(k, 0, y, z + 0.009, 0.261, ink, 20)
  function point(i: number, r: number, depth: number): [number, number, number] {
    const a = ((i - 0.5) * Math.PI) / 10
    return [r * Math.sin(a), y + r * Math.cos(a), z + depth]
  }
  for (let j = 0; j < 20; j++) {
    if (j % 2) k.tri([0, y, z + 0.012], point(j + 1, 0.206, 0.012), point(j, 0.206, 0.012), ivory)
    for (const r of [0.116, 0.206]) {
      const a = point(j, r, 0.015),
        b = point(j + 1, r, 0.015),
        c = point(j + 1, r - 0.016, 0.015),
        d = point(j, r - 0.016, 0.015)
      const tint = j % 2 ? green : red
      k.tri(a, c, b, tint)
      k.tri(a, d, c, tint)
    }
  }
  disc(k, 0, y, z + 0.018, 0.022, green)
  disc(k, 0, y, z + 0.021, 0.011, red)
}

function rugby(k: Kit) {
  k.box(0, 1.857, 0.03, 1.455, 0.837, 0.058, ink)
  panel(k, 0, 1.857, 0.063, 1.39, 0.779, 'light:#285337')
  panel(k, 0, 1.857, 0.068, 0.012, 0.625, ivory)
  for (const s of sides) {
    panel(k, s * 0.587, 1.857, 0.068, 0.012, 0.625, ivory)
    panel(k, 0, 1.857 + s * 0.31, 0.069, 1.176, 0.012, ivory)
    for (let i = 0; i < 5; i++)
      panel(k, s * (0.078 + 0.086 * (i % 3)), 1.857 + (i - 2) * 0.085, 0.068, 0.032, 0.052, s > 0 ? ivory : red)
  }
}

function pumps(k: Kit) {
  const brass = 'metal:#c6a362'
  const tints = ['#604030', '#405949', '#855433', '#425961', '#934a34']
  k.at(0, 0.12, 0, 0, () => counter(k, 4.491, wood, '#936342'))
  k.box(0, 0.08, 0, 4.35, 0.16, 0.48, wood)
  k.box(0, 0.26, 0.43, 4.27, 0.043, 0.042, brass)
  for (const s of sides) k.box(s * 2.055, 0.26, 0.36, 0.042, 0.042, 0.19, brass)
  for (let i = 0; i < 6; i++) {
    const x = -0.63 + (i - 2.5) * 0.235
    cup(k, x, 1.21, 0.14, 0.026, 0.078, 0.3, brass)
    cup(k, x, 1.455, 0.14, 0.037, 0.026, 0.19, i % 2 ? wood : ink)
    disc(k, x, 1.319, 0.191, 0.087, tints[i % tints.length])
    disc(k, x, 1.319, 0.195, 0.057, '#f4d797')
  }

  // Two rows of spirits sit against the back bar mirror.
  k.box(0, 1.19, -1.39, 4.491, 2.38, 0.13, wood)
  panel(k, 0, 1.64, -1.321, 4.28, 1.28, 'glass:#70655b')
  k.box(0, 2.351, -1.27, 4.6, 0.11, 0.41, wood)
  k.box(0, 2.28, -1.12, 4.39, 0.031, 0.056, 'light:#ffe1a5')
  for (let i = -1; i <= 1; i++) k.box(i * 2.2, 1.14, -1.218, 0.092, 2.28, 0.21, wood)
  for (const [row, y] of [1.15, 1.703].entries()) {
    k.box(0, y, -1.195, 4.491, 0.045, 0.204, '#8c583c')
    for (let i = 0; i < 10; i++) {
      const x = (i - 4.5) * 0.42
      const h = 0.21 + ((row + i) % 3) * 0.035
      const tint = tints[(i + row * 3) % tints.length]
      cup(k, x, y + 0.022 + h / 2, -1.177, 0.057, 0.062, h, tint)
      cup(k, x, y + h + 0.072, -1.177, 0.021, 0.027, 0.1, tint, 4)
      panel(k, x, y + 0.133, -1.115, 0.075, 0.083, (i + row) % 2 ? '#f0daac' : '#b98157')
    }
  }
}

function pubTable(k: Kit, booth = false) {
  const seat = '#883437'
  if (booth) bench(k, 1.94, seat)
  const z = booth ? 0.67 : 0
  k.box(0, 0.728, z, 1.19, 0.065, 0.67, '#926042')
  for (const s of sides) {
    k.box(s * 0.36, 0.36, z, 0.121, 0.7, 0.118, wood)
    k.box(s * 0.36, 0.063, z, 0.21, 0.076, 0.556, wood)
    const x = s * (booth ? 0.35 : 0.839)
    const v = z + (booth ? 0.562 : 0)
    for (const u of sides) k.box(x + 0.113 * u, 0.2, v, 0.04, 0.4, 0.201, wood)
    cup(k, x, 0.444, v, 0.184, 0.19, 0.104, seat, 8)
    const drink = s * 0.29
    cup(k, drink, 0.84, z - s * 0.11, 0.044, 0.032, 0.159, s > 0 ? '#bb7126' : '#4b281a')
    cup(k, drink, 0.929, z - s * 0.11, 0.046, 0.044, 0.019, '#f7ead1')
  }
  tube(k, 0, z, 2.147, 2.73, 0.013, 0.013, 4, wood)
  tube(k, 0, z, 1.917, 2.147, 0.27, 0.086, 8, '#315649')
  k.convexGround(
    Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4
      return [0.27 * Math.sin(a), z + 0.27 * Math.cos(a)]
    }),
    1.917,
    'light:#ffdb96'
  )
}

// Display the main bar beneath the low roof. Six hand pulls, three screens,
// rugby mementos, dark wood and red seating. Positions are inferred.
// https://pintsandpubs.wordpress.com/2017/02/20/cambridge-pubs-alma/
// https://thealmacambridge.co.uk/
function bar(k: Kit, w: number) {
  const d = 6.211
  k.box(w / 2, -0.029, -d / 2, w, 0.058, d, '#986f4e')
  k.box(w / 2, 2.759, -d / 2, w, 0.058, d, '#e2d3b5')
  k.box(w / 2, 1.365, -d, w, 2.73, 0.068, '#466078')
  for (const s of sides) {
    const x = w / 2 + s * (w / 2 - 0.058)
    k.box(x, 1.365, -d / 2, 0.091, 2.73, d, '#466078')
    k.box(x - s * 0.052, 0.576, -d / 2, 0.04, 1.152, d, wood)
    k.at(x - s * 0.056, 0, -1.821, (-s * Math.PI) / 2, () => rugby(k))
  }
  k.at(3.221, 0, -4.616, 0, () => pumps(k))
  k.at(0.106, 0, -3.925, Math.PI / 2, () => darts(k))
  k.at(6.927, 0, -d + 0.044, 0, () => team(k))
  k.at(9.62, 0, -d + 0.044, 0, () => rugby(k))
  k.at(9.65, 0, -5.847, 0, () => pubTable(k, true))
  for (const x of [2.719, 6.102, 10.306]) {
    k.at(x, 0, -1.416, 0, () => pubTable(k))
    k.box(x - 1.236, 1.365, -2.78, 0.185, 2.73, 0.178, wood)
  }
  k.box(w / 2, 2.61, -2.78, w, 0.24, 0.206, wood)
}

export const almaFront: HomeWallPainter = (k, plan, edge, wall) => {
  if (edge.face !== 'front' || plan.far) return false
  const door = wall.holes.find((o) => o.kind === 'door')
  if (!door) return false
  paintWall(k, wall)
  for (const o of wall.holes) {
    if (o === door) doubleDoors(k, o)
    else if (o.low < 2.6) casements(k, o)
    else terraceOpening(k, plan, o, wall.paint, true)
  }
  fascia(k, wall.w)
  // Old brewery lettering survives on the stepped gable above 26A.
  k.at(-0.016, 7.916, -2.18, -Math.PI / 2, () => {
    k.box(0, 0, 0, 3.728, 1.962, 0.021, 'paintedStock:#c7c5b4')
    for (const [name, y, width, h] of [
      ['THE ALMA', 0.632, 2.365, 0.35],
      ['TOLLY', 0, 3.391, 0.83],
      ['ALES & STOUT', -0.655, 3.137, 0.38],
    ] as const) {
      k.sign(0, y, 0.019, width, h, name, 'transparent', '#59554f', 0, {
        border: false,
        height: 1,
        tracking: 0.209,
        font: 'Arial,sans-serif',
      })
    }
  })
  k.at(0.136, door.low, -door.deep, 0, () => bar(k, wall.w - 0.272))
  return true
}
