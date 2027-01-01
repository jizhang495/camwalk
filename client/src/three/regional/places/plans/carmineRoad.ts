import type { PlacePlan } from '../../places'
import { bushes, guards, plot, type Edge, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'
import { entry, gardenFronts, range, type House } from './avalonMeadows'

// Local X follows Carmine Road south. The measured buildings run
// outside the house rectangles, especially on the shared wall at No 4.
// Keep the stoops and garden walls off the mapped footway.
const street = axis([-811.2, 3633.7], -2.05159)
const p = street.at
const y = street.yaw
const front = -5.679

function linked(x: number, depth: number, top: number) {
  const body = range(p(x + 3.461, front), y, 6.922, depth, 5.464, top)
  const bay = range(p(x + 8.776, front), y, 3.708, 6.124, 5.464, 7.811)
  const home: House = {
    roofs: [body],
    doors: [entry(body, 1.433, -1, 4.089, 0.916)],
    projections: [
      plot(body.at(-1.626, 0.274), y, 1.487, 0.568),
      plot(body.at(-0.093, 0.46), y, 0.789, 0.901),
      plot(body.at(3.069, 0.811), y, 0.086, 0.089),
    ],
  }
  return { home, bay }
}

// The room over each shutter is much shallower than the main roof.
// No 6 stops at the first ridge and leaves a passage beside No 4.
const two = linked(64.336, 9.316, 8.739)
const four = linked(53.706, 9.477, 8.503)
const short = range(p(47.997, front + 0.036), y, 9.543, 6.071, 5.296, 7.882)
const six: House = { roofs: [short], doors: [entry(short, 2.991, 1, 2.757, 0.797)] }
export const shutter = [two.bay, four.bay]

// The aerial shows three small perpendicular ridges on the south side
// of Charger Road. The survey locates each lower wing on one footprint.
const c = axis([-819.4, 3630.1], -0.41)
const north = c.yaw + Math.PI
const fronts = [0, 1, 2].map((i) => {
  const x = 30.971 + i * 7.978
  const lift = -0.219 + 0.178 * i
  const wall = range(c.at(x, 8.082), north, 4.934, 5.992, 5.137 - lift, 7.738 - lift, lift)
  const returnWall = range(c.at(x, 14.074), north, 4.934, 4.249, 5.137 - lift, 7.591 - lift, lift)
  const bay = range(c.at(x - 3.989, 8.082), north, 3.044, 5.992, 5.137 - lift, 7.738 - lift, lift)
  return { wall, returnWall, bay }
})
export const bays = fronts.map(({ bay }) => bay)
const terrace: House = {
  roofs: fronts.flatMap(({ wall, returnWall }) => [wall, returnWall]),
  doors: fronts.map(({ wall }) => entry(wall, 1.379, -1, 1.781, 0.561)),
  projections: bays.map((b) => plot(b.at(b.width / 2 - 0.111, -b.depth / 2), north, 0.222, b.depth)),
}
export const houses = {
  w453555804: four.home,
  w453555801: two.home,
  w453555797: six,
  w389556989: terrace,
}
export const carmineRoadGround = gardenFronts(houses)
for (const [id, bay] of [
  ['w453555801', two.bay],
  ['w453555804', four.bay],
] as const) {
  const floor = carmineRoadGround.get(id)!
  floor.solid.push(
    plot(bay.at(0, -0.086), y, bay.width, 0.172),
    plot(bay.at(bay.width / 2 - 0.088, -bay.depth / 2), y, 0.176, bay.depth)
  )
  floor.ceilings.push(plot(bay.at(0, -bay.depth / 2), y, bay.width, bay.depth))
}
const terraceFloor = carmineRoadGround.get('w389556989')!
for (const b of bays) terraceFloor.ceilings.push(plot(b.at(0, -b.depth / 2), north, b.width, b.depth))

const linkedHomes = [four.home, two.home]
function bed(home: House, a: number, b: number): Edge {
  const body = home.roofs[0]
  return {
    kind: 'wall',
    line: [body.at(a, 0.969), body.at(b, 0.969)],
    height: 0.636,
    depth: 0.218,
    tint: '#af8960',
    coping: '#bdb49b',
  }
}
export const yards: Yard = {
  paving: [
    ...shutter.map((b) => ({
      ring: plot(b.at(0, -2.513), y, b.width, 7.309),
      finish: 'herringbone:#a29888',
      y: 0.009,
    })),
    ...[...linkedHomes, six].map(({ doors: [d] }) => ({
      ring: plot(d.at(0, 0.571), y, 1.041, 1.204),
      finish: 'flags:#b6ac99',
      y: 0.012,
    })),
    ...bays.map((b) => ({
      ring: plot(b.at(0, -1.187), north, b.width, 9.539),
      finish: 'herringbone:#958e83',
      y: 0.008,
    })),
  ],
  edges: [
    ...linkedHomes.flatMap((h) => [bed(h, -3.382, 0.647), bed(h, 1.921, 3.386)]),
    bed(six, 3.523, 4.685),
    ...bays.map((b) => ({
      kind: 'board' as const,
      line: [b.at(-b.width / 2, -b.depth), b.at(b.width / 2, -b.depth)],
      height: 1.783,
      tint: '#936c45',
    })),
    ...[53.706, 64.336, 74.966].map((x, i) => ({
      kind: 'board' as const,
      line: [p(x, i === 0 ? -15.153 : -11.803), p(x, -19.815)],
      height: 1.831,
      tint: '#876548',
    })),
    { kind: 'board', line: [p(53.706, -19.815), p(74.966, -19.815)], height: 1.816, tint: '#8a6a4b' },
    { kind: 'board', line: [p(52.771, -7.183), p(53.706, -7.183)], height: 1.883, tint: '#986f43' },
  ],
  shrubs: [
    ...linkedHomes.flatMap(({ roofs: [b] }) =>
      [-2.944, -2.301, -1.687, -1.109, -0.533, 0.039, 2.378, 2.901].map(
        (x, i) =>
          [...b.at(x, 0.667), 0.701 + 0.122 * Math.sin(i * 1.671), '#64703f'] as [
            number,
            number,
            number,
            string,
          ]
      )
    ),
    [...short.at(4.061, 0.59), 0.937, '#678139'],
  ],
}
const { walls, solids } = guards(yards)
export default {
  homes: [...carmineRoadGround.keys()],
  bounds: [-843, 3644, -780, 3710],
  walls,
  solids: [...solids, ...bushes(yards)],
} satisfies PlacePlan
