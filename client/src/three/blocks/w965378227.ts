import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { pierced, type Hole } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { boarded, iron, lintel, pipe, pots, sash, slate, white } from './corfieldCourt'
import { blond, butter, fascia, frame, laneDining, laneFloor, pilaster, restaurant } from './jesusLaneCorner'
import type { BuildingDetail } from './types'

// North side of Jesus Lane from Bridge Street to the former baths.
// https://commons.wikimedia.org/wiki/File:1-4,_Jesus_Lane.jpg (27 August 2016)
// https://www.geograph.org.uk/photo/4899817 and /5163560 (2015–16)
// Changes to both ground floors checked against the two occupiers' photos.
const stock = 'stock:#bcb093',
  head = 'stock:#d0bea0',
  paint = 'paintedStock:#f3ede5'
const gaultWidth = 17.819,
  gate = 19.554,
  eaves = 9.606,
  ridge = 12.017
const sides = [-1, 1]

function courtGate(k: Kit, x: number, w: number) {
  // The 2026 view shows timber across the lower part of the private
  // passage w1564004574. The service way is solid in the walk.
  k.box(x, 2.682, -0.988, w, 6.131, 0.088, '#434442')
  k.box(x, 1.796, -0.245, w, 4.039, 0.139, '#a67a51')
  for (let i = 0; i < 18; i++) {
    const c = x + ((i - 8.5) * w) / 18
    panel(k, c, 1.806, -0.167, w / 18 - 0.011, 4.001, i % 3 === 2 ? '#c29a70' : '#b48a5f')
  }
  for (const s of sides) {
    k.box(x + s * w * 0.251, 3.816, -0.159, w / 2 - 0.021, 0.087, 0.103, '#885f41')
    k.box(x + s * 0.045, 1.763, -0.145, 0.061, 4.135, 0.086, '#8b694e')
    k.box(x + s * (w / 2 - 0.069), 2.721, -0.561, 0.154, 5.751, 0.914, 'metal:#80807c')
    for (const y of [0.438, 3.412]) k.box(x + s * (w / 2 - 0.233), y, -0.079, 0.383, 0.064, 0.046, iron)
  }
  k.box(x, 1.276, -0.063, 0.327, 0.102, 0.057, iron)
  k.box(x, 5.547, -0.517, w, 0.102, 0.949, iron)
}

function cycle(k: Kit, color: string, town = false) {
  for (const x of [-0.534, 0.534]) {
    const tyre = (i: number, r: number): Point => [
      x + r * Math.cos((i * Math.PI) / 10),
      0.344 + r * Math.sin((i * Math.PI) / 10),
      0,
    ]
    for (let i = 0; i < 20; i++) {
      k.tri(tyre(i, 0.344), tyre(i + 1, 0.344), tyre(i, 0.303), '#24232a')
      k.tri(tyre(i, 0.303), tyre(i + 1, 0.344), tyre(i + 1, 0.303), '#24232a')
    }
    for (const a of [0, Math.PI / 4, Math.PI / 2, -Math.PI / 4])
      k.box(x, 0.344, -0.006, 0.627, 0.009, 0.016, 'metal:#959490', 0, 0, a)
    k.cyl(x, 0.344, 0.017, 0.029, 0.029, 0.077, iron, 6, Math.PI / 2)
  }
  const seat: Point = [-0.183, 0.823, 0.01],
    crank: Point = [-0.067, 0.302, 0.01],
    fork: Point = [0.398, 0.839, 0.01],
    hub: Point = [-0.534, 0.344, 0.01]
  for (const [a, b] of [
    [hub, seat],
    [hub, crank],
    [crank, seat],
    [crank, fork],
    [seat, fork],
  ]) {
    strip(k, a, b, 0.035, 0.047, color)
  }
  strip(k, [0.534, 0.344, 0.016], [0.374, 0.939, 0.016], 0.041, 0.055, color)
  k.box(0.419, 0.929, 0, 0.149, 0.024, 0.021, iron)
  k.box(0.489, 0.931, 0, 0.029, 0.034, 0.361, iron)
  if (town) {
    k.box(-0.529, 0.736, 0, 0.397, 0.026, 0.125, iron)
    strip(k, hub, [-0.685, 0.736, 0], 0.017, 0.019, iron)
    strip(k, [-0.336, 0.736, 0], [-0.157, 0.735, 0], 0.016, 0.019, iron)
  } else {
    for (const z of [-0.177, 0.177]) {
      strip(k, [0.489, 0.931, z], [0.543, 0.867, z], 0.028, 0.026, iron)
      strip(k, [0.543, 0.867, z], [0.446, 0.8, z], 0.028, 0.026, iron)
    }
  }
  for (const s of sides)
    strip(k, [-0.534, 0.344 + s * 0.021, 0.045], [-0.067, 0.302 + s * 0.069, 0.045], 0.008, 0.012, iron)
  k.box(-0.2, 0.888, 0, 0.025, 0.124, 0.025, iron)
  k.box(-0.183, 0.961, 0, 0.248, 0.043, 0.097, frame)
  k.cyl(-0.067, 0.302, 0.026, 0.074, 0.074, 0.056, iron, 8, Math.PI / 2)
}

const alloy = 'metal:#b8b8b7'
const ply = '#c09a6a'
const ivory = '#eee9db'
const pane = 'plateGlass:#a5b3b8'
const ink = '#182320'
const green = '#277835'
const sans = { border: false, font: 'Arial, sans-serif', height: 1.04 }
const doorWidth = 2.189
const display = doorWidth + 0.089

function fasciaAndDoors(k: Kit, w: number) {
  k.box(w / 2, 2.918, 0.022, w, 0.952, 0.175, '#eceae6')
  k.box(w / 2, 3.424, 0.026, w + 0.033, 0.055, 0.212, '#aaa59c')
  const cog = w / 2 + 0.69
  k.sign(cog - 1.458, 2.907, 0.123, 2.66, 0.74, 'PRIM', 'transparent', green, 0, {
    ...sans,
    weight: 800,
    tracking: 0.078,
  })
  // The O encloses a red chainring with a white centre.
  k.cyl(cog, 2.907, 0.118, 0.274, 0.274, 0.03, green, 32, Math.PI / 2)
  k.cyl(cog, 2.907, 0.138, 0.183, 0.183, 0.014, ivory, 24, Math.PI / 2)
  const red = '#b8261a'
  k.cyl(cog, 2.907, 0.15, 0.137, 0.137, 0.016, red, 24, Math.PI / 2)
  for (let i = 0; i < 6; i++) k.box(cog, 2.907, 0.151, 0.35, 0.044, 0.01, red, 0, 0, (i * Math.PI) / 6)
  k.cyl(cog, 2.907, 0.162, 0.089, 0.089, 0.016, ivory, 20, Math.PI / 2)
  k.sign(cog + 1.243, 2.83, 0.123, 1.913, 0.51, 'Cycles', 'transparent', '#202321', 0, sans)

  // The middle rails and flush pulls are solid. The lights on either side
  // of them share a single transparent sheet per leaf.
  const mid = doorWidth / 2
  k.box(mid, -0.098, -0.103, doorWidth, 0.31, 0.287, '#a7a298')
  k.box(doorWidth + 0.044, 1.1, -0.102, 0.094, 2.691, 0.217, alloy)
  k.box(mid, 2.283, -0.16, doorWidth, 0.325, 0.079, ivory)
  k.sign(mid, 2.297, -0.112, 2.009, 0.256, 'CYCLESCHEME', 'transparent', '#922922', 0, { ...sans, weight: 400 })
  for (const x of [0.043, doorWidth - 0.043]) k.box(x, 1.25, -0.127, 0.089, 2.4, 0.18, alloy)
  for (const s of sides) {
    const x = mid + s * 0.505
    panel(k, x, 1.093, -0.147, 0.945, 1.936, pane)
    for (const edge of sides) k.box(x + edge * 0.46, 1.095, -0.147, 0.087, 2.07, 0.095, alloy)
    for (const y of [0.126, 2.079]) k.box(x, y, -0.147, 0.932, 0.124, 0.093, alloy)
    k.box(x, 1.006, -0.147, 0.927, 0.179, 0.096, alloy)
    k.box(mid + s * 0.103, 1.006, -0.139, 0.113, 0.238, 0.159, alloy)
  }
}

function cyclingMannequin(k: Kit) {
  // Bib shorts, cap and dark glasses on a shop dummy in the narrow return.
  const resin = '#dfc8a6'
  k.cyl(0, 1.226, 0, 0.198, 0.144, 0.422, resin, 8)
  k.cyl(0, 1.003, 0, 0.155, 0.18, 0.244, ink, 8)
  k.cyl(0, 1.489, 0, 0.063, 0.067, 0.13, resin, 7)
  k.ball(0, 1.622, 0, 0.108, 0.142, 0.104, resin)
  k.ball(0, 1.725, 0, 0.119, 0.073, 0.121, '#5d6663')
  k.box(0, 1.69, 0.112, 0.197, 0.019, 0.146, ink)
  k.box(0, 1.64, 0.084, 0.188, 0.047, 0.046, ink)
  for (const s of sides) {
    k.rod(s * 0.106, 0.552, 0, s * 0.12, 0.066, 0, 0.051, resin, 7)
    k.rod(s * 0.09, 0.965, 0, s * 0.106, 0.528, 0, 0.082, ink, 7)
    k.ball(s * 0.12, 0.054, 0.044, 0.065, 0.053, 0.136, resin)
    k.rod(s * 0.194, 1.403, 0, s * 0.258, 1.101, -0.017, 0.052, resin, 7)
    k.rod(s * 0.258, 1.107, -0.017, s * 0.201, 0.793, 0.055, 0.041, resin, 7)
    k.box(s * 0.106, 1.277, 0.123, 0.058, 0.39, 0.105, ivory, 0, 0, -s * 0.13)
  }
}

function showcase(k: Kit, w: number) {
  const right = w - 1.151,
    span = right - display,
    centre = display + span / 2
  k.box((display + w) / 2, -0.035, -0.097, w - display, 0.434, 0.238, ivory)
  panel(k, (display + w) / 2, 1.319, -0.023, w - display, 2.262, pane)
  for (const x of [display, centre, right, w - 0.052]) {
    k.box(x, 1.317, 0.004, 0.082, 2.284, 0.098, alloy)
  }
  k.box((display + w) / 2, 0.193, 0.008, w - display, 0.048, 0.116, alloy)
  k.box(centre, 0.288, -0.993, span, 0.232, 1.893, ply)
  k.box(centre, 2.313, -0.887, span, 0.265, 1.664, ply)
  for (const x of [display + 0.092, right - 0.092]) {
    k.box(x, 1.322, -0.987, 0.174, 1.983, 1.862, ply)
    k.box(x, 1.317, -0.061, 0.193, 2.24, 0.041, ink)
  }
  k.box(centre, 2.331, -0.063, span, 0.234, 0.036, ink)
  k.box(centre, 0.311, 0.002, span, 0.2, 0.082, ink)
  for (const [i, text] of ['SALES  ★  SERVICING  ★  BIKE', 'FITTING    @    PRIMO Cycles'].entries())
    k.sign(
      centre + ((i - 0.5) * span) / 2,
      0.31,
      0.052,
      span / 2 - 0.08,
      0.197,
      text,
      'transparent',
      ivory,
      0,
      { ...sans, tracking: 0.09 }
    )
  // The upper red road bike is on a narrow trestle behind the front row.
  const platform = centre - 0.35
  k.box(platform, 0.785, -1.429, 2.206, 0.068, 0.677, '#918c80')
  for (const s of sides) k.box(platform + s * 0.881, 0.581, -1.429, 0.081, 0.354, 0.601, iron)
  k.at(platform, 0.819, -1.429, -0.069, () => cycle(k, '#b32120'))
  for (const [i, tint] of ['#608781', '#c0d0cb', '#962331', '#2d3330', '#4a4741'].entries()) {
    const x = centre + (i - 2) * 1.816
    k.at(x, 0.404, i % 2 ? -1.023 : -0.696, i % 2 ? -0.496 : -0.248, () => cycle(k, tint, i === 4))
    k.box(x, 2.159, -0.898, 0.555, 0.043, 0.077, '!#f3eadb')
  }
  k.box(right + 0.57, 0.208, -0.664, 1.089, 0.055, 1.224, '#858477')
  k.box(right + 0.57, 1.304, -1.282, 1.094, 2.38, 0.065, ivory)
  k.at(right + 0.52, 0.236, -0.901, -0.184, () => cyclingMannequin(k))
}

function accessories(k: Kit) {
  k.box(0, 1.268, 0, 3.063, 2.364, 0.128, ply)
  for (let j = 0; j < 16; j++) k.box(0, 0.244 + j * 0.136, 0.066, 3.029, 0.013, 0.013, '#805832')
  for (let row = 0; row < 4; row++) {
    const y = 0.642 + row * 0.399
    for (let i = 0; i < 10; i++) {
      const x = (i - 4.5) * 0.285
      k.box(x, y, 0.135, 0.192, 0.249, 0.135, i < 6 ? '#2f2c26' : '#1d2d4d')
      k.box(x, y + 0.059, 0.208, 0.147, 0.079, 0.015, i < 6 ? '#ecb937' : ivory)
    }
  }
}

function showroom(k: Kit, w: number) {
  // Keep the stock clear of the passage on the west and the separate
  // house door on the east. Dimensions behind the window are estimates.
  const depth = 8.86
  for (let i = 0; i < 52; i++) {
    const left = (i * w) / 52,
      right = ((i + 1) * w) / 52
    pitch(
      k,
      [
        [left, 0.054, -0.14],
        [right, 0.054, -0.14],
        [right, 0.054, -depth],
        [left, 0.054, -depth],
      ],
      ['weatheredOak:#cdad81', 'weatheredOak:#c4a278', 'weatheredOak:#cba577'][i % 3]
    )
  }
  k.box(w / 2, 2.824, -depth / 2, w, 0.12, depth, ivory)
  k.box(w / 2, 2.608, -0.186, w, 0.35, 0.271, ivory)
  for (const x of [0.056, w - 0.056]) k.box(x, 1.405, -depth / 2, 0.112, 2.808, depth, '#ddd6c6')
  k.box(w / 2, 1.405, -depth, w, 2.808, 0.133, '#e2dccc')
  for (const x of [1.66, 4.923, 8.19, 11.454]) {
    for (const z of [-2.531, -4.552, -6.574]) {
      k.box(x, 2.746, z, 0.651, 0.045, 0.65, '#a9a89a')
      k.box(x, 2.717, z, 0.605, 0.017, 0.602, '!#fff6e5')
    }
  }
  // Two tiers across the back and staggered plinths across the middle.
  for (const x of [0.39, 2.355, 4.32, 6.285]) k.box(x, 0.674, -8.204, 0.059, 1.24, 0.694, iron)
  for (const [level, y] of [0.129, 1.306].entries()) {
    k.box(3.337, y - 0.037, -8.2, 6.022, 0.074, 0.986, ivory)
    for (const [i, tint] of ['#23455e', '#9b3228', '#333739'].entries()) {
      k.at(1.37 + i * 1.977, y, -8.212, 0.326, () => cycle(k, level ? tint : '#575954'))
    }
  }
  for (const [i, tint] of ['#373233', '#93292a', '#273639', '#64898e', '#27364b'].entries()) {
    k.at(2.852 + i * 1.079, 0.054, -3.563 - i * 0.586, -0.956, () => {
      k.box(0, 0.048, 0, 1.924, 0.096, 0.499, ivory)
      k.at(0, 0.096, 0, 0, () => cycle(k, tint, i === 0))
    })
  }
  k.at(0.211, 0, -3.029, Math.PI / 2, () => accessories(k))
  k.at(11.437, 0, -8.721, 0, () => accessories(k))
  // Helmet shelves beside a freestanding plywood sales desk.
  k.box(10.897, 1.174, -5.173, 2.12, 2.24, 0.086, ply)
  for (let i = 0; i < 4; i++) {
    const y = 0.441 + i * 0.465
    k.box(10.897, y, -4.966, 2.12, 0.039, 0.475, ivory)
    for (let j = 0; j < 5; j++) {
      const x = 10.071 + j * 0.41
      k.ball(x, y + 0.113, -4.97, 0.151, 0.101, 0.126, [ink, ivory, '#b97938', '#475763'][(i + j) % 4])
      k.box(x, y + 0.067, -4.956, 0.291, 0.049, 0.239, ink)
    }
  }
  k.box(9.016, 0.505, -6.927, 2.976, 0.902, 0.71, ply)
  k.box(9.016, 0.991, -6.927, 3.084, 0.071, 0.819, ink)
  k.box(8.031, 1.133, -6.943, 0.102, 0.232, 0.118, iron)
  k.box(8.031, 1.359, -6.914, 0.551, 0.351, 0.062, ink, -0.113)
}

function shop(k: Kit, w: number) {
  fasciaAndDoors(k, w)
  showcase(k, w)
  showroom(k, w)
}

function paintedRow(k: Kit, w: number) {
  const start = 21.543,
    finish = w - 1.571
  const gateOpening = { x: gate, w: 3.257, sill: -0.131, h: 5.714 }
  const shopfront = { x: (start + finish) / 2, w: finish - start, sill: -0.234, h: 3.578 }
  const door = { x: w - 0.817, w: 0.972, sill: 0.072, h: 2.489 }
  const openings: Hole[] = []
  for (const x of [19.186, 21.891, 24.636, 27.734, 30.794, 34.064]) {
    openings.push({ x, w: 1.117, sill: 6.869, h: 1.883 })
    if (x > 22) openings.push({ x, w: 1.138, sill: 3.75, h: 2.101 })
  }
  pierced(k, rect(gaultWidth, -0.72, w, eaves), [...openings, gateOpening, door, shopfront], paint, 0.22)
  for (const o of openings) sash(k, o, 3, o.sill > 6 ? 4 : 6)
  courtGate(k, gate, gateOpening.w)
  k.at(start, 0, 0, 0, () => shop(k, finish - start))
  boarded(k, door, 'enamel:#374453', '#203143')
  k.box(door.x, 0.041, -0.023, 1.135, 0.083, 0.387, 'flags:#b4b2ac')
  k.box((gaultWidth + w) / 2, 9.398, 0.039, w - gaultWidth, 0.189, 0.226, white)
  k.box((gaultWidth + w) / 2, 9.557, 0.098, w - gaultWidth, 0.118, 0.263, iron)
  pipe(k, w - 0.127, eaves)
}

function gaultRow(k: Kit) {
  const openings: Hole[] = []
  for (const x of [1.277, 3.316, 5.763, 7.709, 10.114, 12.164, 14.659, 16.646]) {
    openings.push({ x, w: 1.099, sill: 3.853, h: 1.866 }, { x, w: 1.096, sill: 6.991, h: 1.622 })
  }
  const door = { x: 16.624, w: 0.925, sill: 0.076, h: 2.675 }
  const end = { x: 14.634, w: 1.045, sill: 0.693, h: 1.978 }
  const span = 13.392
  pierced(
    k,
    rect(0, -0.57, gaultWidth, eaves),
    [...openings, end, door, { x: 6.831, w: span, sill: -0.173, h: 3.514 }],
    stock
  )
  for (const o of [...openings, end]) {
    sash(k, o, 3, o.sill > 6 ? 4 : 5)
    lintel(k, o, head)
  }
  boarded(k, door, 'enamel:#354559', '#1d293a')
  lintel(k, door, head)
  k.box(door.x, 0.033, 0.046, 1.127, 0.12, 0.333, 'portland:#c0b08b')
  k.box(gaultWidth / 2, 3.56, 0.051, gaultWidth, 0.082, 0.141, head)
  for (const x of [0.091, 8.903, 13.676, gaultWidth - 0.14]) pipe(k, x, eaves)
  k.box(gaultWidth / 2, 9.535, 0.047, gaultWidth, 0.114, 0.194, iron)
  k.at(0, laneFloor, 0, 0, () => laneDining(k))
  k.at(0.135, 0, 0, 0, () => {
    fascia(k, span, 6.357)
    const piers = [0.251, 4.469, 8.819, 11.596, 13.146]
    for (let i = 0; i < 3; i++) {
      k.at(piers[i], 0, -0.071, 0, () =>
        restaurant(k, piers[i + 1] - piers[i], i === 2 ? 1 : 2, i === 2, laneFloor)
      )
    }
    for (const x of piers) pilaster(k, x)
    const x = 12.391
    for (const s of sides) {
      k.box(x + s * 0.592, 1.159, -0.281, 0.271, 3.13, 0.148, butter)
      k.box(x + s * 0.421, 1.214, -0.157, 0.102, 2.397, 0.058, frame)
    }
    k.box(x, 2.511, -0.226, 0.947, 0.374, 0.293, frame)
    k.box(x, 0.111, -0.184, 0.944, 0.664, 0.112, frame)
    panel(k, x, 1.383, -0.157, 0.753, 1.892, 'plateGlass:#adb8bb')
    k.box(x - 0.339, 1.132, -0.076, 0.042, 0.493, 0.078, 'metal:#a6916b')
    for (const y of [0.931, 1.333]) k.box(x - 0.339, y, -0.121, 0.03, 0.032, 0.081, 'metal:#a6916b')
    k.box(x, 0.049, -0.023, 1.22, 0.128, 0.378, 'portland:#baaa90')
    for (const u of [0.19, 13.182]) k.box(u, 3.06, 0.12, 0.139, 0.747, 0.226, butter)
    k.box(0.202, 3.152, 0.428, 0.085, 0.74, 0.716, frame)
  })
}

export default {
  id: 'w965378227',
  name: 'Gault and white brick row at 1–7 Jesus Lane',
  view: [145.72, -428.861, 143.212, -437.914, 4.298],
  wall: stock,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points: p }) {
    along(k, p[3], p[1], (w) => {
      gaultRow(k)
      paintedRow(k, w)
      // The parapets have differing roof pitches. The gault row carries
      // a dark steep attic course with one low casement per house.
      const split = gaultWidth
      const l: Point = [0, eaves, 0],
        m: Point = [split, eaves, 0],
        r: Point = [w, eaves, 0]
      const a: Point = [0, 11.343, -0.69],
        b: Point = [split, 11.343, -0.69]
      const u: Point = [0, ridge, -4.563],
        v: Point = [split, ridge, -4.563],
        t: Point = [w + 0.183, ridge, -4.563]
      pitch(k, [l, m, b, a], 'slate:#757b83')
      pitch(k, [a, b, v, u], slate)
      pitch(k, [m, r, t, v], slate)
      k.tri(
        m,
        b,
        v,
        'stock:#ac9a7c',
        [m, b, v].map(([, y, z]): Vec2 => [split + z, y])
      )
      pitch(k, [u, t, [w + 0.395, eaves, -9.851], [21.691, eaves, -9.658], [0.007, eaves, -8.981]], slate)
      strip(k, u, t, 0.117, 0.183, slate)
      for (const x of [2.281, 6.768, 11.247, 15.485]) {
        k.at(x, 0, -0.151, 0, () => {
          k.box(0, 10.336, -0.603, 1.696, 1.409, 0.91, 'metal:#737678')
          sash(k, { x: 0, w: 1.327, h: 0.924, sill: 9.909 }, 4, 2)
          k.box(0, 10.873, -0.333, 1.577, 0.103, 0.669, 'metal:#7f8184')
        })
      }
      for (const x of [0.393, 4.48, 8.912, 13.411, 17.403]) pots(k, x, -2.831, 10.771, 11.893, stock)
      for (const x of [22.231, 30.986]) pots(k, x, -4.222, 10.432, 12.259, blond, 4)
    })
    // The rear yard widens behind the service opening. Continue the
    // separate low roof across the flank of the baths.
    along(k, p[7], p[4], (w) => {
      const windows: Hole[] = []
      for (const x of [1.341, 4.972, 8.425, 12.376, 15.834, 19.899]) {
        windows.push({ x, sill: 6.972, w: 1.083, h: 1.508 })
        if (x > 4) windows.push({ x, sill: 3.869, w: 1.083, h: 1.724 })
        if (x > 5 && x < 16) windows.push({ x, sill: 0.978, w: 1.02, h: 1.484 })
      }
      const entry = { x: 2.297, sill: -0.128, w: 3.237, h: 5.692 }
      pierced(k, rect(0, -0.72, w, eaves), [...windows, entry], stock, 0.214)
      for (const o of windows) sash(k, o, 2, 4)
      courtGate(k, entry.x, entry.w)
      pipe(k, 6.656, eaves)
      k.box(w / 2, eaves - 0.038, 0.039, w, 0.113, 0.127, iron)
    })
    along(k, p[8], p[7], (w) => {
      const side = [1.101, 3.861, 6.917].map((sill) => ({ x: w / 2, w: 1.192, sill, h: 1.628 }))
      pierced(k, rect(0, -0.68, w, eaves), side, paint)
      for (const o of side) sash(k, o)
      pipe(k, 0.165, eaves)
    })
    along(k, p[4], p[3], (w) =>
      plate(
        k,
        [
          [0, -0.68],
          // Shared dining room with the rounded corner of No. 1 Bridge Street.
          ...(k.scope === 'district'
            ? ([
                [w - 6.44, -0.68],
                [w - 6.44, 2.604],
                [w, 2.604],
              ] as Vec2[])
            : ([[w, -0.68]] as Vec2[])),
          [w, eaves],
          [w - 0.69, 11.343],
          [w - 4.563, ridge],
          [0, eaves],
        ],
        [],
        stock,
        -0.037 // Step the party wall inside No. 1 Bridge Street’s end wall.
      )
    )
    along(k, p[1], p[0], (w) =>
      plate(
        k,
        [
          [0, -0.68],
          [w, -0.68],
          [w, eaves],
          [9.84, eaves],
          [4.56, ridge],
          [0, eaves],
        ],
        [],
        paint
      )
    )
    along(k, p[0], p[8], (w) => plate(k, rect(0, -0.72, w, eaves), [], paint))
    pitch(
      k,
      [p[7], p[8], p[0], [152.466, -459.853] as Vec2].map(([x, z]): Point => [x, eaves, z]),
      'metal:#7d7c77'
    )
    return true
  },
} satisfies BuildingDetail
