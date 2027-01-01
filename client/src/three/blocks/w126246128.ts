import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { on } from '../regional/groveParts'
import { deck, flat, onSite, rect, sides, wall, type Opening } from '../regional/hillsVillas'
import { backBar } from '../regional/millRoadWindowRooms'
import { pitched } from '../regional/placeParts'
import { length } from '../streetPlan'
import { bistro, counter } from './displayJoinery'
import { cornerRoom, glass, pendant, settle } from './petersfieldBars'
import type { BuildingDetail } from './types'

// Stonegate's letting photographs show the two low entrances, three stacks,
// blue boarded bays, red lounge seating and the dartboard beside the high tables.
// https://www.stonegatepubpartners.co.uk/find-a-pub/carlton-arms_022074
// https://camra.org.uk/pubs/carlton-arms-cambridge-131341
// The regional survey combines the low wings and the taller central range.
// Estimate their break points against both mapped splays. The back is less certain.
const stock = 'stock:#ffdeb6:#a6927e:0.43'
const tiles = 'pantile:#be9b84'
const blue = '#154765'
const navy = '#142d3e'
const ivory = '#efece4'
const iron = 'metal:#272e31'
const oak = '#835233'
const eaves = 6.17,
  wing = 3.29,
  ridge = 8.1

function nameBoard(k: Kit) {
  k.box(7.55, 4.81, 0.064, 2.96, 1.81, 0.13, navy)
  k.box(7.55, 4.81, 0.134, 2.83, 1.69, 0.025, '#9ba6a3')
  k.box(7.55, 4.81, 0.152, 2.79, 1.65, 0.018, '#243849')
  for (const [text, y, size] of [
    ['THE', 5.39, 0.27],
    ['CARLTON', 4.94, 0.54],
    ['ARMS', 4.36, 0.55],
  ] as const)
    k.sign(7.55, y, 0.169, 2.58, size, text, 'transparent', ivory, 0, {
      border: false,
      height: 0.9,
      weight: 500,
      tracking: 0.06,
      raised: true,
    })
}

function lantern(k: Kit, x: number) {
  k.box(x, 2.58, 0.044, 0.1, 0.26, 0.08, iron)
  k.box(x, 2.68, 0.127, 0.046, 0.05, 0.191, iron)
  k.cyl(x, 2.598, 0.208, 0.046, 0.134, 0.11, iron, 8)
  k.cyl(x, 2.437, 0.208, 0.079, 0.061, 0.206, 'light:#ffdc96', 6)
  k.cyl(x, 2.318, 0.208, 0.082, 0.032, 0.039, iron, 6)
}

function entrance(k: Kit, x: number, bar: boolean) {
  k.at(x, 0, 0, 0, () => {
    for (const s of [-1, 1]) {
      k.box(0.565 * s, 1.54, 0.06, 0.132, 2.26, 0.174, ivory)
      for (const y of [1.27, 2.19]) k.box(s * 0.222, y, 0.047, 0.39, 0.68, 0.035, navy)
      for (const y of [1.27, 2.19]) k.box(s * 0.222, y, 0.071, 0.35, 0.636, 0.023, blue)
    }
    k.box(0, 1.54, 0.016, 1.01, 2.22, 0.04, blue)
    k.box(0, 2.755, 0.093, 1.34, 0.2, 0.226, ivory)
    k.sign(0, 2.755, 0.214, 1.1, 0.165, bar ? 'PUBLIC BAR' : 'RESTAURANT', navy, ivory, 0, {
      border: false,
      weight: 500,
    })
    k.box(0, 0.84, 0.074, 0.37, 0.091, 0.042, 'metal:#cbac68')
    k.box(0.434, 1.401, 0.098, 0.134, 0.033, 0.053, 'metal:#c8a875')
    lantern(k, bar ? 0.9 : -0.9)
  })
}

// The back of the red lounge banquette sits below the bay sill.
function lounge(k: Kit, x: number, left: number) {
  k.at(x, 0, 1.189, Math.PI, () => {
    k.box(0, 0.26, 0.246, 2.68, 0.52, 0.489, '#74322b')
    for (let i = -2; i <= 2; i++) {
      const u = i * 0.531
      k.box(u, 0.51, 0.278, 0.526, 0.094, 0.471, '#ac352f')
      k.box(u, 0.725, 0.033, 0.528, 0.413, 0.123, '#a93636', -0.11)
      k.box(u, 0.737, 0.101, 0.029, 0.029, 0.024, oak)
    }
  })
  // Dark hearth and screen on the return, as seen from the lounge.
  k.at(left + 0.111, 0, -2.17, Math.PI / 2, () => {
    k.box(0, 0.565, 0.172, 1.48, 1.129, 0.341, 'stock:#956f5c')
    k.box(0, 0.466, 0.37, 0.973, 0.868, 0.081, '#302929')
    k.box(0, 1.115, 0.178, 1.87, 0.093, 0.571, oak)
    k.box(0, 1.776, 0, 1.43, 0.818, 0.109, '#161920')
    k.box(0, 1.776, 0.063, 1.36, 0.747, 0.027, 'glass:#202431')
  })
  // The serving hatch sits beyond the carpeted seating.
  k.at(x, 0, -5.678, 0, () => {
    k.box(0, 1.674, 0, 3.821, 1.448, 0.136, '#3a3c38')
    k.box(-0.436, 1.657, 0.076, 2.441, 1.025, 0.058, '#8d8373')
    for (const y of [1.21, 1.76]) k.box(-0.436, y, 0.198, 2.481, 0.044, 0.344, 'metal:#a3a5a2')
    for (let j = 0; j < 5; j++) k.box(-1.386 + 0.455 * j, 1.308, 0.192, 0.401, 0.148, 0.268, 'metal:#9d9586')
    k.box(1.273, 1.732, 0.103, 0.936, 0.867, 0.112, oak)
    k.box(1.273, 1.732, 0.174, 0.857, 0.773, 0.035, '#1e3432')
    for (let j = 0; j < 5; j++)
      flat(k, 0.961, 1.491 + 0.066 * (j % 2), 1.961 - 0.123 * j, 1.986 - 0.123 * j, 0.207, ivory)
  })
}

// Visible parts of the lounge and bar only. Both doors and the private
// upstairs rooms keep the building's closed footprint.
function publicRoom(k: Kit, bay: Vec2[], bar: boolean) {
  const x = (bay[1][0] + bay[2][0]) / 2
  k.at(0, 0.36, 0, 0, () => {
    cornerRoom(
      k,
      [...bay, [bay[3][0], -5.8], [bay[0][0], -5.8]],
      3,
      2.58,
      bar ? '#a7a492' : '#958573',
      bar ? '#76543b' : '#23564f'
    )
    if (!bar) {
      lounge(k, x, bay[0][0])
      k.at(x, 0, -5.29, 0, () => settle(k, 3.72, '#94312c'))
      for (const u of [-1.07, 1.07]) {
        k.at(x + u, 0, -0.21, 0, () => bistro(k, oak, '#473428'))
        k.at(x + u, 0, -3.66, 0, () => bistro(k, ivory, '#762f32'))
      }
      k.cyl(x, 2.323, -0.67, 0.013, 0.013, 0.514, iron, 5)
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3,
          u = x + 0.41 * Math.sin(a),
          z = -0.67 + 0.41 * Math.cos(a)
        const next = ((i + 1) * Math.PI) / 3
        k.rod(u, 2.08, z, x + 0.41 * Math.sin(next), 2.08, -0.67 + 0.41 * Math.cos(next), 0.017, iron, 5)
        k.rod(x, 2.21, -0.67, u, 2.08, z, 0.016, iron, 4)
        k.cyl(u, 2.015, z, 0.036, 0.05, 0.128, 'light:#fff3bb', 6)
      }
      return
    }
    k.at(bay[3][0] - 0.123, 1.693, -2.916, -Math.PI / 2, () => {
      k.box(0, 0, 0, 1.169, 0.836, 0.087, oak)
      k.box(0, 0, 0.062, 1.073, 0.749, 0.054, '#343934')
      for (let j = 0; j < 4; j++)
        flat(k, -0.424, 0.39 - 0.089 * (j % 3), 0.227 - j * 0.136, 0.25 - j * 0.136, 0.098, '#dddacc')
    })
    // Tall drinking ledge inside the public bar window.
    k.box(x, 1.066, 0.78, 2.74, 0.061, 0.48, oak)
    for (const u of [-1.13, 0, 1.13]) {
      k.box(x + u, 0.528, 0.83, 0.069, 1.054, 0.069, oak)
      k.box(x + u, 0.755, 0.19, 0.414, 0.084, 0.397, '#48372f')
      for (const s of [-1, 1])
        for (const d of [-1, 1]) k.box(x + u + 0.16 * s, 0.37, 0.19 + 0.157 * d, 0.041, 0.75, 0.041, oak)
      k.box(x + u, 0.955, 0.022, 0.397, 0.37, 0.053, oak)
    }
    k.at(bay[0][0] + 0.09, 1.74, -1.76, Math.PI / 2, () => {
      k.cyl(0, 0, 0, 0.409, 0.409, 0.07, '#bd3b32', 24, Math.PI / 2)
      k.cyl(0, 0, 0.047, 0.244, 0.244, 0.036, '#242422', 20, Math.PI / 2)
      for (let j = 0; j < 20; j += 2) {
        const point = (t: number): [number, number, number] => [
          0.209 * Math.sin((t * Math.PI) / 10),
          0.209 * Math.cos((t * Math.PI) / 10),
          0.067,
        ]
        k.tri([0, 0, 0.067], point(j + 1), point(j), '#d7bd8c')
      }
      for (const u of [-0.754, 0.754]) {
        k.box(u, 0, 0.011, 0.45, 0.696, 0.052, '#606555')
        k.box(u, 0, 0.047, 0.407, 0.651, 0.036, '#303231')
        for (const h of [0.221, 0.03, -0.159]) flat(k, u - 0.154, u + 0.157, h, h + 0.011, 0.068, '#dad9c8')
        flat(k, u - 0.005, u + 0.005, -0.299, 0.205, 0.068, '#dad9c8')
      }
      k.cyl(0, 0, 0.073, 0.017, 0.017, 0.012, '#b83129', 7, Math.PI / 2)
    })
    k.at(x, 0, -5.47, 0, () => backBar(k, 2.83))
    k.at(x, 0.12, -4.08, 0, () => counter(k, 3.16, '#606958', oak))
    pendant(k, x, -0.54, 2.58, iron)
    pendant(k, x, -3.22, 2.58, iron)
  })
}

function windowBay(k: Kit, bay: Vec2[], bar: boolean, base: number) {
  publicRoom(k, bay, bar)
  for (let i = 0; i < 3; i++)
    on(k, bay[i], bay[i + 1], (w) => {
      const mid = w / 2
      k.box(mid, (base + 0.36) / 2, -0.053, w + 0.042, 0.36 - base, 0.11, stock)
      k.box(mid, 0.845, -0.056, w + 0.041, 0.97, 0.121, blue)
      const n = Math.round(w / 0.101)
      for (let j = 1; j < n; j++) flat(k, (j * w) / n - 0.005, (j * w) / n + 0.005, 0.388, 1.32, 0.009, navy)
      k.box(mid, 1.333, 0.015, w + 0.066, 0.072, 0.171, ivory)
      flat(k, 0, w, 1.348, 2.695, -0.047, glass)
      for (const x of [0, w]) k.box(x, 1.607, 0, 0.09, 2.56, 0.122, blue)
      for (const x of [0.075, w - 0.075]) k.box(x, 2, -0.003, 0.058, 1.343, 0.069, ivory)
      if (i === 1) {
        for (const s of [-1, 1]) {
          const x = mid + s * (mid - 0.604)
          k.box(x, 2, -0.002, 0.059, 1.338, 0.084, ivory)
          k.box(x + s * 0.248, 2.415, -0.005, 0.515, 0.052, 0.084, ivory)
          for (let j = 0; j < 4; j++)
            k.box(
              mid + s * (mid - 0.14 - j * 0.055),
              2.023,
              -0.164,
              0.064,
              1.399,
              0.109,
              j % 2 ? '#b3a088' : '#d7c8b7'
            )
        }
      }
      k.box(mid, 2.683, -0.001, w, 0.068, 0.087, ivory)
      k.box(mid, 2.834, -0.036, w + 0.03, 0.246, 0.116, navy)
      k.box(mid, 2.993, 0.083, w + 0.156, 0.115, 0.271, blue)
      k.box(mid, 3.066, 0.091, w + 0.179, 0.043, 0.29, 'metal:#857c73')
    })
  deck(k, bay, 3.027, 'metal:#716e69')
}

function upper(k: Kit, w: number) {
  const lights: Opening[] = [10.58, 13.54, 16.49, 19.41].map((x, i) => ({
    ring: rect(x, 3.92, 1.68, 1.535),
    lining: navy,
    frame: ivory,
    rim: 0.075,
    bar: 0.049,
    cols: [0.646],
    deep: 0.081,
    glass: i === 1 ? 'glass:#b9c1c0' : 'glass:#839397',
    sill: navy,
  }))
  wall(k, [4.72, w - 4.72, wing, eaves], stock, lights)
  for (const [i, o] of lights.entries()) {
    const [[l], [r]] = o.ring
    for (const u of [l, r]) k.box(u, 4.685, 0.019, 0.051, 1.641, 0.067, navy)
    k.box((l + r) / 2, 5.478, 0.019, r - l, 0.067, 0.067, navy)
    flat(k, r - 0.59, r - 0.05, 4.415, 4.47, -0.052, ivory)
    if (i === 1) flat(k, l + 0.078, l + 1.039, 4.165, 5.38, -0.064, '#dedcd5')
    else
      for (let j = 0; j < 7; j++) {
        const u = l + 0.083 + j * 0.135
        flat(k, u, u + 0.135, 4.04, 5.143 + 0.041 * ((j + i) % 3), -0.065, j % 2 ? '#dbd8cb' : '#c5c8c1')
      }
  }
  nameBoard(k)
}

function roofs(k: Kit, w: number) {
  for (const [l, r, high, top] of [
    [0, 4.72, wing, 5.24],
    [4.72, w - 4.72, eaves, ridge],
    [w - 4.72, w, wing, 5.24],
  ]) {
    k.at((l + r) / 2, 0, -3.73, 0, () =>
      pitched(k, {
        w: (r - l) / 2,
        d: 3.73,
        eaves: high,
        ridge: top,
        finish: tiles,
        wall: stock,
        over: 0.265,
        verge: 0.138,
        trim: navy,
      })
    )
  }
  for (const x of [12.15, 15.22, w - 4.98]) {
    const rear = x > 20,
      top = rear ? 8.45 : 9.01,
      z = rear ? -3.77 : -2.46
    k.box(x, (6.83 + top) / 2, z, 0.661, top - 6.83, 0.762, 'stock:#b79776')
    k.box(x, top, z, 0.788, 0.076, 0.864, 'stone:#7b6d5d')
  }
}

function front(k: Kit, p: Vec2[], base: number) {
  const w = p[9][0]
  for (const [a, b] of [
    [0, 1],
    [4, 5],
    [8, 9],
  ])
    flat(k, p[a][0], p[b][0], base, wing, 0, stock)
  for (const i of [1, 5]) {
    flat(k, p[i][0], p[i + 3][0], 2.943, wing, 0, stock)
    windowBay(k, p.slice(i, i + 4), i === 5, base)
  }
  upper(k, w)
  entrance(k, 3.53, false)
  entrance(k, w - 3.53, true)
  // The central direction board seen between the two bars.
  k.box(w / 2, 1.46, 0.041, 3.36, 3.125, 0.087, blue)
  k.box(w / 2 + 0.243, 1.43, 0.102, 1.91, 1.926, 0.115, navy)
  k.sign(w / 2 + 0.243, 2.18, 0.172, 1.828, 0.312, 'RESTAURANT  ·  BAR', navy, ivory, 0, {
    font: 'Arial,sans-serif',
    border: false,
  })
  k.box(w / 2 - 1.253, 2.16, 0.144, 0.469, 0.669, 0.136, iron)
  for (let j = 0; j < 4; j++) k.box(w / 2 - 1.253, 1.941 + j * 0.144, 0.22, 0.435, 0.129, 0.02, ivory)
  for (const x of [4.8, w - 4.8]) {
    const high = eaves - 0.42
    k.cyl(x, (high + base) / 2, 0.08, 0.051, 0.051, high - base, iron, 7)
    k.rod(x, high, 0.08, x, high + 0.213, 0.316, 0.051, iron, 7)
  }
  for (const x of [5.22, 11.18, 15.82, 21.57]) lantern(k, x)
  k.box(w - 1.27, 1.847, 0.057, 0.991, 1.249, 0.103, navy)
  k.sign(w - 1.27, 2.121, 0.124, 0.902, 0.143, 'CARLTON ARMS', navy, ivory, 0, { border: false })
  k.sign(w - 1.27, 1.671, 0.124, 0.86, 0.183, 'POOL  ·  DARTS', navy, ivory, 0, { border: false })
}

const model: BuildingDetail = {
  id: 'w126246128',
  name: 'The Carlton Arms',
  view: [118.03, -2013.39, 99.3, -2012.36, 3.59],
  wall: stock,
  roof: tiles,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points }) {
    if (points.length !== 18) return false
    const a = points[0],
      b = points[9],
      w = length(a, b),
      dx = (b[0] - a[0]) / w,
      dz = (b[1] - a[1]) / w
    // Work from the mapped canted bays, including their different splay angles.
    const p = points.map(
      ([x, z], i): Vec2 => [
        (x - a[0]) * dx + (z - a[1]) * dz,
        i < 10 && ![2, 3, 6, 7].includes(i) ? 0 : (z - a[1]) * dx - (x - a[0]) * dz,
      ]
    )
    const base = k.scope === 'building' ? -0.12 : -0.49
    onSite(k, a, b, () => {
      front(k, p, base)
      sides(k, [4.72, w - 4.72], [-7.46, 0], (width, side) => {
        if (side === 'front') return
        wall(
          k,
          [-width / 2, width / 2, wing, eaves],
          stock,
          side === 'back'
            ? [-6, -3, 0, 3, 6].map((x) => ({ ring: rect(x, 4.06, 1.41, 1.28), cols: [0.58], sill: navy }))
            : []
        )
      })
      for (let i = 9; i < p.length; i++)
        on(k, p[i], p[(i + 1) % p.length], (span) => {
          const openings: Opening[] = []
          if (i === 9 || i === 17)
            for (const u of [1.43, 3.96])
              openings.push({
                ring: rect(i === 9 ? u : span - u, 2.064, 1.78, 0.824),
                cols: [0.5],
                glass: 'glass:#848283',
                bar: 0.08,
              })
          if (i === 10 || i === 16) openings.push({ ring: rect(span / 2, 1.51, 1.47, 1.11), cols: [0.5] })
          wall(k, [0, span, base, wing], stock, openings)
          k.box(span / 2, wing - 0.05, 0.021, span, 0.119, 0.147, navy)
        })
      deck(k, [[0, -7.45], [w, -7.45], ...p.slice(10)], wing, 'matte:#686866')
      roofs(k, w)
    })
    return true
  },
}
export default model
