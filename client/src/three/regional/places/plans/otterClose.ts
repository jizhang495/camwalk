import type { PlacePlan } from '../../places'
import { bushes, guards, plot, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'
import { entry, gardenFronts, range, type House, type Range } from './avalonMeadows'

// The outer edge of the houses turns twice between the end of
// the lane and the wide gate of Greenway House.
export const edge = axis([-820.011, 3514.716], -2.273)
const p = edge.at
const y = edge.yaw
const north = range(p(5.951, 2.843), y, 8.948, 8.442, 5.466, 9.548)
const garage = range(p(13.79, 2.336), y, 6.732, 8.094, 3.065, 7.69)
const close = (x: number, lift: number) => {
  const roof = range(p(x, 2.521), y, 6.064, 8.877, 5.136, 8.608, lift)
  const link = range(p(x - 4.943, 2.511), y, 3.822, 6.17, 5.136, 7.505, lift)
  return { roofs: [roof, link], doors: [entry(roof, 1.254, -1, 2.17, 0.981)] }
}

// Four doors in a pair of stepped roofs. The nearest end door
// faces the short return pavement and the three others face the park.
const first = range(p(53.783, 10.302), y, 8.798, 9.436, 5.824, 10.675, 0.117)
const last = range(p(62.581, 10.899), y, 8.798, 9.436, 5.823, 10.66, -0.146)
const sideDoor = {
  ...axis(first.at(-first.width / 2, -1.722), y - Math.PI / 2),
  lift: first.lift,
  side: 1,
  width: 1.914,
  reach: 0.709,
}
const terrace: House = {
  roofs: [first, last],
  doors: [sideDoor, entry(first, 1.027, 1), entry(last, -3.717, -1), entry(last, 1.041, 1)],
}

// The return is as tall as the park elevation. At the crossing,
// carry its ridge to the main ridge but stop the walls at the join.
const west = range(p(83.431, 11.861), y, 19.826, 9.342, 9.093, 13.468)
const south = range(p(93.344, -8.452), y + Math.PI / 2, 21.942, 9.601, 9.093, 13.468)
function uprights(body: Range) {
  const x = body.width / 2 - 1.514
  const columns = [-x * 0.618, 0, x * 0.618].map((u) => plot(body.at(u, 0.977), body.yaw, 0.107, 0.106))
  const outside = [-1, 1].flatMap((s) =>
    [-1, 1].map((t) => plot(body.at(s * x + t * 1.416, 1.306), body.yaw, 0.117, 0.119))
  )
  return [...columns, ...outside]
}
export const houses = {
  w453551419: { roofs: [north, garage], doors: [entry(north, 0.273, -1, 2.417, 0.961)] },
  w453548760: close(26.443, -0.027),
  w453548761: close(36.329, 0.027),
  w453551420: terrace,
  w453551424: { roofs: [west, south], doors: [], projections: [west, south].flatMap(uprights) },
}
export const otterCloseGround = gardenFronts(houses)

// Short forecourts along the carriageway give way to a narrow path
// at the terrace. Keep the walkway through to the open gateway.
export const yards: Yard = {
  paving: [
    { ring: plot(p(13.948, 3.855), y, 5.866, 3.164), finish: 'herringbone:#a39786', y: 0.012 },
    ...[21.618, 32.103].map((x) => ({
      ring: plot(p(x, 3.931), y, 3.277, 3.241),
      finish: 'castConcrete:#aaa797',
      y: 0.007,
    })),
    ...[54.814, 58.864, 63.622].map((x) => ({
      ring: plot(p(x, 11.839), y, 1.412, 2.598),
      finish: 'flags:#b9ac99',
      y: 0.011,
    })),
    { ring: plot(p(49.021, 10.178), y, 1.68, 3.886), finish: 'flags:#a39a89', y: 0.011 },
  ],
  edges: [
    {
      kind: 'privet',
      line: [p(48.006, 15.682), p(66.841, 16.113)],
      height: 0.932,
      depth: 0.973,
      tint: '#69823b',
    },
    {
      kind: 'privet',
      line: [p(66.983, 12.143), p(66.918, 11.35), p(66.872, 4.854)],
      height: 1.114,
      depth: 0.681,
      tint: '#718238',
    },
    {
      kind: 'privet',
      line: [p(76.766, 13.082), p(79.355, 13.146)],
      height: 0.926,
      depth: 0.715,
      tint: '#63733a',
    },
    {
      kind: 'privet',
      line: [p(81.721, 13.322), p(87.439, 13.719)],
      height: 0.963,
      depth: 0.697,
      tint: '#718243',
    },
    {
      kind: 'privet',
      line: [p(89.69, 13.674), p(94.92, 13.719)],
      height: 1.027,
      depth: 0.711,
      tint: '#526b36',
    },
    {
      kind: 'hedge',
      line: [p(2.45, 14.772), p(18.17, 15.342), p(31.093, 15.772), p(42.742, 15.961)],
      height: 1.035,
      depth: 1.123,
      tint: '#748442',
    },
  ],
  shrubs: [
    ...[2.976, 4.101, 8.113, 27.371, 29.124, 36.991].map(
      (x) => [...p(x, 3.402), 0.69, '#738045'] as [number, number, number, string]
    ),
    ...[47.916, 49.112, 51.302, 54.893, 56.455, 60.138, 64.904, 65.962].map(
      (x) => [...p(x, 11.911), 0.863, '#616e38'] as [number, number, number, string]
    ),
  ],
}
const { walls, solids } = guards(yards)
export default {
  homes: [...otterCloseGround.keys()],
  bounds: [-893, 3506, -823, 3579],
  walls,
  solids: [...solids, ...bushes(yards)],
  trees: [
    [...p(7.013, 22.937), 4.025, 2.964],
    [...p(30.96, 25.058), 4.836, 3.432],
    [...p(53.84, 28.618), 4.532, 3.486],
    [...p(69.128, 29.065), 5.21, 4.208],
    [...p(83.329, 30.387), 5.041, 3.818],
  ],
} satisfies PlacePlan
