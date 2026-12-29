import type { Kit } from './kit'
import type { Hole } from './regional/homeFronts'
import { panel } from './wallPanel'

// No. 2, looking back towards the street in Cambridge Wine Merchants'
// "KP inside". The two tables sit on the door side of an open rack.
// The narrowing south party wall limits the depth of this front room.
const wood = '#744834',
  bentwood = '#502a20',
  rail = 'metal:#86745c',
  card = '#f1e6cc',
  wall = '#cebb91',
  floor = 0.156

// The interior lining stops at the same three apertures as the street
// brickwork. Leave the full height over the door for the iron fanlight.
function room(k: Kit, openings: Hole[]) {
  const left = 0.46,
    right = 6.115,
    centre = (left + right) / 2,
    w = right - left,
    depth = 5.35,
    head = 3.155
  const pier = (a: number, b: number, low: number, high: number) =>
    k.box((a + b) / 2, (low + high) / 2, -0.106, b - a, high - low, 0.228, wall)
  let end = left
  for (const { x, w, low, top } of openings) {
    const l = x - w / 2,
      r = x + w / 2
    pier(end, l, 0, head)
    pier(l, r, 0, low)
    pier(l, r, top, head)
    end = r
  }
  pier(end, right, 0, head)
  for (const x of [left, right]) {
    k.box(x, 1.655, -depth / 2, 0.08, 3.04, depth, wall)
    k.box(x, 0.246, -depth / 2, 0.124, 0.18, depth, bentwood)
    k.box(x, 3.076, -depth / 2, 0.21, 0.166, depth, '#e5d5b8')
  }
  k.box(centre, 1.65, -depth, w, 3.04, 0.08, wall)
  k.box(centre, head + 0.03, -depth / 2, w, 0.06, depth, '#ede7de')
  k.box(centre, floor - 0.044, -depth / 2, w, 0.08, depth, '#644730')
  const boards = ['#a68260', '#b69170', '#ae886a', '#b08e6c', '#a37d60']
  for (let i = 0; i < 32; i++)
    k.box(
      left + ((i + 0.5) * w) / 32,
      floor - 0.011,
      -depth / 2,
      w / 32 - 0.003,
      0.022,
      depth,
      boards[i % boards.length]
    )
  k.box(openings[0].x, floor + 0.005, -0.65, 1.29, 0.01, 0.82, '#4d453c')
  // Menu card in a dark frame on the pier between the sashes.
  const menu = (openings[1].x + openings[2].x) / 2
  k.box(menu, 1.72, -0.253, 0.7, 0.94, 0.058, '#332b27')
  k.at(menu, 1.72, -0.286, Math.PI, () => {
    panel(k, 0, 0, 0, 0.641, 0.882, card)
    k.sign(0, 0.312, 0.003, 0.452, 0.066, 'WINE BY THE GLASS', 'transparent', bentwood, 0, {
      border: false,
      font: 'Times New Roman,serif',
    })
    for (let i = 0; i < 8; i++) {
      const y = 0.197 - i * 0.071
      panel(k, -0.062, y, 0.003, 0.34 - (i % 3) * 0.034, 0.012, '#897460')
      panel(k, 0.194, y, 0.003, 0.043, 0.012, wood)
    }
  })
}

function glass(k: Kit, x: number, y: number, z: number, inverted = false) {
  const s = inverted ? -1 : 1
  k.cyl(x, y + 0.003 * s, z, 0.033, 0.033, 0.006, '#bbc0ad', 8)
  k.cyl(x, y + 0.052 * s, z, 0.004, 0.004, 0.098, '#c6c9b8', 6)
  k.cyl(x, y + 0.141 * s, z, 0.038, 0.012, 0.084, 'plateGlass:#bacbcc', 8, inverted ? Math.PI : 0)
}

function table(k: Kit, x: number, z: number, angle: number) {
  k.at(x, floor, z, angle, () => {
    k.cyl(0, 0.741, 0, 0.414, 0.414, 0.042, '#3d322a', 20)
    k.cyl(0, 0.408, 0, 0.051, 0.06, 0.643, bentwood, 8)
    for (const side of [-1, 1]) {
      k.rod(0, 0.176, 0, 0.26 * side, 0.022, 0, 0.036, bentwood)
      k.rod(0, 0.176, 0, 0, 0.022, 0.26 * side, 0.036, bentwood)
      glass(k, side * 0.206, 0.763, 0.08 * side)
      k.at(side * 0.541, 0, -side * 0.091, -side * 1.36, () => {
        k.cyl(0, 0.449, 0, 0.196, 0.183, 0.039, wood, 14)
        for (const a of [-1, 1]) {
          for (const b of [-1, 1])
            k.rod(a * 0.121, 0.44, b * 0.119, a * 0.165, 0.012, b * 0.171, 0.016, bentwood, 6)
          k.rod(a * 0.121, 0.44, -0.119, a * 0.176, 0.801, -0.208, 0.016, bentwood, 6)
        }
        // Hoop back with a fine inner bow.
        for (const r of [0.176, 0.102]) {
          const step = Math.PI / 8
          for (let i = 0; i < 8; i++)
            k.rod(
              r * Math.cos(i * step),
              0.801 + r * Math.sin(i * step),
              -0.208,
              r * Math.cos((i + 1) * step),
              0.801 + r * Math.sin((i + 1) * step),
              -0.208,
              0.015,
              bentwood,
              6
            )
        }
        for (const a of [-1, 1]) k.rod(a * 0.102, 0.801, -0.208, a * 0.063, 0.465, -0.158, 0.013, bentwood, 6)
      })
    }
  })
}

// Neck tags hang forward of the labels. Group identical bottles in short runs.
function row(k: Kit, y: number, z: number, count: number, seed: number) {
  const bottles = ['#282a20', '#504119', '#253932', '#6b3325', '#384628', '#252126', '#7f512b']
  const labels = [card, '#cebc91', '#d2d4bb', '#992f33', '#f7e2b2', '#eff1e7', '#3a3340']
  for (let i = 0; i < count; i++) {
    const n = (seed + Math.floor(i / 2)) % bottles.length,
      x = (i - (count - 1) / 2) * 0.115,
      h = 0.195 + (n % 3) * 0.012
    k.cyl(x, y + h / 2, z, 0.038, 0.038, h, bottles[n], 7)
    k.cyl(x, y + h + 0.023, z, 0.014, 0.038, 0.046, bottles[n], 7)
    k.cyl(x, y + h + 0.075, z, 0.014, 0.014, 0.061, n % 3 === 0 ? '#a88a4e' : '#472428', 7)
    k.cyl(x, y + 0.106, z, 0.039, 0.039, 0.093, labels[n], 7)
    if (i % 2 === 0) k.box(x, y + h + 0.015, z + 0.054, 0.079, 0.106, 0.004, card, -0.4)
  }
}

function shelves(k: Kit, bays: number, seed: number) {
  for (let i = 0; i <= bays; i++) k.box(i - bays / 2, 1.33, 0, 0.049, 2.36, 0.32, wood)
  k.box(0, 1.33, -0.156, bays, 2.36, 0.025, '#422e22')
  k.box(0, 0.452, 0, bays, 0.59, 0.304, '#a47a53')
  for (let i = 0; i <= 4; i++) {
    const y = 0.76 + i * 0.434
    k.box(0, y, 0, bays, 0.039, 0.346, '#996a45')
    if (i === 4) continue
    for (let j = 0; j < bays; j++) {
      const x = j + 0.5 - bays / 2,
        group = seed + i * 3 + j
      if (group % 2) k.at(x, y + 0.02, 0, 0, () => row(k, 0, 0.085, 8, group))
      else {
        // Boxed spirits alternate with the open rows on the wall shelves.
        const boxes = ['#34282b', '#b08852', '#612d26', '#284138', '#af9e7d']
        for (let n = 0; n < 6; n++) {
          const u = x + (n - 2.5) * 0.151
          k.box(u, y + 0.186, 0.05, 0.145, 0.332, 0.172, boxes[(group + Math.floor(n / 2)) % boxes.length])
          panel(k, u, y + 0.225, 0.138, 0.097, 0.076, card)
        }
      }
    }
  }
}

function rack(k: Kit) {
  // The open steel rack continues over the gap to the street wall.
  // Inverted glasses hang from rails below the two high shelves.
  k.at(4.55, 0, -2.22, -Math.PI / 2, () => {
    for (const x of [-0.78, 0.78, 1.96])
      for (const s of [-1, 1])
        k.cyl(x, x > 1 ? 2.5 : 1.483, s * 0.177, 0.021, 0.021, x > 1 ? 0.62 : 2.65, rail, 6)
    for (let i = 0; i < 7; i++) {
      const wide = i >= 5,
        x = wide ? 0.59 : 0,
        w = wide ? 2.74 : 1.56
      const y = 0.237 + i * 0.42
      k.box(x, y, 0, w, 0.034, 0.355, '#a6774a')
      for (const sign of [-1, 1]) k.box(x, y, sign * 0.181, w, 0.029, 0.019, rail)
      if (i < 6) row(k, y + 0.017, 0.092, 12, 2 * i)
      if (i === 5) {
        k.at(1.37, y + 0.017, 0, 0, () => row(k, 0, 0.086, 9, 5))
        for (const s of [-1, 1]) {
          k.box(1.36, y - 0.027, s * 0.091, 1.14, 0.021, 0.027, rail)
          for (let j = 0; j < 8; j++) glass(k, 0.916 + j * 0.128, y - 0.04, s * 0.091, true)
        }
      }
    }
  })
}

export function wineRoom(k: Kit, openings: Hole[]) {
  room(k, openings)
  table(k, 3.4, -0.81, 0.106)
  table(k, 3.07, -2.46, -0.32)
  rack(k)
  k.at(5.861, 0, -2.4, -Math.PI / 2, () => shelves(k, 3, 4))
  k.at(4.312, 0, -5.123, 0, () => shelves(k, 3, 0))
  k.at(1.671, 0, -5.123, 0, () => shelves(k, 2, 3))
  k.box(1.624, 0.625, -3.47, 2.14, 0.94, 0.58, wood)
  k.box(1.624, 1.125, -3.47, 2.214, 0.06, 0.692, '#bd976a')
  for (const x of [0.939, 1.624, 2.309]) k.box(x, 0.625, -3.175, 0.592, 0.74, 0.035, '#88593a')
  k.box(1.303, 1.207, -3.42, 0.286, 0.109, 0.194, '#272526')
  k.box(1.303, 1.383, -3.42, 0.407, 0.273, 0.047, '#353030', 0.176)
  k.at(2.245, 1.155, -3.388, 0, () => row(k, 0, 0, 4, 3))
}
