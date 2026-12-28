import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cut } from '../regional/cutLetters'
import {
  archedSash,
  block,
  brickHead,
  coat,
  crest,
  dim,
  flat,
  on,
  panel,
  rooflight,
  sheet,
  slope,
  spread,
  wall,
  white,
  type Coat,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import {
  apron,
  casement,
  chimney,
  climb,
  dark,
  eavesOn,
  flatTop,
  gabledDormer,
  lead,
  onFront,
  oriel,
  pitched,
  shopfront,
  stoneBay,
  type Shop,
} from '../regional/mitchamsParts'
import { parade as plan } from '../regional/mitchamsPlan'
import { arch, downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The parade at Mitcham's Corner, 34 to 52 Chesterton Road. Eight Victorian shops
// under one slate roof, a tall banded house and the low showroom on the corner of
// Victoria Avenue. Fascias are blank because the tenants have changed since.
// 27 July 2017: https://www.geograph.org.uk/photo/5478922
// 15 July 2015: https://www.geograph.org.uk/photo/4577921
// 15 March 2015: https://www.geograph.org.uk/photo/4475549
// Number 34 and the showroom, 11 July 2014: https://www.geograph.org.uk/photo/4068779
// Showroom from Victoria Avenue: https://www.geograph.org.uk/photo/823322 (30 May 2008) and
// https://www.geograph.org.uk/photo/7240008 (28 July 2022)
const gault = coat('gault:#8d7f66'),
  yellow = coat('gault:#bba873'),
  brown = coat('brick:#7b604b'),
  red = coat('brick:#a04c37'),
  slate = coat('slate:#5c5853'),
  soot = coat('gault:#75695a')
const face = 0.5,
  eaves = 5.6,
  ridge = 8.1,
  mid = 4.55,
  { deep } = plan
const pitch = (ridge - eaves) / (mid - face)
const buff = ['#cbb48a', '#c3a87a', '#d2bd94']
const showroom = 3.7,
  board = '#262d2d',
  frame = '#e2e2dc'
const hole = (x: number, w: number, low: number, top: number): Light => ({ x, w, low, top, panes: 'open', head: 'none' })

type Unit = {
  at: Vec2
  brick: Coat
  shop: Omit<Shop, 'at'>
  lights?: Light[]
  more?: (k: Kit, w: number) => void
}
/** Upper wall of one shop. It stands behind the shopfront, with a strip of lead between them. */
function unit(k: Kit, { at: [l, r], brick, shop, lights = [], more }: Unit) {
  const look: Look = { brick, red: brick, stone: '#c9c2b2', frame: '#e8e6de' }
  const w = r - l
  k.at(l, 0, 0, 0, () => {
    shopfront(k, { ...shop, at: [0.04, w - 0.04] })
    const top = shop.head + (shop.board ?? 0.6)
    slope(k, [[0, top + 0.13, 0.02], [w, top + 0.13, 0.02], [w, top + 0.2, -face], [0, top + 0.2, -face]], flat(lead))
    for (const x of [0.02, w - 0.02]) k.box(x, top / 2, -0.25, 0.05, top + 0.2, 0.5, '#6f6450')
  })
  wall(k, [l, face], [r, face], eaves, look, { base: 2.6, lights, more: (long) => more?.(k, long) })
}
const sashes = (...xs: number[]): Light[] => xs.map((x) => ({ x, w: 0.92, low: 3.78, top: 5.28, panes: [1, 1], head: 'none' }))

const sash52 = [1.12, 3.12]
const blue = '#365495'
const plum = '#5b2150'
const buffBrick = 'stock:#f4e5d2:#b3a68d:0.7'

// The lower panels and letter plates sit inside the recessed shop doors.
function doorPanel(k: Kit, x: number, z: number, tint: string, slot: number) {
  k.box(x, 0.62, z, 0.68, 0.63, 0.04, tint)
  k.box(x, 0.58, z + 0.023, 0.5, 0.4, 0.025, dim(tint, 0.82))
  k.box(x, slot, z + 0.044, 0.32, 0.088, 0.02, 'metal:#c7c1b2')
  k.box(x, slot, z + 0.057, 0.259, 0.036, 0.01, '#2c292c')
}

// Two monochrome portrait cards and a short line of bottles in the window at 52.
// The paper silhouettes are original. Leave the changing shop names off the signs.
function display52(k: Kit, left: number, right: number) {
  const ink = '#29262c'
  k.box((left + right) / 2, 0.55, -0.59, right - left, 0.06, 0.98, ink)
  for (const [x, y, h] of [[1.46, 1.47, 1.01], [2.66, 1.67, 0.62]]) {
    const bottom = y - h / 2 + 0.054
    sheet(k, x - 0.23, x + 0.23, bottom - 0.054, y + h / 2, -0.13, '#c9c7bc')
    const head = y + h / 2 - 0.2
    const outline = [[-0.08, -0.13], [0.06, -0.12], [0.14, -0.015], [0.08, 0.11], [0, 0.14], [-0.12, 0.11], [-0.14, 0]]
    outline.forEach(([u, v], i) => {
      const [a, b] = outline[(i + 1) % outline.length]
      k.tri([x, head, -0.12], [x + u, head + v, -0.12], [x + a, head + b, -0.12], i < 2 ? '#776c65' : ink)
    })
    const coat = x < 2 ? ink : '#627170'
    sheet(k, x - 0.17, x + 0.18, bottom, head - 0.21, -0.12, coat)
    k.tri([x - 0.17, head - 0.21, -0.12], [x + 0.18, head - 0.21, -0.12], [x, head - 0.04, -0.117], coat)
    k.tri([x, head - 0.33, -0.112], [x + 0.052, head - 0.15, -0.112], [x - 0.052, head - 0.15, -0.112], white)
  }
  for (const y of [1.4, 1.8]) {
    sheet(k, right - 0.46, right - 0.24, y - 0.16, y + 0.16, -0.12, white)
    sheet(k, right - 0.44, right - 0.26, y - 0.13, y + 0.14, -0.115, ink)
  }
  for (const [x, h] of [[1.08, 0.18], [1.22, 0.25], [1.38, 0.23], [2.74, 0.3], [2.89, 0.21], [3.37, 0.27]]) {
    k.cyl(x, 0.58 + h / 2, -0.31, 0.043, 0.05, h, h > 0.23 ? white : '#988063', 6)
    k.box(x, 0.61 + h, -0.31, 0.05, 0.06, 0.05, ink)
  }
  // Warm pendant lights in the transom, with the street number above the door.
  for (const x of [0.92, 1.77, 2.64, 3.45]) {
    k.box(x, 2.48, -0.47, 0.015, 0.24, 0.015, ink)
    k.cyl(x, 2.36, -0.47, 0.033, 0.109, 0.1, '#8b5939', 8)
    k.box(x, 2.29, -0.47, 0.11, 0.05, 0.09, 'light:#ffd49a')
  }
  k.sign(4.35, 2.33, -0.235, 0.26, 0.16, '52', ink, white, 0, { border: false })
  doorPanel(k, 4.35, -0.25, plum, 0.87)
  k.box(4.35, 1.51, -0.231, 0.057, 1.02, 0.052, plum)
}

function display50(k: Kit, left: number, right: number) {
  const width = right - left, middle = (left + right) / 2
  const navy = '#192e5e', gold = '#e3cf4a'
  sheet(k, left, right, 2.2, 2.74, -0.16, '#3d647d')
  // Only the large, legible words on the 2017 posters. The small copy is uncertain.
  for (const [i, x] of [0.84, 1.63, 2.13, 2.86].entries()) {
    const pale = i % 2 ? '#e8ece3' : gold
    const l = x - 0.207, r = x + 0.207
    sheet(k, l, r, 0.72, 2.15, -0.17, '#294761')
    sheet(k, l, r, 1.68, 2.13, -0.16, pale)
    sheet(k, l, r, 0.72, 0.86, -0.16, gold)
    cut(k, i % 2 ? 'LIVE' : 'BEST', 0.336, 0.14, navy, (u, v) => [x + u, 1.944 + v, -0.15], 0.15)
    if (i % 2) {
      for (const y of [1.76, 1.83]) sheet(k, l + 0.04, r - 0.04, y, y + 0.038, -0.15, navy)
      k.tri([l, 0.87, -0.16], [r, 1.66, -0.16], [x, 1.58, -0.16], '#bac7c1')
      k.tri([x, 0.86, -0.15], [r, 0.98, -0.15], [r, 1.37, -0.15], '#96544a')
    } else {
      cut(k, 'PRICE', 0.344, 0.112, navy, (u, v) => [x + u, 1.773 + v, -0.15], 0.15)
      for (const y of [1.04, 1.27, 1.5]) {
        sheet(k, l + 0.025, r - 0.025, y, y + 0.122, -0.16, '#cbcec1')
        sheet(k, l + 0.055, r - 0.108, y + 0.052, y + 0.081, -0.15, navy)
      }
    }
  }
  doorPanel(k, 4, -0.2, blue, 0.56)
  // Raised stiles and rails, with a stone plinth below the panels.
  k.box(middle, 0.08, 0.06, width, 0.23, 0.1, 'stone:#a8a395')
  for (const y of [0.24, 0.6]) k.box(middle, y, 0.077, width, 0.09, 0.07, '#4766a4')
  for (let i = 0; i <= 3; i++) k.box(left + 0.045 + (width - 0.09) * i / 3, 0.42, 0.075, 0.09, 0.28, 0.067, blue)
}

// The centre toplight has a slender bar. Small frames line the broad sill
// and the lower part of the narrow bay is screened off in the photograph.
function bays50(k: Kit) {
  oriel(k, { x: 1.5, half: 1.27, front: 0.98, out: 0.42, low: 3.88, top: 5.2, lights: [1, 3, 1], transom: 0.7 })
  oriel(k, { x: 3.95, half: 0.46, front: 0.24, out: 0.32, low: 3.88, top: 5.2, lights: [1, 1, 1], transom: 0.7 })
  k.box(1.5, 4.96, 0.379, 0.023, 0.31, 0.032, white)
  for (const [x, w, h] of [[0.72, 0.091, 0.11], [0.89, 0.13, 0.15], [1.53, 0.112, 0.19], [2.21, 0.102, 0.17]]) {
    sheet(k, x - w / 2, x + w / 2, 3.95, 3.95 + h, 0.373, '#e3d4b4')
    sheet(k, x - w / 3, x + w / 3, 3.98, 3.93 + h, 0.38, '#67544a')
  }
  sheet(k, 3.79, 4.11, 3.95, 4.39, 0.275, '#d9ba78')
}

function sign50(k: Kit) {
  const iron = 'enamel:#232936'
  k.box(2.42, 3.16, 0.135, 4.69, 0.71, 0.085, '#465c90')
  k.box(2.56, 3.53, 0.23, 2.72, 0.086, 0.27, iron)
  k.box(2.56, 3.48, 0.29, 2.57, 0.025, 0.1, white)
  // The blade hangs from the right pier above head height.
  k.box(4.63, 3.14, 0.21, 0.09, 0.52, 0.09, iron)
  k.box(4.63, 3.35, 0.73, 0.058, 0.06, 1.12, iron)
  k.rod(4.63, 2.99, 0.22, 4.63, 3.34, 0.68, 0.023, iron, 5)
  for (const z of [0.55, 1.1]) k.box(4.63, 3.1, z, 0.025, 0.45, 0.025, iron)
  k.box(4.63, 2.71, 0.835, 0.079, 0.37, 0.95, '#c9c9bd')
  k.box(4.63, 2.71, 0.835, 0.084, 0.32, 0.9, '#243b79')
}

function shops(k: Kit) {
  // Number 52, with splayed white lintels and two dormers.
  unit(k, {
    at: [0, 5.25],
    brick: gault,
    shop: {
      head: 2.6, board: 0.8, paint: '#e6e2dc', fascia: '#722861', cornice: '#4a1b42',
      stall: 0.55, riser: buffBrick, lights: 2, transom: 2.1,
      door: { at: 4.35, tint: plum, deep: 0.25 }, pier: 0.42, pierTint: buffBrick,
      room: '#2a262a', display: display52,
    },
    lights: sash52.map((x) => ({ x, w: 1.07, low: 3.76, top: 5.23, panes: [2, 1], head: 'none' })),
    more: (k, w) => {
      for (const x of sash52) {
        const [a, b, y, t] = [x - 0.54, x + 0.54, 5.23, 5.52]
        k.tri([a, y, 0.02], [b, y, 0.02], [b + 0.12, t, 0.02], '#e4e1d8')
        k.tri([a, y, 0.02], [b + 0.12, t, 0.02], [a - 0.12, t, 0.02], '#e4e1d8')
      }
      downpipe(k, 0.06, eaves - 0.1, 3.5, dark, 0.09)
      downpipe(k, w - 0.12, eaves - 0.1, 3.5, '#e3e1da', 0.09)
      k.box(0.33, 4.45, 0.09, 0.18, 0.32, 0.16, '#26272a')
    },
  })
  // Pale return and lower lip framing the plum fascia.
  for (const x of [0.06, 5.19]) k.box(x, 3, 0.117, 0.05, 0.8, 0.073, white)
  for (const y of [2.62, 3.38]) k.box(2.625, y, 0.13, 5.08, 0.04, 0.052, white)
  // Number 50: a wide timber bay and a narrow one, blue shopfront.
  unit(k, {
    at: [5.25, 10.1],
    brick: gault,
    shop: {
      head: 2.75, board: 0.85, paint: blue, stall: 0.7, lights: 3, transom: 2.2,
      door: { at: 4, tint: blue, deep: 0.2 }, pier: 0.16, room: '#1d2732', display: display50,
    },
    more: bays50,
  })
  k.at(5.25, 0, 0, 0, () => sign50(k))
  // Number 48: brown boards, a square clock and three steel shutters.
  unit(k, {
    at: [10.1, 14.7],
    brick: gault,
    shop: { head: 2.3, board: 1.45, paint: '#3a2c2a', shutter: '#d8d3c4', lights: 3 },
    lights: [hole(1.2, 0.92, 3.95, 5.2), hole(3.12, 0.88, 3.95, 5.2)],
    more: (k) => {
      for (const [x, w] of [
        [1.2, 0.92],
        [3.12, 0.88],
      ]) {
        casement(k, x, 3.95, w, 5.2, { lights: 2, z: -0.05, vents: [0, 1], vent: 0.2 })
        k.box(x, 3.9, 0.04, w + 0.14, 0.08, 0.14, '#dcd9d0')
      }
      k.box(2.25, 4.95, 0.05, 0.2, 0.24, 0.1, '#e1dbc4')
      downpipe(k, 0.04, eaves - 0.1, 3.8, dark, 0.09)
    },
  })
  k.at(10.1, 0, 0, 0, () => {
    for (let i = 1; i < 6; i++) k.box(2.3, 2.3 + i * 0.24, 0.112, 4.4, 0.012, 0.006, '#2b2120')
    k.box(2.55, 3.35, 0.13, 2.6, 0.6, 0.05, '#1c1b1b')
    k.box(2.55, 2.68, 0.17, 0.62, 0.62, 0.12, '#24211f')
    k.box(2.55, 2.68, 0.234, 0.5, 0.5, 0.01, '#e9e6da')
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      k.box(2.55 + 0.2 * Math.sin(a), 2.68 + 0.2 * Math.cos(a), 0.241, 0.018, 0.05, 0.004, '#23211f', 0, 0, -a)
    }
    k.rod(2.55, 2.68, 0.245, 2.67, 2.73, 0.245, 0.011, '#23211f', 4)
    k.rod(2.55, 2.68, 0.245, 2.6, 2.86, 0.245, 0.008, '#23211f', 4)
  })
  unit(k, {
    at: [14.7, 19],
    brick: gault,
    shop: { head: 2.75, board: 0.75, paint: '#8c1c2c', fascia: '#7f1a2a', stall: 0.3, lights: 3, door: { at: 1.35, tint: '#3c3a38', deep: 0.3 }, seed: 7 },
    lights: sashes(1, 2.85),
    more: (k, w) => {
      for (const x of [1, 2.85]) brickHead(k, x, 5.28, 0.92, coat('gault:#a3835a'))
      downpipe(k, 0.12, eaves - 0.1, 3.6, dark, 0.09)
      downpipe(k, w - 0.06, eaves - 0.1, 3.6, '#e3e1da', 0.09)
    },
  })
  unit(k, {
    at: [19, 23.2],
    brick: yellow,
    shop: { head: 2.75, board: 0.6, paint: '#8d7d63', fascia: '#d9dad6', cornice: '#c9c8c0', stall: 0.12, lights: 3, door: { at: 2.9, tint: '#6b6250', deep: 0.5 }, pier: 0.5, pierTint: '#ab9563', seed: 2 },
    lights: sashes(1.1, 2.95),
    more: (k) => {
      for (const x of [1.1, 2.95]) brickHead(k, x, 5.28, 0.92, coat('gault:#c7b27a'))
    },
  })
  unit(k, {
    at: [23.2, 27.1],
    brick: gault,
    shop: { head: 2.7, board: 0.6, paint: '#b9bbb8', fascia: '#1f2122', cornice: '#2a2c2d', stall: 0.35, lights: 4, transom: 2.2, door: { at: 3.2, tint: '#8c8f8d', deep: 0.4 }, seed: 5 },
    more: (k) => {
      oriel(k, { x: 1.9, half: 1.6, front: 1.2, out: 0.45, low: 3.75, top: 5.2, lights: [1, 4, 1], transom: 0.68, small: 3 })
      // Small panes below the transom as well.
      for (let i = 0; i < 4; i++) k.box(1.9 - 0.9 + i * 0.6, 4.24, 0.41, 0.022, 0.9, 0.03, white)
      k.box(1.9, 4.24, 0.41, 2.4, 0.022, 0.03, white)
    },
  })
  unit(k, {
    at: [27.1, 31.2],
    brick: gault,
    shop: { head: 2.65, board: 0.65, paint: '#5b9db4', fascia: '#69a9bf', stall: 0.45, lights: 3, transom: 2.15, door: { at: 2.4, tint: '#457f95', deep: 0.45 }, seed: 3 },
    more: (k, w) => {
      oriel(k, { x: 1.45, half: 1.25, front: 0.9, out: 0.42, low: 3.75, top: 5.2, lights: [1, 2, 1], transom: 0.7, small: 2 })
      oriel(k, { x: 3.2, half: 0.44, front: 0.22, out: 0.3, low: 3.75, top: 5.2, lights: [1, 1, 1], transom: 0.7 })
      sheet(k, w - 0.42, w, 3.4, eaves, 0.015, '#cfccc2')
    },
  })
  unit(k, {
    at: [31.2, 36],
    brick: yellow,
    shop: { head: 2.7, board: 0.65, paint: '#4488b2', fascia: '#d3dade', cornice: '#4488b2', stall: 0.5, lights: 4, transom: 2.2, door: { at: 2.4, tint: '#2a6f9c', deep: 1 }, pier: 0.22, seed: 6 },
    more: (k, w) => {
      oriel(k, { x: 1.65, half: 1.4, front: 1.02, out: 0.42, low: 3.75, top: 5.2, lights: [1, 3, 1], transom: 0.72, small: 1 })
      downpipe(k, w - 0.5, eaves - 0.1, 3.5, dark, 0.09)
      k.ball(3.35, 5, 0.06, 0.09, 0.1, 0.07, '#d68a3c')
    },
  })
}

/** Number 36. A brown brick front with three round arches; the middle one is an open porch. */
function arches(k: Kit) {
  const [l, r] = [36, 41.3],
    w = r - l
  const look: Look = { brick: brown, red: brown, stone: '#8f8272', frame: '#33363a' }
  const open: [number, number, number, number][] = [
    [0.98, 1.2, 0.55, 2.35],
    [2.65, 1.25, 0.02, 2.68],
    [4.3, 1.2, 0.55, 2.35],
  ]
  wall(k, [l, 0], [r, 0], 2.85, look, {
    base: -0.2,
    lights: open.map(([x, wide, low, top]) => ({ ...hole(x, wide, low, top), rise: wide / 2, deep: x === 2.65 ? 0.4 : 0.14 })),
    more: () => {
      for (const [x, wide, low, top] of open) {
        const o = { x, w: wide, sill: low, head: top, rise: wide / 2 }
        arch(k, o, 0.23, '#6b5342')
        if (low > 0.1) {
          archedSash(k, o, -0.12, '#2e3236', 1, false)
          k.box(x, low - 0.03, 0.03, wide + 0.1, 0.08, 0.16, '#8f8272')
        }
      }
      k.box(0.35, 2.5, 0.06, 0.16, 0.22, 0.12, '#d8d5cb')
    },
  })
  k.at(l, 0, 0, 0, () => {
    // Porch behind the middle arch.
    const [near, far] = plan.porch.u.map((u) => u - l)
    k.box(2.65, 1.4, -plan.porch.deep - 0.05, 1.7, 2.9, 0.06, '#6b5646')
    for (const x of [near - 0.05, far + 0.05]) k.box(x, 1.4, -0.7, 0.06, 2.9, 1.2, '#6b5646')
    k.box(2.65, 2.83, -0.7, 1.5, 0.05, 1.3, '#cfc9ba')
    k.box(2.65, 0, -0.65, 1.4, 0.06, 1.4, '#8d867b')
    leaves(k, 2.65, 0.04, 0.95, 2.05, -1.22, 1, '#3a4148', [[0.15, 1.9, true]])
    // White fascia between moulded ends, with a lead top.
    k.box(w / 2, 3.13, 0.05, w - 0.1, 0.56, 0.14, '#e4e3dc')
    k.box(w / 2, 3.47, 0.1, w, 0.16, 0.3, '#6f6d66')
    k.box(w / 2, 3.56, 0.1, w + 0.04, 0.03, 0.36, lead)
    k.box(w / 2, 2.86, 0.06, w, 0.06, 0.16, '#6f6d66')
    slope(k, [[0, 3.57, 0], [w, 3.57, 0], [w, 3.66, -face], [0, 3.66, -face]], flat(lead))
    k.box(0.02, 1.7, -0.25, 0.05, 3.6, 0.5, brown.tint)
  })
  wall(k, [l, face], [r, face], eaves, { ...look, brick: yellow }, {
    base: 2.8,
    more: () => {
      oriel(k, { x: 2.6, half: 1.6, front: 1.18, out: 0.45, low: 3.8, top: 5.2, lights: [1, 4, 1], transom: 0.72 })
      downpipe(k, w - 0.62, eaves - 0.1, 3.6, dark, 0.09)
    },
  })
}

function parade(k: Kit) {
  const { end } = plan
  // Slates over the parade. Number 52 lies a little lower than the rest.
  pitched(k, [[0, face - 0.22], [end, face - 0.22], [end, deep + 0.2], [0, deep + 0.2]], [climb([0, face], [1, face], eaves, pitch), climb([1, deep], [0, deep], eaves, (ridge - eaves) / (deep - mid))], slate)
  eavesOn(k, [0, face], [5.2, face], eaves - 0.14, 0.2, '#d9d6cc')
  eavesOn(k, [5.25, face], [end, face], eaves - 0.14, 0.2)
  k.rod(0, ridge + 0.02, -mid, end, ridge + 0.02, -mid, 0.075, '#4d4a48', 6)
  // Low parapets over two party walls.
  for (const u of [5.25, 14.7]) {
    const lift = (v: number, y: number): Point => [u, y + 0.06, -v]
    for (const [a, b] of [
      [lift(face - 0.1, eaves - 0.06), lift(mid, ridge)],
      [lift(mid, ridge), lift(deep + 0.1, eaves - 0.06)],
    ])
      k.rod(...a, ...b, 0.09, '#6e6353', 4)
  }
  for (const u of sash52) {
    const v = face + 0.85, sill = eaves + 0.85 * pitch
    gabledDormer(k, { u, v, w: 1.26, sill, eaves: 7.38, ridge: 7.88, pitch, cheek: '#5d6165', cover: slate, lights: 2, board: '#eceae4' })
    k.box(u, (sill + 7.42) / 2, -v + 0.01, 1, 0.048, 0.052, white)
    k.tri([u - 0.6, 7.38, -v + 0.01], [u + 0.6, 7.38, -v + 0.01], [u, 7.85, -v + 0.01], '#535257')
  }
  // Stacks at the party walls: tall ones with buff pots, and low broad ones without.
  const tall = (u: number, pots: number, top = 9.55, tint: string[] = buff) => chimney(k, { u: [u - 0.3, u + 0.3], v: [3.9, 5.15], foot: 7.1, top, brick: soot, pots, tint, high: 0.5 })
  const broad = (u: number) => chimney(k, { u: [u - 0.36, u + 0.36], v: [3.6, 5.2], foot: 7.1, top: 8.95, brick: soot, pots: 0 })
  tall(5.25, 4, 9.75)
  tall(10.1, 2, 9.6)
  broad(14.7)
  tall(19, 5)
  tall(23.2, 4, 9.55, ['#a03f30', ...buff])
  broad(27.1)
  tall(31.2, 4)
  broad(36)
  for (const u of [12.6, 21.5]) k.rod(u, 8, -5.4, u, 9.9, -5.4, 0.018, '#6a6d70', 4)
  // East gable, bare above the neighbour.
  wall(k, [0, deep], [0, face], [[0, eaves], [deep - mid, ridge], [deep - face, eaves]], { brick: soot, red: soot, stone: '#c9c2b2' }, { base: 3 })
}

/** Rear walls, outriggers and low rooms, with the heights of the survey. */
function rear(k: Kit) {
  const look: Look = { brick: coat('gault:#9b8a69'), red: coat('gault:#9b8a69'), stone: '#c2b99f', frame: '#e6e4dc' }
  const felt = flat('#6c6b69')
  wall(k, [41.3, deep], [0, deep], eaves, look, {
    base: 2.4,
    lights: [1.6, 6.4, 10.6, 15, 19.4, 24, 29, 33.6, 38.2].map((x): Light => ({ x, w: 0.9, low: 3.9, top: 5.2, panes: [1, 1], head: 'brick' })),
  })
  on(k, [41.3, deep], [0, deep], (w) => panel(k, 0, w, -0.3, 2.45, 0, look.brick))
  const flatRoof = (ring: Vec2[], y: number, tint: Coat = felt) => slope(k, ring.map(([u, v]): Point => [u, y, -v]), tint)
  /** One wing: walls on three sides and a single slope between two heights, low side first. */
  const wing = (i: number, h: Vec2, lit = true, near = deep - 0.1) => {
    const {
        u: [a, b],
        far,
      } = plan.wings[i],
      l = far - near
    const upper = Math.min(...h) > 4.6
    const side = (x: number): Light[] => (upper ? [{ x, w: 0.85, low: 3.6, top: 4.6, panes: [1, 1], head: 'none' }] : [])
    wall(k, [b, near], [b, far], h[1], look, { base: -0.3, lights: lit && l > 2 ? [...side(l / 2), { x: l / 2, w: 0.95, low: 0.9, top: 2, panes: [1, 1], head: 'none' }] : [] })
    wall(k, [b, far], [a, far], [[0, h[1]], [b - a, h[0]]], look, { base: -0.3, lights: lit && b - a > 1.8 ? [...side((b - a) / 2), { x: (b - a) / 2, w: 0.9, low: 0.95, top: 2, panes: [1, 1], head: 'none' }] : [] })
    wall(k, [a, far], [a, near], h[0], look, { base: -0.3, lights: lit && l > 2.5 ? [hole(l - 1.2, 0.9, 0.03, 2.05)] : [], more: () => lit && l > 2.5 && leaves(k, l - 1.2, 0.04, 0.88, 2, -0.05, 1, '#5b6a66', [[0.15, 1.85, false]]) })
    if (h[0] === h[1]) flatRoof([[a, near], [b, near], [b, far], [a, far]], h[0] - 0.02)
    else slope(k, [[a - 0.1, h[0], -near], [b + 0.1, h[1], -near], [b + 0.1, h[1], -far - 0.12], [a - 0.1, h[0], -far - 0.12]], slate)
  }
  wing(0, [4.7, 5.3])
  wing(1, [4.8, 5.5])
  wing(2, [3.4, 3.4])
  wing(3, [5.4, 5.4], false)
  wing(4, [5.4, 4.7])
  wing(5, [2.9, 2.9], false)
  wing(6, [5.4, 4.7])
  wing(7, [2.9, 2.9], false)
  wing(8, [5.4, 4.7])
  wing(9, [2.9, 2.9], true, 13.2)
  wing(10, [2.9, 2.9], false)
  wing(11, [5.1, 5.6])
  wing(12, [3.95, 3.95])
  wing(13, [3.95, 3.95], true, 16.7)
  k.box(38.2, 4.1, -13, 1.2, 0.4, 0.9, '#a3a6a5')
  // House 34 and the showroom keep a two-storey back building and low stores.
  const stores: Vec2[] = [
    [41.3, 8.9],
    [58.57, 8.9],
    [58.66, 21.22],
    [47.27, 22.15],
    [41.3, 21.9],
  ]
  flatRoof(stores, 3.3)
  // Between the last wing and the building behind number 34.
  wall(k, plan.back[0], [plan.end, plan.back[0][1]], 3.3, look, { base: -0.3 })
  wall(k, [58.62, 17.7], plan.stores[1], 3.3, look, { base: -0.3 })
  wall(k, plan.stores[1], plan.stores[0], 3.3, look, { base: -0.3, lights: [2.4, 5.4, 8.6].map((x): Light => ({ x, w: 1.2, low: 1, top: 2.1, panes: [2, 1], head: 'none' })) })
  const back = (v: number): Vec2 => [42.65 - ((v - 21.89) * 0.38) / 4.87, v]
  const gable: Vec2[] = [
    [0, 4.9],
    [2.28, 6.1],
    [4.56, 4.9],
  ]
  wall(k, plan.back[3], plan.back[2], 4.9, look, { base: 0, lights: [2.5, 6.6].map((x): Light => ({ x, w: 1, low: 3.7, top: 4.6, panes: [1, 1], head: 'none' })) })
  wall(k, plan.back[2], plan.back[1], gable, look, { base: -0.3, lights: [{ x: 2.3, w: 1.1, low: 3.6, top: 4.7, panes: [1, 1], head: 'brick' }, hole(1.5, 1, 0.03, 2.1)], more: () => leaves(k, 1.5, 0.04, 0.95, 2.05, -0.05, 1, '#5b6a66', [[0.15, 1.9, false]]) })
  wall(k, plan.back[1], back(17.5), 4.9, look, { base: -0.3 })
  wall(k, back(17.5), plan.back[3], gable, look, { base: 3.2 })
  for (const s of [0, 1])
    slope(k, s ? [[44.7, 6.1, -17.4], [44.55, 6.1, -27.1], [42.05, 4.8, -26.9], [42.5, 4.8, -17.4]] : [[44.7, 6.1, -17.4], [44.55, 6.1, -27.1], [47.02, 4.8, -27.3], [47.5, 4.8, -17.4]], slate)
}

/** Number 34: yellow brick with red bands, a slated hood over its bay and a red crest. */
function banded(k: Kit) {
  const [l, r] = [41.3, 48.3],
    w = r - l,
    front = 0.45,
    back = 8.9,
    top = 6.3,
    peak = 11.7
  const m = (front + back) / 2,
    steep = (peak - top) / (m - front)
  const look: Look = { brick: yellow, red, stone: '#d2c4b4', frame: '#e8e6de' }
  const mould = '#c9b9ac'
  // Brackets of cream and red brick under the slates.
  const brackets = (long: number, skip?: Vec2) => {
    const n = Math.round(long / 0.62)
    k.box(long / 2, top - 0.06, 0.07, long, 0.12, 0.16, red.tint)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) * long) / n
      if (skip && x > skip[0] && x < skip[1]) continue
      for (let j = 0; j < 3; j++) k.box(x, top - 0.2 - j * 0.11, 0.07 - j * 0.02, 0.34 - j * 0.08, 0.1, 0.16 - j * 0.04, j === 1 ? '#d6c391' : red.tint)
    }
  }
  wall(k, [l, front], [r, front], top, look, {
    base: 3.2,
    more: () => {
      k.box(w / 2, 3.98, 0.012, w, 0.16, 0.04, red.tint)
      brackets(w, [1.4, 5.6])
      const line = stoneBay(k, { x: 3.5, half: 2, front: 1.12, out: 0.8, base: 3.75, storeys: [{ sill: 4.2, head: 5.85 }], top: 6.2, brick: flat(mould), stone: mould, wide: 1, pier: 0.34 })
      for (const x of [1.75, 2.75, 4.25, 5.25]) {
        k.box(x, 3.66, 0.35, 0.14, 0.3, 0.5, mould)
        k.box(x, 3.5, 0.2, 0.12, 0.16, 0.3, mould)
      }
      const under = line.map(([x, z]): Point => [x, 3.75, z])
      k.tri(under[0], under[2], under[1], dim(mould, 0.7))
      k.tri(under[0], under[3], under[2], dim(mould, 0.7))
      flatTop(k, line, 6.15)
      // Small red brackets at the corners of the bay, then the hood.
      const edge = spread(line, 0.26)
      for (const [x, z] of [line[1], line[2]]) for (let j = 0; j < 2; j++) k.box(x, 6.1 - j * 0.1, z + 0.05, 0.36 - j * 0.1, 0.1, 0.16, j ? '#d6c391' : red.tint)
      const tip: Point = [3.5, 8.05, -(8.05 - top) / steep]
      const low = 6.2
      const ring: Point[] = [[edge[0][0] - 0.05, low, 0], ...edge.slice(1, 3).map(([x, z]): Point => [x, low, z]), [edge[3][0] + 0.05, low, 0]]
      for (let i = 1; i < ring.length; i++) {
        slope(k, [ring[i - 1], ring[i], tip], slate)
        k.rod(...ring[i - 1], ...ring[i], 0.05, dark, 6)
        if (i > 1) k.rod(...ring[i - 1], ...tip, 0.05, '#8f9698', 5)
      }
      k.box(tip[0], tip[1] + 0.05, tip[2] + 0.02, 0.12, 0.16, 0.3, '#8a4434')
    },
  })
  const gable: Vec2[] = [
    [0, top],
    [m - front, peak],
    [back - front, top],
  ]
  // The west gable with its red and white window heads.
  const lit: [number, number, number, number][] = [
    [1.7, 0.95, 4.2, 5.75],
    [4.3, 0.85, 4.35, 5.75],
    [6.8, 0.62, 4.55, 5.6],
    [4.15, 0.88, 7.2, 8.6],
  ]
  wall(k, [r, front], [r, back], gable, look, {
    base: 3.2,
    lights: lit.map(([x, wide, low, up]) => ({ x, w: wide, low, top: up, rise: 0.14, panes: 'open', head: 'none' })),
    more: (long) => {
      for (const y of [5.62, 7.05, 8.42, 9.7]) {
        // Bands stop at the edges of the gable and at the windows.
        const reach = y < top ? 0 : (y - top) / steep
        const gaps = lit.filter(([, , low, up]) => y > low - 0.1 && y < up + 0.1).map(([x, wide]): Vec2 => [x - wide / 2 - 0.02, x + wide / 2 + 0.02])
        let from = reach + 0.05
        for (const [a, b] of [...gaps.sort((p, q) => p[0] - q[0]), [long - reach - 0.05, 99]]) {
          if (a > from) k.box((from + a) / 2, y, 0.008, a - from, 0.15, 0.03, red.tint)
          from = Math.max(from, b)
        }
      }
      for (const [x, wide, low, up] of lit) {
        const o = { x, w: wide, sill: low, head: up, rise: 0.14 }
        archedSash(k, o, -0.1, '#e8e6de', 1)
        arch(k, o, 0.2, '#ded6c6')
        arch(k, { ...o, w: wide + 0.4, head: up + 0.2, rise: 0.2 }, 0.1, red.tint)
        k.box(x, low - 0.05, 0.04, wide + 0.2, 0.1, 0.16, '#d2c4b4')
      }
      // Toothed bricks under the verge.
      const run = Math.hypot(m - front, peak - top),
        turn = Math.atan2(peak - top, m - front)
      for (const s of [-1, 1]) {
        const n = 26
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n
          k.box(m - front + s * (m - front) * (1 - t), top + (peak - top) * t - 0.1, 0.05, 0.13, 0.13, 0.1, i % 2 ? red.tint : '#6b3428', 0, 0, -s * turn)
        }
        k.box(m - front + (s * (m - front)) / 2, (top + peak) / 2 + 0.05, 0.08, run + 0.2, 0.07, 0.2, dark, 0, 0, -s * turn)
      }
      k.box(5.3, 7.4, 0.07, 0.06, 2.2, 0.06, '#d8d5cb')
    },
  })
  wall(k, [l, back], [l, front], gable, { ...look, brick: soot }, { base: 5 })
  wall(k, [r, back], [l, back], top, look, { base: 3.2, lights: [2, 4.8].map((x): Light => ({ x, w: 0.95, low: 4.2, top: 5.6, panes: [1, 1], head: 'brick' })) })
  pitched(k, [[l - 0.12, front - 0.28], [r + 0.16, front - 0.28], [r + 0.16, back + 0.25], [l - 0.12, back + 0.25]], [climb([0, front], [1, front], top + 0.05, steep), climb([1, back], [0, back], top + 0.05, steep)], slate)
  eavesOn(k, [l, front], [l + 1.35, front], top - 0.3, 0.24)
  eavesOn(k, [l + 5.65, front], [r + 0.16, front], top - 0.3, 0.24)
  crest(k, [l, peak + 0.08, -m], [r + 0.14, peak + 0.08, -m], '#8f4634')
  rooflight(k, l + 3.1, top + 0.08 + 2.05 * steep, front + 2.05, 0, Math.atan(steep), 1.15, 0.95)
  // The tall stack stands on the front slope at the east end.
  const stack = { u: [l + 0.02, l + 0.72] as Vec2, v: [2.35, 3.5] as Vec2 }
  chimney(k, { ...stack, foot: 7, top: 12.35, brick: soot, red, pots: 3, tint: ['#8f4636', '#cbb48a', '#cbb48a'], high: 0.42, bands: [11.35, 11.6] })
  block(k, [stack.u[0] - 0.08, stack.u[1] + 0.08], [stack.v[0] - 0.08, stack.v[1] + 0.08], [7, 9.6], soot)
  k.cyl((stack.u[0] + stack.u[1]) / 2, 12.95, -2.62, 0.1, 0.13, 0.5, '#8f4636', 8)
}

/** The flat-roofed showroom under number 34, round the corner and along Victoria Avenue. */
function corner(k: Kit) {
  const [a, b, c] = plan.corner
  const shop: Omit<Shop, 'at'> = { head: 2.95, board: 0.66, paint: frame, fascia: board, cornice: '#8c8f8c', stall: 0.24, riser: '#2c2e30', pier: 0.28, transom: 2.42, room: '#8f938f' }
  // Pale blue film in the top lights.
  const film = (l: number, r: number) => k.box((l + r) / 2, 2.68, -0.075, r - l, 0.46, 0.006, '#8fb0c9')
  k.at(41.34, 0, 0, 0, () => {
    shopfront(k, { ...shop, at: [0, 7.1], lights: 4, seed: 3 })
    film(0.3, 6.8)
    shopfront(k, { ...shop, at: [7.1, 16.5], lights: 5, door: { at: 15.4, tint: frame, deep: 0.2 }, seed: 5 })
    film(7.4, 14.8)
    slope(k, [[0, 3.74, 0.05], [7, 3.74, 0.05], [7, 3.8, -0.45], [0, 3.8, -0.45]], flat(lead))
  })
  // A white pier on the cut corner.
  on(k, a, b, (l) => {
    for (const x of [0.12, l - 0.12]) k.box(x, 1.4, -0.05, 0.3, 3.2, 0.2, frame)
    k.box(l / 2, 0.05, -0.05, l, 0.6, 0.18, '#2c2e30')
    k.box(l / 2, 1.65, -0.1, l - 0.5, 2.6, 0.02, 'glass:#4a575e')
    for (const y of [0.36, 2.42]) k.box(l / 2, y, -0.06, l - 0.4, 0.07, 0.1, frame)
    k.box(l / 2, 2.68, -0.085, l - 0.5, 0.46, 0.006, '#8fb0c9')
    k.box(l / 2, 3.28, 0.03, l + 0.06, 0.66, 0.16, board)
    k.box(l / 2, 3.66, 0.075, l + 0.12, 0.11, 0.26, '#8c8f8c')
  })
  on(k, b, c, (l) => {
    shopfront(k, { ...shop, at: [0, 7.4], lights: 3, shutter: '#6d7276' })
    shopfront(k, { ...shop, at: [7.4, l - 0.02], lights: 4, door: { at: l - 0.85, tint: '#dfe6e4', deep: 0.12 }, seed: 1 })
    film(7.7, l - 1.4)
  })
  // Roof with a low kerb, vents and a glazed lantern.
  const roof: Vec2[] = [[48.3, 0.1], a, b, c, [58.57, 17.77], [58.57, 8.9], [48.3, 8.9]]
  for (const ring of [
    [roof[0], roof[1], roof[2], [59.1, 8.9] as Vec2, roof[6]],
    [roof[2], roof[3], roof[4], [58.57, 8.9] as Vec2, [59.05, 0.95] as Vec2],
  ])
    slope(k, ring.map(([u, v]): Point => [u, showroom - 0.04, -v]), flat('#77756f'))
  on(k, c, [58.57, 17.77], (l) => panel(k, 0, l, -0.3, showroom, 0, coat('gault:#9b8a69')))
  k.at(60.3, showroom - 0.04, -7.6, -0.34, () => {
    k.box(0, 0.12, 0, 2, 0.24, 2, '#dcdeda')
    const s = 0.98
    const ring: Point[] = [
      [-s, 0.25, s],
      [s, 0.25, s],
      [s, 0.25, -s],
      [-s, 0.25, -s],
    ]
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % 4]
      k.tri(p, q, [0, 0.95, 0], 'glass:#8ba3ad')
      k.rod(...p, 0, 0.95, 0, 0.035, '#e3e5e1', 5)
      k.rod(...p, ...q, 0.035, '#e3e5e1', 5)
    })
  })
  for (const [u, v] of [
    [52, 4.5],
    [55.4, 6.2],
  ])
    block(k, [u, u + 1.1], [v, v + 0.9], [3.6, 4.2], flat('#a4a7a5'))
}

const model: BuildingDetail = {
  id: 'w166374918',
  name: "Mitcham's Corner, 34 to 52 Chesterton Road",
  view: [560, -1160.5, 575.6, -1146.6, 5],
  wall: gault.tint,
  roof: 'slate:#66686c',
  eaves,
  mass(k) {
    onFront(k, ...plan.front, () => {
      shops(k)
      arches(k)
      parade(k)
      rear(k)
      banded(k)
      corner(k)
      apron(k, [[-0.2, 0.1], [-0.2, -4.2], [10, -4.9], [23, -5.6], [40, -5.8], [57.84, -5], [57.84, 0.1]])
      apron(k, [[57.8, 0.1], [57.8, -5], [61.4, -2.4], [59.1, 1]])
      apron(k, [[59.05, 0.95], [61.2, -2.5], [62.2, 0.2], [67.4, 15.8], [64.61, 16.61]])
    })
    return true
  },
}
export default model
