import type { Kit } from '../kit'
import { ranges } from '../regional/girtonWaterhouse'
import { pitched } from '../regional/placeParts'
import { glass, hole, pierced, quad, type Hole } from '../regional/wychfieldParts'
import { collegeGlazing } from './collegeGlazing'
import type { BuildingDetail } from './types'

// Allies and Morrison, 2013. Bedrooms and louvres towards the pond, two
// flat-roofed kitchens, the round stair and the sheltered walk on the court.
// https://www.cambridge2000.com/cambridge2000/html/2014/P31563869e.html
// https://www.alliesandmorrison.com/projects/ash-court
const eaves = 9.431,
  ridge = 13.312,
  wall = 'brick:#ca8866:#a17a5d:0.839',
  zinc = 'metal:#868e96',
  frame = 'metal:#c1bfba',
  lining = 'metal:#66696a'

// The straight, fixed lights have an opening louvre on one side.
// On the garden side they occupy continuous groups of three storeys.
function garden(k: Kit, w: number, base: number) {
  const gaps: Hole[] = [],
    pitch = (w - 3.447) / 17
  for (let i = 0; i < 17; i++) {
    const x = (i - 8) * pitch
    for (let j = 0; j < 3; j++) {
      const y = 0.793 + j * 3.112,
        g = hole(x, 2.042, y, 2.086, 0.14),
        { l, r, Y } = g,
        split = r - 0.491
      gaps.push(g)
      collegeGlazing(k, (l + split) / 2, (Y + y) / 2, 0.048, split - l, Y - y, {
        style: 'sash',
        rail: 1,
        seed: i + 9 * j,
        curtainTint: 'glass:#b2a761',
        curtain: (3 * i + j) % 11 === 4 ? 'parted' : 'open',
      })
      quad(k, split, r, y, Y, -0.021, '#53473a')
      for (let a = 0; a < 12; a++)
        quad(k, split, r, y + 0.11 + a * 0.162, y + 0.178 + a * 0.162, 0.081, '#b7aea2')
      k.box(split, (y + Y) / 2, 0.018, 0.072, Y - y, 0.238, frame)
      for (const v of [y - 0.024, Y + 0.044]) k.box(x, v, 0.05, r - l + 0.127, 0.097, 0.38, frame)
      if (j > 0) k.box(x, y - 0.546, 0.101, r - l, 0.834, 0.102, 'metal:#ba5c38')
    }
    for (const u of [x - 1.046, x + 1.046]) k.box(u, 5.026, 0.053, 0.098, 9.223, 0.316, frame)
    k.box(x, 9.546, -0.246, 2.231, 0.201, 1.203, zinc)
  }
  pierced(k, [-w / 2, w / 2], [base, eaves], gaps, wall)
}

function skyline(k: Kit, w: number) {
  const d = 3.572
  k.at(0, 0, -d, 0, () => {
    pitched(k, { w: w / 2, d, eaves, ridge, finish: zinc, wall, trim: zinc, verge: 0.081, over: 0.049 })
    const slope = Math.atan2(ridge - eaves, d)
    for (let j = 0; j < 18; j++) {
      const x = (j - 8.5) * 3.281
      k.at(x, (ridge + eaves) / 2 + 0.076, -d / 2, 0, () => {
        // Four bands of fixed photovoltaic modules above the court.
        for (const s of [-1, 1])
          for (let i = 0; i < 4; i++) {
            const v = (i - 1.5) * 1.098
            k.box(
              s * 0.777,
              v * Math.sin(slope),
              v * Math.cos(slope),
              1.534,
              0.067,
              1.076,
              'metal:#273c5c',
              -slope
            )
          }
      })
    }
    for (let i = 0; i < 10; i++) {
      const x = w / 2 - 6.756 - i * 6.104
      k.box(x, ridge + 0.352, -0.434, 0.791, 2.594, 0.744, 'metal:#59626e')
      k.box(x, ridge + 1.717, -0.434, 0.924, 0.133, 0.858, 'metal:#474b50')
    }
    k.box(w / 2 - 0.389, ridge + 0.771, 0, 0.813, 3.476, 1.391, wall)
    k.box(w / 2 - 0.389, ridge + 2.533, 0, 0.956, 0.107, 1.47, lining)
  })
}

// Corrugated terracotta tiles wrap the curved stair, divided into
// alternating tiers. The short straight wall on the right is the kitchen.
function stair(k: Kit, x: number, z: number, yaw: number) {
  k.at(x, 0, z, yaw, () => {
    const r = 1.743,
      base = -0.123,
      h = 11.072
    k.cyl(0, (base + h) / 2, 0, r, r, h - base, '#a66043', 42)
    k.cyl(0, h, 0, r + 0.076, r + 0.076, 0.146, zinc, 42)
    const step = h / 7
    for (let j = 0; j < 7; j++) {
      const y = (j + 0.5) * step
      // Continue around the exposed return to the west corridor.
      for (let a = -15; a <= 12; a++) {
        const t = ((a + (j % 2 ? 0.5 : 0)) * Math.PI) / 21
        k.at(r * Math.sin(t), y, r * Math.cos(t), t, () => {
          k.box(0, 0, 0, 0.127, step - 0.026, 0.111, '#bd7052', 0, 0.335)
        })
      }
    }
  })
}

function kitchen(k: Kit, w: number, base: number, i: number) {
  const front = i === 12 || i === 16,
    n = front ? 3 : 1
  const holes: Hole[] = []
  for (let j = 0; j < n; j++) {
    const x = front ? (j - 1) * 2.217 : i === 11 || i === 15 ? w * 0.178 : -w * 0.201
    for (let floor = 0; floor < 3; floor++) {
      const g = hole(x, front ? 1.697 : 1.952, 0.661 + 3.107 * floor, 2.031, 0.162)
      holes.push(g)
      glass(k, g, -0.146, {
        tint: floor === 0 ? 'glass:#343c40' : 'glass:#53616b',
        lights: 2,
        frame,
        bars: [0.271],
        bar: 0.055,
      })
      k.box(x, g.y + 0.298, -0.053, g.r - g.l, 0.527, 0.111, '#cbc9c2')
      if (!floor) continue
      // Narrow metal sunshades with open slots.
      for (let a = 0; a < 3; a++)
        k.box(x, g.Y + 0.085, 0.151 + a * 0.262, g.r - g.l + 0.208, 0.064, 0.244, frame, 0.116)
      for (const s of [-1, 1]) k.box(x + s * 0.618, g.Y + 0.024, 0.402, 0.062, 0.084, 0.811, lining)
    }
  }
  pierced(k, [-w / 2, w / 2], [base, eaves], holes, wall)
  k.box(0, eaves, 0.016, w + 0.043, 0.128, 0.187, zinc)
}

function corridor(k: Kit, w: number, base: number, i: number) {
  const holes: Hole[] = []
  const slots =
    i === 24
      ? [-3.91, 0.236]
      : i === 14
        ? [-11.08, -7.63, -3.621, 0, 3.171, 6.627, 10.494]
        : [-3.28, 0.02, 3.429]
  for (const [j, x] of slots.entries()) {
    const narrow = i === 24 ? j === 0 : j % 2 === 1
    for (let floor = 0; floor < 3; floor++) {
      if (narrow && !floor) continue
      const g = hole(x, narrow ? 0.414 : 1.584, 0.632 + 3.093 * floor, 1.883, 0.151)
      holes.push(g)
      glass(k, g, -0.147, {
        tint: 'glass:#394455',
        lights: narrow ? 1 : 2,
        bar: 0.062,
        frame: lining,
        bars: narrow ? [0.767] : [],
      })
      if (!narrow) k.box(x, g.Y - 0.116, -0.027, g.r - g.l, 0.231, 0.112, zinc)
    }
  }
  pierced(k, [-w / 2, w / 2], [base, eaves], holes, wall)
  if (i === 24) {
    k.cyl(-0.997, (base + eaves) / 2, 0.064, 0.051, 0.059, eaves - base, lining, 7)
    k.box(-2.942, 1.886, 0.012, 0.191, 0.249, 0.083, zinc)
  }
}

export default {
  id: 'w273081498',
  name: 'Girton College Ash Court',
  partOf: 'w155223719',
  view: [-2343, -2845, -2338, -2822, 6],
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const [x, z] = site.points[2],
      [u, v] = site.points[8]
    stair(k, (x + u) / 2, (z + v) / 2, Math.atan2(u - x, v - z))
    return ranges(k, site, {
      eaves,
      ridge,
      wall,
      cover: zinc,
      bays: {},
      roofs: [],
      side(k, { w }, base, i) {
        if (i === 22) {
          garden(k, w, base)
          skyline(k, w)
        } else if (i === 24 || i === 14 || i === 18) corridor(k, w, base, i)
        else if (i >= 11 && i <= 17) kitchen(k, w, base, i)
        else if (i === 23) {
          const slit = hole(-1.067, 0.374, 0.322, 2.298, 0.082)
          const upper = hole(-1.48, 1.237, 6.719, 2.117, 0.094)
          pierced(k, [-w / 2, w / 2], [base, eaves], [slit, upper], wall)
          glass(k, slit, -0.073, { tint: 'glass:#393833', frame: lining, bar: 0.043 })
          glass(k, upper, -0.091, { tint: 'glass:#435053', frame, bars: [0.213] })
        } else if (i >= 1 && i <= 9) {
          if (i === 1 || i === 9) quad(k, -w / 2, w / 2, base, eaves, 0, '#a66043')
        } else return false
        return true
      },
    })
  },
} satisfies BuildingDetail
