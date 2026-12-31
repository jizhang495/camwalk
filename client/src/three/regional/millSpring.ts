import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { counter, lining } from '../blocks/displayJoinery'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { length } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import {
  coat,
  lid,
  on,
  panel,
  rim,
  sheet,
  sides,
  slope,
  splay,
  spread,
  wall,
  type Point,
} from './defrevilleParts'
import { clip, heightAt, toLocal, type Plane } from './homePlan'
import { bevel, oval } from './millPanels'
import { banquette, diningTable } from './millRoadTables'
import { cafe, clothing } from './millSpringDisplays'
import { chimney, climb, eavesOn, pitched, roofAt } from './mitchamsParts'

// Mill Road seen from the opposite pavement, left to right. The wall behind
// the three flat shop roofs runs straight, unlike the individual shopfronts.
// N Chadwick, 16 February 2019, https://www.geograph.org.uk/photo/6544165
type Unit = 68 | 66 | 64
const front = { 68: 3, 66: 1, 64: 4 }
const span = Math.hypot(10.9, 7.3)
const row = { x: 1268.1, z: 394.6, dx: -10.9 / span, dz: -7.3 / span }
const setback = 2.66,
  eaves = 5.31,
  ridge = 7.48,
  crest = 6.74,
  rear = 9.82
const brick = coat('gault:#ad9d79:#a39880:1')
const slate = coat('slate:#544f48')
const pitch = (ridge - eaves) / (crest - setback)
const iron = 'metal:#343338',
  white = '#edece5'

// Each piece keeps its mapped wall and returns, including the notched
// backs at 66 and 68. Carry one roof pitch and one height datum across all
// three. The far end of the long return at 64 is an estimated flat roof.
function range(k: Kit, plan: Vec2[], unit: Unit) {
  const body = clip(plan, [0, 1, -setback])
  const right = body[0],
    left = body.at(-1)!
  const look = { brick, red: brick, stone: '#b8a989' }
  const planes: Plane[] = [
    [0, pitch, eaves - setback * pitch],
    [0, -0.62, ridge + crest * 0.62],
  ]
  if (unit === 68) planes.push(climb(plan.at(-1)!, plan[0], eaves, 0.73))
  // Raised joints are particularly clear against the sky on the eastern hip.
  const atCrest = (a: Vec2, b: Vec2) => a[0] + ((b[0] - a[0]) * (crest - a[1])) / (b[1] - a[1])
  const hip = planes[2]
  const start = hip ? (ridge - hip[1] * crest - hip[2]) / hip[0] : atCrest(plan[0], plan.at(-1)!)
  const end = atCrest(plan[1], plan[2])
  if (hip) ridgeTiles(k, [left[0], eaves, -setback], [start, ridge, -crest])
  ridgeTiles(k, [start, ridge, -crest], [end, ridge, -crest])
  const level = (p: Vec2) => (p[1] > rear ? ridge - (rear - crest) * 0.62 : roofAt(planes, p))
  const triangles = ShapeUtils.triangulateShape(
    body.map(([u, v]) => new Vector2(u, v)),
    []
  )
  for (const t of triangles) {
    const triangle = t.map((i) => body[i])
    const main = clip(triangle, [0, -1, rear])
    if (main.length) pitched(k, main, planes, slate)
    const tail = clip(triangle, [0, 1, -rear])
    if (tail.length)
      slope(
        k,
        tail.map((p): Point => [p[0], level(p), -p[1]]),
        coat('felt:#5c5957')
      )
  }

  // The first and last points are where the two side walls meet the setback.
  for (let i = 1; i < body.length; i++) {
    const a = body[i - 1],
      b = body[i],
      w = length(a, b)
    const cuts = [0, 1]
    const split = (s: number, t: number) => {
      if (s * t < 0) cuts.push(s / (s - t))
    }
    split(a[1] - rear, b[1] - rear)
    for (const [j, p] of planes.entries()) {
      for (const q of planes.slice(j + 1)) {
        split(heightAt(p, a) - heightAt(q, a), heightAt(p, b) - heightAt(q, b))
      }
    }
    const line = cuts
      .sort((s, t) => s - t)
      .map((f): Vec2 => [f * w, level([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f])])
    const back = a[1] > 9.6 && b[1] > 9.6 && a[0] - b[0] > 2.4
    wall(k, a, b, line, look, {
      base: -0.5,
      lights: back
        ? [
            { x: w * 0.34, w: 0.87, low: 3.38, top: 4.8, head: 'brick' },
            { x: w * 0.69, w: 0.84, low: 1.05, top: 2.22, head: 'brick' },
          ]
        : [],
    })
  }
  for (const [a, b] of [
    [left, plan[0]],
    [plan[1], right],
  ])
    wall(k, a, b, 3.32, look, { base: -0.5 })
  slope(
    k,
    [plan[0], plan[1], right, left].map(([x, d]): Point => [x, 3.32, -d]),
    coat('felt:#666767')
  )
  eavesOn(k, left, right, eaves - 0.055, 0.07, iron, '#393634')

  const centre = { 68: 1.54, 66: 6.25, 64: 10.87 }[unit]
  for (const [lo, hi] of [
    [left[0], centre - 1.35],
    [centre + 1.35, right[0]],
  ]) {
    panel(k, lo, hi, 3.29, 5.04, -setback, brick, 0, 0.81, 1)
    panel(k, lo, hi, 5.04, eaves, -setback, brick, 0, 1, 0.64)
  }
  k.at(centre, 0, -setback, 0, () => oriel(k, unit))
  const pipe = centre + { 68: 1.78, 66: 2.05, 64: -2.06 }[unit]
  k.cyl(pipe, 4.3, -setback + 0.085, 0.045, 0.045, 1.99, iron, 8)
  for (const y of [3.86, 5.15]) k.cyl(pipe, y, -setback + 0.085, 0.056, 0.056, 0.055, 'metal:#716e63', 8)
}

function ridgeTiles(k: Kit, a: Point, b: Point) {
  const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 0.44)
  const at = (i: number): Point => [
    a[0] + ((b[0] - a[0]) * i) / n,
    a[1] + ((b[1] - a[1]) * i) / n,
    a[2] + ((b[2] - a[2]) * i) / n,
  ]
  k.rod(...a, ...b, 0.089, '#49463e', 8)
  for (let i = 0; i < n; i++) k.rod(...at(i), ...at(i + 0.11), 0.114, '#5b574f', 8)
}

function oriel(k: Kit, unit: Unit) {
  const bay = splay(0, 1.35, 0.626, 0.86)
  const cap = spread(bay, 0.065)
  lid(k, cap, 5.33, '#565555')
  sides(k, cap, (w) => rim(k, w, 5.245, 5.33, 0.025, iron))
  sides(k, bay, (w, face) => {
    const centre = face === 1
    const frame = unit === 66 && centre ? '#58473c' : white
    const light = unit === 64 ? '#c9b685' : unit === 68 ? '#bfc0ba' : '#d1d2d1'
    const mid = w / 2
    const width = w - 0.18
    rim(k, w, 3.28, 3.55, 0.028, white)
    rim(k, w, 5.16, 5.26, 0.04, white)
    for (const x of [0.042, w - 0.042]) k.box(x, 4.36, 0, 0.12, 1.69, 0.15, white)
    for (const x of [0.11, w - 0.11]) k.box(x, 4.36, -0.038, 0.04, 1.65, 0.051, frame)
    const join = unit === 68 ? 4.32 : 4.31
    const sill = unit === 68 && centre ? 4.03 : 3.56
    for (const y of [sill, join, 5.17]) k.box(mid, y, -0.027, width, 0.052, 0.067, frame)
    sheet(k, 0.065, w - 0.065, 3.53, 5.19, -0.164, 'glass:#4d5256')
    const drop = unit === 64 ? 3.58 : unit === 66 ? (centre ? 3.91 : 3.66) : 4.32
    k.box(mid, (5.16 + drop) / 2, -0.125, width, 5.16 - drop, 0.018, light)
    if (unit === 64 || unit === 68) k.box(mid, unit === 64 ? 4.58 : 4.86, -0.073, width, 0.023, 0.024, white)
    if (unit === 66 && !centre)
      for (const x of [0.22, w - 0.22]) k.box(x, 4.36, -0.083, 0.19, 1.61, 0.023, '#cfcbc0')
    sheet(k, 0.105, w - 0.105, sill, 5.17, -0.046, 'plateGlass:#d8e6e9')
  })
}

// The square restaurant extract stands just in front of the party stack.
// Its presence is also described in the 9 January 2025 planning statement.
function roofDetails(k: Kit, unit: Unit) {
  if (unit === 66) {
    const zinc = 'metal:#c9c9c2'
    k.box(7.86, 8.12, -6.05, 0.39, 2.18, 0.43, zinc)
    for (const y of [7.21, 8.11, 9.13]) k.box(7.86, y, -6.05, 0.425, 0.065, 0.47, 'metal:#d5dad9')
    k.box(7.86, 9.21, -6.05, 0.61, 0.105, 0.68, iron)
    flashing(k, 7.86, 5.835)
    for (const u of [5.16, 8.06]) {
      k.box(u, 3.55, -1.64, 0.56, 0.47, 0.33, '#c4c4bc')
      k.cyl(u - 0.06, 3.56, -1.468, 0.174, 0.174, 0.028, '#64676a', 10, Math.PI / 2)
      for (let i = -2; i <= 2; i++) k.box(u - 0.06, 3.56 + i * 0.054, -1.45, 0.32, 0.014, 0.012, '#bdc1be')
    }
    return
  }
  for (const x of unit === 68 ? [3.54] : [8.69, 12.47]) {
    const end = x > 12
    chimney(k, {
      u: [x - 0.206, x + 0.206],
      v: end ? [5.91, 7.45] : [6.03, 6.91],
      foot: 6.84,
      top: end ? 8.42 : 8.65,
      brick: coat('gault:#8f7e62:#807460:0.78'),
      pots: end ? 3 : 2,
      tint: x === 8.69 ? '#423c37' : '#a68a69',
      high: 0.53,
    })
    flashing(k, x, end ? 5.91 : 6.03)
  }
}

function flashing(k: Kit, x: number, front: number) {
  const foot = eaves + (front - setback) * pitch
  k.box(x, foot - pitch * 0.088, -front + 0.113, 0.563, 0.03, 0.315, 'metal:#aaa5a1', Math.atan(pitch))
  k.box(x, foot + 0.073, -front, 0.432, 0.151, 0.045, 'metal:#868889')
}

function board(k: Kit, width: number) {
  const x = width / 2,
    metal = 'metal:#d8d7ce'
  k.box(x, 3, 0.028, width - 0.06, 0.79, 0.198, '#6a9269')
  bevel(k, x, 2.986, 0.159, width - 0.2, 0.658, 0.021, 0.031, '#bc984e')
  for (const y of [2.62, 3.35]) {
    k.box(x, y, 0.134, width - 0.04, 0.06, 0.088, white)
    k.box(x, y === 2.62 ? 2.662 : 3.307, 0.145, width - 0.14, 0.025, 0.052, '#bc984e')
  }
  for (const u of [0.056, width - 0.056]) {
    k.box(u, 3, 0.126, 0.092, 0.8, 0.09, white)
    k.box(u < x ? 0.113 : width - 0.113, 2.99, 0.142, 0.024, 0.66, 0.047, '#bc984e')
  }
  const red = '#fb4736'
  const type = { border: false, raised: true, pixelsPerMetre: 368, height: 0.98 }
  k.sign(x - 0.1, 3.105, 0.136, 1.87, 0.34, '春天酒楼', 'transparent', red, 0, {
    ...type,
    font: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif',
    tracking: 0.235,
  })
  k.sign(x - 0.16, 2.81, 0.136, 3.19, 0.237, 'SPRING RESTAURANT', 'transparent', red, 0, {
    ...type,
    tracking: 0.073,
  })
  k.sign(0.83, 3.129, 0.136, 0.76, 0.139, 'CHINESE', 'transparent', red, 0, type)
  k.sign(width - 0.79, 3.129, 0.136, 0.74, 0.139, 'CUISINE', 'transparent', red, 0, type)
  k.sign(width - 0.35, 2.94, 0.136, 0.25, 0.159, '66', 'transparent', '#3c3527', 0, type)
  for (const u of [0.82, 1.73, 2.64]) {
    k.cyl(u, 3.38, 0.19, 0.04, 0.04, 0.052, metal, 8, Math.PI / 2)
    k.rod(u, 3.35, 0.19, u, 3.48, 0.31, 0.015, metal)
    k.rod(u, 3.48, 0.31, u, 3.48, 0.53, 0.015, metal)
    k.rod(u, 3.48, 0.53, u, 3.38, 0.55, 0.015, metal)
    k.ball(u, 3.35, 0.55, 0.065, 0.06, 0.062, metal)
    k.cyl(u, 3.27, 0.566, 0.067, 0.12, 0.11, metal, 12, -0.18)
    k.cyl(u, 3.22, 0.576, 0.121, 0.121, 0.018, '#f4f1e6', 12, -0.18)
  }
}

const paint = '#e64639',
  brass = 'metal:#b89859'
function door(k: Kit) {
  const x = 0.686
  for (const u of [0.156, 1.22]) k.box(u, 1.308, 0.023, 0.121, 2.595, 0.142, paint)
  for (const y of [2.09, 2.51]) k.box(x, y, 0.025, 1.02, 0.105, 0.134, paint)
  k.box(x, 0.22, -0.02, 0.96, 0.422, 0.112, paint)
  k.box(x, 0.317, 0.045, 0.421, 0.116, 0.028, brass)
  k.box(x, 0.316, 0.062, 0.319, 0.057, 0.017, '#3f3226')
  bevel(k, x, 0.131, 0.059, 0.807, 0.143, 0.02, 0.023, '#b5302a')
  k.box(x, 0.005, -0.006, 1.13, 0.044, 0.256, 'stone:#b6aca0')
  k.box(1.114, 1.19, 0.046, 0.042, 0.123, 0.05, brass)
  for (const u of [0.267, 1.104]) k.box(u, 1.22, -0.017, 0.129, 1.61, 0.108, paint)
  k.box(x, 1.951, -0.017, 0.78, 0.159, 0.108, paint)
  sheet(k, 0.318, 1.05, 0.403, 1.891, -0.02, 'plateGlass:#dde6e9')
  sheet(k, 0.197, 1.18, 2.128, 2.475, -0.02, 'plateGlass:#dde6e9')
  // The red and gold couplets are seasonal. Suggest the ink and paper
  // pattern without guessing the complete inscription or opening times.
  for (const u of [0.428, 0.944]) {
    const left = u < x
    sheet(k, u - 0.109, u + 0.109, 0.419, 1.761, 0.002, '#dc3722')
    for (const s of [-1, 1])
      sheet(k, u + 0.095 * s - 0.004, u + 0.095 * s + 0.004, 0.422, 1.747, 0.005, '#fbb450')
    for (let i = 0; i < 8; i++) {
      const v = u + 0.017 * Math.cos(i * 2 + (left ? 0 : 1))
      const y = 0.505 + i * 0.165
      const ink = i % 3 ? '#f6c85e' : '#ffe295'
      oval(k, v, y, 0.006, 0.134, 0.128, ink, i % 2 ? 4 : 8)
      oval(k, v, y, 0.009, 0.092, 0.084, '#c5311f', 6)
      oval(k, v, y, 0.012, 0.044, 0.07, ink, 4)
      oval(k, v + (i % 2 ? -0.053 : 0.051), y + 0.058, 0.013, 0.039, 0.027, ink, 6)
    }
  }
  k.box(x, 1.804, -0.004, 0.726, 0.137, 0.012, '#d83120')
  for (let i = -2; i <= 2; i++) oval(k, x + 0.126 * i, 1.805, 0.007, 0.086, 0.087, '#fcd276', 4)
  k.box(x, 1.565, -0.052, 0.269, 0.081, 0.011, '#e2dacf')
  sheet(k, 0.602, 0.77, 1.556, 1.572, -0.042, '#68574b')
}

// The two narrow picture menus have small dishes alongside short captions.
// The price lists beside them are printed on much lighter, plainer paper.
function menus(k: Kit) {
  const food = ['#a84223', '#ac8c46', '#dc812a', '#797e40', '#86513b']
  for (let i = 0; i < 4; i++) {
    const u = 1.4 + i * 0.211
    const bottom = [1.176, 1.17, 1.21, 1.193][i]
    const head = 1.785 - (i % 3) * 0.009
    sheet(k, u - 0.102, u + 0.102, bottom, head, -0.037, i < 2 ? '#fcf2dc' : '#f0efe8')
    sheet(k, u - 0.091, u + 0.073, head - 0.044, head - 0.021, -0.031, i < 2 ? '#b93822' : '#79916a')
    if (i < 2) {
      for (let j = 0; j < 6; j++) {
        const y = head - 0.09 - j * 0.091
        for (const side of [-1, 1]) {
          const x = u + side * 0.047
          oval(k, x, y, -0.029, 0.079, 0.049, '#7c6552', 8)
          oval(k, x, y + 0.005, -0.024, 0.065, 0.032, food[(j + side + 2 * i + 1) % 5], 7)
          sheet(k, x - 0.033, x + 0.026, y - 0.042, y - 0.033, -0.027, '#493f35')
        }
      }
    } else {
      for (let j = 0; j < 13; j++) {
        const y = head - 0.078 - j * 0.039
        const end = u + 0.038 - ((i + j * 7) % 5) * 0.012
        sheet(k, u - 0.082, end, y, y + 0.008, -0.027, j % 5 ? '#afa894' : '#968169')
        sheet(k, u + 0.044, u + 0.076, y, y + 0.009, -0.027, '#a99b87')
      }
    }
  }
}

// The window photograph shows the front table and banquette. Repeat
// the timber dado and upholstered seating as far as the service counter,
// stopping before the setback in the return wall.
function dining(k: Kit, width: number) {
  const x = (1.24 + width - 0.11) / 2,
    w = width - 1.35
  const oak = '#825032'
  k.at(width / 2, 0, 0.012, 0, () => lining(k, width - 0.117, 3.25, 6.574, '#bdb5a5', '#655c54'))
  for (const u of [0.123, width - 0.123]) {
    k.box(u, 0.567, -3.272, 0.047, 1.138, 6.481, '#5e4030')
    k.box(u, 1.16, -3.272, 0.082, 0.081, 6.481, oak)
  }
  k.box(0.711, 1.21, -6.492, 0.951, 2.44, 0.035, '#48392f')
  k.box(x, 0.567, -6.448, w, 1.138, 0.087, '#5e4030')
  k.box(x, 1.16, -6.41, w, 0.081, 0.124, oak)
  k.box(2.014, 1.26, -6.388, 1.333, 2.55, 0.065, '#42362d')
  for (const u of [1.344, 2.695]) k.box(u, 1.26, -6.349, 0.068, 2.564, 0.084, oak)
  for (const u of [3.018, 3.53, 4.034]) {
    k.box(u, 1.876, -6.403, 0.469, 0.973, 0.088, '#695749')
    k.box(u, 1.876, -6.352, 0.411, 0.914, 0.019, 'glass:#5a5146')
  }
  k.at(2.253, 0, -5.575, 0, () => {
    counter(k, 2.049, '#77372b', oak)
    // Stacked bamboo steamers and a pair of teacups at the pass.
    for (let i = 0; i < 3; i++) {
      k.cyl(-0.649, 0.982 + 0.089 * i, 0, 0.179, 0.175, 0.084, '#d3a566', 12)
      k.cyl(-0.649, 1.019 + 0.089 * i, 0, 0.188, 0.188, 0.021, '#936235', 12)
    }
    for (const u of [-0.231, -0.073]) k.cyl(u, 0.992, 0.096, 0.061, 0.042, 0.104, white, 8)
  })
  for (const z of [-2.338, -4.051]) {
    k.at(3.948, 0, z, -Math.PI / 2, () => banquette(k, 1.669, '#983035'))
    k.at(3.17, 0, z, -Math.PI / 2, () => diningTable(k, 1.171, oak))
    k.cyl(3.17, 2.796, z, 0.012, 0.012, 0.91, iron, 6)
    k.cyl(3.17, 2.289, z, 0.071, 0.136, 0.107, '#91613c', 10)
    k.cyl(3.17, 2.231, z, 0.133, 0.133, 0.018, 'light:#ffd698', 10)
  }
  k.box(3.94, 0.18, -0.823, 0.576, 0.36, 1.206, '#59362b')
  k.box(3.94, 0.447, -0.823, 0.64, 0.174, 1.23, '#802124')
  k.box(4.183, 0.893, -0.83, 0.14, 0.78, 1.22, '#983035')
  k.box(3.92, 0.819, -0.296, 0.59, 0.595, 0.126, '#a63234')
  k.box(3.92, 1.119, -0.281, 0.617, 0.047, 0.145, '#c85045')
  for (const u of [3.766, 4.014])
    k.box(u, 0.935, -0.214, 0.272, 0.327, 0.047, u < 3.9 ? '#b53934' : '#c2473f', 0.14)
  const t = 3.19
  k.box(t, 0.795, -0.83, 0.954, 0.069, 0.81, oak)
  k.cyl(t, 0.418, -0.83, 0.054, 0.084, 0.758, iron, 8)
  for (const u of [2.362, 2.834]) {
    k.box(u, 0.476, -0.445, 0.425, 0.06, 0.35, '#513022')
    k.box(u, 0.93, -0.267, 0.455, 0.087, 0.061, oak)
    for (const side of [-1, 1]) k.box(u + side * 0.184, 0.225, -0.589, 0.038, 0.45, 0.038, oak)
    for (let i = -2; i <= 2; i++) {
      const side = Math.abs(i) === 2
      k.box(u + i * 0.094, side ? 0.505 : 0.71, -0.27, side ? 0.036 : 0.023, side ? 0.962 : 0.456, 0.028, oak)
    }
  }
  for (const u of [2.896, 3.345]) {
    k.cyl(u, 0.845, -0.783, 0.112, 0.087, 0.028, white, 10)
    k.cyl(u, 0.907, -0.726, 0.053, 0.039, 0.114, '#dfdbcf', 8)
  }
  for (const u of [1.86, t]) {
    k.cyl(u, 2.748, -1.157, 0.009, 0.009, 1.004, iron, 6)
    k.cyl(u, 2.246, -1.157, 0.06, 0.109, 0.097, '#91613c', 10)
    k.cyl(u, 2.196, -1.157, 0.098, 0.099, 0.017, 'light:#ffd698', 10)
  }
  menus(k)
  // A large central paper diamond flanked by two smaller red and gilt knots.
  for (const u of [2.34, 2.94, 3.54]) {
    const size = u === 2.94 ? 0.331 : 0.196
    k.box(u, 1.681, -0.032, size, size, 0.012, '#bf2d2d', 0, 0, Math.PI / 4)
    k.box(u, 1.681, -0.022, size * 0.82, size * 0.82, 0.012, '#dfaa4f', 0, 0, Math.PI / 4)
    k.box(u, 1.681, -0.012, size * 0.73, size * 0.73, 0.012, '#a42329', 0, 0, Math.PI / 4)
    if (u === 2.94)
      k.sign(u, 1.681, -0.002, 0.178, 0.178, '春', 'transparent', '#f7cb66', 0, {
        font: '"Microsoft YaHei","Noto Sans CJK SC",sans-serif',
        border: false,
        height: 0.91,
      })
    else {
      for (const y of [1.552, 1.812]) {
        oval(k, u, y, -0.022, 0.235, 0.149, '#e58755')
        oval(k, u, y, -0.013, 0.185, 0.124, '#fbd78a')
        for (const side of [-1, 1]) oval(k, u + 0.054 * side, y, -0.007, 0.044, 0.085, '#be3c2b', 4)
      }
      oval(k, u, 1.681, -0.003, 0.096, 0.09, '#ffd482', 8)
    }
  }
  // A narrow hanging fringe across the top and the inside glazing bead
  // give the otherwise frameless window its front plane at street level.
  for (let i = 0; i < 7; i++) {
    const u = 1.655 + i * 0.373
    const y = i % 2 ? 2.282 : 2.334
    sheet(k, u - 0.004, u + 0.004, y, 2.503, -0.07, brass)
    oval(k, u, y, -0.066, 0.115, 0.123, '#ce4932', 8)
    oval(k, u, y, -0.061, 0.072, 0.09, '#f9bb67', 4)
  }
  panel(k, 1.232, width - 0.108, -0.28, 0.565, 0.049, coat('painted:#f0ede7'), 0, 0.68, 1)
  bevel(k, x, 1.55, 0.059, w - 0.052, 1.916, 0.029, 0.045, 'metal:#82766b')
  k.box(x, 0.586, -0.097, w, 0.05, 0.223, oak)
  k.box(x, 0.581, 0.031, w + 0.097, 0.067, 0.188, paint)
  k.box(x, 2.538, 0.043, w + 0.055, 0.108, 0.125, paint)
  k.box(width - 0.137, 1.554, 0.024, 0.065, 1.95, 0.086, paint)
  sheet(k, 1.24, width - 0.112, 0.58, 2.556, 0.016, 'plateGlass:#e4ecee')
}

function shop(k: Kit, width: number, unit: Unit) {
  if (unit === 68) return cafe(k, width)
  if (unit === 64) {
    const mid = width / 2
    k.box(mid, -0.184, -0.751, width - 0.122, 0.368, 1.55, '#655c54')
    k.box(mid, 3.282, -0.758, width - 0.121, 0.064, 1.51, '#c7c3b8')
    k.box(mid, 1.625, -1.531, width - 0.116, 3.25, 0.062, '#705342')
    for (const side of [0.037, width - 0.037]) {
      k.box(side, 1.625, -0.77, 0.06, 3.25, 1.5, '#bdb5a5')
      k.box(side, -0.18, -0.081, 0.084, 0.36, 0.187, '#84786a')
    }
    return clothing(k, width)
  }
  for (const side of [0.05, width - 0.05]) {
    k.box(side, 1.296, 0.018, 0.102, 2.605, 0.148, white)
    k.box(side, 3.38, -1.298, 0.094, 0.158, 2.672, 'metal:#78787a')
  }
  board(k, width)
  door(k)
  dining(k, width)
}

// Extend the Mill Road flags only across the shallow forecourts. The public
// band ends at 2.95 + 1.88 m from the centreline, with no raised kerb here.
// Project both ends along a common normal, tucking 7 cm under the band.
function apron(k: Kit, a: Vec2, b: Vec2) {
  const span = Math.hypot(45.6, 29)
  const nx = 29 / span,
    nz = -45.6 / span
  const sill = ([x, z]: Vec2): Point => [x, -0.041, z]
  const lip = ([x, z]: Vec2): Point => {
    const reach = (1227.8 - x) * nx + (361.8 - z) * nz - 4.76
    return [x + reach * nx, -0.041, z + reach * nz]
  }
  terrain(k, () => {
    k.tri(sill(a), lip(a), lip(b), 'pavement:#cbc5b9')
    k.tri(sill(a), lip(b), sill(b), 'pavement:#cbc5b9')
  })
}

export function millSpring(k: Kit, site: Feature, unit: Unit) {
  const edge = front[unit]
  const points = site.points
  if (k.scope !== 'building') apron(k, points[edge], points[edge + 1])
  const plan = [...points.slice(edge), ...points.slice(0, edge)].map((p) => toLocal(row, p))
  const level = k.scope === 'building' ? 0 : walkHeight(1263.09, 390.89) - foundationLevel(site)
  k.at(row.x, level, row.z, Math.atan2(-row.dz, row.dx), () => {
    range(k, plan, unit)
    roofDetails(k, unit)
    on(k, plan[0], plan[1], (w) => shop(k, w, unit))
  })
  return true
}
