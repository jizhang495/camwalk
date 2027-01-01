import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { length, nearest } from '../../roadPlan'
import { streetPlate } from '../avalonWay'
import { kerbside, type Kerbside } from '../kerbside'
import { along, cycleStand, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { tuft } from '../ruralParts'
import { parallel } from '../yardPlan'
import { column, paintYard, stand } from '../yardParts'
import {
  path,
  spur,
  beeches,
  vent,
  north,
  upper,
  outerNorth,
  outerSouth,
  lawnNorth,
  lawnSouth,
  lamp,
  bollard,
  closed,
  nameBoards,
  bins,
  binYaw,
  nursery,
  rail,
  ranch,
  rack,
  stakes,
  yard,
} from './plans/raysonGardens'

const frontN: Kerbside = {
  line: outerNorth.map(([s, kerb, back]) => [s, kerb, Math.max(kerb, back - 1.82), back]),
  drives: [
    [19.3, 24.5],
    [45.9, 51.4],
    [73.08, 77.53],
    [89.17, 92.61],
  ],
  open: [
    [0, 4.7],
    [97.8, 101.9],
    [143, 147.05],
  ],
}
const frontS: Kerbside = {
  line: outerSouth.map(([s, kerb, back]) => [s, kerb, Math.max(kerb, back - 1.82), back]),
  drives: [
    [10.43, 13.73],
    [27.9, 31.7],
    [51.7, 54.5],
    [79.2, 82.3],
  ],
  open: [
    [0, 3.77],
    [95.1, 99.16],
  ],
}
// The west crossing spans the lawn between its two lowered kerbs.
// The junctions leave the path across the east end at grade.
const greenN: Kerbside = {
  line: lawnNorth.map(([s, kerb, back]) => [s, kerb, s > 6 && s < 89 ? back - 0.06 : kerb, back]),
  drives: [[9.65, 11.14]],
  open: [
    [0, 6.15],
    [88.35, 98.12],
    [143, 147.05],
  ],
}
const greenS: Kerbside = {
  line: lawnSouth.map(([s, kerb, back]) => [s, kerb, s > 10 && s < 93 ? back - 0.06 : kerb, back]),
  drives: [[87.7, 89.11]],
  open: [
    [0, 10.61],
    [92.83, 99.16],
  ],
}

const silver = 'metal:#a2a5a0'
// The tall green vent in the grass by number 10 has a fluted foot,
// a projecting ring at the shoulder and traces of ochre gilding.
function island(k: Kit) {
  stand(k, vent, north.yaw, () => {
    const iron = 'metal:#78876a',
      brass = 'metal:#b69759'
    k.cyl(0, 0.056, 0, 0.191, 0.213, 0.158, '#6b5d4b', 14)
    k.cyl(0, 0.61, 0, 0.126, 0.138, 1.05, iron, 14)
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * i) / 6
      k.rod(
        0.137 * Math.sin(a),
        0.23,
        0.137 * Math.cos(a),
        0.127 * Math.sin(a),
        0.98,
        0.127 * Math.cos(a),
        0.014,
        '#ab9e69',
        5
      )
    }
    k.cyl(0, 1.2, 0, 0.091, 0.164, 0.18, iron, 14)
    k.cyl(0, 4.81, 0, 0.077, 0.096, 7.13, iron, 12)
    for (const y of [0.14, 0.19, 1.02, 1.08, 1.16]) k.cyl(0, y, 0, 0.159, 0.161, 0.038, brass, 14)
    for (const y of [1.27, 4.48, 7.69]) k.cyl(0, y, 0, 0.104, 0.11, 0.065, '#605d43', 12)
  })
  stand(k, lamp, north.yaw, () => column(k, 6.23, silver))
  stand(k, bollard, north.yaw, () => {
    k.box(0, 0.432, 0, 0.158, 1.03, 0.168, '#39332c')
    k.box(0, 0.96, 0, 0.111, 0.06, 0.118, '#655242')
  })
  stand(k, closed, north.yaw - Math.PI / 2, () => {
    k.cyl(0, 1.125, 0, 0.036, 0.036, 2.43, silver, 8)
    k.box(0, 2.21, 0.05, 0.46, 0.46, 0.033, '#dfdfd8')
    k.box(0, 2.21, 0.071, 0.444, 0.444, 0.015, '#214b95')
    k.box(0, 2.16, 0.082, 0.071, 0.328, 0.012, '#f3f1e9')
    k.box(0, 2.328, 0.082, 0.239, 0.085, 0.013, '#f3f1e9')
    k.box(0, 2.328, 0.093, 0.221, 0.071, 0.013, '#af362d')
  })
  for (const [p, yaw, name] of nameBoards) streetPlate(k, p, yaw, name)

  // Bare scuffs and roots break the uninterrupted green below the
  // five trunks. Vary their outline with the width of the crown.
  for (const [[x, z], , width] of beeches) {
    const soil: Vec2[] = []
    for (let i = 0; i < 13; i++) {
      const a = (i * 2 * Math.PI) / 13,
        r = width * (0.093 + 0.013 * Math.sin(5 * a + x))
      soil.push([x + r * Math.cos(a), z + r * Math.sin(a)])
    }
    pave(k, soil, -0.016, '#706247')
    stand(k, [x, z], x, () => {
      k.cyl(0, 0.19, 0, 0.259, 0.436, 0.493, '#685e45', 9)
      for (let i = 0; i < 8; i++) {
        const a = i * 0.785,
          u = Math.cos(a),
          v = Math.sin(a),
          r = 0.51 + 0.021 * width + 0.14 * Math.cos(x + 3 * a)
        k.rod(0.21 * u, 0.24, 0.21 * v, 0.49 * u, 0.057, 0.49 * v, 0.082, '#655c45', 6)
        k.rod(0.46 * u, 0.061, 0.46 * v, r * u + 0.09 * v, -0.042, r * v - 0.09 * u, 0.049, '#74664b', 5)
      }
    })
  }
}

// Paired street bins at the east end of Norton Close. The left
// bin has a blue rim and round aperture, the other two gilt bands.
function litter(k: Kit) {
  along(k, ranch, 1.84, (span, _, last) => {
    const timber = '#392f2b'
    k.box(-span / 2, 0.371, 0, 0.11, 0.936, 0.11, timber)
    if (last) k.box(span / 2, 0.371, 0, 0.11, 0.936, 0.11, timber)
    for (const y of [0.16, 0.4, 0.64]) k.box(0, y, 0.062, span, 0.127, 0.052, '#524235')
  })
  stand(k, bins, binYaw, () => {
    for (const x of [-0.306, 0.306])
      k.at(x, 0, 0, 0, () => {
        const bin = '#343534',
          trim = x < 0 ? '#3082c5' : '#ad9965'
        k.box(0, 0.035, 0, 0.575, 0.187, 0.59, '#57554d')
        k.box(0, 0.586, 0, 0.597, 0.949, 0.608, bin)
        for (const y of [0.135, 0.798]) k.box(0, y, 0, 0.608, 0.024, 0.617, trim)
        for (const yaw of [0, Math.PI / 2, Math.PI, -Math.PI / 2])
          k.at(0, 0, 0, yaw, () => {
            for (let i = -6; i <= 6; i++) k.box(i * 0.04, 0.454, 0.305, 0.013, 0.582, 0.013, '#494a47')
            k.box(0, 0.929, 0.309, 0.435, 0.169, 0.015, x < 0 ? trim : '#4f5049')
            k.box(0, 0.929, 0.319, 0.351, 0.097, 0.016, '#181a19')
            if (x < 0) k.cyl(0, 0.929, 0.337, 0.072, 0.072, 0.022, '#151917', 10, Math.PI / 2)
          })
        k.box(0, 0.508, 0.317, 0.206, 0.291, 0.018, x < 0 ? '#255789' : bin)
        k.sign(
          0,
          0.508,
          0.329,
          0.198,
          0.106,
          x < 0 ? 'RECYCLE' : 'LITTER',
          x < 0 ? '#255789' : bin,
          x < 0 ? '#c0dae8' : trim,
          0,
          { weight: 600, border: false }
        )
        k.box(0, 1.058, 0, 0.547, 0.065, 0.56, bin)
        k.box(0, 1.101, 0, 0.423, 0.043, 0.428, '#3c3e3c')
      })
  })
}

function gravel(k: Kit, line: Vec2[], r: number, y: number) {
  const end = line.reduce((t, p, i) => (i ? t + length(line[i - 1], p) : 0), 0)
  pave(k, [...parallel(line, 0, end, -r), ...parallel(line, 0, end, r).reverse()], y, 'asphalt:#dcad68')
}

// Keep the meadow inside the surrounding paths at w1578772761.
// The inset follows the turn of the stair fence on the east.
const bed: Vec2[] = [
  [3081.89, -643.58],
  [3093.24, -653.7],
  [3096, -647.05],
  [3097.65, -628.7],
  [3093.45, -624.4],
  [3091.78, -625.36],
]
function* meadow(k: Kit) {
  pave(k, bed, -0.019, 'grass:#979c58')
  gravel(k, path, 0.93, -0.011)
  gravel(k, spur, 0.74, -0.013)
  const random = rng(1578772761)
  const leaves = ['#8d934c', '#798e4a', '#749049', '#94a454', '#a8a75b', '#a0975a']
  for (let i = 0; i < 1800; i++) {
    if (i % 250 === 0) yield
    const x = 3081.89 + random(15.76),
      z = -653.7 + random(29.3)
    if (
      bed.some(([a, b], j) => {
        const [c, d] = bed[(j + 1) % bed.length]
        return (c - a) * (z - b) < (d - b) * (x - a)
      })
    )
      continue
    const near = (line: Vec2[], r: number) =>
      line.some((p, j) => j > 0 && nearest(x, z, line[j - 1], p) < r * r)
    if (near(path, 1.09) || near(spur, 0.91) || length([x, z], rack(0, 0)) < 1.31) continue
    const h = 0.31 + random(0.38) + 0.13 * Math.sin(0.9 * x + z)
    tuft(k, x, z, h, leaves[Math.floor(random(leaves.length))])
    if (random() > 0.31) continue
    // Flat white flower heads above the finer grass. A few splashes
    // of purple and yellow interrupt the white in the July view.
    const pick = random(),
      white = pick < 0.7
    const tint = white ? '#e4e0c9' : pick < 0.91 ? '#ad7cbe' : '#ddba4a'
    const r = white ? 0.045 + random(0.027) : 0.039
    rigid(k, k.ground(x, z), () => {
      k.rod(x, -0.03, z, x + 0.075, h, z, 0.006, '#788341', 4)
      k.cyl(x + 0.075, h, z, r, r * 0.56, 0.018, tint, 5)
    })
  }
}
function pocket(k: Kit) {
  // Flat top rail and tightly spaced uprights along the subway stair.
  const zinc = 'metal:#a4a99d'
  along(k, rail, 2.04, (span, _, last) => {
    k.box(-span / 2, 0.51, 0, 0.048, 1.23, 0.067, zinc)
    if (last) k.box(span / 2, 0.51, 0, 0.048, 1.23, 0.067, zinc)
    for (const y of [0.18, 1.098]) k.box(0, y, 0, span, 0.031, 0.058, zinc)
    const count = Math.round(span / 0.132)
    for (let i = 1; i < count; i++) k.box(span * (i / count - 0.5), 0.64, 0, 0.013, 0.921, 0.016, zinc)
  })
  stand(k, rack(0, 0), rack.yaw, () => {
    cycleStand(k, -0.42, 0)
    cycleStand(k, 0.42, 0)
  })
  // Paired ties low down on the new trees and weathered square bee
  // posts by the path. Only indicate the coloured glass insets.
  for (const p of nursery)
    stand(k, p, -0.38, () => {
      for (const s of [-1, 1]) {
        k.box(0.25 * s, 0.24, 0, 0.058, 0.68, 0.059, '#be9a66')
        k.box(0.125 * s, 0.451, 0, 0.256, 0.042, 0.044, '#373735')
      }
    })
  for (const [j, p] of stakes.entries())
    stand(k, p, 0.6 + j * 0.71, () => {
      k.box(0, 0.705, 0, 0.142, 1.58, 0.142, '#a09075')
      for (const a of [0, Math.PI / 2, Math.PI])
        k.at(0, 0, 0, a, () => {
          k.cyl(0, 1.023, 0.072, 0.043, 0.043, 0.012, '#5e503a', 6, Math.PI / 2)
          k.cyl(0, 1.023, 0.079, 0.034, 0.034, 0.011, j % 2 ? '#b0a43c' : '#799388', 6, Math.PI / 2)
        })
    })
}

export default {
  ribbon(k, f, index, section) {
    const n = f.id === upper
    kerbside(k, f, index, section, -1, n ? frontN : frontS)
    kerbside(k, f, index, section, 1, n ? greenN : greenS)
  },
  *paint(k) {
    island(k)
    yield
    litter(k)
    yield
    pocket(k)
    yield* meadow(k)
    yield* paintYard(k, yard)
  },
} satisfies Place
