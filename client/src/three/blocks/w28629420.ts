import type { Kit } from '../kit'
import { aluminium, charcoal, wayfinding } from '../regional/junction'
import { panel, ribs, sliders } from '../regional/leisureFacades'
import { near } from './regionalDetails'
import type { BuildingDetail } from './types'

// Market Rise, north of Cherry Hinton Road. Distances along the west
// elevation run south from the corner looking into the leisure square.
// The Hills Road photograph shows two shallow gables at different heights.
// https://greatercambridgeplanning.org/media/3q2l5vvm/suburbs-and-approaches-hills-road.pdf#page=28
const brick = 'stock:#d7b789'
const rail = 'metal:#45413a'
const ivory = '#edeae1'
const step = 15.4
const rear = 11.58
const high = 12.76
const low = 10
const ridge = rear / 2

// The east slope ends early at both returns. The northern cut abuts the
// cinema and the southern one steps around the separate stair entrance.
function roofs(k: Kit, w: number) {
  const angle = 0.164
  const finish = 'metal:#929597'
  function pitch(l: number, r: number, eave: number, d: number, outward: boolean) {
    const depth = Math.abs(ridge - d)
    const y = eave + (ridge - depth / 2) * Math.tan(angle)
    k.box(
      (l + r) / 2,
      y,
      -(ridge + d) / 2,
      r - l,
      0.18,
      depth / Math.cos(angle),
      finish,
      outward ? angle : -angle
    )
    k.box((l + r) / 2, eave + (ridge - depth) * Math.tan(angle), -d, r - l, 0.205, 0.127, aluminium)
  }
  // Follow the slight skew of the two end walls. Keep the courses
  // horizontal by measuring UVs along the depth of each gable.
  function gable(s: number, h: number, d: number, skew = 0) {
    const p: [number, number, number] = [s, h, 0]
    const q: [number, number, number] = [s + (skew * ridge) / d, h + ridge * Math.tan(angle), -ridge]
    const r: [number, number, number] = [s + skew, h, -d]
    k.tri(p, q, r, brick, [
      [0, h],
      [ridge, q[1]],
      [d, h],
    ])
    if (d < rear) {
      const y = h + (rear - d) * Math.tan(angle)
      k.tri(q, [s + skew, y, -d], r, brick, [
        [ridge, q[1]],
        [d, y],
        [d, h],
      ])
    }
  }
  pitch(-0.38, step + 0.46, high, -0.63, true)
  pitch(-0.38, 8.72, high, 8.6, false)
  pitch(8.72, step + 0.46, high, rear + 0.34, false)
  pitch(step, w + 0.38, low, -0.63, true)
  pitch(step, 48.82, low, rear + 0.34, false)
  pitch(48.82, w + 0.38, low, 7.98, false)
  gable(0, high, 8.5, -0.087)
  gable(step, high, rear)
  gable(w, low, 7.7, -0.069)
  k.tri([48.55, low, -7.72], [48.55, low + 0.64, -7.72], [48.55, low, -rear], brick, [
    [0, low],
    [0, low + 0.64],
    [3.86, low],
  ])
  k.box(49.24, low + 0.32, -7.69, 1.45, 0.68, 0.16, brick)
  k.box(4.32, high + 0.265, -8.45, 8.82, 0.55, 0.173, brick)
  k.tri([8.68, high, -8.49], [8.68, high + 0.52, -8.49], [8.68, high, -rear], brick, [
    [0, high],
    [0, high + 0.52],
    [3.09, high],
  ])
  k.box(step - 0.1, (low + high) / 2, -ridge, 0.2, high - low, rear - 0.04, brick)
  for (const [l, r, h] of [
    [-0.38, step + 0.46, high],
    [step, w + 0.38, low],
  ]) {
    k.box((l + r) / 2, h + 1.04, -ridge, r - l, 0.123, 0.291, aluminium)
    k.box((l + r) / 2, h - 0.21, 0.533, r - l, 0.085, 0.177, rail)
  }
}

// A wide stack is three lights across with chestnut spandrels. The
// narrow punched lights between stacks leave the brick uninterrupted.
function stack(k: Kit, x: number, wide: boolean, floors = 2) {
  const span = wide ? 2.98 : 1.11
  const height = wide ? 1.61 : 1.29
  const tints = ['glass:#435460', 'glass:#555e63', 'glass:#384b54', 'glass:#6c7377']
  if (wide) {
    for (const s of [-1, 1])
      k.box(
        x + s * (span / 2 + 0.044),
        2.14 + (floors === 3 ? high : low) / 2,
        0.064,
        0.09,
        (floors === 3 ? high : low) - 4.28,
        0.155,
        rail
      )
  }
  for (let i = 0; i < floors; i++) {
    const y = 5.58 + i * 2.77
    const sill = y - height / 2
    panel(k, x, y, 0.026, span + 0.104, height + 0.144, rail)
    k.box(x, y, 0.045, span - 0.07, height - 0.058, 0.019, tints[(Math.floor(Math.abs(x) * 7) + i) % 4])
    if (wide) {
      for (const dx of [-0.59, 0.59]) k.box(x + dx, y, 0.071, 0.059, height, 0.066, rail)
      panel(k, x, y + 0.446, 0.093, span, 0.058, rail)
      if (i) {
        k.box(x, sill - 0.591, 0.052, span, 1.103, 0.111, '#8d5031')
        for (const dy of [0.294, 0.512, 0.73, 0.948]) panel(k, x, sill - dy, 0.116, span, 0.019, '#64412d')
      }
    } else panel(k, x, y + 0.313, 0.063, span, 0.059, rail)
    k.box(x, sill - 0.044, 0.067, span + 0.132, 0.083, 0.194, rail)
  }
}

function upperWall(k: Kit, x: number, w: number) {
  k.box(x, (low + high) / 2, -0.104, w + 0.021, high - low, 0.208, brick)
}

function entrance(k: Kit, x: number, base: number, span: number, paired: boolean) {
  const y = base + 1.163
  k.box(x, y, 0.055, span + 0.19, 2.404, 0.136, charcoal)
  const door = paired ? span / 2 : span
  for (const side of paired ? [-1, 1] : [0]) {
    const u = x + (side * door) / 2
    panel(k, u, y, 0.138, door - 0.036, 2.286, '#6f7777')
    if (!paired) k.box(u, y + 0.298, 0.153, door - 0.217, 1.424, 0.016, 'glass:#31454a')
    k.box(u - (side || 1) * (door / 2 - 0.146), base + 1.092, 0.18, 0.038, 0.365, 0.078, aluminium)
    panel(k, u, base + 0.183, 0.152, door - 0.049, 0.233, aluminium)
  }
  k.box(x, base + 2.414, 0.219, span + 0.381, 0.109, 0.577, aluminium)
  k.box(x, base - 0.011, 0.092, span + 0.194, 0.127, 0.302, 'stone:#a19b93')
}

// The plans show east service access and a separate residential door on
// the south. The positions of these rear openings are estimates.
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20090115/Agenda/Item%208.2%20-%20Unit%201%20%26%202%2C%20Cambridge%20Leisure%20Park.pdf#page=15
function yard(k: Kit, w: number) {
  const corner = 48.55 - step
  upperWall(k, (w + corner) / 2, w - corner)
  k.box(w / 2, 1.9, 0.024, w, 4.81, 0.142, 'brick:#ac795f')
  k.box(w / 2, 4.277, 0.094, w, 0.149, 0.195, 'stone:#d6c6ac')
  for (const x of [2.38, 6.03, 9.77, 13.45, 17.14, 20.55, 25.16, 29.48, 34.47, 38.25])
    stack(k, x, [6.03, 17.14, 25.16].includes(x), x > corner ? 3 : 2)
  for (const x of [0.31, 12.66, 27.42, w - 0.28]) {
    const h = x > corner ? high : low
    k.box(x, h / 2 - 0.215, 0.134, 0.112, h + 0.43, 0.137, rail)
  }
  k.at(0, 0, 0.029, 0, () => {
    entrance(k, 9.2, 0.52, 1.13, false)
    entrance(k, 25.5, -0.313, 2.13, true)
    entrance(k, 35.73, -0.253, 1.13, false)
  })
  for (const x of [27.94, 30.13]) {
    k.box(x, 1.276, 0.12, 2.134, 2.856, 0.154, charcoal)
    ribs(k, x, 1.28, 0.206, 1.993, 2.735, 28, '#7b8381')
  }
}

// The two flush fascia widths are from the 2009 advertisement application.
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20090115/Agenda/Item%208.3%20-%20Unit%201%20%26%202%2C%20Cambridge%20Leisure%20Park.pdf#page=2
const red = '#c22032',
  blue = '#125ca0'
function grocerySign(k: Kit, x: number, width: number, h: number) {
  k.box(x, 3.042, 0.274, width, h, 0.115, ivory)
  k.sign(x - width * 0.238, 3.077, 0.345, width * 0.468, h * 0.831, 'TESCO', 'transparent', red, 0, {
    ...wayfinding,
    weight: 900,
    height: 1.08,
  })
  k.sign(x + width * 0.234, 3.022, 0.344, width * 0.435, h * 0.824, 'express', 'transparent', blue, 0, {
    ...wayfinding,
    height: 1.14,
  })
  for (let i = 0; i < 5; i++)
    panel(k, x + (i * 0.083 - 0.401) * width, 3.042 - h * 0.377, 0.352, width * 0.071, 0.036, blue)
}

function stock(k: Kit, x: number, width: number, seed: number) {
  // A rack, the illuminated strip above and a shorter row of goods below
  // it. Leave a sight line past the end of each rack to a darker aisle.
  const packs = ['#8e5244', '#ae916c', '#626f65', '#aa8131', '#495e6c', '#bdb298']
  panel(k, x, 1.194, 0.036, width - 0.181, 1.76, '#504541')
  for (let row = 0; row < 3; row++) {
    const y = 0.582 + 0.411 * row
    for (let j = 0; j < 4; j++) {
      const i = seed + row * 5 + j * 2
      const h = 0.212 + (i % 3) * 0.047
      panel(
        k,
        x + ((j - 1.5) * (width - 0.373)) / 4,
        y + h / 2,
        0.072,
        (width - 0.423) / 4,
        h,
        packs[i % packs.length]
      )
    }
    panel(k, x, y, 0.103, width - 0.195, 0.057, '#ede0bd')
  }
  panel(k, x, 2.03, 0.108, width - 0.34, 0.069, '!#f2e5bf')
}

function atm(k: Kit, x: number) {
  k.box(x, 1.221, 0.139, 1.729, 2.928, 0.159, 'metal:#7a858c')
  k.box(x, 1.069, 0.205, 1.118, 1.354, 0.052, '#233644')
  panel(k, x, 1.158, 0.238, 0.617, 0.393, '#879eaa')
  panel(k, x + 0.372, 0.968, 0.24, 0.144, 0.053, '#a8be68')
  k.box(x, 0.846, 0.219, 0.84, 0.06, 0.059, aluminium)
  panel(k, x, 0.68, 0.241, 0.441, 0.052, aluminium)
  k.box(x, 1.932, 0.233, 1.26, 0.333, 0.116, red)
  k.sign(x, 1.933, 0.306, 0.945, 0.252, 'Cash', 'transparent', ivory, 0, wayfinding)
}

function frontage(k: Kit, x: number, w: number) {
  k.box(x, 3.841, 0.089, w, 1.074, 0.322, 'plaster:#e6e4de')
  k.box(x, 3.327, 0.154, w, 0.088, 0.333, aluminium)
  k.box(x, 3.006, 0.119, w, 0.552, 0.218, ivory)
  k.box(x, 2.723, 0.199, w, 0.091, 0.323, charcoal)
}

function groceryBay(k: Kit, x: number, w: number, index: number) {
  const door = index === 2
  panel(k, x, 1.241, 0.016, w, 2.93, '#313d42')
  for (const side of [-1, 1]) {
    panel(k, x + side * w * 0.244, 2.512, 0.045, w * 0.33, 0.061, '!#f8efdb')
    if (door) {
      panel(k, x + side * 1.385, 1.058, 0.051, 0.259, 2.125, '#5f6560')
      panel(k, x + side * 1.041, 1.994, 0.065, 0.248, 0.44, '#b5ac91')
    }
  }
  if (door) {
    sliders(k, x, 0.118, w - 0.092)
    k.box(x, -0.018, 0.082, w, 0.094, 0.269, aluminium)
    k.box(x, 2.568, 0.178, w, 0.214, 0.15, charcoal)
    return
  }
  k.box(x, 0.009, 0.094, w, 0.548, 0.221, 'stone:#93928b')
  const film = index === 1 || index === 6 || index === 10
  if (film) {
    panel(k, x, 1.289, 0.093, w - 0.047, 2.052, index === 6 ? '#71939f' : '#a9bdc0')
    panel(k, x, 1.245, 0.114, w - 0.053, 0.33, '#b8c3c1')
  } else stock(k, x, w, index)
  if (index === 3 || index === 0 || index === 6) {
    const u = x + w * 0.215
    panel(k, u, 1.655, 0.128, 0.746, 1.102, '#d3d1bc')
    panel(k, u, 1.657, 0.136, 0.691, 1.039, index === 3 ? red : blue)
    for (const y of [1.345, 1.493, 2.027]) panel(k, u, y, 0.147, 0.529, 0.049, '#f5ebdb')
  }
  k.box(x, 1.472, 0.165, w, 2.426, 0.017, 'plateGlass:#84a0ac')
  if (index !== 4) k.box(x, 1.47, 0.186, 0.066, 2.473, 0.107, aluminium)
  for (const y of [0.286, 2.334]) {
    const cut = index === 4 ? 2.088 : 0
    k.box(x + cut / 2, y, 0.196, w - cut, 0.062, 0.087, aluminium)
  }
}

// The 2009 proposal puts a cash machine under the north canopy, with
// paired sliding leaves halfway down the west face.
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20090115/Agenda/Item%208.1%20-%20Unit%201%20%26%202%2C%20Cambridge%20Leisure%20Park.pdf#page=2
function supermarket(k: Kit, start: number, end: number) {
  const bay = (end - start) / 5
  const middle = (start + end) / 2
  frontage(k, middle, end - start)
  for (let j = 0; j < 5; j++) {
    const x = start + bay * (j + 0.5)
    if (j === 2) {
      groceryBay(k, x, 3.694, 2)
      for (const side of [-1, 1])
        groceryBay(k, x + (side * (bay + 3.415)) / 4, (bay - 3.974) / 2, side === 1 ? 3 : 5)
    } else {
      const pane = (bay - 0.316) / 2
      groceryBay(k, x - pane / 2, pane, j * 2 + 4)
      groceryBay(k, x + pane / 2, pane, j === 0 ? 1 : j * 2 + 5)
      k.box(x, 1.477, 0.181, 0.104, 2.47, 0.132, charcoal)
    }
    k.box(x - bay / 2, 1.493, 0.127, 0.358, 3.56, 0.243, 'stone:#c8c2ad')
  }
  k.box(end - 0.141, 1.2, 0.101, 0.282, 2.955, 0.284, 'stone:#d9d3bf')
  atm(k, start + 1.242)
  grocerySign(k, middle, 5.437, 0.497)
  for (const [u, cash] of [
    [start + 0.347, 1],
    [end - 0.416, 0],
  ]) {
    k.box(u, 3.052, 0.598, 0.09, 0.5, 0.8, ivory)
    if (cash) k.box(u, 2.727, 0.599, 0.091, 0.149, 0.799, red)
    for (const s of [-1, 1]) {
      const yaw = (s * Math.PI) / 2
      k.sign(u + s * 0.057, 3.148, 0.615, 0.678, 0.193, 'TESCO', 'transparent', red, yaw, wayfinding)
      k.sign(u + s * 0.056, 2.945, 0.615, 0.668, 0.187, 'express', 'transparent', blue, yaw, wayfinding)
      if (cash) k.sign(u + s * 0.057, 2.726, 0.605, 0.5, 0.135, 'Cash', 'transparent', ivory, yaw, wayfinding)
    }
  }
}

// The operator lists Subway in the square. Estimate the sign, corner
// windows, furniture and menu panels in the remaining northern unit.
// https://www.cambridgeleisure.co.uk/en/eat-listing/subway
function sandwichShop(k: Kit, w: number, north: boolean) {
  const x = w / 2
  frontage(k, x, w)
  panel(k, x, 1.217, 0.019, w, 2.966, '#343331')
  k.box(x, 3.024, 0.255, w, 0.546, 0.115, '#156144')
  const type = { ...wayfinding, weight: 900, height: 1.024 }
  k.sign(x - 0.522, 3.023, 0.33, 0.987, 0.459, 'SUB', 'transparent', '#f5bb31', 0, type)
  k.sign(x + 0.543, 3.023, 0.33, 1.143, 0.459, 'WAY', 'transparent', ivory, 0, type)
  if (north) {
    // Leave a dark opening behind the entrance. The counter stops at
    // the right jamb, clear of the adjacent restaurant's shopfront.
    for (let i = 0; i < 3; i++) {
      const u = 0.878 + i * 1.082
      panel(k, u, 1.942, 0.046, 1.038, 0.692, i === 2 ? '#995336' : '#b8aa7d')
      for (const y of [1.796, 1.951, 2.052]) panel(k, u, y, 0.063, 0.621, 0.054, '#efe1ba')
    }
    panel(k, 1.923, 0.731, 0.099, 3.422, 1.047, '#916341')
    panel(k, 1.923, 1.207, 0.108, 3.471, 0.138, aluminium)
    k.box(4.65, 1.138, 0.062, 1.642, 2.656, 0.024, 'glass:#354241')
    for (const s of [-1, 1]) {
      k.box(4.65 + s * 0.779, 1.141, 0.205, 0.082, 2.616, 0.063, charcoal)
      k.box(4.65 + s * 0.11, 1.073, 0.223, 0.037, 0.735, 0.044, aluminium)
    }
    k.box(4.65, 1.128, 0.2, 0.051, 2.608, 0.048, charcoal)
    k.box(4.65, 2.384, 0.219, 1.623, 0.117, 0.059, charcoal)
    k.box(4.65, -0.162, 0.097, 1.624, 0.104, 0.284, aluminium)
    k.box(1.885, 0.019, 0.073, 3.77, 0.501, 0.214, rail)
    k.box((w + 5.53) / 2, 0.019, 0.073, w - 5.53, 0.501, 0.214, rail)
    for (const u of [1.864, 6.969]) k.box(u, 1.407, 0.184, 0.062, 2.519, 0.086, charcoal)
  } else {
    panel(k, x, 1.121, 0.051, w, 0.558, '#68503c')
    k.box(x, 0.019, 0.073, w, 0.509, 0.214, rail)
    for (let i = 0; i < 5; i++) {
      const u = ((i + 0.5) * w) / 5
      panel(k, u, 0.494, 0.081, 0.124, 0.566, charcoal)
      k.box(u, 0.811, 0.087, 1.002, 0.087, 0.096, '#ae7950')
      for (const sign of [-1, 1]) panel(k, u + sign * 0.621, 0.722, 0.134, 0.282, 0.65, '#856e46')
      panel(k, u, 2.329, 0.127, 0.052, 0.676, charcoal)
      panel(k, u, 2.024, 0.137, 0.361, 0.149, '!#f1cd95')
      if (i > 0) k.box((i * w) / 5, 1.45, 0.195, 0.082, 2.58, 0.083, charcoal)
    }
  }
  k.box(x, 1.257, 0.164, w - 0.154, 2.872, 0.021, 'plateGlass:#8c9f9e')
  k.box(x, 2.37, 0.187, w, 0.067, 0.068, charcoal)
  for (const u of [0.092, w - 0.092]) k.box(u, 1.233, 0.105, 0.178, 2.919, 0.239, charcoal)
}

function square(k: Kit, w: number) {
  roofs(k, w)
  upperWall(k, step / 2, step)
  // Two three-storey panels flank the pair of small lights at the high
  // end. A second pair of broad bays marks the centre of the lower run.
  for (const x of [2.07, 5.77, 9.55, 12.99, 17.3, 20.66, 24.31, 27.99, 32.22, 35.75, 39.72, 43.97, 47.71]) {
    stack(k, x, [2.07, 12.99, 17.3, 27.99, 32.22, 47.71].includes(x), x < step ? 3 : 2)
  }
  for (const x of [0.28, 15.23, 37.17, w - 0.242]) {
    const h = x < step ? high : low
    k.box(x, (h + 4.12) / 2, 0.096, 0.086, h - 4.35, 0.126, rail)
  }
  sandwichShop(k, 12, false)
  supermarket(k, 12, w)
}

export default {
  id: 'w28629420',
  name: 'Market Rise shops, Cherry Hinton Road',
  aliases: [
    'Tesco Express at Market Rise',
    'Tesco Cambridge Clifton Rd Express',
    'Subway Cambridge Leisure Park',
  ],
  view: [1283.06, 1600.94, 1312.74, 1605.7, 5.5],
  wall: brick,
  eaves: low,
  // A flat ceiling closes the footprint under the two pitched sections.
  roofRise: 0,
  roof: 'metal:#747778',
  facade(k, { a, w }) {
    if (near(a, 1313.4, 1576.8)) k.at(-w / 2, 0, 0, 0, () => square(k, w))
    else if (near(a, 1323.9, 1625.6)) k.at(-w / 2, 0, 0, 0, () => yard(k, w))
    else if (near(a, 1321.9, 1576.9)) {
      upperWall(k, 0, w)
      stack(k, -1.98, false, 3)
      stack(k, 1.059, true, 3)
      k.at(-w / 2, 0, 0, 0, () => sandwichShop(k, w, true))
    } else if (near(a, 1312.3, 1626.8)) {
      stack(k, -0.586, true)
      frontage(k, 0, w)
      for (const side of [-1, 1]) groceryBay(k, (side * (w - 0.407)) / 4, (w - 0.407) / 2, side < 0 ? 0 : 10)
      k.box(0, 1.465, 0.186, 0.104, 2.468, 0.117, charcoal)
      for (const side of [-1, 1])
        k.box(side * (w / 2 - 0.114), 1.574, 0.105, 0.24, 3.357, 0.241, 'stone:#d9d3bf')
      grocerySign(k, 0, 2.9, 0.4)
    } else if (near(a, 1320.1, 1625.5)) {
      stack(k, 0.196, false)
      entrance(k, 0.14, 0.244, 1.224, false)
      k.box(-0.746, 1.584, 0.061, 0.238, 0.294, 0.146, aluminium)
    } else if (near(a, 1321.7, 1585.7) || near(a, 1324.8, 1585.7)) upperWall(k, 0, w)
    return true
  },
} satisfies BuildingDetail
