import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import { limestone } from '../limestone'
import {
  archLine,
  archRing,
  block,
  plate,
  reveal,
  ribbon,
  tileSlope,
  type Arch,
  type Pt,
} from '../regional/bodleyMasonry'
import { coat } from '../regional/homeFinish'
import { frameAt } from '../regional/solidSpans'
import type { BuildingDetail } from './types'

// Leper Chapel, D08 B359. Match Geograph 2800130 to the EA TL4555 roof
// sections and the 2019 measured views in Gjesfjeld figures 16–31. The
// December 2026 CPPF photograph still shows the squared east light, mesh
// and brick repairs. No permanent outside ramp or regular public opening.
const origin: Pt = [2388.89, -1101.35]
const yaw = 0.2475
const nave = 11.127,
  east = 17.51,
  wide = 3.754,
  narrow = 3.097
const eave = 4.147,
  ridge = 8.077,
  low = 3.957,
  peak = 7.109
const stone = limestone('#b39c78', 0.429)
const pale = limestone('#c7b181', 0.241)
const damp = limestone('#887963', 0.526)
const flint = { ...coat('flint:#a69376'), scale: 1.935 }
const rubble = { ...coat('flint:#ad9e87'), scale: 2.23 }
const ashlar = { ...coat('portland:#b9a281'), scale: 2.647 }
const repair = coat('brick:#844733:#9e896c:.6').tint
const roof = coat('agedClay:#504336').tint
const rod = 'metal:#4b4640'
const oak = 'weatheredOak:#44342b'
const base = -0.524

function round(x: number, w: number, sill: number, spring: number): Arch {
  return { x, w, sill, spring, apex: spring + w / 2 }
}
function eye(x: number, y: number, r: number): Pt[] {
  return Array.from({ length: 20 }, (_, i) => [
    x + r * Math.cos((i * Math.PI) / 10),
    y + r * Math.sin((i * Math.PI) / 10),
  ])
}
function rect(x: number, w: number, l: number, h: number): Pt[] {
  return [
    [x - w / 2, l],
    [x + w / 2, l],
    [x + w / 2, h],
    [x - w / 2, h],
  ]
}

// Scalloped capitals under the sandstone orders. Their shafts flank
// the splayed lights and both nave doors.
function shafts(k: Kit, a: Arch, off: number, r: number) {
  const h = a.spring - a.sill
  for (const s of [-1, 1]) {
    const x = a.x + s * off
    k.cyl(x, a.sill + h / 2, -0.012, r, r, h, stone, 8)
    k.cyl(x, a.sill + 0.074, -0.01, r, r * 1.55, 0.146, damp, 8)
    k.cyl(x, a.spring - 0.147, -0.01, r * 1.62, r, 0.159, pale, 8)
    k.box(x, a.spring - 0.04, -0.009, r * 3.97, 0.079, r * 3.72, stone)
    for (const dx of [-0.48, 0.48])
      k.cyl(x + dx * r, a.spring - 0.132, 0.924 * r, r * 0.693, r * 0.135, 0.117, stone, 5)
  }
}

// Zigzag mouldings follow the round arch. A stone face beyond the
// zigzags leaves the actual glass or boarded door well inside the reveal.
function chevrons(k: Kit, a: Arch, r: number, z: number, n: number, tint: string) {
  const zig: Pt[] = Array.from({ length: n * 2 + 1 }, (_, i) => {
    const theta = (i * Math.PI) / (2 * n),
      d = r + ((i % 2) - 0.5) * 0.049
    return [a.x + Math.cos(theta) * d, a.spring + Math.sin(theta) * d]
  })
  ribbon(k, zig, 0.032, z - 0.023, z, tint)
}

const hole = (a: Arch, grow: number) => archRing(a, grow, 0)
function light(k: Kit, a: Arch) {
  reveal(k, hole(a, 0.181), hole(a, 0.058), 0, 0.193, stone)
  reveal(k, hole(a, 0.058), hole(a, 0), -0.193, 0.164, damp)
  plate(k, hole(a, 0), [], -0.357, 'leaded:#505058')
  for (let y = a.sill + 0.225; y < a.spring; y += 0.281) k.box(a.x, y, -0.342, a.w, 0.016, 0.021, rod)
  ribbon(k, archLine(a, 0.214), 0.118, -0.069, 0.034, stone)
  chevrons(k, a, a.w / 2 + 0.209, 0.048, 12, damp)
  shafts(k, a, a.w / 2 + 0.157, 0.056)
  k.box(a.x, a.sill - 0.047, 0.018, a.w + 0.585, 0.103, 0.161, stone)
}

function hinge(k: Kit, x: number, y: number, z: number, length: number) {
  k.box(x, y, z, length, 0.039, 0.022, rod)
  // Two open, curved straps fork around the hinge pin on the left jamb.
  for (const s of [-1, 1]) {
    const curl: Pt[] = Array.from({ length: 10 }, (_, i) => {
      const t = i * 0.399
      return [x - length * 0.257 - 0.144 * Math.sin(t), y + s * 0.143 * (1 - Math.cos(t))]
    })
    ribbon(k, curl, 0.031, z - 0.018, z + 0.015, rod)
    k.box(x + length * 0.465, y + s * 0.052, z, 0.036, 0.135, 0.026, rod, 0, 0, s * 0.559)
  }
}

function southDoor(k: Kit, a: Arch, naveDoor: boolean) {
  const { x, w, sill, spring } = a
  const depth = naveDoor ? 0.394 : 0.243
  if (naveDoor) {
    reveal(k, hole(a, 0.596), hole(a, 0.437), 0, 0.106, pale)
    reveal(k, hole(a, 0.437), hole(a, 0.262), -0.106, 0.122, damp)
    reveal(k, hole(a, 0.262), hole(a, 0), -0.228, 0.166, stone)
    for (const [r, z] of [
      [0.544, 0.028],
      [0.361, -0.084],
    ]) {
      ribbon(k, archLine(a, r, 12), 0.135, z - 0.08, z, stone)
      chevrons(k, a, w / 2 + r, z + 0.017, 21, damp)
    }
    ribbon(k, archLine(a, 0.158, 12), 0.148, -0.264, -0.113, damp)
    shafts(k, a, 0.793, 0.076)
    for (const side of [-1, 1]) {
      const l = x + side * 0.557
      k.box(l, (spring + sill) / 2, -0.174, 0.164, spring - sill, 0.231, stone)
      for (let i = 0; i < 7; i++) k.box(l, sill + i * 0.254, -0.051, 0.166, 0.012, 0.034, damp)
    }
  } else {
    reveal(k, hole(a, 0.098), hole(a, 0), 0, depth, stone)
    ribbon(k, archLine(a, 0.126), 0.124, -0.028, 0.072, damp)
  }
  plate(k, hole(a, 0), [], -depth, oak)
  for (let i = -3; i <= 3; i++) {
    const u = (i * w) / 8
    const h = spring - sill + Math.sqrt((w * w) / 4 - u * u)
    k.box(x + u, sill + h / 2, -depth + 0.007, 0.011, h, 0.013, '#382b26')
  }
  k.box(x, sill - 0.055, -depth * 0.5, w + 0.193, 0.126, depth + 0.281, damp)
  if (naveDoor) {
    hinge(k, x - 0.064, sill + 0.296, -depth + 0.029, 0.744)
    hinge(k, x - 0.064, sill + 1.493, -depth + 0.029, 0.744)
    k.box(x + 0.288, 1.035, -depth + 0.022, 0.142, 0.145, 0.035, rod, 0, 0, 0.762)
    const ring = eye(x + 0.288, 0.958, 0.057)
    ribbon(k, [...ring, ring[0]], 0.018, -depth + 0.058, -depth + 0.079, rod)
  } else {
    for (const y of [0.296, 1.398]) k.box(x - 0.128, y, -depth + 0.019, 0.723, 0.039, 0.036, rod)
  }
}

// The carved north arch survives above the blocked lintel.
function northDoor(k: Kit, a: Arch) {
  const x = a.x
  reveal(k, hole(a, 0.388), hole(a, 0.207), 0, 0.155, stone)
  reveal(k, hole(a, 0.207), hole(a, 0), -0.155, 0.164, damp)
  plate(k, hole(a, 0), [], -0.319, rubble)
  const h = a.spring - 0.066
  plate(k, rect(x, a.w, 0.002, h), [], -0.287, coat('gault:#806d5c'))
  k.box(x, h, -0.222, a.w + 0.055, 0.126, 0.208, damp)
  shafts(k, a, 0.694, 0.061)
  for (const r of [0.308, 0.161]) {
    const z = r > 0.2 ? 0.013 : -0.104
    ribbon(k, archLine(a, r, 10), 0.144, z - 0.083, z, stone)
    chevrons(k, a, a.w / 2 + r, z + 0.018, 18, damp)
  }
}

function quoins(k: Kit, w: number, h: number) {
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.146)
    block(k, x, base, h, 0.294, -0.021, 0.018, stone)
    k.cyl(s * (w / 2 - 0.046), h / 2, 0.003, 0.071, 0.078, h, damp, 8)
    k.box(x, h - 0.093, 0.027, 0.343, 0.173, 0.122, pale)
    k.box(x, 0.191, 0.023, 0.344, 0.24, 0.093, damp)
  }
}

// Different stone treatments reflect the much more regular coursing in the
// chancel. The southern nave has isolated low brick repairs beneath the flint.
function side(k: Kit, chapel: boolean, south: boolean) {
  const w = chapel ? east - nave : nave,
    h = chapel ? low : eave
  const x = south ? (chapel ? 1.102 : 4.113) : w - 2.161
  const u = south ? (chapel ? 2.884 : 7.424) : w - (chapel ? 2.834 : 7.444)
  const a = round(x, chapel ? 1.081 : 0.928, chapel ? 0.094 : south ? 0.366 : 0.046, chapel ? 1.531 : 2.15)
  const l = round(u, chapel ? 0.236 : 0.198, chapel ? 1.704 : 2.162, chapel ? 2.764 : 3.264)
  const holes = [hole(l, 0.181)]
  const door = south || !chapel
  if (door) holes.push(hole(a, chapel ? 0.098 : south ? 0.596 : 0.388))
  plate(k, rect(w / 2, w, base, h), holes, 0, chapel ? ashlar : rubble)
  light(k, l)
  if (south) southDoor(k, a, !chapel)
  else if (!chapel) northDoor(k, a)
  k.box(w / 2, h - 0.047, 0.036, w, 0.092, 0.091, 'weatheredOak:#4a3a2c')
  const from = door ? x + (chapel ? 0.673 : 1.124) : 0.072
  const to = door ? x - (chapel ? 0.673 : 1.124) : 0
  if (to > 0.12) k.box(to / 2, l.sill - 0.047, 0.036, to, 0.104, 0.113, damp)
  k.box((w + from) / 2, l.sill - 0.047, 0.036, w - from, 0.104, 0.113, damp)
  for (let i = 0; i < 4; i++)
    k.box(((i + 0.5) * w) / 4, 0.016, 0.017, w / 4, 0.249, 0.094, i % 2 ? damp : stone)
  if (!chapel) {
    const stains = south
      ? [
          [1.53, 1.19],
          [2.68, 0.559],
          [6.113, 0.596],
          [8.885, 1.03],
          [10.37, 0.621],
        ]
      : [
          [3.34, 1.09],
          [5.13, 0.837],
        ]
    for (const [centre, span] of stains) {
      for (let j = 0; j < 3; j++) {
        const d = span * (1 - j * 0.181)
        block(
          k,
          centre + 0.074 * Math.sin(centre * j),
          0.192 + j * 0.171,
          0.363 + j * 0.171,
          d,
          -0.004,
          0.017,
          repair
        )
      }
    }
  }
  for (const at of [0.134, w - 0.134]) {
    k.box(at, (h + base) / 2, 0.011, 0.263, h - base, 0.089, stone)
    k.box(at, h - 0.102, 0.03, 0.308, 0.191, 0.153, pale)
  }
}

// The plain east light is protected by a metal grille. At the opposite
// end two circular openings survive below the Victorian gable window.
function endWall(k: Kit, west: boolean) {
  const d = west ? wide : narrow,
    h = west ? eave : low,
    y = west ? ridge : peak
  const outline: Pt[] = [
    [-d, base],
    [d, base],
    [d, h],
    [0, y],
    [-d, h],
  ]
  const ring = eye(-1.899, 3.412, 0.287),
    other = eye(1.899, 3.412, 0.287)
  const top = round(0, 0.276, 4.029, 5.143)
  const opening = rect(0, 1.061, 1.034, 2.79)
  const holes = west ? [ring, other, hole(top, 0.181)] : [opening]
  plate(k, outline, holes, 0, west ? flint : ashlar)
  if (west) {
    block(k, 0, base, 0.147, d * 2, -0.031, 0.048, damp)
    light(k, top)
    for (const x of [-1.899, 1.899]) {
      const inner = eye(x, 3.412, 0.236)
      plate(k, eye(x, 3.412, 0.374), [inner], 0.023, pale)
      reveal(k, inner, inner, 0.023, 0.271, damp)
      plate(k, inner, [], -0.249, 'glass:#3d3a36')
    }
  } else {
    reveal(k, opening, opening, 0, 0.218, damp)
    plate(k, opening, [], -0.222, 'leaded:#6d7174')
    for (let i = -4; i <= 4; i++) k.box(i * 0.118, 1.912, -0.037, 0.016, 1.756, 0.031, rod)
    for (let i = 0; i < 10; i++) k.box(0, 1.124 + i * 0.174, -0.034, 1.059, 0.02, 0.027, rod)
    for (const s of [-1, 1]) k.rod(s * 0.523, 1.061, -0.018, -s * 0.523, 2.79, -0.018, 0.014, rod, 4)
    // Pale infill over the later square-headed opening, and areas where
    // irregular brick courses meet the upper stonework.
    block(k, 0, 3.034, 3.82, 1.089, -0.01, 0.015, pale)
    for (const s of [-1, 1])
      for (let i = 0; i < 11; i++) {
        const z = 4.156 + i * 0.184
        const w = 0.271 + 0.157 * Math.cos(s * i + 1.9)
        const x = s * (((y - z) * d) / (y - h) - 0.145 - w / 2)
        block(k, x, z, z + 0.167, w, -0.013, 0.019, i % 4 === 1 ? damp : repair)
      }
  }
  quoins(k, 2 * d, h)
  for (const level of west ? [2.088, 3.937] : [1.213, 2.922]) {
    const gap = !west && level < 2 ? 0.54 : 0
    for (const s of [-1, 1]) k.box(s * (gap + d) * 0.5, level, 0.037, d - gap, 0.116, 0.116, damp)
    if (!west && level < 2.5) continue
    const count = Math.floor((2 * d) / 0.163)
    for (let j = 0; j < count; j++)
      k.box((j + 0.5 - count / 2) * 0.163, level, 0.092, 0.081, 0.091, 0.047, pale)
  }
}

function cap(k: Kit, x: number, d: number, h: number, y: number) {
  k.at(x, 0, 0, Math.PI / 2, () => {
    ribbon(
      k,
      [
        [-d - 0.079, h - 0.021],
        [0, y + 0.058],
        [d + 0.079, h - 0.021],
      ],
      0.132,
      -0.167,
      0.166,
      damp
    )
    for (const s of [-1, 1]) k.box(s * d, h - 0.037, 0, 0.209, 0.146, 0.333, stone)
  })
}

function roofs(k: Kit) {
  for (const [a, b, d, h, y] of [
    [0, nave, wide, eave, ridge],
    [nave, east, narrow, low, peak],
  ]) {
    for (const s of [-1, 1]) {
      const [x, u] = s > 0 ? [a, b] : [b, a]
      tileSlope(k, [x, h - 0.077, s * (d + 0.097)], [u, h - 0.077, s * (d + 0.097)], [u, y, 0], [x, y, 0], roof)
      k.box((x + u) / 2, h - 0.081, s * (d + 0.058), Math.abs(u - x), 0.082, 0.094, 'weatheredOak:#4d392d')
    }
    k.rod(a, y, 0, b, y, 0, 0.074, '#8f624e', 7)
  }
  cap(k, 0, wide, eave, ridge)
  cap(k, nave, wide, eave, ridge)
  cap(k, east, narrow, low, peak)
  // Narrow step between the two roof levels.
  k.at(nave, 0, 0, Math.PI / 2, () => {
    plate(
      k,
      [
        [-wide, base],
        [wide, base],
        [wide, eave],
        [0, ridge],
        [-wide, eave],
      ],
      [],
      0,
      ashlar
    )
  })
}

const model: BuildingDetail = {
  id: 'w44020544',
  name: 'Leper Chapel of St Mary Magdalene',
  aliases: ['Leper Chapel', 'Stourbridge Chapel'],
  view: [2387.092, -1083.213, 2394.22, -1100.151, 3.24],
  wall: rubble.tint,
  roof,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    if (site.points.length !== 8) return false
    if (k.scope === 'district') {
      const base = foundationLevel(site),
        toLocal = frameAt([0, 0], -yaw)
      roofProfiles.set(site, (x, z) => {
        const [u, v] = toLocal(x - origin[0], z - origin[1])
        return (
          base +
          (u < nave
            ? ridge - (Math.abs(v) * (ridge - eave)) / wide
            : peak - (Math.abs(v) * (peak - low)) / narrow)
        )
      })
    }
    k.at(origin[0], 0, origin[1], yaw, () => {
      k.at(0, 0, wide, 0, () => side(k, false, true))
      k.at(nave, 0, -wide, Math.PI, () => side(k, false, false))
      k.at(nave, 0, narrow, 0, () => side(k, true, true))
      k.at(east, 0, -narrow, Math.PI, () => side(k, true, false))
      k.at(0, 0, 0, -Math.PI / 2, () => endWall(k, true))
      k.at(east, 0, 0, Math.PI / 2, () => endWall(k, false))
      roofs(k)
    })
    return true
  },
}
export default model
