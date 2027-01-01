import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'
import { axis } from './ansteyFarm'

// At Trumpington +X runs along the stands, +Z towards the bus lane.
// The mapped footprint follows the eaves and crosses the path behind
// the waiting room. Keep the glazing and the locked wing inside it.
export const terminal = axis([-678.7, 4021.7], 0.134138)
const p = terminal.at
export const south = 8.46,
  north = 1.727,
  divider = 7.42,
  wing = 26.5
export const sides: Vec2[] = [
  [-1.983, south],
  [-6.45, 12.917],
  [-14.286, 5.08],
  [-7.385, -1.821],
  [-5.521, -1.821],
  [-1.973, north],
]
// One metre clear at each automatic door. The exact position of the
// entrance on the car park side is estimated. Leave the aisle open.
export const panes: [Vec2, Vec2][] = [
  ...sides.slice(1).map((b, i): [Vec2, Vec2] => [sides[i], b]),
  [sides[5], [-0.856, north]],
  [
    [0.216, north],
    [divider, north],
  ],
  [
    [divider, south],
    [0.216, south],
  ],
  [[-0.856, south], sides[0]],
]
export const seats = [
  [-7.471, 10.562, -Math.PI * 0.25],
  [-11.746, 6.294, -Math.PI * 0.25],
  [-10.103, 2.298, Math.PI * 0.25],
  [2.73, 7.555, 0],
]
export const counter = [6.853, 5.122]
export const vending = [4.356, 2.242]
const block = (x: number, z: number, w: number, d: number, a = 0) => plot(p(x, z), terminal.yaw + a, w, d)
const walls = panes.map(([[a, b], [c, d]]) =>
  block((a + c) / 2, (b + d) / 2, Math.hypot(c - a, d - b), 0.106, Math.atan2(b - d, c - a))
)
export const trumpingtonParkRideGround = new Map<string, OpenFloor>([
  [
    'w32857850',
    {
      solid: [
        ...walls,
        block((divider + wing) / 2, (south + north) / 2, wing - divider, south - north),
        block(27.67, 5.075, 2.34, 4.284),
        block(counter[0], counter[1], 1.135, 3.326),
        block(vending[0], vending[1], 2.142, 0.96),
        ...seats.map(([x, z, a]) => block(x, z, 2.11, 0.512, a)),
      ],
      ceilings: [
        [p(-16.95, 5.075), p(-6.45, -5.425), p(4.05, 5.075), p(-6.45, 15.575)],
        [p(-1.395, -0.37), p(28.082, -0.37), p(33.505, 5.075), p(28.082, 10.52), p(-1.395, 10.52)],
      ],
      walks: [[p(-0.32, north - 1.12), p(-0.32, south + 1.12)]],
    },
  ],
])

// The stop in the east bay leaves the pedestrian crossing and the
// entire through lane clear. Include both mirrors in its guard.
export const bus = {
  centre: p(21.878, 20.54),
  yaw: terminal.yaw + Math.PI / 2 - 0.02439,
  variant: 'blue' as const,
}
const solids: NonNullable<PlacePlan['solids']> = [['bus', plot(bus.centre, bus.yaw, 2.8, 10.5), 4.2]]

export const shades = [
  { frame: axis(p(-20.722, 13.117), terminal.yaw - 0.381), w: 5.528, d: 3.012, h: 2.83, top: 4.23 },
  { frame: axis(p(4.27, 12.8), terminal.yaw), w: 3.83, d: 3.39, h: 2.74, top: 3.93 },
]
for (const [i, { frame, w, d, h }] of shades.entries()) {
  for (const x of [-w / 2, w / 2])
    for (const z of [-d / 2, d / 2])
      solids.push(['canopy-' + i + '-' + x + '-' + z, plot(frame.at(x, z), frame.yaw, 0.143, 0.143), h])
}

export const lamps: Vec2[] = [
  [-18.32, 16.314],
  [-1.18, 14.742],
  [13.61, 15.53],
]
export const bollards: Vec2[] = [
  [-24.653, 8.713],
  [-22.743, 8.759],
  [-19.043, 8.616],
  [-17.269, 7.309],
  [-15.47, 5.982],
]
export const bins: Vec2[] = [
  [-11.267, 12.837],
  [11.723, 12.426],
  [6.59, 10.893],
]
export const benches: Vec2[] = [
  [-12.415, 8.601],
  [4.241, 9.344],
  [9.731, 9.326],
  [15.389, 9.312],
]
export const screens: [number, number, number][] = [
  [-16.965, 10.783, -1.218],
  [3.403, 12.12, 1.57],
]
export const machines: Vec2[] = [
  [-11.221, 11.303],
  [-10.345, 11.402],
]
export const help = p(-14.283, 16.61)
export const stand = p(-8.486, 16.022)
export const shelter = p(9.553, 16.274)
export const rails = [
  [-19.964, -15.302],
  [-13.47, -9.24],
  [-7.55, -3.45],
]
export const railZ = 16.975

lamps.forEach(([x, z], i) => solids.push(['lamp-' + i, post(p(x, z), 0.162), 7.83]))
bollards.forEach(([x, z], i) => solids.push(['bollard-' + i, post(p(x, z), 0.156), 0.886]))
bins.forEach(([x, z], i) => solids.push(['bin-' + i, post(p(x, z), 0.563), 1.071]))
benches.forEach(([x, z], i) =>
  solids.push(['seat-' + i, block(x, z, 2.165, 0.641, i === 0 ? -Math.PI * 0.25 : 0), 2.067])
)
screens.forEach(([x, z, a], i) => solids.push(['screen-' + i, block(x, z, 1.893, 0.106, a), 2.541]))
machines.forEach(([x, z], i) => solids.push(['machine-' + i, block(x, z, 0.629, 0.511), 1.739]))
rails.forEach(([a, b], i) => solids.push(['rail-' + i, block((a + b) / 2, railZ, b - a, 0.845), 0.768]))
solids.push(
  ['welcome', plot(p(-14.449, 16.49), terminal.yaw - 2.2, 0.894, 0.535), 2.142],
  ['stop', plot(stand, terminal.yaw - 0.42, 0.709, 0.128), 2.391],
  ['shelter', block(9.553, 15.517, 4.255, 0.111), 2.557],
  ['poster', block(11.616, 16.274, 0.137, 1.625), 2.557],
  ['return', block(7.487, 16.274, 0.121, 1.625), 2.557],
  ['shelter-seat', block(9.553, 15.941, 2.11, 0.512), 0.483]
)

// Follow the grass island w840501101. Turn back into the grass
// before the crossing and never put a rail on the paved walk.
export const verge = [
  p(-39.832, 30.944),
  p(-43.436, 34.813),
  p(-44.408, 41.104),
  p(-41.253, 47.086),
  p(-34.226, 49.027),
]
export const backRail = [p(-38.41, 30.017), p(1.843, 29.988), p(2.631, 31.523), p(12.62, 31.713)]
export default {
  bounds: [-718, 4014, -641, 4076],
  solids,
  walls: [
    ['loop', verge, 0.161, 0.641],
    ['boarding', backRail, 0.139, 1.123],
  ],
} satisfies PlacePlan
