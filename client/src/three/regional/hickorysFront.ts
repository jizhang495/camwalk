import type { Vec2 } from '../../geo'
import { opening, panel, stroke, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { pitched, sheet } from './placeParts'
import { deck, lattice, wall } from './regentShopParts'

// The new joinery and the two bowed windows on Milton Road. The short
// lights over each casement have four panes. The colour is close to charcoal.
// https://camra.org.uk/pubs/hickorys-smokehouse-cambridge-131220 (October 2026)
export const frame = 'enamel:#323339',
  iron = 'metal:#252429',
  white = 'render:#f4f0e9',
  timber = 'weatheredOak:#80786e'
const lining = 'paintedStock:#e2dbcd',
  tile = 'plainClay:#724532',
  wine = '#722d29'
const style = { font: 'Georgia,serif', height: 0.88, weight: 800, border: false }

export function casement(k: Kit, o: Opening, n: number, inside = false) {
  const { x, w, head, sill, depth } = o
  const bar = head - Math.min(0.522, (head - sill) * 0.34)
  lattice(k, o, n, 1, frame, inside ? 'plateGlass:#90918e' : 'glass:#47505c')
  for (let j = 0; j <= n; j++) {
    const u = x + (j / n - 0.5) * (w - 0.054)
    k.box(u, (head + sill) / 2, 0.041 - depth, 0.069, head - sill + 0.037, 0.103, frame)
    if (j < n)
      panel(k, u + (w - 0.054) / (2 * n), (bar + head) / 2, 0.034 - depth, 0.024, head - bar, '#222529')
  }
  k.box(x, bar, 0.052 - depth, w, 0.091, 0.101, frame)
  panel(k, x, (bar + head) / 2, 0.032 - depth, w, 0.026, '#222529')
  k.box(x, sill - 0.032, 0.042 - depth / 2, w + 0.128, 0.076, 0.128 + depth, frame)
}

export function bow(k: Kit, lower: boolean) {
  const face: Vec2[] = [
    [-1.57, 0],
    [-1.052, 0.377],
    [-0.366, 0.56],
    [0.366, 0.56],
    [1.052, 0.377],
    [1.57, 0],
  ]
  for (let i = 0; i < face.length - 1; i++) {
    const [a, b] = face[i],
      [c, d] = face[i + 1]
    const w = Math.hypot(c - a, d - b)
    k.at((a + c) / 2, 0, (b + d) / 2, Math.atan2(b - d, c - a), () => {
      const o = (sill: number, head: number) =>
        casement(k, opening(0, w - 0.011, sill, head, 0.054), 1, sill < 1)
      if (lower) {
        k.box(0, 0.345, -0.051, w + 0.066, 1.094, 0.168, lining)
        k.box(0, 0.104, 0.014, w + 0.04, 0.192, 0.091, frame)
        for (const y of [0.741, 0.841]) k.box(0, y, 0.058, w + 0.05, 0.062, 0.087, lining)
        o(0.916, 2.742)
      }
      k.box(0, 3.226, -0.05, w + 0.057, 1.027, 0.172, tile)
      for (const y of [2.798, 3.71]) k.box(0, y, 0.018, w + 0.064, 0.082, 0.093, iron)
      o(3.792, 5.769)
      k.box(0, 5.822, 0.042, w + 0.106, 0.102, 0.205, iron)
      k.box(0, 5.914, 0.032, w + 0.121, 0.083, 0.249, frame)
    })
  }
  if (lower) {
    deck(k, face, 0.897, '#98674b')
    deck(k, face, 2.744, '#765c4f')
  }
  deck(k, face, 5.939, iron)
  for (const u of [-1.744, 1.744]) {
    k.rod(u, 6.15, 0, u, 6.18, 0.362, 0.018, iron, 4)
    k.cyl(u, 6.173, 0.366, 0.067, 0.091, 0.111, iron, 7)
  }
}

export function gableMark(k: Kit) {
  k.sign(0, 7.037, 0.034, 2.695, 0.967, "HICKORY'S", 'transparent', '#29292e', 0, style)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 18; j++) {
      const point = (i: number): Vec2 => [
        s * (0.042 + 0.055 * i),
        6.444 + Math.sin(i * 0.672) * (0.061 - 0.0016 * i),
      ]
      stroke(k, ...point(j), ...point(j + 1), 0.026, 0.029, '#373737')
    }
  }
  // A small stock animal vane with an arrow above the ridge.
  k.cyl(0, 9.567, -0.128, 0.016, 0.016, 0.814, iron, 5)
  k.box(0, 9.568, -0.128, 0.566, 0.021, 0.025, iron)
  k.tri([0.339, 9.568, -0.122], [0.217, 9.511, -0.122], [0.217, 9.624, -0.122], iron)
  k.ball(0, 9.861, -0.128, 0.175, 0.084, 0.05, iron)
  k.box(-0.169, 9.881, -0.128, 0.133, 0.084, 0.056, iron)
  for (const s of [-1, 1]) k.box(s * 0.089, 9.762, -0.128, 0.024, 0.136, 0.036, iron, 0, 0, s * 0.23)
}

// Narrow vertical battens stop at each window opening.
export function boards(k: Kit, p: Vec2, q: Vec2, base: number, top: number, holes: Opening[], door = false) {
  wall(k, p, q, [base, top], timber, {
    holes,
    lining: '#ad9a81',
    trim(w) {
      const count = Math.round(w / 0.148)
      for (let i = 0; i < count; i++) {
        const x = ((i + 0.5) * w) / count,
          o = holes.find((h) => Math.abs(x - h.x) < h.w / 2 + 0.016)
        const strip = (low: number, high: number) => {
          if (high > low + 0.01) panel(k, x, (low + high) / 2, 0.012, 0.009, high - low, '#564f48')
        }
        if (o) {
          strip(base, o.sill)
          strip(o.head, top)
        } else strip(base, top)
      }
      // The entrance gable continues the boards through the lettering.
      if (door) return
      for (const o of holes) casement(k, o, Math.round(o.w / 0.599), true)
      k.box(w / 2, top + 0.021, 0, w + 0.072, 0.083, 0.152, iron)
    },
  })
}

export function porch(k: Kit, datum: number) {
  const l = -1.484,
    r = 1.484,
    top = 2.557
  const entry = opening(-l, 1.913, 0.132, 2.342, 0.095)
  boards(k, [l, 0], [r, 0], -0.177, top, [entry], true)
  boards(k, [r, 0], [r, -4.478], -0.177, top, [opening(1.019, 1.36, 0.777, 2.27)])
  boards(k, [l, -1.853], [l, 0], -0.177, top, [])
  k.at(0, 0, -2.24, Math.PI / 2, () =>
    pitched(k, {
      w: 2.24,
      d: r,
      eaves: top,
      ridge: 3.226,
      finish: 'slate:#555b5a',
      wall: timber,
      trim: iron,
      over: 0.178,
      verge: 0.141,
    })
  )
  for (const s of [-1, 1]) {
    const x = s * 0.476
    lattice(k, opening(x, 0.95, 0.139, 2.332, 0.086), 1, 1, wine, 'plateGlass:#918c7f')
    for (const u of [-0.433, 0.433]) k.box(x + u, 1.237, -0.013, 0.107, 2.189, 0.11, wine)
    for (const y of [0.201, 0.983, 2.269]) k.box(x, y, -0.013, 0.953, 0.144, 0.121, wine)
    k.box(s * 0.114, 1.317, 0.074, 0.052, 0.302, 0.064, iron)
    k.rod(s * 1.24, 2.502, 0, s * 1.24, 2.483, 0.267, 0.021, iron, 5)
    k.cyl(s * 1.24, 2.412, 0.267, 0.035, 0.139, 0.129, iron, 7)
    k.cyl(s * 1.24, 2.3, 0.267, 0.086, 0.065, 0.147, 'light:#f8c98a', 7)
    k.box(s * 1.389, 0.051, 0.998, 0.18, 0.313, 2.017, 'brick:#a77258')
  }
  // Follow the drive at the foot of the slope. The threshold at the doors stays level.
  const foot = (x: number) => (k.scope === 'building' ? 0.013 : k.ground(x, 1.973) - datum + 0.021)
  sheet(
    k,
    [
      [l, foot(l), 1.973],
      [r, foot(r), 1.973],
      [r, 0.139, 0],
      [l, 0.139, 0],
    ],
    'flags:#e3d8c4'
  )
  k.sign(0, 2.62, 0.038, 1.212, 0.248, 'WELCOME', 'transparent', '#fff7e7', 0, style)
  for (const s of [-1, 1]) {
    panel(k, 0.479 * s, 2.454, 0.033, 0.405, 0.022, '#f3eada')
    stroke(k, 0.075 * s, 2.414, 0.303 * s, 2.481, 0.033, 0.025, '#f3eada')
  }
}
