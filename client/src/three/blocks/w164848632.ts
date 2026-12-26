import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { at, mix, opening, panel, sheet, type Opening, type Point } from './botolphMasonry'
import { arch, gable, glazing, ketton, lamp, lead, oak, pale, range, slateRoof, weathered } from './kingsSouth'
import type { BuildingDetail } from './types'

// G. F. Bodley's riverside ranges, extended at the north end. The 2019
// roofworks expose the skew ridges, paired gablets and the two lower stores.
// https://www.collywestonstoneslatemine.co.uk/projects/
// https://www.cambridge2000.com/cambridge2000/html/0008/P8292273.html
// https://www.geograph.org.uk/photo/849323
// https://historicengland.org.uk/listing/the-list/list-entry/1125534
const ashlar = 'portland:#e6d1b1'
const collyweston = 'slate:#dcc9af'
const eaves = 12.1,
  ridge = 16.2
const levels = [1.78, 4.82, 7.91, 10.95]

function lights(
  k: Kit,
  holes: Opening[],
  x: number,
  y: number,
  count: number,
  w = count * 0.59,
  h = 1.62,
  transom = true
) {
  const o = opening(x, w, y - h / 2, y + h / 2, 0.148)
  holes.push(o)
  panel(k, x, y, -o.depth, w, h, glazing, 1, 0.63)
  for (let i = 1; i < count; i++) {
    const u = x + (i / count - 0.5) * w
    if (y < 6) k.box(u, y, -0.045, 0.096, h + 0.012, 0.214, pale)
    else panel(k, u, y, 0.036, 0.101, h + 0.012, pale)
  }
  if (transom) {
    if (y < 3) k.box(x, y + h * 0.178, -0.056, w, 0.083, 0.241, ketton)
    else panel(k, x, y + h * 0.178, 0.067, w, 0.083, pale)
  }
  if (y < 3) k.box(x, o.sill - 0.04, -0.017, w + 0.181, 0.104, 0.305, pale)
  else if (count > 1) {
    const l = x - w / 2,
      r = x + w / 2
    panel(k, x, o.sill - 0.048, 0.056, w + 0.131, 0.096, pale)
    sheet(
      k,
      [l, o.sill - 0.096, 0],
      [r, o.sill - 0.096, 0],
      [r, o.sill - 0.096, 0.056],
      [l, o.sill - 0.096, 0.056],
      '#8a7459'
    )
  }
}

function bay(k: Kit, holes: Opening[], x: number, count: number, start = 0) {
  for (let i = start; i < levels.length; i++)
    lights(k, holes, x, levels[i], count, count * 0.583, i === 3 ? 1.49 : 1.64)
}

function mouldings(k: Kit, w: number, heights: number[] = [3.2, 6.22]) {
  k.box(0, 0.19, 0.016, w, 0.4, 0.09, weathered)
  for (const y of heights) {
    k.box(0, y, 0.073, w + 0.024, 0.126, 0.247, weathered)
    k.box(0, y + 0.092, 0.086, w + 0.052, 0.079, 0.284, pale)
  }
  k.box(0, eaves - 0.098, 0.027, w + 0.054, 0.149, 0.204, weathered)
}

// Carved shields between the gables and on the stacks. Individual
// coats of arms are indistinct in the photographs.
function shield(k: Kit, x: number, y: number, z: number) {
  k.box(x, y, z, 0.534, 0.406, 0.146, weathered)
  k.tri(
    [x - 0.267, y - 0.203, z + 0.074],
    [x, y - 0.449, z + 0.074],
    [x + 0.267, y - 0.203, z + 0.074],
    weathered
  )
  panel(k, x, y, z + 0.085, 0.36, 0.355, pale)
  k.tri([x - 0.18, y - 0.177, z + 0.086], [x, y - 0.343, z + 0.086], [x + 0.18, y - 0.177, z + 0.086], pale)
  panel(k, x, y - 0.048, z + 0.098, 0.049, 0.385, '#a48d73')
}

function hoppers(k: Kit, ...places: number[]) {
  for (const x of places) {
    k.box(x, eaves / 2 - 0.18, 0.162, 0.089, eaves - 0.24, 0.105, lead)
    k.box(x, eaves - 0.33, 0.139, 0.303, 0.314, 0.215, lead)
    k.box(x, eaves - 0.181, 0.136, 0.467, 0.098, 0.273, lead)
  }
}

// The small gables sit directly on the wall. The return roofs die into
// the slate slope, with one narrow slit in the ashlar below each apex.
function gablet(k: Kit, x: number, w = 3.64) {
  const rise = w * 0.528
  gable(k, x, eaves, w, rise, ashlar)
  panel(k, x, eaves + rise * 0.44, 0.015, 0.098, 0.41, '#4b453c')
  const tip: Point = [x, eaves + rise, -0.024]
  const back: Point = [x, eaves + rise, -rise * 1.48]
  for (const s of [-1, 1]) {
    const edge: Point = [x + (s * w) / 2, eaves, -0.022]
    const a = s === 1 ? back : tip,
      b = s === 1 ? tip : back
    const run = Math.hypot(w / 2, rise)
    k.tri(edge, a, b, collyweston, [
      [0, 0],
      [a[2], run],
      [b[2], run],
    ])
  }
}

function stack(k: Kit, x: number, z: number, yaw: number) {
  k.at(x, ridge, z, yaw, () => {
    k.box(0, 0.11, 0, 1.71, 2.36, 1.37, ashlar)
    for (const s of [-1, 1]) k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => shield(k, 0, 0.394, 0.728))
    for (const h of [0.84, 1.17, 3.7]) k.box(0, h, 0, 1.91, 0.146, 1.58, weathered)
    for (const side of [-1, 1])
      for (const u of [-0.57, 0, 0.57])
        k.cyl(u, 2.523, side * 0.329, 0.36, 0.36, 2.56, ketton, 8, 0, Math.PI / 8)
    k.box(0, 3.832, 0, 1.746, 0.115, 1.312, lead)
  })
}

// Canted two-storey oriels over the river and above the centre door
// of the south range. The sloping cheeks carry their own narrow light.
function oriel(k: Kit, x: number, y: number, w: number) {
  const out = 0.58,
    front = w - 0.86
  k.at(x, y, 0, 0, () => {
    k.box(0, 2.91, 0.211, front, 5.82, 0.683, ashlar)
    for (const h of [0.067, 0.381, 2.967, 5.668]) {
      k.box(0, h, 0.291, w - 0.34, 0.16, 0.824, weathered)
      k.box(0, h + 0.096, 0.341, w - 0.283, 0.082, 0.838, pale)
    }
    for (const side of [-1, 1]) {
      k.at(side * (front / 2 + 0.215), 0, out / 2, side * Math.atan2(out, 0.43), () => {
        k.box(0, 2.86, -0.08, 0.745, 5.711, 0.16, ketton)
        for (const h of [1.688, 4.341]) {
          panel(k, 0, h, 0.017, 0.46, 1.94, glazing)
          k.box(0, h + 0.28, 0.053, 0.506, 0.08, 0.102, pale)
        }
      })
    }
    for (const h of [1.688, 4.341]) {
      panel(k, 0, h, out, front - 0.18, 1.94, glazing)
      for (const s of [-1, 1]) k.box((s * front) / 6, h, out + 0.047, 0.093, 1.94, 0.14, pale)
      k.box(0, h + 0.28, out + 0.041, front, 0.092, 0.18, pale)
    }
    k.box(0, 5.883, 0.305, w - 0.14, 0.108, 0.924, lead)
  })
}

function north(k: Kit, site: Feature) {
  const p = site.points
  // Three storeys and a level parapet on the link to Wilkins' Old Lodge.
  const link = 10.24
  range(k, site, p[0], p[4], link, 'stock:#f1ebde', (w, holes, grade) => {
    for (const x of [-4.56, -1.01, 3.34]) {
      lights(k, holes, x, 5.24, x < 0 ? 3 : 2, x < 0 ? 1.97 : 1.42, 1.79, false)
      lights(k, holes, x, 8.21, x < 0 ? 3 : 2, x < 0 ? 1.97 : 1.42, 1.79, false)
    }
    oak(k, -4.726, grade(-4.726), 1.5, 2.915)
    lights(k, holes, -1.01, 1.74, 3)
    lights(k, holes, 3.34, 1.74, 2)
    k.box(0, link, 0, w + 0.02, 0.207, 0.321, pale)
    k.box(0, 3.393, 0.028, w, 0.131, 0.166, weathered)
  })
  range(k, site, p[39], p[42], link, 'stock:#e5d8c0', (w, holes, grade) => {
    oak(k, 4.118, grade(4.118), 1.713, 2.926)
    for (const x of [-3.76, 0]) lights(k, holes, x, 1.74, 2, 1.39)
    for (const x of [-3.76, 0, 3.76]) for (const y of [5.24, 8.21]) lights(k, holes, x, y, 2, 1.39)
    k.box(0, link, 0, w, 0.218, 0.321, weathered)
  })
  range(k, site, p[42], p[0], link, ketton)
  k.tri(at(p[0], link), at(p[4], link), at(p[39], link), lead)
  k.tri(at(p[0], link), at(p[39], link), at(p[42], link), lead)
  range(k, site, p[39], p[4], eaves, ashlar)
  // The north elevation turns onto the main path beside the bridge.
  range(k, site, p[4], p[5], eaves, ashlar, (w, holes) => {
    mouldings(k, w, [3.204, 9.183])
    for (const x of [-2.32, 0, 2.32]) {
      for (const y of [4.86, 7.89]) lights(k, holes, x, y, 2, 1.48, 1.69, false)
      panel(k, x, 1.289, 0.078, 1.42, 2.34, '#56463b')
      arch(k, x, 2.459, 0.078, 1.42, 0.61, '#56463b')
    }
    lights(k, holes, 0, 10.91, 3)
    gablet(k, 0, 3.2)
  })
  range(k, site, p[5], p[6], eaves, ashlar, (w, holes) => {
    mouldings(k, w, [3.343])
    bay(k, holes, -8.862, 2)
    bay(k, holes, -1.004, 2)
    for (const y of [1.62, 4.69, 7.821, 10.956]) lights(k, holes, 3.11, y, 5, 3.02, 1.45, y < 9)
    bay(k, holes, 7.588, 3)
    lights(k, holes, -5.189, 1.808, 3)
    lights(k, holes, -5.189, 10.91, 3)
    oriel(k, -5.189, 3.22, 3.09)
    gablet(k, -5.189, 7.52)
    gablet(k, 3.11, 3.722)
    hoppers(k, 0.761, 9.694)
  })
  range(k, site, p[6], p[7], eaves, ashlar, (w, holes) => {
    mouldings(k, w, [])
    gable(k, 0, eaves, w, ridge - eaves, ashlar)
    for (const x of [-3.381, 3.381])
      for (const y of [1.8, 4.87, 7.7]) lights(k, holes, x, y, 1, 0.546, 1.174, false)
    lights(k, holes, 0, 1.649, 2)
    lights(k, holes, 0, 11.009, 3)
    oriel(k, 0, 3.136, 3.52)
    panel(k, 0, 14.24, 0.02, 0.185, 0.669, '#655849')
  })
  range(k, site, p[7], p[10], eaves, ashlar, (w, holes, grade) => {
    mouldings(k, w, [3.252, 9.243])
    bay(k, holes, -0.965, 2)
    gablet(k, -0.965)
    for (const x of [-4.315, 2.091])
      for (const y of [1.687, 4.792, 7.809, 10.638]) {
        lights(k, holes, x, y, 1, 0.521, y > 10 ? 0.76 : 1.179, false)
      }
    bay(k, holes, 4.026, 3, 1)
    oak(k, 3.945, grade(3.945))
    hoppers(k, -5.381, 3.051)
  })
}

// Staircase positions follow the footpath ends on the two sides of the lawn.
function court(k: Kit, site: Feature) {
  const p = site.points
  range(k, site, p[10], p[16], eaves, ashlar, (w, holes, grade) => {
    mouldings(k, w, [3.194, 6.209, 9.248])
    for (const [x, n] of [
      [-12.87, 3],
      [-5.734, 3],
      [-1.91, 4],
      [5.176, 4],
      [12.579, 3],
    ]) {
      bay(k, holes, x, n)
      gablet(k, x, n === 4 ? 3.848 : 3.42)
    }
    for (const x of [-15.36, 8.94, 15.371]) bay(k, holes, x, 2)
    const gate = -9.236
    bay(k, holes, gate, 2, 1)
    oak(k, gate, grade(gate), 2.57, 3.111)
    for (const s of [-1, 1]) k.box(gate + s * 1.541, 1.933, 0.071, 0.202, 3.917, 0.207, pale)
    k.box(gate, 3.804, 0.103, 3.534, 0.169, 0.37, pale)
    shield(k, gate, 3.504, 0.217)
    shield(k, -3.836, 11.31, 0.061)
    shield(k, 10.209, 11.31, 0.061)
    lamp(k, -7.728, 3.943)
    lamp(k, 0.407, 3.58)
    k.box(-3.817, 5.706, 0.119, 0.689, 1.924, 0.169, ketton)
    k.box(-3.817, 6.604, 0.158, 0.825, 0.17, 0.228, pale)
    shield(k, -3.817, 5.983, 0.213)
    bay(k, holes, 1.496, 2, 1)
    oak(k, 1.496, grade(1.496), 1.27, 2.65)
    lights(k, holes, 0.372, 1.735, 1, 0.537, 1.12, false)
    hoppers(k, -14.53, -10.931, -7.421, -0.305, 3.254, 7.118, 10.788, 14.295)
  })
  // The mapped 2 m return at the elbow carries the crenellated stair tower.
  range(k, site, p[16], p[18], eaves, ashlar, (w, holes, grade) => {
    oak(k, 0, grade(0), 1.066, 2.701)
    for (const y of [4.13, 7.22, 10.28]) lights(k, holes, 0, y, 2, 1.045, 1.2, false)
  })
  range(k, site, p[18], p[19], eaves, ashlar, (_, holes) => {
    for (const y of [2.924, 6.049, 9.111]) lights(k, holes, 0, y, 2, 1.015, 1.2, false)
  })
  k.at(-183.023, eaves, 66.146, yawOf(p[16], p[18]), () => {
    k.box(0, 0.68, 0, 2.046, 1.418, 2.32, ashlar)
    for (const y of [1.258, 1.466]) k.box(0, y, 0, 2.62, 0.144, 2.736, weathered)
    for (const s of [-1, 1]) {
      k.box(0, 1.69, s * 1.116, 2.594, 0.408, 0.494, ketton)
      k.box(s * 1.029, 1.69, 0, 0.501, 0.407, 1.753, ketton)
      for (const t of [-1, 0, 1]) {
        k.box(s * 1.024, 2.054, t * 1.104, 0.52, 0.428, 0.521, ashlar)
        if (!t) k.box(0, 2.054, s * 1.104, 0.516, 0.428, 0.521, ashlar)
      }
    }
  })
  range(k, site, p[19], p[25], eaves, ashlar, (w, holes, grade) => {
    mouldings(k, w, [])
    // Two groups of three staggered stair lights interrupt the strings.
    for (const [x, n] of [
      [-13.716, 2],
      [-9.641, 3],
      [-3.28, 3],
      [3.164, 4],
      [13.612, 2],
    ]) {
      bay(k, holes, x, n)
      gablet(k, x, n === 4 ? 4.158 : 3.76)
    }
    for (const x of [-6.456, 8.151]) {
      for (const y of [3.951, 6.967, 9.982]) lights(k, holes, x, y, 4, 2.55, 1.53, false)
      oak(k, x, grade(x), 1.264, 2.391)
      lights(k, holes, x - 1.184, 1.429, 1, 0.457, 1.188, false)
      shield(k, x, 11.299, 0.048)
      lamp(k, x + 1.031, 3.277)
    }
    for (const [a, b] of [
      [-w / 2, -7.88],
      [-5.025, 6.664],
      [9.635, w / 2],
    ]) {
      for (const y of [3.204, 6.217]) k.box((a + b) / 2, y, 0.047, b - a, 0.145, 0.217, weathered)
    }
    oak(k, -0.334, grade(-0.334), 1.54, 2.934)
    oriel(k, -0.334, 3.164, 2.454)
    k.at(-0.334, 9.153, 0.393, 0, () => {
      k.cyl(0, 0.36, 0, 0, 1.086, 0.794, lead, 6)
      k.cyl(0, 0.782, 0, 0.067, 0.067, 0.468, lead, 6)
      k.ball(0, 1.016, 0, 0.106, 0.151, 0.106, lead)
    })
    hoppers(k, -11.673, -8.017, -4.872, 6.338, 10.165, 14.977)
  })
}

// The river end is a single broad gable with an oriel, despite the
// change of bearing in the bank halfway across it. Its lower wall is
// deeper than the lawn front. The short south extension turns with the Cam.
function river(k: Kit, site: Feature) {
  const p = site.points
  for (const [a, b, s] of [
    [25, 26, 1],
    [26, 27, -1],
  ]) {
    range(k, site, p[a], p[b], eaves, ashlar, (w, holes) => {
      mouldings(k, w, [3.208])
      bay(k, holes, -s * 1.014, 2)
      lights(k, holes, s * 1.367, 1.78, 2)
      lights(k, holes, s * 1.421, 10.998, 2)
      k.tri([-w / 2, eaves, 0], [w / 2, eaves, 0], [(s * w) / 2, ridge, 0], ashlar)
      k.box(
        0,
        (eaves + ridge) / 2,
        0,
        Math.hypot(w, ridge - eaves) + 0.07,
        0.16,
        0.284,
        weathered,
        0,
        0,
        s * Math.atan2(ridge - eaves, w)
      )
    })
  }
  k.at(...at(p[26], 0), yawOf(p[25], p[27]), () => {
    oriel(k, 0, 3.118, 3.19)
    panel(k, 0, 13.732, 0.04, 0.19, 0.789, '#5b4f41')
  })
  range(k, site, p[27], p[28], eaves, ashlar)
  range(k, site, p[28], p[29], eaves, ashlar, (w, holes) => {
    mouldings(k, w, [])
    for (const x of [-2.355, 1.762]) bay(k, holes, x, x < 0 ? 3 : 2)
    hoppers(k, 4.463)
  })
  range(k, site, p[29], p[30], eaves, ashlar, (_, holes) => {
    for (const y of [1.78, 7.91, 10.95]) lights(k, holes, -2.433, y, 3)
    bay(k, holes, 4.021, 2)
    gable(k, -2.265, eaves, 8.37, ridge - eaves, ashlar)
    panel(k, -2.265, 13.677, 0.016, 0.098, 0.463, '#574e3e')
    k.box(-2.434, 4.792, 0.136, 2.354, 2.168, 0.463, ketton)
    panel(k, -2.434, 4.815, 0.38, 2.061, 1.76, glazing)
    for (const s of [-1, 1]) k.box(-2.434 + s * 0.344, 4.815, 0.426, 0.092, 1.77, 0.12, pale)
    k.box(-2.434, 5.103, 0.413, 2.108, 0.071, 0.127, pale)
    k.box(-2.434, 5.933, 0.17, 2.602, 0.125, 0.645, lead)
    hoppers(k, 6.091)
  })
  range(k, site, p[30], p[31], eaves, ashlar, (w, holes) => {
    bay(k, holes, 0, 2)
    gable(k, 0, eaves, w, 2.041, ashlar)
  })
  range(k, site, p[31], p[32], eaves, ashlar, (_, holes) => bay(k, holes, 0, 2))
  range(k, site, p[32], p[33], eaves, ashlar, (_, holes) => bay(k, holes, 0, 1))
}

// Rear of the south range above the stores. Two tall external
// chimney breasts separate the gable pairs on this side.
function garden(k: Kit, site: Feature) {
  const p = site.points
  range(k, site, p[33], p[37], eaves, ashlar, (w, holes, grade) => {
    mouldings(k, w, [9.272])
    oak(k, -10.979, grade(-10.979), 1.891, 2.726)
    for (const x of [-12.945, -6.19, 3.09, 9.76]) {
      gablet(k, x, 3.579)
      bay(k, holes, x, 2)
    }
    for (const x of [-9.309, 6.499]) {
      k.box(x, 8.156, 0.168, 1.548, 10.684, 0.454, ashlar)
      k.box(x, 13.984, -0.077, 1.091, 3.664, 0.859, ketton)
      for (const y of [14.211, 15.728]) k.box(x, y, -0.059, 1.31, 0.166, 1.053, weathered)
    }
    for (const y of levels.slice(0, 3)) lights(k, holes, -1.766, y, 2)
    lights(k, holes, -1.766, 10.668, 1, 0.522, 0.836, false)
    oak(k, 12.147, grade(12.147), 1.04, 2.168)
    bay(k, holes, 14.313, 3)
    gablet(k, 14.32, 4.118)
    hoppers(k, -14.974, -4.153, 0.495, 11.165)
  })
  range(k, site, p[37], p[39], eaves, ashlar, (w, holes, grade) => {
    mouldings(k, w, [3.203, 9.259])
    for (const x of [-15.431, -10.622, -5.792, 1.086, 5.693, 10.316, 14.895]) {
      bay(k, holes, x, x === 1.086 ? 2 : 3)
      if (x !== 1.086 && x !== -15.431) gablet(k, x, 3.397)
    }
    oak(k, -2.23, grade(-2.23))
    for (const y of [4.003, 7.252, 10.403]) lights(k, holes, -2.23, y, 2, 1.292, 1.149, false)
    hoppers(k, -13.081, -8.209, 3.569, 12.672)
  })
}

function roofs(k: Kit, site: Feature) {
  const p = site.points
  const bridge = mix(p[6], p[7], 0.5)
  const northTurn = mix(p[5], p[10], 0.5)
  const southTurn = mix(p[16], p[37], 0.5)
  const valley = mix(southTurn, northTurn, 0.725)
  const hip = mix(southTurn, northTurn, 0.928)
  const back = mix(p[29], p[30], 4.185 / length(p[29], p[30]))
  const end = mix(p[29], p[30], 8.37 / length(p[29], p[30]))
  const joint = mix(p[26], southTurn, 0.148)
  slateRoof(k, site, collyweston, eaves, ridge, [
    [p[5], p[6], northTurn, bridge],
    [p[7], p[10], bridge, northTurn],
    [p[10], p[16], northTurn, southTurn],
    [p[16], p[18], southTurn],
    [p[18], p[19], southTurn],
    [p[19], p[25], southTurn, p[26]],
    [p[27], p[28], p[26], joint],
    [p[33], p[37], joint, southTurn],
    [p[37], p[39], southTurn, valley],
    [p[39], p[4], valley, hip],
    [p[4], p[5], hip, northTurn],
    [p[28], p[29], joint, back],
    [end, p[32], back, joint],
    [p[32], p[33], joint],
  ])
  const southRidge = mix(p[30], p[31], 0.5)
  const join = mix(p[32], end, 0.5)
  const cap = mix(join, southRidge, -0.54)
  k.tri(at(end, eaves), at(p[30], eaves), at(southRidge, eaves + 2.041), collyweston)
  k.tri(at(end, eaves), at(southRidge, eaves + 2.041), at(cap, eaves + 2.041), collyweston)
  k.tri(at(p[31], eaves), at(p[32], eaves), at(cap, eaves + 2.041), collyweston)
  k.tri(at(p[31], eaves), at(cap, eaves + 2.041), at(southRidge, eaves + 2.041), collyweston)
  for (const [a, b, positions] of [
    [bridge, northTurn, [0.375, 0.936]],
    [northTurn, southTurn, [0.272, 0.544, 0.865]],
    [southTurn, p[26], [0.177, 0.5, 0.836]],
  ] as const) {
    k.rod(...at(a, ridge), ...at(b, ridge), 0.081, ketton, 6)
    for (const t of positions) {
      const [x, z] = mix(a, b, t)
      stack(k, x, z, yawOf(a, b))
    }
  }
}

export default {
  id: 'w164848632',
  name: 'Bodley’s Court, King’s College',
  view: [-206, 50.977, -183.78, 48.674, 6.953],
  wall: ashlar,
  roof: collyweston,
  roofRise: ridge - eaves,
  mass(k, site) {
    north(k, site)
    court(k, site)
    river(k, site)
    garden(k, site)
    roofs(k, site)
    return true
  },
} satisfies BuildingDetail
