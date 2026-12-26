import type { Feature, Vec2 } from '../../geo'
import { panel, type Point } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { drum, posts, toilets, toiletsAt } from './commonToiletsPlan'
import { wall } from './parkerParts'

// Public toilets on Midsummer Common beside Victoria Avenue, 2004 to 2005,
// by Freeland Rees Roberts for the City Council.
// https://cambridge2000.com/cambridge2000/html/2005/P3283772e.html (28 March 2005)
// https://www.geograph.org.uk/photo/3828251 (26 October 2013, the copper has browned)
// https://www.geograph.org.uk/photo/8137481 (22 August 2025, from Victoria Avenue)
// The dome rises 3.6 m above a rim 2.7 m high in the 2022 height survey. The
// strips of copper draw together at the south end, as in all three views. The
// side towards the Common is not in them, so its doors are an estimate.
const copper = ['metal:#75645c', 'metal:#82726a', 'metal:#8b7d75', 'metal:#91857d', 'metal:#958a83'],
  seam = 'metal:#54483f',
  post = 'metal:#3f322b',
  render = '#dfe5e6',
  dove = 'enamel:#b4aaa0'

/** Rows of copper lie between planes that all pass through the south end of the rim. */
const tilts = [0, 0.2, 0.43, 0.72, 1.08, 1.5]
/** Each row bends over this many flat steps. */
const steps = 3
const bends = [...tilts.slice(1).flatMap((b, i) => Array.from({ length: steps }, (_, j) => tilts[i] + ((b - tilts[i]) * j) / steps)), 1.5]
const ribs = 44

function ring(tilt: number, y0: number): Point[] {
  const [a, l] = toilets.half,
    h = toilets.high,
    m = Math.tan(tilt)
  const B = (m / h) ** 2,
    A = 1 / l ** 2,
    zc = (l * B) / (A + B),
    rz = (l * A) / (A + B)
  const rx = a * Math.sqrt(Math.max(0, 1 - (zc / l) ** 2 - ((m * (l - zc)) / h) ** 2))
  return Array.from({ length: ribs + 1 }, (_, i): Point => {
    const t = (i * 2 * Math.PI) / ribs,
      z = zc + rz * Math.cos(t)
    return [rx * Math.sin(t), y0 + m * (l - z), z]
  })
}

/** Grey door with a round dark light, two panels and a long black pull. */
function cubicle(k: Kit, w: number, ground: number, sign: boolean) {
  const h = 2.12,
    y = ground + 0.03
  k.box(0, y + h / 2, 0.012, w + 0.12, h + 0.08, 0.05, '#a39a90')
  k.box(0, y + h / 2, 0.04, w, h, 0.03, dove)
  for (const [from, to] of [
    [0.1, 0.72],
    [0.8, 1.36],
  ])
    panel(k, 0, y + (from + to) / 2, 0.058, w - 0.26, to - from, 'enamel:#c3bab0')
  k.at(0, y + 1.72, 0.056, 0, () => {
    k.cyl(0, 0, 0, 0.185, 0.185, 0.014, '#5a3428', 16, Math.PI / 2)
    k.cyl(0, 0, 0.004, 0.15, 0.15, 0.014, '#7c4632', 16, Math.PI / 2)
  })
  k.box(w / 2 - 0.13, y + 1, 0.075, 0.035, 0.36, 0.035, '#1d1e20')
  for (const v of [0.3, 1, 1.8]) k.box(-w / 2 + 0.01, y + v, 0.06, 0.05, 0.1, 0.02, '#8f8a83')
  if (!sign) return
  // Two small figures over the door.
  for (const s of [-1, 1]) {
    k.box(s * 0.06, y + h - 0.13, 0.058, 0.04, 0.08, 0.006, '#2b2c2e')
    k.box(s * 0.06, y + h - 0.07, 0.058, 0.026, 0.026, 0.006, '#2b2c2e')
  }
}

export function commonToilets(k: Kit, site: Feature) {
  const [x, z] = toilets.middle,
    level = foundationLevel(site),
    street = k.scope === 'district',
    { foot } = toilets
  const grade = (u: number, v: number) => (street ? walkHeight(...toiletsAt(u, v)) - level : 0)
  k.at(x, 0, z, 0, () => {
    // Dome.
    const rows = bends.map((t) => ring(t, foot + 0.1)),
      pole: Point = [0, foot + 0.1, toilets.half[1]]
    rows.forEach((low, n) => {
      const next = rows[n + 1],
        i = Math.floor(n / steps)
      for (let j = 0; j < ribs; j++) {
        const [a, b] = [low[j], low[j + 1]]
        if (!next) {
          if (j && j < ribs - 1) k.tri(pole, a, b, copper[i - 1])
          continue
        }
        const [c, d] = [next[j + 1], next[j]]
        // At the south end the strips run out to nothing.
        if (j < ribs - 1) k.tri(a, b, c, copper[i])
        if (j) k.tri(a, c, d, copper[i])
        if (j && (j % 2 === i % 2 || i < 2)) k.rod(...a, ...d, 0.026, seam, 4)
      }
      if (n && n % steps === 0) for (let j = 1; j < ribs - 1; j++) k.rod(...low[j], ...low[j + 1], 0.03, seam, 4)
    })
    // Dark rim, and the pale ceiling behind it.
    const rim = rows[0]
    for (let j = 0; j < ribs; j++) {
      const [a, b] = [rim[j], rim[j + 1]]
      wall(k, [a[0], a[2]], [b[0], b[2]], (w) => {
        k.box(0, foot + 0.05, -0.03, w + 0.03, 0.15, 0.14, post)
      })
      k.tri([0, foot, 0], [b[0], foot, b[2]], [a[0], foot, a[2]], '#c9c4ba')
    }
    for (const [u, v] of posts) {
      const y = grade(u, v)
      k.cyl(u, (foot + y) / 2, v, 0.085, 0.085, foot - y + 0.1, post, 12)
    }
    // Drum of white render with narrow dark lights between its bays.
    const n = drum.length
    drum.forEach((a, i) => {
      const b = drum[(i + 1) % n]
      const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
        ground = grade(...mid)
      wall(k, a, b, (w) => {
        panel(k, 0, (foot + ground - 0.15) / 2, 0, w - 0.18, foot - ground + 0.15, render)
        for (const s of [-1, 1]) {
          panel(k, s * (w / 2 - 0.045), (foot + ground - 0.15) / 2, -0.03, 0.09, foot - ground + 0.15, 'glass:#39454b')
          k.box(s * (w / 2 - 0.095), (foot + ground) / 2, -0.012, 0.02, foot - ground, 0.05, '#cfd6d7')
        }
        k.box(0, ground + 0.05, 0.006, w - 0.2, 0.1, 0.02, '#232629')
        // One service door in plain ochre at the south end, a grille above it.
        if (i === n - 1) {
          k.box(0, ground + 1.12, 0.012, w * 0.62, 2.18, 0.03, 'enamel:#cbb196')
          k.box(0.12, ground + 0.95, 0.03, 0.1, 0.1, 0.02, '#8d7f70')
          k.box(0, ground + 2.4, 0.012, 0.3, 0.16, 0.03, '#34383a')
          return
        }
        if (i === 6 || i === 7) return
        k.at(-w * 0.12, 0, 0, 0, () => cubicle(k, 0.88, ground, true))
        // Pale enamel plate with a push button beside each door.
        k.box(w / 2 - 0.3, ground + 1.18, 0.012, 0.15, 0.24, 0.02, '#a9c6c4')
        k.box(w / 2 - 0.3, ground + 1.12, 0.024, 0.06, 0.06, 0.01, '#5f7f80')
      })
    })
  })
  if (!street) return true
  // Buff gravel in resin with a ring of small setts, open to the paths.
  const [a, l] = toilets.half,
    turn = 40
  const at = (r: number, i: number, y: number): Point => {
    const t = (i * 2 * Math.PI) / turn
    return [x + (a + r) * Math.sin(t), y, z + (l + r) * Math.cos(t)]
  }
  terrain(k, () => {
    for (let i = 0; i < turn; i++)
      for (const [r, s, y, tint] of [
        [-1.2, 0.5, -0.008, 'aggregate:#cfa873'],
        [0.5, 0.66, -0.004, 'stone:#a6a49e'],
        [0.66, 1.35, -0.008, 'aggregate:#cfa873'],
      ] as const) {
        const [p, q, c, d] = [at(r, i, y), at(s, i, y), at(s, i + 1, y), at(r, i + 1, y)]
        k.tri(p, q, c, tint)
        k.tri(p, c, d, tint)
      }
  })
  return true
}
