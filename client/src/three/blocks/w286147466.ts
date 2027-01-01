import type { Kit } from '../kit'
import { pitch } from '../regional/magdaleneRiver'
import { oval, panel } from '../regional/millPanels'
import { glazed, sheet, walls, type P3 } from '../regional/placeParts'
import { at, corner, yaw } from '../regional/places/plans/brownsFieldCentre'
import { lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// BDS Architects, 2004–06. The two front wings are almost perpendicular.
// The council photographs locate the entrance below the glazed upper arch.
// https://www.cambridge2000.com/cambridge2000/html/2006/P62817552.html
// https://www.cambridge.gov.uk/polling-stations
const boards = 'weatheredOak:#24232c',
  joints = '#16181e',
  trim = 'metal:#41434a',
  silver = 'metal:#b1b2aa',
  white = 'render:#f2efe9',
  paper = '#eceae5',
  cap = 3.357

function planks(k: Kit, left: number, right: number, low: number, high: number) {
  k.box((left + right) / 2, (low + high) / 2, -0.055, right - left + 0.008, high - low, 0.112, boards)
  for (let x = left + 0.083; x < right; x += 0.138)
    panel(k, x, (low + high) / 2, 0.004, 0.012, high - low, joints)
}

function light(k: Kit, x: number, h: number) {
  k.box(x, h + 0.066, 0.104, 0.344, 0.117, 0.206, trim)
  oval(k, x, h, 0.167, 0.257, 0.128, '#f6f2da')
}

function nameboard(k: Kit) {
  k.box(11.862, 2.611, 0.054, 3.253, 1.288, 0.092, 'enamel:#25252d')
  const colours = ['#e6decd', '#d58085', '#7dbad2', '#90c3b4', '#dbca85']
  for (const [i, letter] of Array.from('BROWNS FIELD').entries()) {
    if (letter === ' ') continue
    k.sign(10.479 + i * 0.25, 2.832, 0.115, 0.261, 0.415, letter, 'transparent', colours[i % 5], 0, {
      border: false,
      font: 'Arial',
      weight: 800,
      height: 1.037,
    })
  }
  k.sign(11.852, 2.408, 0.116, 2.929, 0.271, 'Youth & Community Centre', 'transparent', paper, 0, {
    border: false,
    font: 'Arial',
    weight: 600,
    height: 0.884,
  })
}

// The light crosses the full length of each narrow pane. The deep
// silver edges face the lawn, with the black vertical slats in front.
function tallWindows(k: Kit) {
  for (const x of [1.763, 3.069, 4.451, 5.874, 7.191, 8.595]) {
    k.box(x, 1.322, 0.018, 0.372, 2.279, 0.046, silver)
    panel(k, x, 1.32, 0.047, 0.279, 2.189, 'glass:#62695e')
    k.box(x - 0.149, 1.311, 0.073, 0.049, 2.28, 0.131, paper)
  }
  for (const x of [3.638, 6.456, 9.146]) light(k, x, 2.15)
  nameboard(k)
}

function lobby(k: Kit) {
  k.at(5.106, 0, -0.174, 0, () => lining(k, 7.872, 2.536, 2.015, '#b6b4aa', 'flags:#ab9d84'))
  for (const x of [3.595, 6.697]) {
    panel(k, x, 1.172, -0.042, 1.402, 2.36, 'plateGlass:#bbc8c7')
    for (const dx of [-0.692, 0, 0.692]) k.box(x + dx, 1.184, 0.002, 0.061, 2.406, 0.14, silver)
    for (const y of [0.069, 2.075, 2.351]) k.box(x, y, 0.003, 1.407, 0.067, 0.14, silver)
    k.box(x, 2.224, 0.026, 1.405, 0.159, 0.16, '#887863')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.088, 1.107, 0.073, 0.031, 0.493, 0.054, paper)
      panel(k, x + s * 0.351, 1.435, 0.006, 0.591, 0.031, paper)
    }
  }
  k.box(5.186, 0.458, -1.243, 2.478, 0.964, 0.611, 'weatheredOak:#ad8453')
  k.box(5.186, 0.979, -1.243, 2.613, 0.063, 0.669, trim)
  panel(k, 6.955, 1.56, -2.113, 1.403, 0.768, '#b79363')
  for (const x of [6.556, 6.957, 7.36]) panel(k, x, 1.575, -2.098, 0.337, 0.481, paper)

  // Galvanised shutters are folded back from the glazed doors.
  for (const x of [1.066, 1.847, 4.869, 5.544, 7.844, 8.602]) {
    k.box(x, 1.17, 0.015, 0.673, 2.342, 0.089, 'metal:#77797c')
    for (let i = -7; i <= 7; i++) panel(k, x + i * 0.044, 1.169, 0.062, 0.012, 2.266, '#55595d')
    for (const y of [0.336, 1.1, 1.968]) panel(k, x, y, 0.069, 0.668, 0.023, silver)
  }
  for (const x of [1.475, 5.241, 8.239]) light(k, x, 2.812)
  for (const x of [2.543, 5.11, 9.432]) k.box(x, 1.559, 0.142, 0.071, 3.209, 0.117, trim)
}

function clerestory(k: Kit) {
  // A shallow crown with curved shoulders, falling towards the rear.
  const arc = [
    [-3.636, cap],
    [-3.508, 3.936],
    [-3.148, 4.526],
    [-2.627, 5.055],
    [-1.993, 5.442],
    [1.993, 5.442],
    [2.627, 5.055],
    [3.148, 4.526],
    [3.508, 3.936],
    [3.636, cap],
  ]
  for (let i = 1; i < arc.length; i++) {
    const [x, h] = arc[i - 1],
      [u, y] = arc[i]
    const start: P3 = [x, h, 0],
      end: P3 = [u, y, 0]
    sheet(k, [[x, cap, 0], [u, cap, 0], end, start], white)
    sheet(k, [start, end, [u, cap + (y - cap) * 0.17, -10.97], [x, cap + (h - cap) * 0.17, -10.97]], trim)
    k.rod(x, h, 0.054, u, y, 0.054, 0.124, trim, 8)
    sheet(
      k,
      [
        [u, cap, -10.97],
        [x, cap, -10.97],
        [x, cap + (h - cap) * 0.17, -10.97],
        [u, cap + (y - cap) * 0.17, -10.97],
      ],
      white
    )
  }
  glazed(k, 0, 3.913, 2.976, 1.087, { lights: 3, transom: 0.725, sill: silver })
  k.box(0, 3.603, 0.476, 3.071, 0.053, 1.033, trim, 0.263)
  for (let i = -4; i <= 4; i++) k.box(i * 0.374, 3.638, 0.487, 0.035, 0.028, 1.042, silver, 0.263)
}

export default {
  id: 'w286147466',
  name: 'Brown’s Field Community Centre',
  aliases: ["Brown's Field Youth and Community Centre"],
  view: [1921.386, -2420.871, 1913.562, -2429.861, 1.938],
  wall: boards,
  roof: trim,
  eaves: cap,
  roofRise: 2.207,
  mass(k, site) {
    const p = site.points
    if (p.length !== 23) return false
    const ring = [...p.slice(0, 3), p[7], corner, ...p.slice(11)]
    const height = (i: number) => (i === 5 || i === 6 ? 5.073 : cap)
    const roof = (i: number): P3 => [ring[i][0], height(i), ring[i][1]]
    pitch(
      k,
      ring
        .map((_, i) => i)
        .filter((i) => i < 5 || i > 7)
        .map(roof),
      trim
    )
    pitch(k, [4, 5, 8].map(roof), trim)
    pitch(k, [5, 6, 7, 8].map(roof), trim)
    walls(
      k,
      site,
      cap,
      ({ w }, base, i) => {
        const a = height(i),
          b = height(i + 1)
        k.at(-w / 2, 0, 0, 0, () => {
          if (i === 3) {
            planks(k, 0, w, 2.365, cap)
            for (const [l, r] of [
              [0, 2.868],
              [4.299, 5.984],
              [7.417, w],
            ])
              planks(k, l, r, base, 2.365)
            k.box(w / 2, base / 2, -0.021, w, -base + 0.014, 0.127, trim)
            lobby(k)
          } else if (i === 4) {
            // The dark weatherboarding continues around the entrance corner.
            sheet(
              k,
              [
                [0, base, 0],
                [w, base, 0],
                [w, b, 0],
                [0, a, 0],
              ],
              boards
            )
            for (let x = 0.069; x < w; x += 0.138) {
              const top = a + ((b - a) * x) / w
              panel(k, x, (top + base) / 2, 0.006, 0.012, top - base, joints)
            }
          } else if (i === 6 || i === 7) {
            sheet(
              k,
              [
                [0, base, 0],
                [w, base, 0],
                [w, b, 0],
                [0, a, 0],
              ],
              white
            )
            const n = i === 7 ? 9 : 6
            for (let j = 0; j < n; j++) {
              const x = ((j + 0.5) / n) * (w - 0.99) + 0.495
              glazed(k, x, 1.125, (w - 0.99) / n, 0.841, { lights: 1, frame: silver })
            }
            if (i === 6) k.box(0.41, 1.324, 0.061, 0.367, 0.549, 0.125, '#b04039')
          } else {
            planks(k, 0, w, base, a)
            if (i === 5) tallWindows(k)
            else if (w > 4.3) {
              const n = Math.floor(w / 1.65)
              for (let j = 0; j < n; j++)
                glazed(k, ((j + 0.5) * w) / n, 1.927, 0.83, 0.385, { lights: 1, sill: '', frame: silver })
            }
          }
          k.box(
            w / 2,
            (a + b) / 2,
            0.035,
            Math.hypot(w, b - a) + 0.099,
            0.144,
            0.161,
            trim,
            0,
            0,
            Math.atan2(b - a, w)
          )
          k.box(w / 2, 0.037, 0.015, w, 0.172, 0.054, 'stone:#a29a8c')
        })
      },
      ring
    )
    const [x, z] = at(5.572, -1.197)
    k.at(x, 0, z, yaw, () => clerestory(k))
    return true
  },
} satisfies BuildingDetail
