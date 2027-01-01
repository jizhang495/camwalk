import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, merge, parked, plot, post, type Yard } from '../../yardPlan'

// The parking aprons of Graham Road are offset from the centreline of
// the service ways. The diagonal walk between them stays uninterrupted.
const row = frameAt([552.2, -3422.6], Math.atan2(15.8, -1.6))
const garageYaw = Math.atan2(-1.2, -10.2)
const garage = frameAt([570.1, -3463], garageYaw)
const streetYaw = Math.atan2(9.7, -1.2)
const street = frameAt([610.5, -3445.9], streetYaw)
const south = frameAt([613.6, -3425.5], Math.atan2(10.2, -1))
const inside = frameAt([577.8, -3460.1], Math.atan2(-19.2, 2.2))
const carport = frameAt([562.8, -3413.5], Math.atan2(8.1, -1.2))

function apron(at: Frame, a: number, b: number, d: number, start = 0, finish = 'herringbone:#a48877') {
  return { ring: [at(a, start), at(b, start), at(b, d), at(a, d)], finish, y: -0.023 }
}

export const pots: [number, number, number, string][] = [
  [0.611, 0.626, 0.331, '#536832'],
  [2.464, 0.343, 0.303, '#718039'],
  [2.98, 0.432, 0.288, '#7a7a39'],
  [3.35, 0.373, 0.199, '#657342'],
  [3.731, 0.379, 0.264, '#6a6942'],
  [4.147, 0.376, 0.26, '#516237'],
  [4.572, 0.411, 0.284, '#6f9057'],
  [5.372, 0.389, 0.241, '#637e4b'],
  [12.58, 0.483, 0.312, '#78854a'],
  [15.662, 0.549, 0.236, '#7e864b'],
]
export { row, streetYaw, garageYaw }
const southCourt: Yard = {
  paving: [
    apron(row, -0.289, 16.719, 8.754),
    { ...apron(row, 0.026, 16.602, 1.143, 0, 'flags:#bcaa96'), y: -0.017 },
    apron(carport, -0.247, 8.199, 2.672),
    apron(frameAt([541.2, -3411], Math.atan2(10.2, -1.3)), -0.016, 10.841, 15.738),
    apron(frameAt([584, -3421.3], garageYaw), -0.102, 6.339, 3.268),
    apron(frameAt([593.4, -3434.7], garageYaw), -0.114, 5.921, 4.284),
  ],
  edges: [
    {
      kind: 'wall',
      line: [row(-0.077, 0.087), row(-0.115, 2.474)],
      height: 1.913,
      depth: 0.26,
      tint: 'gault:#d0b689',
      coping: '#b69060',
    },
    {
      kind: 'board',
      line: [row(16.035, 0.021), row(16.193, -2.408), row(16.127, -9.754)],
      height: 1.819,
      depth: 0.122,
      tint: '#877663',
    },
  ],
  bins: [[...row(12.768, 1.017), streetYaw - 0.083, '#303d55']],
  shrubs: [
    [...row(2.649, 0.883), 0.524, '#718640'],
    [...row(15.629, 1.117), 0.506, '#78863a'],
    [...row(16.005, 2.319), 0.788, '#6a7746'],
  ],
}

export const hut = garage(11.96, -0.793)
export const pole = garage(-0.897, -5.865)
const northCourt: Yard = {
  paving: [
    apron(garage, -12.241, 14.683, 6.963),
    apron(garage, 14.683, 22.604, 7.591, -0.118),
    apron(inside, -0.044, 19.594, 4.132),
  ],
  edges: [
    {
      kind: 'leaves',
      line: [garage(-0.476, -5.697), garage(-0.542, -0.602)],
      height: 1.849,
      depth: 0.763,
      tint: '#5a7137',
    },
    {
      kind: 'board',
      line: [garage(13.766, 0.287), garage(13.712, -3.865), garage(18.476, -3.955)],
      height: 1.749,
      depth: 0.133,
      tint: '#a49477',
    },
  ],
  cars: [
    parked(garage(19.561, 3.009), garage(16.183, 3.009), 3, 1.015),
    parked(garage(19.57, 5.731), garage(16.214, 5.731), 1, 0.972),
  ],
  shrubs: [
    [...garage(-0.512, -0.304), 0.807, '#87923e'],
    [...garage(-0.637, -1.518), 0.837, '#657239'],
    [...inside(0.757, 0.605), 0.79, '#6b8535'],
    [...inside(1.441, 0.566), 0.718, '#657439'],
  ],
}

const frontage: Yard = {
  paving: [
    apron(street, -1.774, 28.171, 5.419, 2.593, 'asphalt:#a7816d'),
    apron(street, 4.16, 5.606, 2.848, 0, 'flags:#ac9476'),
    apron(street, 12.625, 14.284, 2.844, 0, 'flags:#b69977'),
    apron(street, 15.578, 17.189, 2.844, 0, 'flags:#a78e74'),
    apron(street, 23.219, 24.986, 2.913, 0, 'flags:#af9672'),
    apron(street, -2.917, -0.046, 3.496, -15.961, 'asphalt:#ad8472'),
    apron(street, -5.323, -1.127, -15.978, -21.889),
    apron(south, 0.109, 10.253, 5.694, 2.818, 'asphalt:#a27d6c'),
    apron(south, 4.411, 5.902, 3.051, 0, 'flags:#b39f83'),
  ],
  edges: [
    {
      kind: 'wall',
      line: [street(-1.309, -15.95), street(-1.367, -9.066), street(-1.361, -4.179), street(-0.236, -4.112)],
      height: 1.793,
      depth: 0.232,
      tint: 'gault:#dabb84',
      coping: '#a16549',
    },
    {
      kind: 'leaves',
      line: [street(-0.321, -3.836), street(-0.276, 2.193), street(3.919, 2.126)],
      height: 0.963,
      depth: 0.618,
      tint: '#74843a',
    },
    {
      kind: 'hedge',
      line: [street(5.839, 2.097), street(9.601, 2.083), street(9.953, 2.363), street(12.521, 2.419)],
      height: 1.011,
      depth: 0.546,
      tint: '#5c7630',
    },
    {
      kind: 'hedge',
      line: [street(14.363, 2.456), street(15.419, 2.45)],
      height: 0.991,
      depth: 0.536,
      tint: '#586b39',
    },
    {
      kind: 'leaves',
      line: [street(17.323, 2.413), street(19.977, 2.367), street(20.231, 2.092), street(23.177, 2.082)],
      height: 1.099,
      depth: 0.664,
      tint: '#738c39',
    },
    {
      kind: 'leaves',
      line: [street(25.064, 2.066), street(27.816, 2.031)],
      height: 1.136,
      depth: 0.668,
      tint: '#6c813a',
    },
    {
      kind: 'hedge',
      line: [south(0.128, 2.497), south(4.166, 2.452)],
      height: 1.09,
      depth: 0.646,
      tint: '#798636',
    },
    {
      kind: 'hedge',
      line: [south(6.069, 2.457), south(10.054, 2.446)],
      height: 1.054,
      depth: 0.621,
      tint: '#6a7830',
    },
  ],
}
export const railRuns = [
  [street(-0.773, -3.858), street(-0.722, 2.572), street(4.103, 2.529)],
  [street(5.682, 2.538), street(9.477, 2.533)],
]
export const garden = merge(southCourt, northCourt, frontage)
const { walls, solids } = guards(garden)
solids.push(['lamp', post(pole, 0.131), 4.728])
solids.push(['store', plot(hut, garageYaw, 3.215, 2.404), 2.936])
for (const [i, line] of railRuns.entries()) walls.push(['rail-' + i, line, 0.072, 1.116])
export default {
  homes: [
    'w869928192',
    'w869928193',
    'w206839961',
    'w206839967',
    'w206839955',
    'w430553387',
    'w869928207',
    'w869928208',
    'w869928209',
    'w869928210',
    'w869928196',
    'w869928198',
    'w869928199',
    'w206839957',
    'w206839958',
    'w206839960',
    'w206839962',
    'w206839963',
    'w206839964',
    'w206839966',
  ],
  bounds: [531, -3477, 620, -3406],
  trees: [
    [551.04, -3455.151, 5.961, 3.684],
    [562.062, -3440.95, 3.519, 2.761],
  ],
  walls,
  solids,
} satisfies PlacePlan
