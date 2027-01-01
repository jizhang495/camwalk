import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, type Edge, type Quad, type Yard } from '../../yardPlan'

// The eastern block is absent from the December 2026 import. At
// walking height John Sutton's January 2024 west approach and the
// Cheffins view from the east show six central columns of balconies,
// a pair of inset entrances and three upper balconies on the east end.
// https://www.geograph.org.uk/photo/7689436
// https://www.rightmove.co.uk/properties/96625137
// Estimate the heights and rear court. The west return follows the east.
// OS OpenMap Local, October 2026, used as an independent check.
// Contains OS data © Crown copyright and database rights 2026.
// https://osdatahub.os.uk/downloads/open/OpenMapLocal
export const front: Vec2[] = [
  [-789.822, 4323.602],
  [-746.647, 4333.582],
]
export const wide = 44.314
export const sideDepth = 8.813
export const depth = 10.983
export const back = 7.225
export const arm = 8.012
export const step = 0.906
export const pier = 11.814
export const stair = 2.268
export const recess = 1.983
export const high = 11.884
export const low = 9.116
export const landing = 11.26
const left = pier + stair,
  right = wide - left

function block(a: number, b: number, z: number, d: number): Quad {
  return [offset(front, a, z), offset(front, b, z), offset(front, b, d), offset(front, a, d)]
}

// Each recessed screen is still reached from the public paving.
// The same quads provide the collision outlines and level roofs.
export const wings: [Quad, number][] = [
  [block(0, pier, 0, -sideDepth), high],
  [block(pier, left, -recess, -sideDepth), landing],
  [block(left, right, 0, -sideDepth), high],
  [block(right, wide - pier, -recess, -sideDepth), landing],
  [block(wide - pier, wide, 0, -sideDepth), high],
  [block(arm, wide - arm, -sideDepth, -depth), high],
  [block(0, arm, -sideDepth, -depth - back), low],
  [block(wide - arm, wide, -sideDepth, -depth - back), low],
  [block(wide, wide + step, -depth, -depth - back), low],
]

const paving: NonNullable<Yard['paving']> = []
const shrubs: NonNullable<Yard['shrubs']> = []
export const rails: Edge[] = []
export const trees: [number, number, number, number][] = []
const street: Vec2[] = [
  [-768.6, 4361.8],
  [-797.5, 4337.3],
]
const walk: Vec2[] = [
  [-736.4, 4343.7],
  [-798.6, 4328.2],
]
const flags = 'flags:#ccbfab'
const mulch = 'aggregate:#806049'
const kerb = 'castConcrete:#c4b8a5'
export const shade: Vec2 = [-765.284, 4344.972]
export const shadeYaw = 0.441
export const stoneSeat = offset(walk, 16.094, -2.681)
export const seatYaw = 1.327
export const hoops = [14.872, 29.44].map((x) => offset(front, x, 1.371))
const grass = 'grass:#9a9a55'

function layer(ring: Vec2[], finish: string, y = -0.033) {
  paving.push({ ring, finish, y })
}

function fence(x: number, to: number) {
  rails.push({
    kind: 'rails',
    height: 1.097,
    line: [offset(front, x, 2.491), offset(front, to, 2.491)],
    depth: 0.132,
    tint: 'metal:#2e3031',
  })
}

// The beds run square to the path w1279993011. Their other ends
// follow the black cycle approach by w650349227. Keep the gaps as
// continuous pale pavement from one path to the other.
// Distance from station s on the footpath to the concrete margin.
function across(s: number) {
  return 30.929 - 0.49417 * s
}
function bedPoint(s: number, fraction: number) {
  return offset(walk, s, -0.834 - fraction * (across(s) - 0.834))
}
function apron(a: number, b: number, tint: string, y: number) {
  layer([bedPoint(a, 0), bedPoint(b, 0), bedPoint(b, 1), bedPoint(a, 1)], tint, y)
}
function bed(a: number, b: number, rows: number) {
  apron(a, b, mulch, -0.038)
  for (let i = 0; i < rows; i++) {
    const s = a + ((b - a) * (i + 0.62)) / (rows + 0.18)
    const n = Math.floor((across(s) - 1.57) / 1.342)
    for (let j = 0; j < n; j++) {
      const q = bedPoint(s + 0.164 * Math.sin(j * 2), (0.55 + j + 0.08 * Math.cos(i * j)) / (n + 0.12))
      const k = 7 * i + 19 * j
      shrubs.push([
        ...q,
        0.298 + (k % 5) * 0.054,
        k % 3 === 0 ? '#56603b' : k % 3 === 1 ? '#717c43' : '#7b8350',
      ])
    }
  }
}
function beds() {
  const outer = (s: number, d: number) => offset(street, s, d)
  // The pale concrete edging separates the mulch and cycleway.
  for (const [a, b] of [
    [4.4, 6.783],
    [6.783, 6.901],
  ]) {
    layer(
      [outer(2.144, a), outer(35.891, a), outer(35.891, b), outer(2.144, b)],
      a === 4.4 ? 'asphalt:#635e60' : kerb,
      a === 4.4 ? -0.028 : -0.021
    )
  }
  apron(25.885, 29.369, grass, -0.035)
  const foot = (s: number, d: number) => offset(walk, s, d)
  // A cross path by the shelter and a second bed towards the
  // cycleway. Their precise lengths are inferred from the east view.
  layer([foot(23.619, -0.834), foot(25.885, -0.834), foot(25.885, -12.46), foot(23.619, -12.46)], flags, -0.023)
  layer(
    [foot(10.568, -0.834), foot(12.741, -0.834), foot(12.741, -10.734), foot(10.568, -10.734)],
    flags,
    -0.023
  )
  layer(
    [foot(12.741, -1.247), foot(15.024, -1.247), foot(15.024, -10.202), foot(12.741, -10.472)],
    mulch,
    -0.038
  )
  for (let i = 0; i < 14; i++) {
    shrubs.push([...foot(13.372 + 0.938 * (i % 2), -1.843 - 0.609 * i), 0.463 + 0.049 * Math.sin(i), '#78824b'])
  }
  apron(29.369, 31.457, flags, -0.023)
  bed(31.457, 36.556, 4)
  apron(36.556, 39.281, flags, -0.023)
  bed(39.281, 43.187, 3)
  apron(43.187, 45.107, flags, -0.023)
  bed(45.107, 49.249, 3)
  apron(49.249, 50.954, flags, -0.023)
  bed(50.954, 54.648, 2)
  apron(54.648, 55.896, grass, -0.035)
  for (const [s, d, h, w] of [
    [34.547, -10.881, 4.512, 1.332],
    [41.919, 1.853, 3.923, 1.256],
    [46.124, -1.702, 3.925, 1.16],
    [52.916, -1.759, 3.742, 1.478],
    [31.923, -2.742, 4.228, 1.356],
    [18.363, -2.171, 3.625, 1.281],
    [13.304, -1.858, 4.272, 1.491],
  ]) {
    trees.push([...offset(walk, s, d), h, w])
  }
}

function entry() {
  layer(
    [
      offset(front, -0.476, -0.21),
      offset(front, wide + 0.364, -0.21),
      offset(walk, 11.981, 0.817),
      offset(walk, 57.182, 0.817),
    ],
    flags,
    -0.034
  )
  for (const [a, b] of [
    [-1.348, 10.969],
    [15.927, 28.387],
    [33.345, wide + 1.863],
  ]) {
    layer(block(a, b, 0.051, 2.514), grass, -0.021)
    fence(a, b)
    for (let i = a + 1; i < b - 0.9; i += 2.168) {
      shrubs.push([...offset(front, i, 2.031), 0.374 + 0.041 * Math.sin(i), '#536937'])
    }
  }
  for (const [e, w] of [
    [-1.348, 0],
    [wide + 1.863, wide + step],
  ]) {
    rails.push({
      kind: 'rails',
      height: 1.097,
      line: [offset(front, e, 2.491), offset(front, e, -depth - 4.718), offset(front, w, -depth - 4.718)],
      depth: 0.132,
      tint: 'metal:#2e3031',
    })
    layer(block(e, w >= wide ? wide : w, 0.026, -depth - 4.618), grass, -0.035)
  }
  for (const a of [pier, right]) {
    layer(block(a, a + stair, 0.136, -recess - 0.193), flags, -0.022)
  }
}

beds()
entry()
export const yards: Yard = { paving, shrubs }
const { walls, solids } = guards({ edges: rails })
for (const [i, [x, z]] of trees.entries()) {
  for (const side of [-1, 1]) {
    const at: Vec2 = [x + side * 0.333, z + side * 0.082]
    solids.push(['tie-' + i + (side < 0 ? '-west' : '-east'), plot(at, -0.242, 0.083, 0.083), 0.856])
  }
  if (i === 1) layer(plot([x, z], -0.242, 1.414, 1.364), mulch, -0.017)
}
for (const [i, [quad, h]] of wings.entries()) solids.push(['flats-' + i, quad, h])
solids.push(
  ['shelter', plot(shade, shadeYaw, 2.901, 0.757), 1.087],
  ['seat', plot(stoneSeat, seatYaw, 2.452, 0.578), 0.478]
)
for (const [i, q] of hoops.entries()) solids.push(['hoop-' + i, plot(q, -0.227, 0.884, 0.125), 0.803])

export default {
  bounds: [-795, 4304, -740, 4359],
  walls,
  solids,
  trees,
} satisfies PlacePlan
