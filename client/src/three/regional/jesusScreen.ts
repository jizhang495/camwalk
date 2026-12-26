import type { Kit } from '../kit'
import { screen } from './jesusCourtsPlan'
import { both } from './jesusWork'

// Iron gates and screen on the north side of Chapel Court, Jesus College,
// late 19th century, listed grade II: brick piers with rusticated stone,
// gadrooned caps and balls, and spiked rails with scrolled standards on a
// dwarf wall.
// https://commons.wikimedia.org/wiki/File:Chapel_Court,_Jesus_Cambridge.png
// https://historicengland.org.uk/listing/the-list/list-entry/1139030
const iron = 'enamel:#1d2022',
  stone = 'portland:#cdc3ac',
  sooty = 'portland:#8d8778',
  brick = 'brick:#c79c8a',
  wallBrick = 'stock:#b7a29b'

/** Scroll of flat iron, drawn as a ring with a tail. */
function curl(k: Kit, x: number, y: number, r: number, side: number) {
  const n = 7
  let last: [number, number] | undefined
  for (let i = 0; i <= n; i++) {
    const a = side * ((i / n) * 1.6 * Math.PI) + (side > 0 ? Math.PI : 0),
      d = r * (1 - 0.55 * (i / n)),
      p: [number, number] = [x + d * Math.cos(a), y + d * Math.sin(a)]
    if (last) k.rod(last[0], last[1], 0, p[0], p[1], 0, 0.011, iron, 4)
    last = p
  }
}
function spear(k: Kit, x: number, low: number, high: number, thick = 0.02) {
  k.box(x, (low + high - 0.13) / 2, 0, thick, high - 0.13 - low, thick, iron)
  k.cyl(x, high - 0.065, 0, 0, 0.021, 0.14, iron, 4)
}

/** Rusticated gate pier at the present origin. */
function pier(k: Kit) {
  const w = screen.pier,
    n = 12,
    low = 0.26,
    top = 3.42,
    h = (top - low) / n
  k.box(0, low / 2 - 0.15, 0, w + 0.12, low + 0.3, w + 0.12, sooty)
  k.box(0, (low + top) / 2, 0, w - 0.05, top - low, w - 0.05, brick)
  for (let i = 0; i < n; i++) {
    const long = i % 2 === 0,
      y = low + h * (i + 0.5)
    for (const s of both)
      for (const t of both) {
        const [a, b] = long ? [0.29, 0.2] : [0.2, 0.29]
        k.box(s * (w / 2 - a / 2), y, t * (w / 2 - b / 2), a, h - 0.018, b, stone)
      }
  }
  // Frieze, cornice in three steps, then the gadrooned foot of the ball.
  k.box(0, top + 0.05, 0, w, 0.12, w, stone)
  for (const [y, out, d] of [
    [0.14, 0.1, 0.07],
    [0.21, 0.24, 0.07],
    [0.28, 0.36, 0.08],
  ])
    k.box(0, top + y, 0, w + out, d, w + out, y > 0.25 ? sooty : stone)
  const y = top + 0.32
  k.box(0, y + 0.05, 0, w + 0.02, 0.1, w + 0.02, stone)
  const steps: [number, number][] = [
    [0.1, 0.36],
    [0.2, 0.25],
    [0.34, 0.16],
    [0.52, 0.1],
  ]
  for (let i = 1; i < steps.length; i++) {
    const [a, r] = steps[i - 1],
      [b, q] = steps[i],
      at = (s: number, t: number, i: 0 | 1): [number, number, number] => [
        s * (i ? q : r),
        y + (i ? b : a),
        t * (i ? q : r),
      ]
    const ring = [
      [-1, 1],
      [1, 1],
      [1, -1],
      [-1, -1],
    ]
    ring.forEach(([s, t], j) => {
      const [u, v] = ring[(j + 1) % 4]
      k.tri(at(s, t, 0), at(u, v, 0), at(u, v, 1), stone)
      k.tri(at(s, t, 0), at(u, v, 1), at(s, t, 1), stone)
    })
  }
  for (let side = 0; side < 4; side++)
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      for (const u of [-0.24, -0.12, 0, 0.12, 0.24])
        k.ball(u, y + 0.15, 0.3 - Math.abs(u) * 0.12, 0.06, 0.1, 0.07, stone)
    })
  k.cyl(0, y + 0.54, 0, 0.13, 0.1, 0.05, stone, 12)
  k.ball(0, y + 0.82, 0, 0.29, 0.29, 0.29, 'portland:#b9b19c')
}

/** Dwarf wall with its rails, W metres long from the present origin. */
function length(k: Kit, w: number) {
  const { wall, rail } = screen
  k.box(w / 2, wall / 2 - 0.2, 0, w, wall + 0.4, 0.34, wallBrick)
  k.box(w / 2, 0.1, 0, w, 0.5, 0.42, wallBrick)
  k.box(w / 2, wall + 0.05, 0, w + 0.02, 0.12, 0.44, sooty)
  const foot = wall + 0.11,
    bays = Math.max(1, Math.round(w / 2.45)),
    bay = w / bays
  for (const y of [foot + 0.12, rail - 0.24]) k.box(w / 2, y, 0, w, 0.018, 0.045, iron)
  for (let i = 0; i < bays; i++) {
    const n = Math.round(bay / 0.152)
    for (let j = 1; j < n; j++) spear(k, i * bay + (bay * j) / n, foot + 0.04, rail)
  }
  // Standards with scrolls in two tiers and a raking stay on either side.
  for (let i = 0; i <= bays; i++) {
    const x = Math.min(w - 0.16, Math.max(0.16, i * bay))
    for (const s of both) {
      k.box(x + s * 0.135, (foot + rail - 0.16) / 2, 0, 0.026, rail - 0.16 - foot, 0.026, iron)
      k.rod(x + s * 0.135, rail - 0.18, 0, x, rail + 0.06, 0, 0.015, iron, 4)
      k.rod(x + s * 0.34, foot, 0, x + s * 0.15, foot + 0.7, 0, 0.012, iron, 4)
      curl(k, x + s * 0.062, foot + 0.24, 0.06, s)
      curl(k, x + s * 0.062, foot + 0.56, 0.06, -s)
      curl(k, x + s * 0.062, foot + 0.84, 0.06, s)
    }
    spear(k, x, rail + 0.02, rail + 0.32, 0.026)
  }
}

/** Pair of wrought gates, W metres between the piers, about the present origin. */
function gates(k: Kit, w: number) {
  const top = 2.44
  for (const s of both) {
    const leaf = w / 2 - 0.03,
      at = (t: number) => s * (0.02 + leaf * t)
    for (const t of [0.012, 0.13, 0.87, 0.985]) k.box(at(t), top / 2 + 0.05, 0, 0.034, top - 0.02, 0.034, iron)
    for (const y of [0.08, 0.98, 1.16, top - 0.28, top]) k.box(at(0.5), y, 0, leaf, 0.032, 0.03, iron)
    const n = 13
    for (let i = 1; i < n; i++) {
      const x = at(0.13 + (0.74 * i) / n)
      k.box(x, (0.08 + top - 0.28) / 2, 0, 0.018, top - 0.36, 0.018, iron)
      // Dog bars between them stop at the middle rail.
      if (i < n - 1) spear(k, x + s * ((0.37 * leaf) / n), 0.08, 1.32, 0.014)
    }
    // Scrolls fill the narrow side panels and the band under the top rail.
    for (const t of [0.071, 0.928])
      for (let i = 0; i < 9; i++) curl(k, at(t), 0.24 + 0.235 * i, 0.08, i % 2 ? 1 : -1)
    for (let i = 0; i < 8; i++) curl(k, at((i + 0.5) / 8), top - 0.14, 0.1, i % 2 ? 1 : -1)
    for (let i = 0; i < 13; i++)
      spear(k, at((i + 0.4) / 13), top, top + 0.24 + 0.09 * Math.cos((i / 13) * Math.PI), 0.016)
  }
  // Leaf-shaped finial over the meeting styles.
  k.rod(0, top, 0, 0, top + 0.62, 0, 0.016, iron, 5)
  for (const s of both) {
    k.rod(0, top + 0.32, 0, s * 0.09, top + 0.44, 0, 0.012, iron, 4)
    k.rod(s * 0.09, top + 0.44, 0, 0, top + 0.56, 0, 0.012, iron, 4)
  }
  k.box(0, 1.07, 0.03, 0.2, 0.16, 0.05, iron)
  k.box(0, -0.02, 0, w, 0.08, 0.5, sooty)
}

/** The whole screen in map space. GROUND gives the walking surface over the origin. */
export function chapelScreen(k: Kit, ground: (x: number, z: number) => number) {
  const { from, to, z, gate, pier: wide } = screen
  const put = (x: number, yaw: number, paint: () => void) => k.at(x, ground(x, z), z, yaw, paint)
  for (const x of gate) put(x, 0, () => pier(k))
  put((gate[0] + gate[1]) / 2, 0, () => gates(k, gate[1] - gate[0] - wide))
  put(from, 0, () => length(k, gate[0] - wide / 2 - from))
  put(gate[1] + wide / 2, 0, () => length(k, to - 0.24 - gate[1] - wide / 2))
  // The end pier beside the footpath is seen in the laser survey only and stays plain.
  put(to, 0, () => {
    k.box(0, 0.95, 0, 0.48, 2.3, 0.48, brick)
    k.box(0, 2.13, 0, 0.62, 0.1, 0.62, stone)
    k.box(0, 2.22, 0, 0.5, 0.1, 0.5, stone)
  })
}
