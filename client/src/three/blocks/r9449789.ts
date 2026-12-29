import type { BuildingDetail } from './types'
import { rigid, terrain, type Kit } from '../kit'
import { yawOf, length } from '../streetPlan'
import { windowGlass } from '../wallPanel'
import { leaded } from './garretWindows'
import { lancet } from './corpusCourts'
import { collegeGlazing } from './collegeGlazing'
import { city, type Vec2 } from '../../geo'

// Wilkins' New Court. Its Garret Hostel elevation is a plain gault service
// range between the polygonal turrets, unlike the court-facing elevations.
// https://www.greatercambridgeplanning.org/media/k14fr2v5/garret-hostel-lane.pdf#page=1
// https://www.johngellisarchitect.com/architecture/trinity-hall-music-room-cambridge-england
const iron = 'metal:#343731',
  lintel = 'stock:#c9b694'
const cream = '#e2dfcd',
  honey = 'stone:#e6c791'
const gault = 'stock:#cfd3d8:#93918f:0.65',
  ochre = 'render:#dac097',
  dress = 'honedStone:#d3bb94',
  wrought = 'enamel:#27252a'

function turret(k: Kit, x: number, z: number) {
  k.at(x, 0, z, 0, () => {
    k.cyl(0, 7.51, 0, 1.046, 1.046, 15.06, honey, 8)
    for (const h of [0.59, 4.26, 9.46, 13.77, 14.22, 15.02]) {
      k.cyl(0, h, 0, 1.14, 1.093, 0.123, honey, 8)
      k.cyl(0, h + 0.091, 0, 1.131, 1.181, 0.069, 'stone:#cdad76', 8)
    }
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, ((i + 0.5) * Math.PI) / 4, () => {
        k.box(0, 15.46, 0.948, 0.449, 0.687, 0.259, honey)
        k.box(0, 15.82, 0.95, 0.482, 0.063, 0.293, 'stone:#d4b583')
      })
  })
}

// The southeast shaft projects into the lane above head height. In the
// approach from Trinity Lane there are two long storeys above the corbel,
// then a short stage and the crenellated cap. Keep the surveyed roof behind it.
// https://www.geograph.org.uk/photo/6103733 (John Sutton, 29 March 2019)
function serviceTower(k: Kit, corner: Vec2, west: Vec2) {
  k.at(corner[0], 0, corner[1], yawOf(west, corner), () => {
    // A single narrow haunch braces the flat underside of the octagon.
    const quoin = 'portland:#bdb5a7'
    k.box(-0.187, 1.953, 0.035, 0.572, 4.26, 0.255, quoin)
    k.box(-0.187, 0.545, 0.039, 0.585, 1.43, 0.268, 'portland:#8c857b')
    k.box(-0.206, 3.862, 0.282, 0.316, 0.26, 0.652, quoin, -Math.PI / 4)
    k.box(-0.206, 4.096, 0.279, 0.343, 0.125, 0.685, 'portland:#bab1a1')
    k.at(-0.63, 0, 0.19, Math.PI / 8, () => {
      k.cyl(0, 4.104, 0, 0.936, 0.874, 0.071, quoin, 8)
      k.cyl(0, 4.226, 0, 0.951, 0.944, 0.214, 'portland:#eee6dc', 8)
      k.cyl(0, 9.66, 0, 0.923, 0.923, 10.71, ochre, 8)
      for (const y of [8.35, 12.14, 14.36, 15.02]) {
        k.cyl(0, y, 0, 1.003, 0.931, 0.112, dress, 8)
        k.cyl(0, y + 0.071, 0, 1.027, 1.027, 0.061, 'honedStone:#eedbb6', 8)
      }
      for (let i = 0; i < 8; i++)
        k.at(0, 0, 0, ((i + 0.5) * Math.PI) / 4, () => {
          k.box(0, 15.44, 0.81, 0.31, 0.685, 0.239, dress)
          k.box(0, 15.8, 0.81, 0.356, 0.059, 0.28, 'portland:#f0e5d3')
        })
    })
  })
}

// A patchy splash zone on the lane and runoff below the iron window guard.
// Carry the same metre UVs through the changing amount of weathering.
function weatheredFace(
  k: Kit,
  left: number,
  width: number,
  z: number,
  finish: string,
  courses: [height: number, light: number, variation: number][]
) {
  const at = (i: number, j: number): [number, number, number] => [left + (i * width) / 8, courses[j][0], z]
  const shade = (i: number, j: number) => courses[j][1] + courses[j][2] * Math.sin(i * 4.67 + j * 0.73)
  for (let i = 0; i < 8; i++) {
    for (let j = 1; j < courses.length; j++) {
      const a = at(i, j - 1),
        b = at(i + 1, j - 1),
        c = at(i + 1, j),
        d = at(i, j)
      const p = shade(i, j - 1),
        q = shade(i + 1, j - 1),
        r = shade(i + 1, j),
        s = shade(i, j)
      k.tri(a, b, c, finish, undefined, [p, q, r])
      k.tri(a, c, d, finish, undefined, [p, r, s])
    }
  }
}

// The first bay across the service yard is blind below the string course.
// The automatic elevation follows a single 52 m chord. Project just this
// bay over its first set of sills, leaving the rest of the range in place.
// https://www.geograph.org.uk/photo/6329654 (Rod Allday, 14 November 2019)
function serviceReturn(k: Kit, corner: Vec2, north: Vec2, h: number) {
  k.at(corner[0], 0, corner[1], yawOf(corner, north), () => {
    k.box(2, 2.05, 0.138, 4.02, 4.54, 0.364, gault)
    k.box(2, 3.6, 0.32, 4.02, 0.082, 0.084, 'portland:#a49e91')
    k.box(2, (h + 4.3) / 2, 0.148, 4.02, h - 4.3, 0.384, ochre)
    weatheredFace(k, 0, 4, 0.35, ochre, [
      [4.3, 0.78, 0.047],
      [4.74, 0.84, 0.126],
      [5.18, 0.94, 0.063],
      [6.45, 1, 0.031],
      [8.35, 0.91, 0.048],
    ])
    for (const y of [4.3, 8.35, 12.14]) {
      k.box(2, y, 0.331, 4.04, 0.119, 0.197, dress)
      k.box(2, y + 0.073, 0.37, 4.08, 0.049, 0.201, 'metal:#726b65')
    }
    k.at(2.34, 0, 0.34, 0, () => {
      for (const sill of [4.84, 8.69]) {
        lancet(k, 0, sill, 1.68, 3.105, 2, 'glass:#536278', dress)
        const spring = sill + 2.4
        for (const side of [-1, 1]) {
          collegeGlazing(k, side * 0.42, sill + 1.174, 0.101, 0.76, 2.348, {
            style: 'leaded',
            cols: 3,
            rows: 4,
            skyRows: side > 0 ? 3 : 0,
            seed: sill * 10 + side,
          })
          // Pointed label with turned-out stops, clear of the inner moulding.
          let x = side * 1.115,
            y = spring
          k.box(side * 1.18, y, 0.095, 0.237, 0.085, 0.217, dress)
          for (let j = 1; j <= 7; j++) {
            const t = j / 7,
              u = side * 1.115 * (1 - t * t),
              v = spring + t * (1.39 - 0.39 * t)
            k.box(
              (x + u) / 2,
              (y + v) / 2,
              0.08,
              Math.hypot(u - x, v - y) + 0.02,
              0.096,
              0.181,
              dress,
              0,
              0,
              Math.atan2(v - y, u - x)
            )
            x = u
            y = v
          }
        }
      }
      // A low forked iron guard runs past the first pair of lights.
      k.box(0, 4.842, 0.265, 2.119, 0.032, 0.05, wrought)
      for (let i = -4; i <= 4; i++) {
        const x = i / 4
        k.box(x, 4.942, 0.263, 0.024, 0.313, 0.029, wrought)
        for (const s of [-1, 1]) k.rod(x, 4.965, 0.263, x + s * 0.102, 5.064, 0.263, 0.011, wrought, 5)
      }
    })
  })
}

function barredLight(k: Kit, x: number) {
  // Here the lane stands about 0.45 m above the level of New Court.
  const y = 2.735
  k.box(x, y, 0.073, 1.084, 1.485, 0.087, '#433e39')
  windowGlass(k, x, y, 0.129, 0.997, 1.392, x, true, 'glass:#77787d')
  for (let i = -3; i <= 3; i++) k.box(x + i * 0.143, y, 0.157, 0.03, 1.45, 0.03, wrought)
  for (const dy of [-0.48, 0, 0.48]) k.box(x, y + dy, 0.17, 1.077, 0.039, 0.03, wrought)
  k.box(x, y - 0.795, 0.131, 1.232, 0.103, 0.298, 'honedStone:#b6ab97')
  k.box(x, y + 0.797, 0.074, 1.21, 0.104, 0.104, 'stock:#a2a3a1')
}

// November's overlapping layers differ from the sparse notices in March.
// Original small prints stand in for the changing events, with no lettering.
type Notice = [
  along: number,
  y: number,
  width: number,
  height: number,
  tilt: number,
  layer: number,
  palette: number,
  print: 'recital' | 'skyline' | 'bill' | 'portrait',
]
const prints = [
  ['#aab6bc', '#69654d', '#d3b083'],
  ['#574a51', '#342d35', '#c79f86'],
  ['#766677', '#433949', '#c8bfc5'],
  ['#5c6c89', '#343b53', '#c0ad99'],
  ['#97535a', '#552f39', '#d4aca0'],
  ['#cdc9c2', '#65697c', '#79596a'],
  ['#c1beca', '#79788b', '#5b525d'],
]
const sheets: Notice[][] = [
  [
    [0.17, 2.02, 0.39, 0.48, 0.035, 0, 0, 'skyline'],
    [0.44, 1.91, 0.36, 0.55, -0.03, 1, 6, 'recital'],
    [0.54, 2.12, 0.42, 0.56, 0.052, 2, 1, 'portrait'],
    [0.82, 2.06, 0.46, 0.68, -0.043, 0, 2, 'bill'],
    [0.19, 1.37, 0.44, 0.59, -0.09, 0, 3, 'portrait'],
    [0.56, 1.46, 0.45, 0.38, 0.015, 0, 1, 'bill'],
    [0.79, 1.53, 0.39, 0.5, 0.09, 3, 4, 'portrait'],
    [0.36, 1.41, 0.37, 0.41, 0.108, 2, 4, 'recital'],
    [0.78, 1.16, 0.46, 0.32, -0.08, 1, 5, 'skyline'],
    [0.26, 0.95, 0.32, 0.39, -0.096, 1, 2, 'bill'],
    [0.61, 0.79, 0.42, 0.61, -0.12, 2, 1, 'portrait'],
    [0.24, 0.72, 0.33, 0.47, 0.047, 3, 6, 'bill'],
    [0.52, 0.46, 0.39, 0.25, -0.027, 3, 4, 'bill'],
  ],
  [
    [0.23, 1.94, 0.5, 0.59, -0.021, 1, 3, 'skyline'],
    [0.68, 1.87, 0.41, 0.51, 0.091, 2, 4, 'recital'],
    [0.4, 1.48, 0.5, 0.62, 0.068, 0, 2, 'recital'],
    [0.24, 1.44, 0.48, 0.48, -0.019, 2, 6, 'bill'],
    [0.69, 1.42, 0.44, 0.57, -0.134, 1, 0, 'portrait'],
    [0.17, 0.91, 0.47, 0.5, -0.034, 1, 5, 'skyline'],
    [0.66, 0.92, 0.48, 0.57, 0.046, 2, 6, 'portrait'],
  ],
]

function notices(k: Kit, span: number, start: number, end: number) {
  for (const [u, y, w, h, tilt, layer, palette, print] of sheets[span]) {
    const [paper, ink, accent] = prints[palette]
    const x = start + u * (end - start),
      z = 0.066 + 0.012 * layer
    const pt = (a: number, b: number, d = 0): [number, number, number] => [
      x + a * w - b * h * tilt,
      y + b * h + a * w * tilt,
      z + d,
    ]
    function block(l: number, b: number, r: number, t: number, colour: string, d = 0.003) {
      const a = pt(l, b, d),
        c = pt(r, t, d)
      k.tri(a, pt(r, b, d), c, colour, undefined, [0.8, 0.68, 1])
      k.tri(a, c, pt(l, t, d), colour, undefined, [0.8, 1, 0.93])
    }
    const torn = Math.abs(tilt) > 0.075
    block(-0.5, torn ? -0.36 : -0.5, 0.5, 0.5, paper, 0)
    if (torn) {
      const a = pt(-0.5, -0.36),
        b = pt(0.5, -0.36),
        split = pt(-0.12, -0.412, 0.005)
      k.tri(a, pt(-0.46, -0.48), split, paper)
      k.tri(a, split, b, paper)
      k.tri(split, pt(0.29, -0.5, 0.008), b, paper, undefined, [0.76, 1.3, 0.88])
    }
    if (print === 'bill') {
      block(-0.41, 0.19, 0.41, 0.36, accent)
      for (let j = 0; j < 5; j++)
        block(-0.36, 0.074 - j * 0.086, 0.21 + 0.147 * Math.cos(j + x), 0.108 - j * 0.086, ink)
    } else if (print === 'recital') {
      block(-0.5, -0.22, 0.5, 0.14, ink)
      for (let j = -3; j <= 3; j++) {
        const a = j * 0.128
        block(a - 0.046, -0.197, a + 0.047, j % 3 ? -0.06 : 0.104, '#c3bcb1', 0.006)
      }
      block(-0.42, 0.23, 0.19, 0.36, accent)
    } else {
      const portrait = print === 'portrait'
      const centre = portrait ? 0.04 : -0.19
      const rim = (i: number) => {
        const angle = (i * Math.PI) / 4
        return pt(centre + 0.155 * Math.cos(angle), 0.097 + 0.147 * Math.sin(angle), 0.003)
      }
      for (let i = 1; i < 7; i++) k.tri(rim(0), rim(i), rim(i + 1), accent)
      if (portrait) {
        k.tri(pt(-0.31, -0.31, 0.006), pt(0.32, -0.31, 0.006), pt(0.17, 0.037, 0.006), ink)
        k.tri(pt(-0.31, -0.31, 0.006), pt(0.17, 0.037, 0.006), pt(-0.137, -0.045, 0.006), ink)
      } else {
        block(-0.44, -0.19, 0.44, -0.048, ink, 0.006)
        block(0.04, -0.048, 0.185, 0.22, ink, 0.006)
        block(0.25, -0.048, 0.38, 0.073, ink, 0.006)
      }
      block(-0.36, 0.34, 0.29, 0.397, accent)
      if (!torn) block(-0.28, -0.399, 0.17, -0.36, accent)
    }
  }
}

// Streets already supplies a low rail, a stone foot and every third bar.
// Follow both spans of w166156226 with the taller leaf and the brick pier.
function serviceGate(k: Kit) {
  const p = city.walls.find((f) => f.id === 'w166156226')!.points
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1],
      b = p[i],
      w = length(a, b),
      pitch = w / (3 * Math.ceil(w / 0.42)),
      start = i === 1 ? 3 * pitch : 0,
      end = i === 1 ? w : 10 * pitch
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (const y of [0.285, 2.406]) k.box((start + end) / 2, y, 0.018, end - start, 0.058, 0.07, wrought)
      for (let j = 0; j < Math.round((end - start) / pitch); j++) {
        const x = start + j * pitch
        k.box(x, 1.377, 0.024, j % 3 ? 0.029 : 0.038, 2.328, 0.038, wrought)
        k.cyl(x, 2.587, 0.024, 0.002, 0.036, 0.148, wrought, 5)
      }
      const centre = (start + end) / 2
      // The front of the existing stone foot has blackened under the leaf.
      k.box(centre, 0.066, 0.061, end - start, 0.338, 0.024, 'portland:#62605c')
      rigid(k, k.scope === 'district' ? k.ground(centre, 0) : 0, () => notices(k, i - 1, start, end))
      if (i === 1) {
        k.box(start, 1.285, 0.012, 0.072, 2.476, 0.087, wrought)
        return
      }
      const pier = end + 0.223,
        brick = 'brick:#9cbdcf:#867b70:0.77',
        cap = 'portland:#b8afa2'
      k.box((end + w) / 2, 1.48, -0.052, w - end, 3.29, 0.252, brick)
      k.box((end + w) / 2, 3.157, -0.052, w - end + 0.044, 0.125, 0.29, cap)
      k.box(pier, 1.655, -0.025, 0.451, 3.611, 0.374, brick)
      k.box(pier, 0.442, -0.025, 0.464, 0.264, 0.392, 'portland:#d6cbbe')
      for (const y of [3.011, 3.444]) k.box(pier, y, -0.025, 0.478, 0.133, 0.411, cap)
      k.box(pier, 3.554, -0.025, 0.571, 0.102, 0.481, 'portland:#867b71')
      k.box(pier, 3.653, -0.025, 0.456, 0.112, 0.418, cap)
      k.box(pier, 3.764, -0.025, 0.288, 0.117, 0.282, cap)
      k.ball(pier, 3.957, -0.025, 0.159, 0.159, 0.159, 'honedStone:#8f8d7d')
    })
  }
}

function casement(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.026, w, h, 0.072, '#4d473d')
  k.box(x, y, 0.071, w - 0.093, h - 0.076, 0.023, 'glass:#9a9d97')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.084), y, 0.09, 0.047, h - 0.064, 0.038, cream)
    k.box(x + s * (w / 2 + 0.014), y, 0.063, 0.079, h + 0.044, 0.162, lintel)
  }
  k.box(x, y + 0.122, 0.092, w - 0.133, 0.057, 0.038, cream)
  if (w > 0.65) k.box(x, y, 0.084, 0.032, h - 0.114, 0.031, cream)
  k.box(x, y + h / 2 + 0.122, 0.054, w + 0.246, 0.242, 0.131, lintel)
  k.box(x, y - h / 2 - 0.034, 0.107, w + 0.197, 0.083, 0.266, 'stone:#ada28b')
}

// The stone range facing the Backs has an entirely different treatment
// from the service range. The Avenue and the private passage meet at
// vertex 10. Place the gate tower on that axis. Bay spacing is estimated.
// https://historicengland.org.uk/listing/the-list/list-entry/1106371
// https://www.cambridge2000.com/cambridge2000/html/0002/P2260180.html
function backs(k: Kit, points: Vec2[], h: number) {
  const north = points[14],
    gate = points[10],
    south = points[7]
  function courses(w: number, top: number) {
    for (const y of [0.54, 3.83, 7.55, top - 0.31]) {
      k.box(0, y, 0.095, w, 0.161, 0.237, honey)
      k.box(0, y + 0.104, 0.162, w, 0.074, 0.198, 'stone:#f2d8aa')
    }
    k.box(0, top + 0.162, 0, w, 0.447, 0.368, honey)
    const n = Math.round(w / 1.26)
    for (let i = 0; i < n; i++) {
      const x = w * ((i + 0.5) / n - 0.5)
      k.box(x, top + 0.643, 0, 0.69, 0.548, 0.374, honey)
      k.box(x, top + 0.92, 0, 0.763, 0.097, 0.449, 'stone:#e9d5b3')
    }
  }
  for (let i = 7; i < 14; i++) {
    const a = points[i + 1],
      b = points[i],
      w = length(a, b)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      k.box(0, h / 2, -0.041, w + 0.036, h, 0.12, 'stone:#d7bc89')
      courses(w, h)
      if (w < 3.7) return
      const n = Math.round(w / 3.28)
      for (let j = 0; j < n; j++) {
        const x = w * ((j + 0.5) / n - 0.5)
        if (
          (Math.abs(length(a, gate) - x - w * 0.5) < 3.9 && i >= 10) ||
          (length(a, gate) + w * 0.5 + x < 4.06 && i < 10)
        )
          continue
        for (const y of [2.06, 5.833, 9.443]) {
          leaded(k, x, y, 1.585, 2.118, 2, honey)
          k.box(x, y + 1.164, 0.149, 1.987, 0.127, 0.319, honey)
        }
      }
    })
  }
  k.at(gate[0], 0, gate[1], yawOf(north, south), () => {
    k.box(0, 7.091, 0.156, 7.72, 14.21, 1.056, honey)
    k.at(0, 0, 0.707, 0, () => {
      courses(7.763, 14.15)
      for (const y of [6.477, 10.334]) leaded(k, 0, y, 3.51, 2.463, 4, honey)
      for (const s of [-1, 1]) {
        k.box(s * 3.29, 6.982, 0.015, 0.853, 14.088, 0.887, honey)
        for (const y of [0.47, 4.71, 8.37, 12.595, 14.091])
          k.box(s * 3.29, y, 0.011, 1.027, 0.211, 1.067, 'stone:#efd8a5')
      }
      // Shallow four-centred arch. Gate leaves mark the private threshold.
      k.box(0, 1.358, 0.088, 3.861, 2.749, 0.119, '#30251e')
      for (const s of [-1, 1]) {
        let u = s * 1.93,
          v = 2.73
        k.box(u, 1.36, 0.227, 0.288, 2.737, 0.475, honey)
        for (let j = 1; j <= 12; j++) {
          const t = (j * Math.PI) / 24,
            x = s * (1.272 * Math.cos(t) + 0.658 * (1 - j / 12)),
            y = 2.73 + 1.029 * Math.sin(t) + (0.396 * j) / 12
          k.tri([0, 2.72, 0.15], [u, v, 0.15], [x, y, 0.15], '#332720')
          k.rod(u, v, 0.213, x, y, 0.213, 0.16, honey, 9)
          k.rod(u, v, 0.364, x, y, 0.364, 0.047, 'stone:#efd9ad', 8)
          u = x
          v = y
        }
        for (let j = 1; j <= 9; j++) k.box(s * j * 0.182, 1.327, 0.156, 0.027, 2.685, 0.041, '#4c3927')
        for (const y of [0.397, 2.338]) k.box(s * 0.911, y, 0.192, 1.739, 0.117, 0.056, iron)
      }
    })
  })
}

export default {
  id: 'r9449789',
  name: 'Trinity College · New Court, Garret Hostel Lane',
  view: [-180.21, -242.66, -170.11, -243.77, 3.87],
  extra(k, b, h) {
    backs(k, b.points, h)
    turret(k, -190.36, -247.3)
    serviceTower(k, b.points[6], b.points[7])
    serviceReturn(k, b.points[6], b.points[5], h)
    terrain(k, () => serviceGate(k))
  },
  facade(k, { w, h, z, x }) {
    if (x < -182.49 && z < -246.6 && z > -304.88) return true
    if (z < -245 || z > -239 || w < 64 || x > -140) return false
    const spacing = w / 22
    // The downpipe after the four grilles marks the change of brickwork.
    const service = spacing * 4
    k.box(-service / 2, h / 2, 0.018, w - service, h, 0.047, 'stock:#e1d6bc')
    k.box(-service / 2, 0.537, 0.047, w - service, 1.106, 0.034, 'stock:#b3b199')
    weatheredFace(k, w / 2 - service, service, 0.0415, gault, [
      [-0.26, 0.34, 0.06],
      [0.72, 0.47, 0.09],
      [1.26, 0.74, 0.11],
      [1.86, 0.91, 0.073],
      [3.54, 1, 0.032],
      [h, 1, 0],
    ])
    k.box(0, h - 0.08, 0.124, w, 0.153, 0.296, 'stone:#c4b795')
    k.box(0, h - 0.331, 0.193, w, 0.166, 0.16, iron)
    for (let i = 0; i < 22; i++) {
      const u = (i - 10.5) * spacing
      const stair = i % 5 === 2
      // Leave the east jamb clear of the shaft above the overhang.
      const upper = u - Math.max(0, i - 18) * 0.22
      if (i >= 18) barredLight(k, upper)
      else if (!stair) casement(k, u, 2.34, 0.852, 1.476)
      else k.box(u, 0.424, 0.082, 0.327, 0.254, 0.121, 'grate:#423a30')
      casement(k, upper, stair ? 4.43 : 6.16, stair ? 0.63 : 0.881, stair ? 2.053 : 1.573)
      casement(k, upper, stair ? 8.25 : 9.943, 0.923, 1.738)
      if (i % 6 !== 0) continue
      const xp = i === 18 ? w / 2 - service : u + 1.477
      k.rod(xp, 0, 0.209, xp, h - 0.233, 0.209, 0.071, iron)
      for (let y = 0.511; y < h - 0.4; y += 2.455) k.cyl(xp, y, 0.209, 0.091, 0.096, 0.111, iron)
    }
    for (const x of [-15.05, 18.45]) {
      k.rod(x, 3.916, 0.067, x, 3.916, 0.86, 0.036, iron)
      k.rod(x, 3.564, 0.059, x, 3.916, 0.627, 0.027, iron)
      k.box(x, 3.95, 0.891, 0.48, 0.107, 0.414, iron)
      k.box(x, 3.883, 0.891, 0.421, 0.068, 0.392, '#dad5ba')
    }
    return true
  },
} satisfies BuildingDetail
