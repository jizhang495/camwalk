import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { pierced, type Hole } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { boarded, iron, lintel, pipe, pots, sash, slate, white } from './corfieldCourt'
import { blond, butter, fascia, frame, pilaster, restaurant } from './jesusLaneCorner'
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

function cycle(k: Kit, color: string) {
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
  k.box(-0.2, 0.888, 0, 0.025, 0.124, 0.025, iron)
  k.box(-0.183, 0.961, 0, 0.248, 0.043, 0.097, frame)
  k.cyl(-0.067, 0.302, 0.026, 0.074, 0.074, 0.056, iron, 8, Math.PI / 2)
}

function shop(k: Kit, w: number) {
  const alloy = 'metal:#b8b8b7'
  const door = 2.189,
    l = door + 0.089
  k.box(w / 2, 1.249, -1.41, w, 3.661, 0.123, '#463f30')
  k.box(w / 2, 2.918, 0.022, w, 0.952, 0.175, '#eceae6')
  k.box(w / 2, 3.424, 0.026, w + 0.033, 0.055, 0.212, '#aaa59c')
  k.sign(w / 2 - 1.144, 2.907, 0.123, 2.563, 0.689, 'PRIMO', 'transparent', '#2c7934', 0, {
    border: false,
    font: 'Arial, sans-serif',
    weight: 800,
    height: 1.042,
  })
  k.sign(w / 2 + 1.371, 2.849, 0.123, 2.11, 0.504, 'Cycles', 'transparent', '#202321', 0, {
    border: false,
    font: 'Arial, sans-serif',
    weight: 700,
    height: 0.966,
  })
  k.box(door / 2, 1.197, -0.188, door, 2.554, 0.117, alloy)
  for (const s of sides) {
    const x = door / 2 + s * 0.551
    panel(k, x, 1.208, -0.109, 0.946, 1.984, 'glass:#393f49')
    k.box(x, 1.012, -0.067, 0.994, 0.139, 0.09, alloy)
    k.box(door / 2 + s * 0.136, 1.083, -0.042, 0.067, 0.33, 0.093, alloy)
  }
  k.box(door / 2, 0.063, -0.039, door, 0.147, 0.224, '#a7a298')
  k.box((l + w) / 2, 0.023, -0.659, w - l, 0.437, 1.414, '#dfd6bf')
  const span = (w - l) / 2
  panel(k, (l + w) / 2, 1.337, -0.023, w - l, 2.212, 'plateGlass:#a5b3b8')
  for (const x of [l, l + span, w - 0.052]) {
    k.box(x, 1.35, 0.004, 0.082, 2.268, 0.098, alloy)
  }
  k.box((l + w) / 2, 0.359, 0.002, w - l, 0.209, 0.082, iron)
  for (const u of [0.214, 0.426, 0.649, 0.837]) {
    k.at(l + u * (w - l), 0.267, -0.536 - (u > 0.38 && u < 0.7 ? 0.298 : 0), u < 0.5 ? -0.183 : 0.191, () => {
      cycle(k, u < 0.3 ? '#6b9886' : u < 0.5 ? '#b33934' : u < 0.8 ? '#bebeb6' : '#343f48')
    })
    k.box(l + u * (w - l), 2.273, -0.728, 0.622, 0.053, 0.092, '!#f2e7cf')
  }
  for (const x of [0, l, w]) k.box(x, 1.24, -0.761, 0.112, 2.724, 1.323, '#9f8158')
  k.box(w / 2, 2.413, -0.676, w, 0.112, 1.387, '#4c4535')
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
  k.at(0.135, 0, 0, 0, () => {
    fascia(k, span, 6.357)
    const piers = [0.251, 4.469, 8.819, 11.596, 13.146]
    for (let i = 0; i < 3; i++) {
      k.at(piers[i], 0, -0.071, 0, () => restaurant(k, piers[i + 1] - piers[i], i === 2 ? 1 : 2, i === 2))
    }
    for (const x of piers) pilaster(k, x)
    const x = 12.391
    k.box(x, 1.159, -0.281, 1.45, 3.13, 0.148, butter)
    k.box(x, 1.214, -0.157, 0.944, 2.397, 0.05, frame)
    panel(k, x, 1.383, -0.118, 0.753, 1.892, 'glass:#43494a')
    k.box(x - 0.339, 1.132, -0.076, 0.042, 0.493, 0.078, 'metal:#a6916b')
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
          [w, -0.68],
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
