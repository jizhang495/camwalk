import type { Kit } from './kit'
import { limestone } from './limestone'
import { foliage, leafyShrub } from './plants'
import {
  archLine,
  archRing,
  block,
  buttress,
  foil,
  plate,
  reveal,
  ribbon,
  tracery,
  type Pt,
} from './regional/bodleyMasonry'

// Holy Trinity, w26269190. Sidney Street, Txllxt TxllxT, 12 September 2010.
// See sidney-south/credits.html, no. 41. Width from the mapped chancel.
// The sill, springing, rakes and tracery are estimates from the east view.
const east = { x: 0, w: 3.52, sill: 2.62, spring: 6.12, apex: 8.2 }
const ashlar = limestone('#d3b381')
const worn = limestone('#b29065', 0.23)
const coping = limestone('#9c7950', 0.39)
const hollow = 'honedStone:#735037'
const carved = 'honedStone:#a57146'
const mould = 'honedStone:#d6a76a'
const sides = [-1, 1]
const face = 0.338
const order = 0.43
const sill = east.sill - 0.24

// Cusps cut deeply back between the five round lobes of each main light.
// These points run up the right jamb to the crown.
const halfLight: Pt[] = [
  [0.378, 2.674],
  [0.378, 5.819],
  [0.351, 5.875],
  [0.299, 5.904],
  [0.253, 5.91],
  [0.309, 5.975],
  [0.314, 6.039],
  [0.281, 6.092],
  [0.218, 6.13],
  [0.118, 6.126],
  [0.15, 6.208],
  [0.134, 6.275],
  [0.079, 6.334],
  [0, 6.36],
]

// A pinched quatrefoil instead of a round opening at the fork of each pair.
function rosette(x: number, y: number, radius: number): Pt[] {
  const ring: Pt[] = []
  for (let i = 0; i < 4; i++) {
    const turn = (i * Math.PI) / 2
    for (const [u, v] of [
      [0.35, -0.35],
      [0.7, -0.42],
      [0.94, -0.24],
      [1, 0],
      [0.94, 0.24],
      [0.7, 0.42],
    ])
      ring.push([
        x + radius * (u * Math.cos(turn) - v * Math.sin(turn)),
        y + radius * (u * Math.sin(turn) + v * Math.cos(turn)),
      ])
  }
  return ring
}

function glazing(k: Kit) {
  const holes: Pt[][] = []
  for (const x of [-1.275, -0.425, 0.425, 1.275]) {
    const right = halfLight.map(([u, y]): Pt => [x + u, y])
    const left = halfLight
      .slice(0, -1)
      .reverse()
      .map(([u, y]): Pt => [x - u, y])
    holes.push([...right, ...left])
    ribbon(k, archLine({ ...east, x, w: 0.85, spring: 5.944, apex: 6.495 }, 0, 5), 0.042, 0.109, 0.178, mould)
  }
  holes.push(rosette(0, 7.25, 0.288))
  holes.push([
    [0, 6.57],
    [0.088, 6.865],
    [0, 6.915],
    [-0.088, 6.865],
  ])
  for (const s of sides) {
    holes.push(rosette(s * 0.31, 7.74, 0.264))
    const at = (x: number, y: number): Pt => [s * x, y]
    holes.push([
      at(0.667, 6.46),
      at(0.78, 6.34),
      at(0.85, 6.15),
      at(0.92, 6.34),
      at(1.033, 6.46),
      at(1.033, 7.287),
      at(0.954, 7.328),
      at(0.973, 7.407),
      at(0.85, 7.54),
      at(0.727, 7.407),
      at(0.746, 7.328),
      at(0.667, 7.287),
    ])
    for (const d of sides) {
      const wing = (x: number, y: number) => at(0.85 + d * x, y)
      holes.push([
        wing(0.253, 6.514),
        wing(0.425, 6.571),
        wing(0.57, 6.524),
        wing(0.701, 6.432),
        wing(0.591, 6.814),
        wing(0.445, 7.068),
        wing(0.37, 7.093),
        wing(0.385, 7.168),
        wing(0.309, 7.278),
        wing(0.253, 7.226),
      ])
    }
    const pair = { ...east, x: s * 0.85, w: 1.7, apex: 7.72 }
    ribbon(k, archLine(pair, 0.021), 0.075, 0.104, 0.156, hollow)
    ribbon(k, archLine(pair), 0.039, 0.15, 0.199, mould)
  }
  tracery(k, east, holes, 0.121, { stone: carved, glass: 'leaded:#47352a', mould }, 0.092)
  for (const x of [-0.85, 0, 0.85]) {
    k.box(x, 4.37, 0.134, x ? 0.069 : 0.086, 3.53, 0.072, hollow)
    k.box(x, 4.37, 0.177, x ? 0.035 : 0.046, 3.53, 0.054, mould)
  }
  for (let y = 2.84; y < 6.06; y += 0.46) k.box(0, y, 0.053, 3.45, 0.016, 0.025, 'metal:#8d806b')

  // Concentric orders share one spring line. The broad outer splay is
  // followed by a dark hollow and a slender projecting inner bead.
  const section = (r: number) => archRing(east, r, (0.24 * r) / order)
  reveal(k, section(order), section(0.33), face, -0.034, ashlar, 0.96)
  reveal(k, section(0.33), section(0.216), 0.372, 0.156, worn)
  reveal(k, section(0.216), section(0.16), 0.216, -0.071, mould, 0.94)
  reveal(k, section(0.16), section(0.081), 0.287, 0.119, hollow)
  reveal(k, section(0.081), section(0.044), 0.168, -0.04, carved)
  reveal(k, section(0.044), section(0), 0.208, 0.087, mould)
  ribbon(k, archLine(east, order + 0.03), 0.105, face - 0.01, 0.462, coping)
  for (const s of sides) k.box(s * 2.218, 6.038, 0.338, 0.192, 0.171, 0.196, worn)
  block(k, 0, sill - 0.142, sill, 4.52, 0.19, 0.494, coping, true)
  k.box(0, sill - 0.013, 0.414, 4.622, 0.071, 0.27, worn, 0.14)
}

// The eastern wall has flatter beds and finer mortar than broken rubble.
// Eight rows on the shared scan span about 1.3 m of the chancel.
const stone = 'rubble:#ffe4ba'
const grain = ([x, y]: Pt): Pt => [1.66 * x, 1.93 * y]
function rubble(k: Kit, half: number) {
  const shade = ([x, y]: Pt) => {
    const damp = 0.82 * Math.max(0, 1 - y / 1.16)
    const wash = Math.abs(x) < 2.3 && y <= sill ? 0.46 * (y / sill) ** 2 : 0
    return 3.31 - damp - wash + 0.19 * Math.sin(2.2 * x + 3.1 * y)
  }
  const piece = (a: Pt, b: Pt, c: Pt) => {
    k.tri([...a, face], [...b, face], [...c, face], stone, [a, b, c].map(grain), [shade(a), shade(b), shade(c)])
  }
  const arch = archLine(east, order)
  for (const s of sides) {
    const ring: Pt[] = [
      [0, 0.23],
      [0, sill],
      [arch[0][0], sill],
      ...arch.slice(0, Math.ceil(arch.length / 2)),
      [0, 10.93],
    ]
    for (let i = 1; i < ring.length; i++) {
      const [x, y] = ring[i - 1],
        [u, v] = ring[i]
      if (y === v) continue
      const a: Pt = [s * x, y],
        b: Pt = [s * half, y]
      const c: Pt = [s * half, i === ring.length - 1 ? 10.23 : v],
        d: Pt = [s * u, v]
      piece(a, s > 0 ? b : c, s > 0 ? c : b)
      piece(a, s > 0 ? c : d, s > 0 ? d : c)
    }
  }
  block(k, 0, -0.4, 0.29, 2 * half, 0, 0.36, coping, true)
}

// Small rubble panels between the dressed edges of the two corner buttresses.
// The offsets on the returns line up with those on the chancel face.
export function chancelButtress(k: Kit, x: number, side = false) {
  const stages: Pt[] = [
    [2.21, 0.94],
    [4.85, 0.78],
    [7.41, 0.62],
    [9.92, 0.498],
  ]
  if (side) for (const stage of stages) stage[1] -= 0.154
  buttress(k, x, 0.558, -0.13, stages, ashlar, worn)
  for (const [i, [y, depth]] of stages.entries()) {
    const z = depth + 0.012
    const low = i ? stages[i - 1][0] + 0.33 : 0.46
    const a: Pt = [x - 0.124, low],
      b: Pt = [x + 0.124, low]
    const c: Pt = [b[0], y - 0.18],
      d: Pt = [a[0], c[1]]
    k.tri([...a, z], [...b, z], [...c, z], stone, [a, b, c].map(grain), [2.1, 2.1, 2.8])
    k.tri([...a, z], [...c, z], [...d, z], stone, [a, c, d].map(grain), [2.1, 2.8, 2.8])
  }
}

function parapet(k: Kit, half: number) {
  const pitch = Math.atan2(0.7, half)
  for (const s of sides) {
    const length = Math.hypot(half, 0.7) + 0.012
    k.box((s * half) / 2, 10.48, 0.217, length, 0.07, 0.328, coping, 0, 0, -s * pitch)
    k.box((s * half) / 2, 10.58, 0.091, length, 0.159, 0.694, worn, 0, 0, -s * pitch)
    k.box((s * half) / 2, 10.79, 0.02, length, 0.277, 0.49, ashlar, 0, 0, -s * pitch)
    const x = s * (half - 0.135)
    block(k, x, 0.14, 10.31, 0.334, -0.12, 0.358, ashlar)
    chancelButtress(k, x)
  }
  for (let i = -3; i <= 3; i++) {
    const x = (i * (half - 0.44)) / 3
    const y = 11.78 - Math.abs(x) * Math.tan(pitch)
    block(k, x, y - 0.831, y, 0.775, -0.234, 0.298, ashlar, true)
    k.box(x, y, 0.038, 0.84, 0.09, 0.594, worn)
  }

  // Small pierced stone wheel above the central merlon.
  k.cyl(0, 12.03, 0, 0.085, 0.18, 0.46, ashlar, 8)
  const wheel = foil(0, 12.42, 0.317, 8, 0, 3)
  const holes = sides.flatMap((s) => sides.map((t) => foil(0.12 * s, 12.42 + 0.12 * t, 0.094, 4, 0, 2)))
  for (const yaw of [0, Math.PI]) k.at(0, 0, 0, yaw, () => plate(k, wheel, holes, 0.074, worn))
  for (const hole of holes) reveal(k, hole, hole, 0.074, 0.148, coping)
  ribbon(k, [...wheel, wheel[0]], 0.029, -0.076, 0.076, ashlar)
  k.box(0, 12.42, 0, 0.074, 0.606, 0.198, mould)
  k.box(0, 12.42, 0, 0.606, 0.074, 0.189, mould)
}

export function holyTrinityChancel(k: Kit, half: number, level: number) {
  rubble(k, half)
  glazing(k)
  parapet(k, half)
  // Inside the railing, behind the pair of K6 boxes. Leave the path
  // past the transept open at the southern end.
  const leaves = [foliage('#9ca748'), foliage('#7f8e34'), foliage('#61702d')]
  for (const [x, z, width, height, tint] of [
    [-6.37, 2.01, 1.75, 2.16, 2],
    [-4.97, 1.52, 1.7, 1.89, 0],
    [-3.6, 1.65, 2, 1.84, 1],
    [-2.14, 1.47, 1.77, 2.09, 0],
    [-0.46, 1.4, 2.15, 2.49, 1],
    [1.2, 1.43, 1.84, 2.33, 0],
    [2.72, 1.18, 1.69, 2.08, 1],
    [4.01, 1.3, 1.79, 2.53, 2],
  ]) {
    const ground = k.ground(x, z) - level
    leafyShrub(k, [x, ground, z], width, height, leaves[tint], { seed: x, cards: 108, size: 0.55 })
  }
}
