import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { clump, foliage, leafyShrub } from '../plants'
import { plane } from '../regional/conduitShell'
import {
  chimney,
  dormer,
  downpipe,
  face,
  flush,
  fronted,
  head,
  hipped,
  leaf,
  pipe,
  wall,
  white,
} from '../regional/trumpingtonRowParts'
import { at, mix, opening, panel } from './botolphMasonry'
import { band, gable, sash } from './cosinGables'
import { lining } from './displayJoinery'
import { shallowDisplay } from './shopDisplays'
import type { BuildingDetail } from './types'

// From the north, the two houses with a central carriageway, then the
// plastered cross wings of the Little Rose. No 36 beyond the southern
// gable belongs to the separate, taller pair opposite the Fitzwilliam.
const base = -0.6,
  eaves = 5.12,
  ridge = 8.14
const inn = 16.32,
  first = 21.85,
  last = 32.18
const plaster = 'plaster:#fffcf7',
  paint = 'paintedStock:#f0ece1',
  stock = 'stock:#d9cfb7'
const tile = 'slate:#967667',
  worn = 'slate:#836c62',
  stacks = 'brick:#b38468'
const sign = '#21293a',
  timber = '#292626',
  joinery = '#dedbce'

function houses(k: Kit, grade: (x: number) => number) {
  const carriage = opening(5.27, 2.92, grade(5.27), 2.95, 0.29)
  const doors = [
    opening(3.02, 0.94, grade(3.02) + 0.06, 2.44),
    opening(7.7, 0.87, grade(7.7) + 0.06, 2.06),
    opening(12.36, 0.85, grade(12.36) + 0.06, 2.04),
  ]
  const lights = [
    opening(1.69, 1.5, 3.08, 4.89),
    opening(5.22, 1.34, 3.53, 4.96),
    opening(10.13, 1.55, 0.64, 2.18),
    opening(10.13, 1.53, 2.99, 4.89),
  ]
  const show = opening(1.45, 1.92, 0.34, 2.41, 0.213)
  wall(k, [0, 13.18], [base, eaves], plaster, [...doors, ...lights, carriage, show])
  const blue = '#284154'
  k.at(show.x, show.sill, -show.depth, 0, () => shallowDisplay(k, show.w, show.head - show.sill, 0))
  band(k, [0.45, 2.47], [base, 0.35], 0.051, blue)
  for (const u of [0.432, 2.48, 3.56]) k.box(u, 1.04, 0.011, 0.123, 3.03, 0.19, blue)
  for (const o of lights)
    sash(k, o, {
      across: o.x === 5.22 ? 3 : 2,
      up: o.x === 5.22 ? 2 : 1,
      sill: joinery,
      frame: joinery,
      blind: o.x === 1.69 ? 0.43 : 0,
    })
  for (const o of doors) leaf(k, o.x, o.sill, -0.11, o.w, o.head - o.sill, '#434540', [0.32, 0.55], true)
  // Low canopy at the corner, plain projecting surround to the passage.
  band(k, [0.35, 3.67], [2.41, 2.86], 0.119, blue)
  k.box(2.01, 2.55, 0.485, 3.24, 0.074, 1.01, '#496578', 0.45)
  k.box(2.01, 2.24, 0.924, 3.24, 0.173, 0.072, '#3d5669')
  const x = carriage.x
  panel(k, x, 1.25, -0.29, 2.92, 3.47, '#464344')
  for (let i = -6; i <= 6; i++) panel(k, x + i * 0.214, 1.39, -0.27, 0.04, 3.1, '#605c58')
  for (const s of [-1, 1]) {
    k.box(x + s * 1.52, 1.45, 0.056, 0.17, 3.93, 0.17, joinery)
    k.box(x + s * 0.067, 1.32, -0.21, 0.082, 3.25, 0.11, '#373633')
  }
  band(k, [x - 1.61, x + 1.61], [2.93, 3.37], 0.13, plaster)
  band(k, [x - 1.66, x + 1.66], [3.32, 3.45], 0.21, joinery)
  // One exposed bay of pale stock brick against the first gable.
  const pair = [opening(14.78, 1.48, 0.53, 2.14), opening(14.78, 1.46, 2.93, 4.91)]
  wall(k, [13.18, inn], [base, eaves], stock, pair)
  for (const o of pair) {
    head(k, o, 0.17, 'stock:#d1bc9d')
    sash(k, o, { across: 2, up: 1, frame: joinery, sill: joinery })
  }
  band(k, [0, inn], [eaves - 0.11, eaves + 0.015], 0.17, pipe)
  for (const u of [0.12, 12.98, inn - 0.09]) downpipe(k, u, [base, eaves - 0.05], false)
}

function guard(k: Kit, x: number, sill: number) {
  for (const s of [-1, 1]) k.box(x + s * 0.72, sill + 0.31, 0.19, 0.03, 0.65, 0.38, pipe)
  for (const y of [sill + 0.06, sill + 0.55]) k.box(x, y, 0.36, 1.49, 0.04, 0.04, pipe)
  for (let i = -4; i <= 4; i++) panel(k, x + i * 0.15, sill + 0.31, 0.378, 0.025, 0.61, pipe)
  k.box(x, sill, 0.12, 1.49, 0.082, 0.51, 'stone:#c8bda9')
}

function fascia(k: Kit, l: number, r: number, title: string) {
  band(k, [l, r], [2.36, 2.87], 0.14, sign)
  band(k, [l - 0.055, r + 0.055], [2.81, 2.89], 0.207, '#313845')
  k.sign((l + r) / 2, 2.61, 0.151, r - l - 0.12, 0.36, title, sign, '#eeebe3', 0, {
    weight: 400,
    font: 'Arial, sans-serif',
    border: false,
    tracking: 0.135,
  })
}

function rose(k: Kit, x: number) {
  k.cyl(x, 3.88, 0.054, 0.347, 0.347, 0.139, joinery, 16, Math.PI / 2)
  k.cyl(x, 3.88, 0.13, 0.301, 0.301, 0.044, plaster, 16, Math.PI / 2)
  k.box(x, 3.807, 0.177, 0.027, 0.25, 0.047, '#415736')
  for (const s of [-1, 1]) k.box(x + s * 0.067, 3.751, 0.188, 0.15, 0.061, 0.063, '#345331', 0, 0, s * 0.43)
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4
    k.ball(x + 0.065 * Math.sin(a), 3.96 + 0.067 * Math.cos(a), 0.194, 0.063, 0.069, 0.048, '#913433')
  }
  k.ball(x, 3.96, 0.227, 0.055, 0.061, 0.042, '#bf4941')
}

// Window tables with leather settles and place settings. Leave a clear
// aisle past the former white door and keep the passage to the south separate.
function table(k: Kit, hide: string) {
  const oak = 'weatheredOak:#995d36',
    brass = 'metal:#b78c43'
  k.box(0, 0.389, 0, 0.118, 0.778, 0.118, timber)
  k.box(0, 0.03, 0, 0.638, 0.06, 0.54, timber)
  k.box(0, 0.774, 0, 1.226, 0.068, 0.736, oak)
  for (const s of [-1, 1]) {
    k.box(s * 0.893, 0.22, 0, 0.612, 0.44, 0.845, timber)
    k.box(s * 0.893, 0.478, 0, 0.628, 0.129, 0.871, hide)
    k.box(s * 1.142, 0.768, 0, 0.139, 0.737, 0.876, hide, 0, 0, -s * 0.094)
    for (const z of [-0.274, 0, 0.274])
      k.box(s * 1.072, 0.839, z, 0.04, 0.55, 0.013, '#5c3227', 0, 0, -s * 0.094)
    k.cyl(s * 0.384, 0.825, 0.061, 0.14, 0.117, 0.034, white, 12)
    k.box(s * 0.384, 0.85, 0.061, 0.079, 0.018, 0.193, sign, 0, 0.242)
    k.cyl(s * 0.331, 0.868, -0.192, 0.009, 0.009, 0.12, brass, 6)
    k.cyl(s * 0.331, 0.965, -0.192, 0.052, 0.031, 0.104, 'glass:#90877c', 8)
  }
  k.cyl(0, 0.901, 0, 0.065, 0.065, 0.186, 'light:#ffc984', 8)
  k.cyl(0, 2.303, 0, 0.011, 0.011, 0.671, brass, 6)
  k.cyl(0, 1.935, 0, 0.112, 0.232, 0.211, sign, 10)
  k.cyl(0, 1.824, 0, 0.212, 0.212, 0.025, 'light:#ffe4aa', 10)
}

function dining(k: Kit, floor: number) {
  k.at((inn + last) / 2, floor, -0.14, 0, () =>
    lining(k, last - inn - 0.201, 2.637, 5.578, '#bea07e', 'weatheredOak:#846048')
  )
  k.at(0, floor, 0, 0, () => {
    k.box(24.245, 0.577, -5.619, 15.42, 1.154, 0.104, sign)
    k.box(24.245, 1.146, -5.563, 15.42, 0.057, 0.143, '#885335')
    for (const [i, x] of [19.94, 23.6, 30.25].entries()) {
      k.at(x, 0, -1.235, 0, () => table(k, i === 1 ? '#40514c' : '#8b493c'))
      k.at(x, 0, -4.233, 0, () => table(k, i === 1 ? '#8b493c' : '#40514c'))
      // Brass compass roses on navy panels echo the star on the projecting sign.
      k.box(x, 1.796, -5.598, 1.124, 0.918, 0.118, timber)
      k.box(x, 1.796, -5.531, 1.038, 0.836, 0.027, sign)
      for (let j = 0; j < 8; j++) {
        const a = (Math.PI * j) / 4,
          r = j % 2 ? 0.226 : 0.342
        k.tri(
          [x + 0.068 * Math.cos(a), 1.796 - 0.068 * Math.sin(a), -5.506],
          [x + r * Math.sin(a), 1.796 + r * Math.cos(a), -5.506],
          [x - 0.068 * Math.cos(a), 1.796 + 0.068 * Math.sin(a), -5.506],
          'metal:#dda551'
        )
      }
    }
    for (const x of [18.18, 21.82, 25.26, 28.422]) {
      k.box(x, 2.492, -2.897, 0.178, 0.29, 5.488, timber)
      k.box(x, 1.272, -5.43, 0.184, 2.544, 0.181, timber)
    }
    k.box(26.847, 0.48, -4.951, 2.412, 0.96, 0.719, '#653629')
    k.box(26.847, 0.993, -4.951, 2.489, 0.066, 0.806, '#bb9559')
    for (let j = 0; j < 2; j++) {
      const y = 1.314 + j * 0.403
      k.box(26.847, y, -5.391, 2.314, 0.044, 0.414, timber)
      for (let i = -5; i <= 5; i++) {
        const x = 26.847 + i * 0.201
        k.cyl(x, y + 0.137, -5.26, 0.055, 0.055, 0.23, '#3d4434', 6)
        k.cyl(x, y + 0.301, -5.26, 0.021, 0.021, 0.102, '#3d4434', 6)
        k.box(x, y + 0.141, -5.208, 0.083, 0.098, 0.012, i % 2 ? '#b79258' : joinery)
      }
    }
  })
}

const clear = 'plateGlass:#a9bfc5'

// Preserve the proportions of the paired panels on the navy entrance.
function restaurantDoor(k: Kit, o: ReturnType<typeof opening>) {
  const h = o.head - o.sill,
    low = 0.24 + ((h - 0.36) * 0.37) / 0.94,
    top = h - 0.12
  k.at(o.x, o.sill, -o.depth + 0.03, 0, () => {
    k.box(0, low / 2, 0, o.w, low, 0.05, sign)
    k.box(0, top + 0.06, 0, o.w, 0.12, 0.05, sign)
    k.box(0, (top + low) / 2, 0, 0.11 * o.w, top - low, 0.05, sign)
    for (const s of [-1, 1]) {
      k.box(s * 0.4475 * o.w, (top + low) / 2, 0, 0.105 * o.w, top - low, 0.05, sign)
      k.box(s * 0.225 * o.w, (top + low) / 2, 0, 0.34 * o.w, top - low, 0.012, clear)
      panel(k, s * 0.225 * o.w, low / 2, 0.027, 0.34 * o.w, low - 0.24, '#17181a')
      k.box(s * 0.225 * o.w, low / 2, 0.03, 0.3 * o.w, low - 0.29, 0.022, sign)
    }
    k.box(o.w * 0.41, 1.02, 0.05, 0.05, 0.06, 0.06, 'metal:#c5a364')
  })
}

function pub(k: Kit, grade: (x: number) => number) {
  const upper = [
    opening(19.54, 1.2, 3.1, 4.74),
    opening(23.48, 1.23, 3.11, 4.94),
    opening(29.86, 1.2, 3.11, 4.94),
  ]
  const displays = [19.94, 23.6, 30.25].map((x) => opening(x, 2.24, 0.47, 2.34, 0.145))
  const door = opening(17.29, 1.09, grade(17.29) + 0.05, 2.37, 0.225)
  const old = opening(26.83, 1.14, grade(26.83) + 0.07, 2.13, 0.17)
  dining(k, door.sill)
  wall(k, [inn, last], [base, eaves], paint, [...upper, ...displays, door, old], joinery)
  for (const o of upper) {
    sash(k, o, { up: 3, sill: white })
    guard(k, o.x, o.sill)
  }
  // Three pairs of dark four-light sashes, recessed into painted brick.
  for (const o of displays) {
    for (const side of [-1, 1]) {
      const half = { ...o, x: o.x + side * 0.56, w: 1.12 }
      sash(k, half, { frame: sign, glass: clear, sill: '', across: 2, up: 1 })
    }
    band(k, [o.x - 1.17, o.x + 1.17], [0.375, 0.49], 0.108, sign, 0.14)
    band(k, [o.x - 1.14, o.x + 1.14], [2.22, 2.39], 0.074, sign, 0.145)
    for (const offset of [-1.12, 0, 1.12]) k.box(o.x + offset, 1.37, 0.008, 0.099, 1.83, 0.127, sign)
  }
  for (const o of [door, old]) {
    const entry = o === door,
      colour = entry ? sign : white
    if (entry) restaurantDoor(k, o)
    else leaf(k, o.x, o.sill, -o.depth + 0.03, o.w, o.head - o.sill, colour, [0.37, 0.57])
    for (const s of [-1, 1]) k.box(o.x + s * (o.w / 2 + 0.069), 1.05, 0.044, 0.145, 2.56, 0.135, colour)
  }
  band(k, [old.x - 0.77, old.x + 0.77], [2.09, 2.31], 0.12, joinery)
  panel(k, old.x, 1.54, -0.061, 0.276, 0.195, sign)
  for (const [l, r] of [
    [inn, door.x - 0.54],
    [door.x + 0.54, old.x - 0.57],
    [old.x + 0.57, last],
  ])
    band(k, [l, r], [base, 0.107], 0.029, sign)
  fascia(k, inn + 0.12, first - 0.29, 'NORTH STAR RESTAURANT')
  fascia(k, first + 0.22, last - 0.28, 'NORTH STAR  ☆  HOME OF STEAK & SEAFOOD')
  rose(k, 26.82)
  const hanger = 24.18
  k.box(hanger, 4.44, 0.68, 0.052, 0.054, 1.39, pipe)
  k.rod(hanger, 3.69, 0.015, hanger, 4.45, 0.54, 0.024, pipe)
  for (const z of [0.59, 1.19]) k.box(hanger, 4.27, z, 0.038, 0.34, 0.042, pipe)
  k.box(hanger, 3.68, 0.9, 0.115, 1.06, 0.99, sign)
  for (const s of [-1, 1])
    k.sign(hanger + s * 0.062, 3.68, 0.9, 0.919, 0.95, 'NORTH STAR', sign, '#e9e4d3', (s * Math.PI) / 2, {
      font: 'Arial, sans-serif',
      border: true,
      weight: 400,
    })
  band(k, [first, last], [5.009, 5.135], 0.169, 'metal:#514b45')
  k.box(last - 0.18, 2.39, 0.093, 0.098, 5.41, 0.111, white)
  for (const x of [16.64, 17.94]) {
    k.box(x, 2.53, 0.184, 0.115, 0.123, 0.203, pipe)
    k.ball(x, 2.59, 0.29, 0.097, 0.106, 0.102, '#efd19a')
  }
}

// The south gable is carried on posts. The 2026 photograph looks through
// a planted barrier into the restaurant yard. It is not a walking route.
function passage(k: Kit, w: number) {
  const l = last + 0.44,
    r = w - 0.28,
    x = (l + r) / 2
  wall(k, [last, w], [2.65, eaves], plaster, [opening(x, 1.17, 3.03, 4.8)])
  sash(k, opening(x, 1.17, 3.03, 4.8), { sill: white })
  for (const [a, b] of [
    [last, l],
    [r, w],
  ]) {
    const u = (a + b) / 2
    k.box(u, 1.08, -0.09, b - a, 3.21, 0.39, white)
    for (const s of [-1, 1]) panel(k, u + s * 0.077, 1.32, 0.109, 0.012, 2.4, '#b9b5ae')
    k.box(u, 2.43, 0.013, b - a + 0.106, 0.29, 0.31, joinery)
    k.box(u, 0.03, 0.031, b - a, 0.215, 0.19, sign)
  }
  band(k, [last - 0.07, w], [2.58, 2.78], 0.196, joinery, 0.35)
  const depth = 5.64
  k.box(x, 2.62, -depth / 2, r - l, 0.22, depth, joinery)
  for (const u of [l, r]) k.box(u, 1.13, -depth / 2, 0.109, 3.02, depth, 'paintedStock:#cbc8bc')
  k.box(x, 0, -depth / 2, r - l, 0.16, depth, 'flags:#b29e88')
  panel(k, x, 1.25, -depth, r - l, 2.7, plaster, 0.63, 0.77)
  for (const s of [-1, 1]) {
    const u = x + s * 0.85
    k.box(u, 0.76, -4.33, 1.07, 0.1, 0.76, '#dad5c8')
    k.box(u, 0.42, -4.33, 0.15, 0.74, 0.15, pipe)
    k.box(u, 1.73, -5.58, 0.89, 1.24, 0.056, 'glass:#42515a')
  }
  k.box(x, 0.389, -0.146, r - l, 0.77, 0.47, '#233444')
  k.box(x, 0.748, -0.146, r - l + 0.03, 0.073, 0.508, sign)
  for (let i = 0; i < 9; i++) {
    const u = l + ((i + 0.5) * (r - l)) / 9
    if (i % 2)
      clump(k, [u, 0.77, -0.11], 0.5 + (i % 3) * 0.054, 0.43, '#8aaa64', {
        seed: i,
        spikes: i === 1 || i === 7,
      })
    else
      leafyShrub(k, [u, 0.76, -0.15], 0.53, 0.41 + 0.083 * (i % 3), foliage(i % 4 ? '#587744' : '#476136'), {
        cards: 20,
        sides: 5,
        seed: i,
        size: 0.22,
      })
  }
  k.box(l - 0.203, 1.46, 0.138, 0.34, 0.476, 0.052, 'metal:#b49563')
  panel(k, l - 0.203, 1.46, 0.173, 0.265, 0.395, '#f4eee4')
}

function roofs(k: Kit, r: Vec2[], rearLeft: Vec2) {
  const width = r[22][0]
  const peak = -3.06
  const left = mix(r[21], rearLeft, peak / rearLeft[1]),
    right = mix(r[22], r[0], peak / r[0][1])
  plane(k, [at(r[21], eaves), at(r[22], eaves), at(right, ridge), at(left, ridge)], tile)
  const join = mix(left, right, 0.91)
  plane(k, [at(left, ridge), at(join, ridge), at(r[1], eaves), at(rearLeft, eaves)], worn)
  plane(k, [at(join, ridge), at(right, ridge), at(r[0], eaves), at(r[1], eaves)], worn)
  k.rod(...at(left, ridge), ...at(right, ridge), 0.103, worn)
  // Two projecting bargeboards and their valleys meet the same ridge.
  for (const [l, u] of [
    [inn, first],
    [last, width],
  ]) {
    const x = (l + u) / 2
    k.at(l, 0, 0, 0, () => gable(k, u - l, [eaves, ridge], plaster, timber, 0.19))
    for (const end of [l, u]) {
      plane(
        k,
        [
          [end, eaves, 0],
          [x, ridge, 0],
          [x, ridge, peak],
        ],
        worn
      )
      const length = Math.hypot(end - x, ridge - eaves)
      k.box(
        (end + x) / 2,
        (eaves + ridge) / 2 - 0.11,
        0.169,
        length + 0.19,
        0.073,
        0.084,
        '#49382e',
        0,
        0,
        Math.atan((ridge - eaves) / (x - end))
      )
    }
  }
  for (const x of [1.93, 5.62, 10.54, 24.03, 29.87]) {
    const wide = x > inn
    dormer(k, x, [eaves, (ridge - eaves) / -peak], {
      w: wide ? 1.64 : 1.4,
      low: 5.96,
      high: 7.12,
      cap: 'hip',
      rise: 0.48,
      cheek: plaster,
      frame: white,
      finish: tile,
      trim: '#ece4d8',
      across: wide ? 6 : 2,
      up: wide ? 3 : 2,
    })
  }
  chimney(k, [0.68, -3.18], [0.7, 1.43], [6.81, 9.68], wornBrick, ['#a77861', '#925c41'])
  chimney(k, [12.82, -3.25], [1.48, 0.82], [7.27, 9.4], stock, ['#98654f', '#ac7056', '#8d624c'])
  chimney(k, [16.54, -3.37], [0.94, 0.72], [7.38, 8.81], wornBrick, ['#ab8466'])
  chimney(k, [28.73, -2.95], [1.53, 1.15], [7.14, 9.3], stacks, ['#ae8058'], 0.99)
}
const wornBrick = 'stock:#ad9b89'

function service(k: Kit, a: Vec2, b: Vec2, h: number, finish: string, n: number, door = false) {
  face(k, a, b, (w) => {
    wall(k, [0, w], [base, h], finish)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) * w) / n
      if (i === 0 && door) {
        panel(k, x, 1.07, 0.016, 1.05, 2.34, '#635b4e')
        panel(k, x, 1.58, 0.036, 0.86, 0.92, 'glass:#4b5557')
      } else flush(k, x, 0.83, 1.13, 1.28)
      if (h > 4.7) flush(k, x, 3.07, 1.09, 1.38, 3)
    }
    if (n) band(k, [0, w], [h - 0.104, h], 0.097, pipe)
  })
}

function yards(k: Kit, r: Vec2[], a: Vec2) {
  // The two wings run at different angles behind the street range.
  // A lower slate return links the northern one to the service court.
  const b: Vec2 = [8.95, a[1]],
    c: Vec2 = [13.91, a[1]],
    d: Vec2 = [19.13, a[1]],
    f: Vec2 = [25.68, a[1]]
  const lower = 'slate:#888687'
  service(k, r[20], a, eaves, stock, 1)
  service(k, r[19], r[20], 3.03, stock, 3, true)
  service(k, r[18], r[19], 3.03, stock, 0)
  service(k, r[17], r[18], 3.03, stock, 3)
  service(k, r[16], r[17], 3.03, stock, 1)
  service(k, r[15], r[16], 3.03, stock, 3, true)
  service(k, r[14], r[15], 3.03, stock, 0)
  service(k, r[13], r[14], 3.03, stock, 3)
  const hall = mix(r[20], r[13], 0.5),
    hallEnd = mix(r[19], r[14], 0.5)
  hipped(
    k,
    [r[20], r[13], r[14], r[19]],
    [mix(hall, hallEnd, 0.08), mix(hall, hallEnd, 0.87)],
    [3.03, 3.93],
    lower
  )
  hipped(
    k,
    [r[18], r[15], r[16], r[17]],
    [
      mix(mix(r[18], r[15], 0.5), mix(r[16], r[17], 0.5), 0.17),
      mix(mix(r[18], r[15], 0.5), mix(r[16], r[17], 0.5), 0.83),
    ],
    [3.03, 4.37],
    lower
  )
  face(k, r[13], r[20], (w) => wall(k, [0, w], [3.03, eaves], stock))
  const shoulder = mix(a, b, 0.51)
  const high = at(mix(shoulder, r[12], 0.14), 7.39),
    end = at(mix(shoulder, r[12], 0.72), 7.39)
  plane(k, [at(a, eaves), at(b, eaves), high], worn)
  plane(k, [at(a, eaves), at(r[20], eaves), end, high], worn)
  plane(k, [at(b, eaves), at(r[11], eaves), end, high], worn)
  for (const i of [11, 12, 13]) {
    const next = i === 13 ? 20 : i + 1
    plane(k, [at(r[i], eaves), at(r[next], eaves), end], worn)
  }
  k.rod(...high, ...end, 0.08, worn)
  service(k, r[11], r[12], eaves, plaster, 1)
  service(k, r[12], r[13], eaves, plaster, 0)
  face(k, b, r[11], (w) => wall(k, [0, w], [3.24, eaves], plaster))
  face(k, c, b, (w) => wall(k, [0, w], [3.8, eaves], stock))
  plane(k, [at(b, 3.8), at(c, 3.8), at(r[10], 3.24), at(r[11], 3.24)], lower)
  service(k, r[10], r[11], 3.24, plaster, 2, true)
  face(k, r[10], c, (w) => wall(k, [0, w], [3.24, eaves], plaster))
  service(k, r[9], r[10], eaves, plaster, 1)
  service(k, r[8], r[9], eaves, plaster, 2)
  hipped(
    k,
    [c, d, r[8], r[9]],
    [mix(mix(c, d, 0.5), mix(r[8], r[9], 0.5), 0.17), mix(mix(c, d, 0.5), mix(r[8], r[9], 0.5), 0.81)],
    [eaves, 6.92],
    tile
  )

  // The narrow, taller return runs up to the wall of the existing shelter.
  const far = mix(r[4], r[3], 0.45)
  service(k, r[7], r[8], eaves, paint, 1)
  service(k, r[6], r[7], eaves, paint, 0)
  service(k, r[5], r[6], eaves, paint, 1)
  service(k, r[4], r[5], eaves, paint, 0)
  service(k, far, r[4], eaves, paint, 2)
  const joint = mix(r[2], far, 0.42)
  const bend: Vec2 = [26.2, -17.51]
  const mid = mix(bend, r[6], 0.5),
    tip = mix(far, r[4], 0.5)
  const near = mix(d, f, 0.5)
  face(k, d, f, (w) => gable(k, w, [eaves, 6.77], paint, tile, 0.09))
  plane(
    k,
    [at(near, 6.77), at(mid, 6.77), at(r[6], eaves), at(r[7], eaves), at(r[8], eaves), at(d, eaves)],
    worn
  )
  plane(k, [at(near, 6.77), at(f, eaves), at(bend, eaves), at(mid, 6.77)], worn)
  plane(k, [at(mid, 6.77), at(bend, eaves), at(far, eaves), at(tip, 6.77)], worn)
  plane(k, [at(mid, 6.77), at(tip, 6.77), at(r[4], eaves), at(r[6], eaves)], worn)
  k.rod(...at(near, 6.77), ...at(mid, 6.77), 0.085, tile)
  k.rod(...at(mid, 6.77), ...at(tip, 6.77), 0.085, tile)
  face(k, far, r[4], (w) => gable(k, w, [eaves, 6.77], paint, tile, 0.09))
  // Low additions behind the dining rooms.
  face(k, r[1], f, (w) => wall(k, [0, w], [3.22, eaves], paint))
  for (const [u, v] of [
    [f, bend],
    [bend, far],
  ])
    face(k, u, v, (w) => wall(k, [0, w], [3.22, eaves], paint))
  service(k, r[1], r[2], 3.22, stock, 1)
  service(k, r[2], r[3], 3.22, stock, 4, true)
  service(k, r[3], far, 3.22, stock, 2)
  plane(k, [at(f, 3.22), at(r[1], 3.22), at(r[2], 3.22), at(joint, 4.05)], lower)
  plane(k, [at(f, 3.22), at(joint, 4.05), at(bend, 3.22)], lower)
  plane(k, [at(bend, 3.22), at(joint, 4.05), at(far, 3.22)], lower)
  plane(k, [at(far, 3.22), at(joint, 4.05), at(r[3], 3.22)], lower)
  plane(k, [at(r[3], 3.22), at(joint, 4.05), at(r[2], 3.22)], lower)
}

export default {
  id: 'w151554010',
  name: '37–40 Trumpington Street',
  aliases: ['North Star Restaurant'],
  view: [120.43, 366.66, 138.8, 361.9, 3.91],
  mass(k, site) {
    fronted(k, site, 21, (r, grade) => {
      const rearLeft = mix(r[21], r[20], r[1][1] / r[20][1])
      houses(k, grade)
      pub(k, grade)
      passage(k, r[22][0])
      face(k, rearLeft, r[21], (w) => {
        const lights = [opening(1.39, 0.9, 3.04, 4.69)]
        wall(k, [0, w], [base, eaves], wornBrick, lights)
        sash(k, lights[0], { across: 2, up: 1 })
        k.tri([0, eaves, 0], [w, eaves, 0], [w * (1 - 3.06 / -rearLeft[1]), ridge, 0], wornBrick)
        // A shallow tiled hood over the side door, visible from the hostel.
        k.box(2.67, 2.63, 0.25, 5.31, 0.115, 0.65, tile, 0.35)
        panel(k, 2.29, 1.07, 0.022, 0.94, 2.21, '#463f38')
      })
      // Close the side beneath No 36 without cutting openings into its wall.
      face(k, r[22], r[0], (w) => {
        wall(k, [0, w], [base, eaves], plaster)
        k.tri([0, eaves, 0], [w, eaves, 0], [w * (3.06 / -r[0][1]), ridge, 0], plaster)
      })
      service(k, r[0], r[1], eaves, paint, 1)
      roofs(k, r, rearLeft)
      yards(k, r, rearLeft)
    })
    return true
  },
} satisfies BuildingDetail
