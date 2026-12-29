import type { Kit } from '../kit'
import { limestone } from '../limestone'
import {
  foil as quatrefoil,
  light,
  plate,
  pointedWindow,
  ribbon,
  windowHole,
  type Pt,
} from '../regional/bodleyMasonry'
import { sheet } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// St Edward's Passage and Peas Hill. The west end includes a lower projection
// beyond the tower, whose square crown is visible in the survey at (63,-73).
// https://historicengland.org.uk/listing/the-list/list-entry/1126076
// https://www.stedwardscambridge.co.uk/history
// https://www.boatwrightgenealogy.com/church14.html
// https://www.geograph.org.uk/photo/7798653
// https://heritage.churchofengland.org/buildings/4527
// https://www.greatercambridgeplanning.org/media/k0jauivd/st-edward-s-passage.pdf
// https://www.gazetadopovo.com.br/vozes/franklin-ferreira/cambridge-e-a-memoria-da-reforma-na-inglaterra/
const stone = 'portland:#d7c8ad'
const lime = '#d6c9b0'
const reveal = '#887d6b'
const iron = 'metal:#343638'
const dark = '#272523'
const glass = 'leaded:#50606b'
const sides = [-1, 1]
type V = [number, number, number]

// Peas Hill, looking south in April 2017 and November 2024.
// https://www.geograph.org.uk/photo/5367980
// https://www.geograph.org.uk/photo/7939435
// The small gable faces north, at right angles to the five-light window.
const field = 'roughRubble:#fffcf5'
const dress = limestone('#c9bba1')
const mould = 'honedStone:#c6b695'
const rake = limestone('#ab9d86', 0.46)
const tiles = 'agedClay:#62594d'
const northGain = 3.1

// Carry the same irregular stone beds around the north-east corner.
function rubble(k: Kit, left: number, right: number, h: number, gain: number) {
  const edge = (x: number, y: number): V => [x, y, 0.014]
  const piece = (a: V, b: V, c: V) => {
    const shade = (p: V) => gain * (p[1] < 1 ? 0.63 : 1)
    k.tri(a, b, c, field, undefined, [shade(a), shade(b), shade(c)])
  }
  for (const [b, t] of [
    [0.72, 1.46],
    [1.46, h],
  ]) {
    piece(edge(left, b), edge(right, b), edge(right, t))
    piece(edge(left, b), edge(right, t), edge(left, t))
  }
}

// The lower east ridge reaches about 10 m, stepping up to 11.6 m over
// the nave. The rest of the measured roof continues west to the tower.
function pitched(k: Kit, half: number, eaves: number, peak: number, front: number, rear: number, roof = tiles) {
  for (const s of sides) {
    const x = s * half
    const [a, b] = s > 0 ? [front, rear] : [rear, front]
    sheet(
      k,
      [
        [x, eaves, a],
        [x, eaves, b],
        [0, peak, b],
        [0, peak, a],
      ],
      roof
    )
    const slope = -s * Math.atan2(peak - eaves, half)
    const length = Math.hypot(half, peak - eaves) + 0.1
    k.box(x / 2, (eaves + peak) / 2, front, length, 0.17, 0.26, rake, 0, 0, slope)
    const revealX = x / 2 + 0.116 * Math.sin(slope)
    const revealY = (eaves + peak) / 2 - 0.116 * Math.cos(slope)
    k.box(revealX, revealY, front - 0.01, length, 0.079, 0.18, reveal, 0, 0, slope)
  }
  k.rod(0, peak, front, 0, peak, rear, 0.085, rake, 6)
}

function eastLight(k: Kit, h: number, half: number) {
  const a = { x: 0, w: 4.375, sill: 1.637, spring: 5.73, apex: 8.43 }
  const peak = 10.08
  const face = 0.31
  const ring: Pt[] = [
    [-half, 0.6],
    [half, 0.6],
    [half, h],
    [0, peak],
    [-half, h],
  ]
  plate(k, ring, [windowHole(a)], face, field)
  pitched(k, half, h, peak, face, -5.26)
  for (const s of sides) k.box(s * half, (h + 0.6) / 2, 0.15, 0.16, h - 0.6, 0.34, dress)
  k.box(0, 0.7, 0.25, 2 * half, 0.16, 0.36, rake)
  k.box(0, 10.48, face, 0.13, 0.94, 0.14, mould)
  k.box(0, 10.64, face, 0.54, 0.12, 0.14, mould)

  // Cusped heads over five continuous lights with a second tier of foils.
  const holes: Pt[][] = []
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.875
    const top = 6.28 - Math.abs(i) * 0.21
    holes.push(light(x, 0.749, a.sill + 0.045, top - 0.61, top))
    holes.push(quatrefoil(x * 0.86, top + 0.45, 0.295))
  }
  for (const s of sides) holes.push(quatrefoil(s * 0.43, 7.18, 0.31))
  holes.push(quatrefoil(0, 7.78, 0.32))
  k.at(0, 0, face, 0, () =>
    pointedWindow(k, a, holes, { stone: dress, mould, glass: 'leaded:#3c3835' }, { depth: 0.155, thick: 0.127 })
  )
  for (let y = 2.01; y < 5.36; y += 0.49) k.box(0, y, 0.043, 4.3, 0.018, 0.021, iron)
  for (const x of [-1.3125, -0.4375, 0.4375, 1.3125]) k.box(x, 3.52, 0.157, 0.055, 3.74, 0.06, mould)
}

function northGable(k: Kit) {
  const half = 1.52
  const surround = limestone('#d2b788', 0.14)
  // A relieving arch over a straight lintel. The dark paired lights are
  // clear of the separate vestry and its door to St Edward's Passage.
  const edge = (x: number, y: number): V => [x, y, 0.084]
  k.tri(edge(-half, 4.8), edge(half, 4.8), edge(0, 7.98), field, undefined, [northGain, northGain, northGain])
  // A darker roof runs into the chancel slope.
  pitched(k, half, 4.8, 7.98, 0.13, -9.34, 'mossyClay:#51473f')
  k.box(0, 2.72, 0.043, 1.02, 2.68, 0.044, 'leaded:#635046')
  for (const s of sides) {
    k.box(s * 0.59, 2.72, 0.096, 0.187, 2.69, 0.229, surround)
    k.box(s * 0.48, 2.72, 0.119, 0.04, 2.69, 0.176, reveal)
    for (let j = 0; j < 6; j++) {
      const y = 0.93 + j * 0.72
      k.box(s * (half - 0.13), y, 0.056, j % 2 ? 0.31 : 0.42, 0.71, 0.129, j % 2 ? dress : stone)
    }
    k.box(s * half, 4.84, 0.09, 0.39, 0.2, 0.34, rake)
  }
  k.box(0, 2.72, 0.092, 0.055, 2.68, 0.089, '#634e42')
  for (const y of [2.03, 2.68, 3.33]) k.box(0, y, 0.088, 1, 0.024, 0.031, iron)
  k.box(0, 1.336, 0.12, 1.46, 0.16, 0.299, surround, 0.16)
  k.box(0, 4.08, 0.094, 1.37, 0.23, 0.226, surround)
  k.box(0, 3.94, 0.13, 0.98, 0.053, 0.141, reveal)
  const arch: Pt[] = []
  for (let i = -6; i <= 6; i++) {
    const t = (i * Math.PI) / 12
    arch.push([0.626 * Math.sin(t), 4.16 + 0.536 * Math.cos(t)])
  }
  ribbon(k, arch, 0.236, 0.063, 0.174, surround)
}

// Construct the two halves of a pointed arch. The inset glass sits behind
// the moulded stone ribs, which can also be used on their own for tracery.
function arch(k: Kit, x: number, y: number, r: number, rise: number, z: number, band: number, fill?: string) {
  const n = r > 0.8 ? 8 : 4
  for (const s of sides) {
    let a: V = [x + s * r, y, 0.047]
    for (let j = 1; j <= n; j++) {
      const t = (j * Math.PI) / (3 * n)
      const b: V = [x + s * r * (2 * Math.cos(t) - 1), y + (rise * Math.sin(t) * 2) / Math.sqrt(3), 0.047]
      if (fill) k.tri([x, y, 0.047], a, b, fill)
      const dx = b[0] - a[0],
        dy = b[1] - a[1]
      k.box(
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2,
        z / 2,
        Math.hypot(dx, dy) + band * 0.3,
        band,
        z,
        band < 0.1 ? lime : stone,
        0,
        0,
        Math.atan2(dy, dx)
      )
      a = b
    }
  }
}

function foil(k: Kit, x: number, y: number, r: number) {
  for (let j = 0; j < 4; j++) {
    const t = (j * Math.PI) / 2
    const u = x + Math.sin(t) * r * 0.48,
      v = y + Math.cos(t) * r * 0.48
    k.cyl(u, v, 0.083, r * 0.54, r * 0.54, 0.078, lime, 14, Math.PI / 2)
    k.cyl(u, v, 0.128, r * 0.41, r * 0.41, 0.03, glass, 14, Math.PI / 2)
  }
  k.cyl(x, y, 0.146, r * 0.37, r * 0.37, 0.025, glass, 12, Math.PI / 2)
}

function windowBay(k: Kit, x: number, sill: number, w: number, top: number, count: number, bell = false) {
  const r = w / 2,
    p = w / count,
    rise = w * 0.57,
    y = top - rise,
    h = y - sill
  const tint = bell ? dark : glass
  k.box(x, sill + h / 2, 0.021, w, h, 0.052, tint)
  arch(k, x, y, r, rise, 0.177, 0.184, tint)
  arch(k, x, y, r + 0.123, rise + 0.123, 0.238, 0.073)
  k.box(x, sill - 0.07, 0.091, w + 0.45, 0.154, 0.34, stone, 0.14)
  for (const s of sides) {
    k.box(x + s * (r + 0.045), y - h / 2, 0.052, 0.222, h, 0.21, stone)
    k.box(x + s * (r - 0.049), y - h / 2, 0.09, 0.059, h, 0.19, reveal)
    k.box(x + s * (r + 0.136), y, 0.106, 0.247, 0.134, 0.287, lime)
  }
  if (bell) {
    for (let j = 0; j < 9; j++)
      k.box(x, sill + ((j + 0.5) * h) / 9, 0.077, w - 0.12, h / 13, 0.103, '#544e45', -0.44)
  } else {
    for (let v = sill + 0.51; v < y; v += 0.51) k.box(x, v, 0.061, w, 0.029, 0.025, iron)
  }
  if (count === 1) return
  for (let i = 0; i < count; i++) {
    const u = x - r + i * p,
      mid = u + p / 2
    const spring = y - p * 0.25
    arch(k, mid, spring, p / 2 - 0.036, p * 0.54, 0.147, 0.081)
    if (i) {
      const peak = y + rise * Math.sqrt((4 - (1 + Math.abs(u - x) / r) ** 2) / 3)
      k.box(u, (sill + spring) / 2, 0.106, 0.114, spring - sill, 0.167, stone)
      k.box(u, (spring + peak) / 2, 0.084, 0.067, peak - spring, 0.104, lime)
    }
  }
  if (count === 3) foil(k, x, y + rise * 0.57, p * 0.49)
}

function entrance(k: Kit) {
  const oak = '#493329'
  k.box(0, 1, 0.025, 1.86, 2, 0.057, dark)
  arch(k, 0, 2, 0.94, 1.04, 0.204, 0.175, oak)
  for (let i = -6; i < 6; i++) {
    const h = 2 + 1.04 * Math.sqrt((4 - (1 + (Math.abs(i + 0.5) + 0.5) / 6) ** 2) / 3)
    k.box((i + 0.5) * 0.151, h / 2, 0.068, 0.141, h, 0.044, i % 2 ? oak : '#503a2d')
  }
  for (const s of sides) {
    k.box(s * 1.143, 1, 0.106, 0.53, 2, 0.294, stone)
    for (const t of [0, 1]) {
      const x = s * (1.016 + t * 0.213),
        z = 0.215 + t * 0.086
      k.cyl(x, 1, z, 0.097, 0.097, 2, lime)
      for (const y of [0.261, 1.845, 1.972]) k.cyl(x, y, z, 0.135, 0.135, 0.091, stone)
    }
    for (const y of [0.59, 1.67]) {
      k.box(s * 0.57, y, 0.107, 0.62, 0.059, 0.038, iron)
      k.box(s * 0.246, y, 0.111, 0.104, 0.104, 0.046, iron, 0, 0, Math.PI / 4)
    }
    k.ball(s * 0.125, 1.07, 0.125, 0.058, 0.072, 0.053, 'metal:#ba9751')
    k.box(s * 1.158, 0.143, 0.138, 0.589, 0.286, 0.512, stone)
    k.box(s * 1.158, 2.025, 0.151, 0.594, 0.126, 0.547, lime)
  }
  for (const t of [0, 1, 2]) arch(k, 0, 2, 1.092 + t * 0.147, 1.21 + t * 0.147, 0.303 + t * 0.073, 0.137)
  k.box(0, 0.061, 0.346, 2.64, 0.122, 0.954, stone)
  k.rod(0, 4.16, 0, 0, 4.16, 0.56, 0.031, iron)
  k.box(0, 3.918, 0.55, 0.24, 0.324, 0.234, '!#f3dbaa')
  k.cyl(0, 4.117, 0.55, 0.052, 0.218, 0.13, iron, 4)
  k.box(0, 3.742, 0.55, 0.271, 0.055, 0.264, iron)
  k.box(-1.957, 1.618, 0.076, 1.019, 0.678, 0.142, iron)
  k.sign(-1.957, 1.618, 0.152, 0.957, 0.619, 'St Edward, King & Martyr', '#893929', '#f5e8ce')
}

function buttress(k: Kit, x: number) {
  for (const [base, high, d] of [
    [0, 0.84, 0.78],
    [0.84, 3.12, 0.597],
    [3.12, 5.19, 0.421],
  ]) {
    k.box(x, (base + high) / 2, d * 0.48, 0.54 + d * 0.19, high - base, d, stone)
    k.box(x, high + d * 0.149, d / 2, 0.637 + d * 0.19, 0.135, d + 0.123, lime, 0.31)
  }
}

function tower(k: Kit, h: number) {
  const brick = 'stock:#c9987b'
  k.box(0, (13.12 + h) / 2, 0, 6.51, 13.12 - h, 6.51, 'plaster:#d5bc93')
  for (let i = 0; i < 4; i++) {
    const yaw = (i * Math.PI) / 2
    k.at(3.255 * Math.sin(yaw), 0, 3.255 * Math.cos(yaw), yaw, () => {
      windowBay(k, 0, 10.41, 1.56, 12.43, 2, true)
      if (i === 0 || i === 3) windowBay(k, 0, 6.36, 2.193, 9.56, 3)
      k.box(0, 12.969, 0.024, 6.741, 0.167, 0.214, stone)
      k.box(0, 13.315, -0.139, 6.51, 0.441, 0.355, brick)
      k.box(0, 13.547, -0.139, 6.633, 0.088, 0.438, lime)
      for (let j = -2; j <= 2; j++) {
        k.box(j * 1.406, 13.85, -0.139, 0.906, 0.553, 0.363, brick)
        k.box(j * 1.406, 14.158, -0.139, 0.971, 0.101, 0.457, stone)
      }
      if (i === 0 || i === 2) k.rod(-2.884, h, 0.078, -2.884, 13.02, 0.078, 0.069, iron)
    })
  }
}

export default {
  id: 'w26344576',
  name: 'St Edward King and Martyr',
  view: [99.1, -69.73, 83.37, -75.83, 4.96],
  wall: 'rubble:#d7cbb5',
  roof: tiles,
  extra(k, _, h) {
    k.at(63.28, 0, -73.02, 0.0377, () => tower(k, h))
  },
  facade(k, { w, h, x, z }) {
    const south = z > -67 && w > 20
    const plinth = (left: number, right: number) => {
      const mid = (left + right) / 2
      k.box(mid, 0.337, 0.01, right - left, 0.674, 0.173, stone)
      k.box(mid, 0.707, 0.085, right - left, 0.132, 0.207, lime)
    }
    if (south) {
      plinth(-w / 2, -0.4 * w - 1.23)
      plinth(-0.4 * w + 1.23, w / 2)
    } else plinth(-w / 2, w / 2)
    if (x > 82) {
      // Scott's east window is set beneath the chancel gable, between
      // the two lower college chapels. Local right here is north.
      const mid = -1.59,
        half = 3.509
      rubble(k, -w / 2, mid - half, h, 1.17)
      rubble(k, mid + half, w / 2, h, 1.17)
      k.at(mid, 0, 0, 0, () => eastLight(k, h, half))
      windowBay(k, -7.09, 1.29, 2.37, 5.272, 3)
      windowBay(k, 4.923, 1.29, 2.733, 5.272, 3)
      for (const u of [-8.69, mid - half, mid + half, 8.69]) buttress(k, u)
      for (const [u, b] of [
        [-7.1, 4],
        [5.52, 7.19],
      ]) {
        k.box(u, h + 0.159, 0, b, 0.367, 0.344, stone)
        k.box(u, h + 0.378, 0, b + 0.11, 0.124, 0.463, lime)
      }
      // Gutter and offset downpipe beside the corner buttress.
      k.rod(mid + half, h + 0.08, 0.19, w / 2, h + 0.08, 0.19, 0.079, iron, 7)
      k.rod(8.17, h + 0.08, 0.19, 8.17, 5.04, 0.14, 0.055, iron, 7)
      k.rod(8.17, 5.04, 0.14, 7.64, 4.49, 0.13, 0.055, iron, 7)
      k.rod(7.64, 4.49, 0.13, 7.64, 0.16, 0.13, 0.055, iron, 7)
    } else if (z < -84 && w > 8) {
      rubble(k, -w / 2, w / 2, h, northGain)
      k.at(-w / 2 + 1.52, 0, 0, 0, () => northGable(k))
      windowBay(k, w / 4, 1.413, 2.5, 5.122, 3)
      buttress(k, 0)
      k.rod(-w / 2 + 3, h, 0.09, w / 2, h, 0.09, 0.068, iron, 7)
      for (const u of [-w / 2 + 3.26, w / 2 - 0.32]) k.rod(u, 0.106, 0.15, u, h, 0.15, 0.057, iron, 7)
    } else {
      k.box(0, h - 0.12, 0.035, w + 0.082, 0.182, 0.248, stone)
      const n = south ? 5 : Math.round(w / 4.45)
      for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) * w) / n - w / 2
        if (south && !i) k.at(u, 0, 0, 0, () => entrance(k))
        else if (w > 3) windowBay(k, u, 1.413, Math.min(2.541, (w / n) * 0.537), 5.122, 3)
        if (i) buttress(k, u - w / n / 2)
      }
      if (w > 7)
        for (const s of sides)
          k.rod(s * (w / 2 - 0.319), 0.106, 0.15, s * (w / 2 - 0.319), h - 0.12, 0.15, 0.063, iron)
    }
    return true
  },
} satisfies BuildingDetail
