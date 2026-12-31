import type { Kit } from '../kit'
import { pumps } from '../blocks/millRoadTaprooms'
import { spray } from '../blocks/planting'
import { paintWall, type Hole } from './homeFronts'
import { terraceOpening } from './homeTerrace'
import { basket, hangingSign, lantern } from './mitreParts'
import { pubTable } from './russellPub'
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
  k.box(x, (top + low) / 2, -deep, w, h, 0.014, glass)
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
    k.box(u, low + (1.05 + h) / 2, -deep, w / 2, h - 1.05, 0.014, glass)
    for (const a of sides)
      k.box(u + a * (w / 4 - 0.042), low + (1.05 + h) / 2, -deep + 0.017, 0.084, h - 1.05, 0.074, green)
    k.box(u, low + 1.56, -deep + 0.02, 0.039, 0.94, 0.042, green)
    k.box(x + s * 0.108, low + 1.071, -deep + 0.096, 0.041, 0.331, 0.051, 'metal:#b69a60')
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
  for (let i = 0; i < 38; i++) spray(k, 0.46 + (i * (w - 0.92)) / 37, 3.32 + (i % 3) * 0.028, 0.163, 0.254)
  for (const x of [0.82, 4.741, 9.286, w - 0.65]) {
    lantern(k, x, 3.089, 0.476, 0.82)
    if (x < w - 1) basket(k, x, 2.019, 0.316)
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
    k.box(x, y, z + 0.01, 0.645, 0.866, 0.021, '#cfb48d')
    k.box(x, y, z + 0.027, 0.341, 0.524, 0.026, shirt)
    for (const s of sides) {
      k.box(x + s * 0.212, y + 0.119, z + 0.026, 0.151, 0.227, 0.023, shirt, 0, 0, s * 0.437)
      k.box(x, y + s * 0.189, z + 0.042, 0.342, 0.041, 0.012, j ? ivory : '#355483')
    }
    k.cyl(x, y + 0.242, z + 0.04, 0.055, 0.055, 0.022, ink, 8, Math.PI / 2)
    k.sign(x, y, z + 0.047, 0.176, 0.151, ['10', '7', '15'][j + 1], 'transparent', j ? ivory : '#355483', 0, {
      border: false,
    })
  }
}

function darts(k: Kit) {
  const z = 0.163,
    y = 1.73
  k.box(0, y, z - 0.067, 1.13, 0.709, 0.132, wood)
  for (const s of sides) k.box(s * 0.409, y, z + 0.003, 0.232, 0.57, 0.017, '#22332a')
  k.cyl(0, y, z + 0.019, 0.261, 0.261, 0.041, ink, 20, Math.PI / 2)
  function point(i: number, r: number, depth: number): [number, number, number] {
    const a = ((i - 0.5) * Math.PI) / 10
    return [r * Math.sin(a), y + r * Math.cos(a), z + depth]
  }
  for (let j = 0; j < 20; j++) {
    k.tri([0, y, z + 0.041], point(j + 1, 0.206, 0.041), point(j, 0.206, 0.041), j % 2 ? ivory : ink)
    for (const r of [0.116, 0.206]) {
      const a = point(j, r, 0.044),
        b = point(j + 1, r, 0.044),
        c = point(j + 1, r - 0.016, 0.044),
        d = point(j, r - 0.016, 0.044)
      const tint = j % 2 ? green : red
      k.tri(a, c, b, tint)
      k.tri(a, d, c, tint)
    }
  }
  k.cyl(0, y, z + 0.047, 0.022, 0.022, 0.004, green, 8, Math.PI / 2)
  k.cyl(0, y, z + 0.05, 0.011, 0.011, 0.004, red, 8, Math.PI / 2)
}

function rugby(k: Kit) {
  k.box(0, 1.857, 0.03, 1.455, 0.837, 0.058, ink)
  k.box(0, 1.857, 0.065, 1.39, 0.779, 0.012, 'light:#285337')
  k.box(0, 1.857, 0.078, 0.012, 0.625, 0.014, ivory)
  for (const s of sides) {
    k.box(s * 0.587, 1.857, 0.078, 0.012, 0.625, 0.014, ivory)
    k.box(0, 1.857 + s * 0.31, 0.078, 1.176, 0.012, 0.014, ivory)
    for (let i = 0; i < 5; i++)
      k.box(
        s * (0.078 + 0.086 * (i % 3)),
        1.857 + (i - 2) * 0.085,
        0.081,
        0.032,
        0.052,
        0.012,
        s > 0 ? ivory : red
      )
  }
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
  k.at(3.221, 0, -4.616, 0, () => pumps(k, 4.491, wood, 6))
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
