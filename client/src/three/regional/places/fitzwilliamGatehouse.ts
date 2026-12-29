import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub, leafSprays } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, hedge, pave, sheet, type P3 } from '../placeParts'
import { strip, thicket } from '../ruralParts'
import { barFence, cycleRow } from '../stEdmundsCycles'
import {
  arch,
  bays,
  beds,
  beech,
  board,
  bollards,
  bridge,
  camera,
  cars,
  court,
  flagpole,
  garden,
  gardenLamps,
  lamps,
  lawn,
  leaves,
  rails,
  range,
  seat,
  sign,
  stands,
  timbers,
  yews,
} from './plans/fitzwilliamGatehouse'

// Street side of Fitzwilliam College: front approach, cycle park, car park, lime
// avenue and the lawns round the Auditorium. Front path, sign, flagpole, hedges and
// arch: photographic survey of Storey's Way, 6 April 2016. Planting by the path:
// Geograph 732987 (21 March 2008). Avenue: the same survey and Geograph 5631193
// (19 December 2017). Car park: Cambridge 2000 (22 August 2000 and 24 May 2004).
// Forecourt, gravel garden and bridge: the architects' ground plan. Garden plants:
// Chris, Geograph 7565860 and 7565862 (6 August 2023). Beds in New Court:
// Geograph 7209863 (25 June 2022). Hedge lines and trees: 1 m lidar, December 2019.
// The arch stands at the first bend of the cycle path, where the 2016 picture lines
// up with the corner of the building. Real beds round the foyer lie half a metre
// below the lawn. The game keeps its bare ground there.
// Estimates: the size and place of the beds in New Court, bays and cars, stands,
// both open gates, lamps and single plants.
// https://www.geograph.org.uk/photo/732987
// https://www.geograph.org.uk/photo/7565860
// https://www.geograph.org.uk/photo/7565862
const sandstone = 'flags:#c9c0ab',
  slabs = 'flags:#cfc7b5',
  gravel = 'aggregate:#b9a98d',
  buff = 'aggregate:#c2a878',
  soil = 'aggregate:#6a5645',
  // The tint of the footway in storeysWayHomes.ts, which runs on into this strip
  tarmac = 'asphalt:#a19b93',
  kerb = 'stone:#bdb6a8',
  white = 'marking:#dcdacf',
  black = 'enamel:#1d1f20',
  galvanised = 'metal:#a3a8aa'
const front = yawOf(court(0, 0), court(1, 0)),
  hall = yawOf(lawn(0, 0), lawn(1, 0))
const ring = (at: typeof court, ...flat: number[]) =>
  Array.from({ length: flat.length / 2 }, (_, i) => at(flat[i * 2], flat[i * 2 + 1]))
/** Paint at ground level round a map point. */
const stand = (k: Kit, [x, z]: Vec2, yaw: number, paint: () => void) =>
  terrain(k, () => k.at(x, 0, z, yaw, paint))
/** Upright objects that keep their own level on a slope. */
const upright = (k: Kit, [x, z]: Vec2, yaw: number, paint: () => void) =>
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, paint))
const plain = { weight: 500, height: 0.8, border: false }

function* surfaces(k: Kit) {
  // Tarmac from the footway to the hedges, and the mouth of the car park
  pave(
    k,
    ring(court, -36.6, 20.3, -11.2, 19.95, 9.9, 18.5, 9.9, 16.6, 8, 16.6, -30, 17.3, -36.6, 17),
    -0.012,
    tarmac
  )
  pave(
    k,
    ring(court, 15.2, 18.45, 27.1, 18.45, 36.4, 20.95, 36.4, 18.2, 33.6, 17.4, 16.6, 16.1, 15.2, 16.1),
    -0.012,
    tarmac
  )
  yield
  // The footway behind the bend, between the bed, the cycle path and the carriage road
  const corner: Vec2[] = [
    [-855.3, -1111.9],
    [-853.7, -1110.9],
    [-852.6, -1110.6],
    [-851.3, -1108.1],
    [-852, -1107],
    [-853.3, -1108.2],
  ]
  pave(k, corner, -0.026, tarmac)
  // Loose gravel at the sign, and beds on both sides of the path
  pave(k, ring(court, 9.9, 18.5, 12.05, 18.5, 12.05, 14.4, 9.9, 14.4), -0.018, 'aggregate:#9c948a')
  pave(k, ring(court, 6, 14.4, 12.05, 14.4, 12.05, 7.7, 8.4, 7.7, 8.4, 10.6, 6, 10.6), -0.03, soil)
  pave(k, ring(court, 0.4, 5.6, 12.05, 5.6, 12.05, 0.02, -3.6, 0.02, -3.6, 4.2), -0.03, soil)
  pave(k, ring(court, 15.15, 11.6, 16.4, 11.6, 16.4, 0.02, 15.15, 0.02), -0.03, soil)
  pave(
    k,
    ring(court, 36.4, 20.6, 41.9, 23.4, 42.7, 20, 42.7, 15.3, 41, 14.5, 34, 14.5, 34, 17.4, 36.4, 18.2),
    -0.03,
    soil
  )
  yield
  // Cycle park behind the hedge
  pave(k, ring(court, 16.5, 11.9, 41, 11.5, 41, 3.3, 16.5, 3.3), -0.024, 'aggregate:#b3a48c')
  pave(k, ring(court, 16.5, 3.1, 39.3, 3.1, 39.3, 0.02, 16.5, 0.02), -0.032, soil)
  yield
  // Car park, clear of the buildings
  pave(
    k,
    ring(
      court,
      ...[-34.1, 16.3, -33.4, 16.4, 5.6, 15.1, 5.7, 10.4, 8.3, 10.4, 8.3, 6.7, 0.4, 6.6, -4.7, 4.2],
      ...[-4.85, -14.4, -7, -15.4, -10.5, -14.5, -16, -1.2, -32.8, -0.3, -32.8, -5.3, -37.4, -4.6, -36.5, 12.4]
    ),
    -0.014,
    gravel
  )
  // Its lane runs on to the doors in the corner of the yard.
  pave(
    k,
    ring(court, -10.5, -14.5, -7, -15.4, -4.85, -14.4, -0.1, -14.4, -0.1, -18.9, -10.4, -19.2),
    -0.014,
    gravel
  )
  yield
  pave(k, ring(court, -17.1, -2, -15.9, -1.6, -10.4, -14.9, -10.4, -19.6, -17.1, -19.6), -0.03, 'grass:#87985c')
  // Auditorium forecourt and the garden that wraps the foyer
  pave(k, ring(lawn, 28.5, 0.02, 34.45, 0.02, 34.45, 15.7, 28.5, 15.7), -0.016, slabs)
  const { left, right, back, front } = garden
  // Gravel behind the mixed border. The long bed between the two rows
  // of sleepers has dark mulch visible between the paler trailing leaves.
  pave(k, ring(lawn, left, front, right, front, right, 13.8, left, 13.8), -0.034, gravel)
  pave(k, ring(lawn, left, 13.8, 40.57, 13.8, 40.57, 0.05, left, 0.05), -0.034, 'aggregate:#a89072')
  pave(k, ring(lawn, 40.57, 13.8, right, 13.8, right, 0.05, 40.57, 0.05), -0.034, 'aggregate:#aa8c68')
  pave(k, ring(lawn, 40.1, 0.05, right, 0.05, right, -14.8, 40.1, -14.8), -0.034, 'aggregate:#bfa98a')
  pave(k, ring(lawn, left, -14.8, right, -14.8, right, back, left, back), -0.034, 'aggregate:#bfa98a')
  yield
  // Rough grass under the limes
  for (const [s, S] of [
    [43.4, 49.2],
    [53.6, 58.4],
  ])
    for (const [t, T] of [
      [10.5, -8],
      [-8, -28],
    ]) {
      pave(k, ring(court, s, t, S, t, S, T, s, T), -0.036, 'grass:#8f9f5c')
      yield
    }
  // Bay lines
  terrain(k, () => {
    for (const { from, count, t } of [bays.street, bays.lodge])
      for (let i = 0; i <= count; i++) {
        const [x, z] = court(from + i * 2.45, (t[0] + t[1]) / 2)
        k.at(x, 0, z, front + Math.PI / 2, () => k.box(0, -0.006, 0, t[1] - t[0], 0.004, 0.08, white))
      }
  })
  yield
  // The link from the car park runs on to the front path.
  pave(k, ring(court, 8.2, 5.7, 11.3, 5.7, 11.3, 7.55, 8.2, 7.55), -0.018, sandstone)
  // Low stone edging. The path leans a little from the square of the building.
  for (const side of [-1.58, 1.58]) {
    const edge = (t: number) => [13.73 - 0.0114 * t + side, t]
    const gaps =
      side < 0
        ? [
            [18.3, 7.5],
            [5.7, 0.1],
          ]
        : [
            [18.3, 14.3],
            [11.6, 0.1],
          ]
    for (const [t, T] of gaps)
      along(k, ring(court, ...edge(t), ...edge(T)), 2.7, (size) => k.box(0, 0.01, 0, size, 0.12, 0.12, kerb))
  }
  yield
}

/** Two pairs of words on dark slate in a brick frame. */
function slate(k: Kit) {
  upright(k, sign.at, front, () => {
    const brick = 'stock:#a08c84'
    k.box(0, 0.38, 0, sign.w, 1.06, sign.d, brick)
    k.box(0, 0.94, 0, sign.w + 0.02, 0.075, sign.d + 0.02, 'stock:#87787a')
    k.box(0.1, 0.5, sign.d / 2 + 0.012, 1.26, 0.66, 0.024, 'matte:#3c4148')
    for (const [y, text, w] of [
      [0.66, 'FITZWILLIAM', 1.08],
      [0.38, 'COLLEGE', 0.74],
    ] as const)
      k.sign(0.1, y, sign.d / 2 + 0.027, w, 0.2, text, '#3c4148', '#d3b062', 0, plain)
  })
}

/** White shield over a scroll, as cut on the boards. */
function badge(k: Kit, x: number, y: number, h: number) {
  k.box(x, y + h * 0.1, 0.003, h * 0.7, h * 0.56, 0.006, '#e9e8e2')
  k.tri(
    [x - h * 0.35, y - h * 0.18, 0.006],
    [x, y - h * 0.46, 0.006],
    [x + h * 0.35, y - h * 0.18, 0.006],
    '#e9e8e2'
  )
  for (const s of [-1, 1])
    k.box(x + s * h * 0.3, y - h * 0.36, 0.004, h * 0.36, h * 0.13, 0.006, '#e9e8e2', 0, 0, s * 0.5)
}

function* entrance(k: Kit) {
  slate(k)
  upright(k, flagpole, front, () => {
    k.box(0, 0.05, 0, 0.42, 0.24, 0.42, '#d9d7cf')
    k.cyl(0, 5.3, 0, 0.035, 0.07, 10.5, '#eceae4', 10)
    k.cyl(0, 10.6, 0, 0.07, 0.07, 0.07, '#eceae4', 10)
  })
  upright(k, camera, front + 0.5, () => {
    k.cyl(0, 1.95, 0, 0.055, 0.07, 4, black, 8)
    k.box(0, 3.95, 0, 0.7, 0.06, 0.06, black)
    for (const s of [-1, 1]) k.box(s * 0.36, 3.86, 0.14, 0.13, 0.13, 0.42, '#d6d8d6', 0.25)
  })
  yield
  // Arch over the cycle path, read from the street
  const [a, b] = arch,
    w = length(a, b)
  upright(k, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], yawOf(a, b), () => {
    for (const s of [-1, 1]) k.box((s * w) / 2, 1.35, 0, 0.09, 2.95, 0.09, black)
    k.box(0, 2.8, 0, w, 0.06, 0.07, black)
    for (const s of [-1, 1])
      k.at(0, 2.5, 0, s < 0 ? Math.PI : 0, () => {
        k.box(0, 0, 0.018, w - 0.1, 0.5, 0.02, '#262b3a')
        k.at(0, 0, 0.03, 0, () => {
          // Equal grounds fill the whole face, so no edge shows round the words.
          const [l, m, r] = [0.05 - w / 2, -0.72, w / 2 - 0.05]
          k.sign((l + m) / 2, 0, 0.002, m - l, 0.5, ' ', '#262b3a', '#f0efe9', 0, plain)
          for (const [y, text] of [
            [0.125, 'Fitzwilliam College'],
            [-0.125, 'Cycle Park'],
          ] as const)
            k.sign((m + r) / 2, y, 0.002, r - m, 0.25, text, '#262b3a', '#f0efe9', 0, plain)
          k.at(0, 0, 0.003, 0, () => badge(k, -1.02, 0, 0.4))
        })
      })
  })
  // Board on two posts beside it
  upright(k, board, front + 0.35, () => {
    for (const s of [-1, 1]) k.box(s * 0.62, 0.42, -0.06, 0.09, 1.1, 0.09, '#8b8778')
    k.box(0, 0.82, 0, 1.9, 0.34, 0.05, '#23262e')
    k.sign(-0.14, 0.82, 0.027, 1.45, 0.24, 'FITZWILLIAM COLLEGE', '#23262e', '#efeee8', 0, plain)
    k.at(0, 0, 0.026, 0, () => badge(k, 0.76, 0.83, 0.24))
  })
  yield
  for (const [p, q] of rails) {
    // Short lengths step with the ground.
    const n = Math.ceil(length(p, q) / 5.5)
    const at = (i: number): Vec2 => [p[0] + ((q[0] - p[0]) * i) / n, p[1] + ((q[1] - p[1]) * i) / n]
    for (let i = 0; i < n; i++) {
      barFence(k, ...at(i), ...at(i + 1), 1.8, 0.15)
      yield
    }
  }
  for (const [p, q] of leaves) barFence(k, ...p, ...q, 1.8, 0.14)
  yield
  for (const [i, p] of lamps.entries())
    upright(k, p, 0, () => {
      const h = i > 3 ? 3.7 : 3.3
      k.cyl(0, h / 2 - 0.05, 0, 0.04, 0.055, h + 0.1, galvanised, 8)
      k.cyl(0, h + 0.1, 0, 0.1, 0.07, 0.26, 'glass:#d8dcd4', 8)
      k.cyl(0, h + 0.27, 0, 0.05, 0.32, 0.06, galvanised, 14)
    })
  for (const p of bollards)
    upright(k, p, 0, () => {
      k.cyl(0, 0.4, 0, 0.07, 0.07, 1, black, 8)
      k.cyl(0, 0.82, 0, 0.073, 0.073, 0.08, '#d9d8cf', 8)
    })
  yield
  k.at(...([court(0, 0)[0], 0, court(0, 0)[1], front] as const), () => {
    for (const [i, [from, to]] of stands.runs.entries())
      k.at(0, 0, stands.t, Math.PI / 2, () =>
        cycleRow(k, 0, from, to, 1.15, (n) => [1, 0, 2, 1, 0, 1, 0][(n + i * 3) % 7])
      )
  })
  yield
}

const copper = {
  core: ['#96814f', '#9c7b4b', '#8a864e'],
  tints: ['#cfa878', '#bdb983', '#d6b488', '#c49a68', '#aeb078'],
  rough: 0.05,
  sprays: 10,
  size: 0.42,
}
const dark = foliage('#4c6a3c'),
  sword = foliage('#7d6a4c')

function* planting(k: Kit) {
  thicket(k, beech.west, 1.15, 2.2, copper)
  yield
  thicket(k, beech.east, 1.15, 1.7, copper)
  yield
  for (const [line, depth, height] of yews) {
    hedge(k, line, height, depth, '#5d7c3c')
    yield
  }
  const rand = rng(1124)
  const plant = (at: Vec2, paint: (x: number, z: number) => void) =>
    rigid(k, k.ground(...at), () => paint(...at))
  // Tall grasses and phormium left of the path, low shrubs at the lodge
  for (let i = 0; i < 58; i++) {
    const near = i % 5 < 2,
      at = court(near ? 6.8 + rand(4.7) : -2.4 + rand(13.8), near ? 8.3 + rand(5.7) : 0.9 + rand(4.1))
    if (Math.hypot(at[0] - flagpole[0], at[1] - flagpole[1]) < 0.6) continue
    plant(at, (x, z) => {
      if (i % 5 === 2) leafyShrub(k, [x, -0.03, z], 1.3, 0.95, dark, { seed: i })
      else if (i % 7 === 3) clump(k, [x, -0.03, z], 1.3, 1.6, '#7f7a58', { seed: i, cards: 18 })
      else
        clump(k, [x, -0.03, z], 0.75 + rand(0.35), 1.15, ['#c7a873', '#b9a66f', '#cdb27f'][i % 3], {
          seed: i,
          cards: 16,
        })
    })
    if (i % 6 === 5) yield
  }
  // Grasses below the seven bays, and shrubs round the board
  for (let i = 0; i < 24; i++)
    plant(court(17.2 + i * 0.93, 1.5 + (i % 3) * 0.55), (x, z) =>
      clump(k, [x, -0.03, z], 0.95 + (i % 4) * 0.12, 0.95, i % 4 ? '#b8ab76' : '#8fa062', {
        seed: i,
        cards: 12,
      })
    )
  yield
  for (const [s, t, size, look] of [
    [37.4, 19, 1.3, dark],
    [38.6, 17, 1.6, foliage('#7f8f55')],
    [36, 16.4, 1.2, dark],
    [41.2, 17.2, 1.2, sword],
    [41.4, 21.4, 0.9, foliage('#6d8a47')],
  ] as const)
    plant(court(s, t), (x, z) => leafyShrub(k, [x, -0.03, z], 1.2 * size, 0.85 * size, look, { seed: s }))
  yield
  // Bed along the east wall of the Squash Courts
  for (let i = 0; i < 9; i++)
    plant(court(-16.1 + (i % 2) * 0.3, -3.2 - i * 1.75), (x, z) =>
      i % 3
        ? clump(k, [x, -0.03, z], 0.45, 1, '#8c9c62', { seed: i, cards: 16 })
        : leafyShrub(k, [x, -0.03, z], 1.1, 0.9, dark, { seed: i })
    )
  yield
  // Daffodils and seed heads in the rough grass
  for (let i = 0; i < 80; i++) {
    const s = i % 2 ? 43.8 + rand(5) : 54 + rand(4)
    plant(court(s, 9.5 - rand(36)), (x, z) =>
      clump(k, [x, -0.05, z], 0.22 + rand(0.1), 0.3, i % 3 ? '#93a55f' : '#d8c65c', {
        seed: i,
        cards: 6,
        spikes: i % 3 === 0,
      })
    )
    if (i % 20 === 19) yield
  }
}

/** Kitchen bed inside clipped box, then taller flowers, in front of New Court. */
function* courtBeds(k: Kit) {
  pave(k, beds.box.slice(0, 4), -0.03, soil)
  pave(k, beds.wild, -0.03, soil)
  hedge(k, beds.box, 0.38, 0.38, '#5f7f3e')
  yield
  const rand = rng(7209)
  const plant = (s: number, t: number, paint: (x: number, z: number) => void) => {
    const [x, z] = range(s, t)
    rigid(k, k.ground(x, z), () => paint(x, z))
  }
  for (let i = 0; i < 15; i++)
    plant(44.3 + (i % 5) * 1.55 + rand(0.4), -21.4 + Math.floor(i / 5) * 2 + rand(0.5), (x, z) =>
      clump(k, [x, -0.03, z], 0.28 + rand(0.12), 0.8, i % 4 ? '#8fa865' : '#a9b98a', { seed: i, cards: 9 })
    )
  // Standard roses
  for (const [s, t] of [
    [45.2, -18],
    [47.6, -20.4],
    [50, -17.6],
  ])
    plant(s, t, (x, z) => {
      k.cyl(x, 0.55, z, 0.015, 0.02, 1.2, '#5c4c3a', 5)
      leafyShrub(k, [x, 0.95, z], 0.5, 0.45, foliage('#8d9a74'), { seed: s, sides: 5 })
    })
  yield
  for (let i = 0; i < 42; i++) {
    const look = i % 6
    plant(34.9 + rand(6.5), -21.8 + rand(4.9), (x, z) =>
      clump(k, [x, -0.03, z], 0.65 + rand(0.45), 1, ['#7f9358', '#b3b88c', '#73884f', '#949c66'][look % 4], {
        seed: i,
        cards: look > 3 ? 12 : 10,
        spikes: look === 1,
      })
    )
    if (i % 10 === 9) yield
  }
}

// The lime on the east lawn already has its stem and high crown in
// groveGardens. A fork of its low western bough hangs out over the turf.
function lawnBough(k: Kit) {
  const r = rng(1163),
    look = foliage('#779745'),
    bark = '#635946'
  upright(k, [-818, -1163], 0, () => {
    const elbow: P3 = [-1.7, 5.57, -2.68],
      fork: P3 = [-2.1, 5.88, -4.41]
    k.rod(0, 3.65, -0.15, ...elbow, 0.118, bark, 6)
    k.rod(...elbow, ...fork, 0.069, bark, 5)
    for (const [from, tip, radius] of [
      [elbow, [-3.3, 4.23, -1.22], 1.17],
      [elbow, [-3.43, 5.05, -1.79], 1.23],
      [elbow, [-2.4, 5.68, -2.98], 1.3],
      [fork, [-2.72, 6.02, -3.88], 1.14],
      [fork, [-2.14, 5.62, -4.98], 1.15],
      [fork, [-2.82, 5.05, -5.52], 1.11],
      [fork, [-3.28, 5.33, -5.82], 0.86],
    ] as [P3, P3, number][]) {
      k.rod(...from, ...tip, 0.034, bark, 5)
      leafSprays(k, tip, radius, look, r, 68)
    }
  })
}

function gardenFurniture(k: Kit) {
  const post = 'enamel:#afacaa'
  for (const p of gardenLamps)
    upright(k, p, 0, () => {
      k.cyl(0, 1.94, 0, 0.042, 0.055, 4.08, post, 8)
      k.cyl(0, 3.9, 0, 0.22, 0.052, 0.2, post, 10)
      k.cyl(0, 3.99, 0, 0.39, 0.32, 0.055, 'enamel:#b3b6b4', 12)
      k.cyl(0, 4.155, 0, 0.2, 0.38, 0.31, 'enamel:#f1f2ee', 12)
      k.cyl(0, 4.32, 0, 0.19, 0.21, 0.035, 'enamel:#e0e3df', 12)
    })
  const wood = '#816557',
    rail = '#765b4e'
  upright(k, lawn(seat.s, seat.t), hall + Math.PI / 2, () => {
    for (const end of [-1.15, 1.15]) {
      k.box(end, 0.23, 0.21, 0.076, 0.68, 0.076, rail)
      k.box(end, 0.43, -0.22, 0.08, 1.1, 0.08, wood, -0.13)
      k.box(end, 0.36, 0, 0.07, 0.09, 0.54, rail)
      k.box(end, 0.59, 0, 0.092, 0.05, 0.59, wood)
    }
    for (let i = 0; i < 5; i++) k.box(0, 0.43, 0.22 - 0.094 * i, seat.length, 0.043, 0.085, wood)
    for (let i = -9; i <= 9; i++) k.box(i * 0.115, 0.66, -0.245, 0.062, 0.49, 0.038, wood, -0.13)
    k.box(0, 0.926, -0.28, seat.length, 0.095, 0.065, rail)
  })
}

// Expose the long grain on each side of the sleepers. The lawn lip stays
// almost flush. The full depth of the sunken bed is below the game terrain.
function sleepers(k: Kit, line: Vec2[], top: number, courses: number) {
  along(k, line, 2.2, (length, i) => {
    const half = length / 2 - 0.007,
      lift = (top + 0.04) / courses
    k.box(0, (top - 0.11) / 2, 0, length, top + 0.09, 0.142, '#504132')
    for (let j = 0; j < courses; j++) {
      const y = top - j * lift,
        bottom = y - lift + 0.009,
        finish = 'weatheredOak:' + ['#9f8871', '#8d765e', '#ad9983'][(i + j) % 3]
      for (const s of [-1, 1]) {
        const z = s * 0.08,
          x = s * half
        sheet(
          k,
          [
            [-x, y, z],
            [-x, bottom, z],
            [x, bottom, z],
            [x, y, z],
          ],
          finish
        )
      }
      if (!j)
        sheet(
          k,
          [
            [-half, y, -0.08],
            [-half, y, 0.08],
            [half, y, 0.08],
            [half, y, -0.08],
          ],
          finish
        )
    }
  })
}

// Loose yellow plumes and rounded violet heads over the long leaves.
// Spread the blooms in patches rather than giving every plant a flower.
function* summerBorder(k: Kit) {
  const r = rng(7565860),
    amber = foliage('#ffdc49'),
    blue = foliage('#b4a7e9'),
    red = foliage('#e44935'),
    greens = ['#a2bf66', '#91b153', '#82a844', '#a1b779'].map(foliage)
  for (const [s, t, height, petals] of [
    [39.5, 11.1, 1.15, amber],
    [38.8, 10.7, 0.86, amber],
    [39.1, 9.1, 0.69, red],
    [39.8, 8.2, 0.72, blue],
    [39.9, 7, 1, blue],
    [39.2, 6.4, 0.81, blue],
    [37.1, 6.8, 1.14, amber],
    [37.6, 6.1, 0.94, amber],
  ] as const) {
    const gold = petals === amber,
      light = petals.light ?? 1
    for (let j = 0; j < 5; j++) {
      const at = lawn(s + r(0.7) - 0.35, t + r(1.25) - 0.63)
      upright(k, at, 0, () => {
        const leaves = greens[j % 4]
        clump(k, [0, -0.045, 0], 0.23 + r(0.14), 0.83, '#a0af56', { seed: r(6), cards: 6, light: 1.24 })
        for (let i = 0; i < (gold ? 12 : 7); i++) {
          const a = r(6.28),
            c = Math.cos(a),
            d = Math.sin(a),
            reach = 0.16 + r(0.38),
            h = height * (0.72 + r(0.32)) - reach * 0.1,
            w = gold ? 0.083 : 0.068,
            head = gold ? 0.19 : 0.115
          leafCard(
            k,
            (p, v) => [
              c * reach * (0.42 + 0.58 * v) - d * w * p,
              v * (h + 0.05) - 0.04,
              d * reach * (0.42 + 0.58 * v) + c * w * p,
            ],
            leaves.tints[i % 4],
            [0.7, 1.34]
          )
          for (const turn of [a, a + 1.57]) {
            const roll = w * 0.65 * Math.sin(turn * 2.41)
            leafCard(
              k,
              (p, v) => [
                c * (reach + 0.062 * v) - Math.sin(turn) * p * w,
                h + (v - 0.15) * head + roll * p,
                d * (reach + 0.062 * v) + Math.cos(turn) * p * w,
              ],
              petals.tints[i % 4],
              [0.83 * light, 1.36 * light]
            )
          }
        }
      })
    }
    yield
  }
  // Bronze foliage folds round the end of the border by the foyer.
  const bronze = ['#846555', '#83664e', '#795955', '#98786b', '#798050'].map(foliage)
  for (let i = 0; i < 13; i++) {
    const rear = i === 7 || i === 9,
      at = lawn(rear ? 38.15 : 39.6 + r(0.91), 0.5 + 0.34 * i + r(0.28))
    upright(k, at, 0, () =>
      leafyShrub(k, [0, -0.06, 0], 1.26 + r(0.56), rear ? 1.34 : 0.57 + r(0.47), bronze[i % 5], {
        seed: i,
        size: 0.52,
        cards: 36,
      })
    )
    if (i % 6 === 5) yield
  }
  // Low trailing shoots overlap at the soil and run over the sleeper
  // edges. Leave a little bare gravel below the two ends of the bridge.
  const sage = ['#acbb71', '#c3be85', '#aebf99', '#b7c284', '#8fa450'].map(foliage),
    grow = rng(7565862)
  for (let i = 0; i < 126; i++) {
    const bank = i % 7,
      s = bank === 0 ? 40.73 : bank === 1 ? 44.56 : 40.91 + grow(3.52),
      t = 0.21 + grow(11.7),
      at = lawn(s, t)
    upright(k, at, 0, () => {
      const look = sage[Math.floor(grow(sage.length))],
        light = look.light ?? 1,
        h = bank === 0 ? 0.41 : 0.11 + grow(0.18),
        phase = grow(6.28)
      for (let j = 0; j < 4; j++) {
        const a = j * 2.4 + phase,
          x = Math.cos(a),
          z = Math.sin(a),
          reach = 0.31 + grow(0.36),
          up = h * (1.62 - reach * 1.3),
          width = 0.078 + grow(0.126),
          roll = Math.min(width, up) * Math.sin(a * 1.73 + i) * 0.81,
          tint = look.tints[j]
        leafCard(
          k,
          (p, v) => [
            x * reach * v * 0.54 - z * width * p,
            up * v - 0.04 + p * roll,
            z * reach * v * 0.54 + x * width * p,
          ],
          tint,
          [0.52 * light, 1.12 * light]
        )
        if (j) {
          // A trailing tip turns and twists as it falls away from the
          // supporting shoot, with some leaves nearly edge-on to the sun.
          const turn = a + 0.74 * Math.cos(a * 2.15),
            c = Math.cos(turn),
            d = Math.sin(turn),
            fall = 0.44 + 0.23 * Math.sin(a),
            twist = Math.min(width, up) * Math.cos(a * 1.73 + i)
          leafCard(
            k,
            (p, v) => [
              reach * (0.4 * x + 0.6 * c * v) - d * width * p,
              up * (0.76 - fall * v) - 0.035 + p * twist,
              reach * (0.4 * z + 0.6 * d * v) + c * width * p,
            ],
            tint,
            [0.88 * light, 1.22 * light]
          )
        }
      }
    })
    if (i % 16 === 15) yield
  }
  for (const [s, t] of [
    [42.6, 5],
    [43.2, 10],
    [40.9, 7.5],
  ]) {
    for (let i = 0; i < 3; i++)
      upright(k, lawn(s + grow(0.35) - 0.17, t + grow(0.43) - 0.21), 0, () =>
        clump(k, [0, -0.04, 0], 0.32 + grow(0.22), 0.68, '#839f45', { seed: s + i, cards: 5, light: 1.21 })
      )
  }
}

function* gravelGarden(k: Kit) {
  lawnBough(k)
  yield
  gardenFurniture(k)
  for (const [line, height] of timbers) sleepers(k, line, height, height < 0.1 ? 1 : 2)
  yield
  // Two silver frames. Only the end posts have the full handrail section.
  const silver = 'enamel:#e7e9e8'
  for (const line of bridge)
    along(k, line, 1.37, (size, i, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
        const end = i === 0 || x > 0
        k.box(x, 0.455, 0, end ? 0.086 : 0.04, 1.01, 0.065, silver)
        k.box(x, 0.002, 0, 0.145, 0.04, 0.13, galvanised)
      }
      for (const y of [0.23, 0.38, 0.53, 0.68, 0.83]) k.box(0, y, 0, size, 0.033, 0.041, 'enamel:#d0d5d4')
      k.box(0, 0.97, 0, size + 0.012, 0.07, 0.095, silver)
    })
  yield
  yield* summerBorder(k)
  // Retain the separate gravel planting along the other side of the foyer.
  const rand = rng(7565)
  const looks = [foliage('#8b9879'), foliage('#7c4f52'), foliage('#6f8a4c'), foliage('#98834f')]
  for (let i = 0; i < 120; i++) {
    const s = garden.left + 0.6 + rand(garden.right - garden.left - 1.2),
      t = garden.back + 0.6 + rand(garden.front - garden.back - 1.2)
    // Preserve the seed sequence behind the foyer when replacing the front bed.
    if ((s < 40.9 && t < 0.8 && t > -15.5) || t > 12.6) continue
    const size = 0.8 + rand(0.5)
    if (t > 0) continue
    const [x, z] = lawn(s, t)
    rigid(k, k.ground(x, z), () => {
      const kind = i % 7
      if (kind < 3)
        leafyShrub(k, [x, -0.03, z], 0.9 * size, 0.42 * size, looks[(i >> 1) % 4], {
          seed: i,
          sides: 5,
          cards: 26,
        })
      else {
        clump(k, [x, -0.03, z], 0.42 * size, 0.62 * size, '#8a9a66', { seed: i, cards: 9 })
        // Loose heads above the leaves
        const bloom = ['#9b97b8', '#c9ab58', '#a9a5bd', '#b9785a'][kind - 3]
        for (let j = 0; j < 4; j++) {
          const a = i + j * 1.7
          clump(k, [x + Math.cos(a) * 0.17, 0.2, z + Math.sin(a) * 0.17], 0.42 * size, 0.13, bloom, {
            seed: a,
            cards: 2,
            spikes: true,
          })
        }
      }
    })
    if (i % 12 === 11) yield
  }
}

const place: Place = {
  *paint(k) {
    yield* surfaces(k)
    yield* entrance(k)
    yield* planting(k)
    yield* courtBeds(k)
    yield* gravelGarden(k)
    for (const [s, t, paint, turned] of cars) {
      parkedCar(k, {
        way: 'w100307862',
        segment: 2,
        centre: court(s, t),
        yaw: front + (turned ? Math.PI : 0),
        paint,
        scale: 0.96,
        height: 1,
      })
      yield
    }
  },
  ribbon(k, f, i, s) {
    const wide = (half: number, finish: string, y: number, from = 0) =>
      strip(k, s, -half, half, finish, y, from / s.d)
    switch (f.id) {
      case 'w93722451':
        return wide(1.5, sandstone, -0.016)
      case 'w112374501':
      case 'w112374515':
        return wide(0.9, sandstone, -0.016)
      case 'w100307856':
        // It starts behind the footway.
        return wide(1.3, 'aggregate:#b3a48c', -0.018, i ? 0 : 5.4)
      case 'w112374505':
        // The carriage road lies over its first metres.
        if (!i) strip(k, s, -1.6, 1.6, buff, -0.027, 0.6 / s.d, 4.3 / s.d)
        return wide(1.6, buff, -0.014, i ? 0 : 4)
      case 'w100307860':
      case 'w100307862':
      case 'w1532421679':
        // The footway carries on across the entrance.
        return wide(1.8, gravel, -0.014, f.id === 'w100307862' && !i ? 6.3 : 0)
      case 'w93411677':
      case 'w155187244':
      case 'w155187250':
        return wide(0.95, 'flags:#decfb9', -0.016)
      default:
        return wide(0.95, slabs, -0.016)
    }
  },
}
export default place
