import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// D10 B262. The first frame looks at the long north wall of the
// flats. Subsequent frames follow Green End Road around the bend.
// Local +Z points out of each front door.
// https://www.rightmove.co.uk/house-prices/details/09494c83-4ad2-44f0-b6e2-0c18d3ada87f
const flats = frameAt([2107.7, -2030], Math.atan2(0.4, -12.1))
// https://www.rightmove.co.uk/house-prices/details/e36791ed-60ec-4b71-9302-903d30d8a714
const gates = frameAt([2089.5, -2019.5], Math.atan2(-5.6, -3.6))
const glassYaw = Math.atan2(-5.3, -3.5)
const glass = frameAt([2080.8, -2006.2], glassYaw)
// https://www.rightmove.co.uk/house-prices/details/2138ee3b-6ba1-46fc-a96e-7fc75f64e447
const carportYaw = Math.atan2(-5.7, -3.3)
const gable = frameAt([2076.1, -1998.8], carportYaw)
// https://www.rightmove.co.uk/house-prices/details/9006914f-b0c4-452e-8066-eef40dfafd66
export const garden = frameAt([2066, -1982.3], Math.atan2(-4.8, -3))
// https://www.rightmove.co.uk/house-prices/details/fecbf380-821b-4c9b-bad9-0e517f299a6e
// https://www.rightmove.co.uk/house-prices/details/b1741e9c-0514-4f45-912c-f77b6f3067ba
const red = frameAt([2050.9, -1957.1], Math.atan2(-4.7, -3))
const lawn = frameAt([2044.6, -1943.9], Math.atan2(-4.8, -3.1))
// https://www.rightmove.co.uk/house-prices/details/91b8f4fc-50fa-435d-8232-85ffa46e14fd
const pavedYaw = Math.atan2(-4.5, -3.1)
const paved = frameAt([2038.3, -1930.4], pavedYaw)
// https://www.rightmove.co.uk/house-prices/details/f3a62838-e5f8-4f99-9ad4-4083112a541a
const storeYaw = Math.atan2(-4.5, -3.1)
const store = frameAt([2028.9, -1912.5], storeYaw)
const corner = frameAt([2022.2, -1899.3], Math.atan2(-4.6, -3.2))
const olive = '#7f903e'
const deep = '#607635'

export const gardens: Yard = {
  paving: [
    {
      ring: [flats(4.677, 0.023), flats(6.91, 0.023), flats(6.042, 6.112), flats(4.442, 6.002)],
      finish: 'flags:#bcae9d',
    },
    {
      ring: [flats(5.328, 1.352), flats(11.728, 1.352), flats(11.728, 2.731), flats(5.328, 2.731)],
      finish: 'flags:#bcae9d',
      y: -0.006,
    },
    {
      ring: [flats(9.859, 0.041), flats(11.719, 0.041), flats(11.719, 1.378), flats(9.859, 1.378)],
      finish: 'flags:#bcae9d',
    },
    {
      ring: [flats(14.578, 0.636), flats(18.264, -4.608), flats(20.081, -3.296), flats(16.243, 1.237)],
      finish: 'aggregate:#b69d85',
    },
    // The entrance path joins a paved strip outside the hedges. Carry it
    // past the timber fence to the existing Green End Road footway.
    {
      ring: [
        flats(4.427, 5.837),
        flats(8.274, 4.909),
        flats(11.684, 4.477),
        flats(13.338, 2.926),
        flats(16.053, -0.791),
        flats(19.202, -2.527),
        flats(26.215, -2.763),
        flats(25, -0.45),
        flats(19.475, -0.352),
        flats(17.572, 0.758),
        flats(14.947, 4.432),
        flats(12.724, 6.608),
        flats(8.674, 7.128),
        flats(4.401, 8.114),
      ],
      finish: 'asphalt:#9c968e',
      y: -0.043,
    },
    {
      ring: [gates(4.206, 0.632), gates(7.711, 0.632), gates(7.867, 9.862), gates(4.266, 9.862)],
      finish: 'flags:#ad9e8e',
      y: -0.004,
    },
    {
      ring: [gable(6.644, -5.944), gable(8.933, -5.944), gable(8.643, 4.012), gable(6.266, 4.012)],
      finish: 'asphalt:#988675',
      y: -0.005,
    },
    {
      ring: [garden(-2.933, 0.225), garden(2.184, 0.225), garden(2.224, 9.551), garden(-2.883, 9.551)],
      finish: 'herringbone:#b39a79',
      y: -0.005,
    },
    {
      ring: [garden(2.22, 2.287), garden(2.788, 2.287), garden(2.788, 9.113), garden(2.22, 9.113)],
      finish: 'aggregate:#69482d',
      y: -0.013,
    },
    {
      ring: [garden(4.711, 2.958), garden(5.411, 2.958), garden(5.411, 9.189), garden(4.711, 9.189)],
      finish: 'aggregate:#69482d',
      y: -0.013,
    },
    {
      ring: [red(4.286, 2.223), red(5.606, 1.932), red(5.621, 8.588), red(3.46, 6.487)],
      finish: 'aggregate:#91867f',
      y: -0.004,
    },
    {
      ring: [lawn(-0.772, 0.166), lawn(0.632, 0.166), lawn(0.85, 9.153), lawn(-0.675, 9.153)],
      finish: 'flags:#a39885',
      y: -0.004,
    },
    {
      ring: [lawn(1.643, 0.168), lawn(2.56, 0.168), lawn(2.811, 9.155), lawn(1.786, 9.155)],
      finish: 'flags:#aa9d88',
      y: -0.004,
    },
    {
      ring: [store(0.136, 0.945), store(1.768, 0.945), store(2.957, 6.439), store(0.04, 7.637)],
      finish: 'aggregate:#bea37c',
      y: -0.005,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [flats(-0.031, 1.235), flats(-0.134, 4.112), flats(3.56, 4.126)],
      height: 1.242,
      depth: 0.723,
      tint: deep,
    },
    {
      kind: 'privet',
      line: [flats(8.364, 4.339), flats(11.239, 4.071), flats(13.057, 2.643), flats(13.085, 0.138)],
      height: 1.637,
      depth: 0.932,
      tint: '#64793d',
    },
    { kind: 'board', line: [flats(13.108, 2.839), flats(15.878, -0.952)], height: 1.177, tint: '#6d5040' },
    { kind: 'board', line: [gates(0.045, 0.518), gates(0.076, 9.425)], height: 0.937, tint: '#b58655' },
    { kind: 'board', line: [gates(6.633, -3.719), gates(9.48, -3.69)], height: 1.814, tint: '#523828' },
    { kind: 'palings', line: [gates(8.004, 0.652), gates(8.033, 4.215)], height: 1.462, tint: '#846650' },
    { kind: 'board', line: [glass(6.378, -0.438), glass(8.709, -0.281)], height: 1.883, tint: '#4f3a2b' },
    {
      kind: 'hedge',
      line: [glass(-3.297, 0.814), glass(-3.173, 5.683)],
      height: 1.834,
      depth: 1.228,
      tint: deep,
    },
    {
      kind: 'privet',
      line: [gable(3.476, 1.329), gable(3.717, 8.251)],
      height: 0.602,
      depth: 0.554,
      tint: '#6c8837',
    },
    {
      kind: 'privet',
      line: [gable(-0.011, 8.286), gable(3.427, 8.321)],
      height: 2.522,
      depth: 0.943,
      tint: '#4a872a',
    },
    { kind: 'palings', line: [gable(-0.17, 8.833), gable(3.831, 8.833)], height: 1.156, tint: '#e1e1db' },
    { kind: 'board', line: [gable(8.758, 0.536), gable(8.564, 8.177)], height: 0.631, tint: '#887664' },
    { kind: 'board', line: [garden(-3.14, -0.512), garden(-0.023, -0.277)], height: 1.879, tint: '#533c31' },
    {
      kind: 'hedge',
      line: [garden(-3.42, 0.993), garden(-3.665, 9.057)],
      height: 1.174,
      depth: 0.773,
      tint: olive,
    },
    {
      kind: 'privet',
      line: [garden(5.641, 0.727), garden(5.656, 9.446)],
      height: 0.702,
      depth: 0.465,
      tint: '#6b852f',
    },
    { kind: 'wall', line: [garden(5.688, 9.441), garden(6.73, 9.445)], height: 0.593, tint: 'gault:#ba9970' },
    { kind: 'palings', line: [garden(12.33, 1.294), garden(12.339, 9.198)], height: 0.953, tint: '#83664b' },
    { kind: 'wall', line: [garden(11.47, 9.319), garden(12.625, 9.339)], height: 0.632, tint: 'gault:#c1a277' },
    { kind: 'board', line: [red(-3.183, -0.341), red(-0.082, -0.394)], height: 1.896, tint: '#634132' },
    { kind: 'board', line: [red(-2.371, -0.373), red(-2.358, 9.623)], height: 0.968, tint: '#67433c' },
    { kind: 'privet', line: [red(5.516, 1.539), red(5.487, 8.017)], height: 1.419, depth: 0.736, tint: olive },
    { kind: 'board', line: [lawn(-2.421, -0.236), lawn(-0.026, -0.272)], height: 1.828, tint: '#594535' },
    {
      kind: 'hedge',
      line: [lawn(-1.972, 0.777), lawn(-2.036, 9.141)],
      height: 1.45,
      depth: 0.956,
      tint: '#78813e',
    },
    {
      kind: 'privet',
      line: [lawn(5.632, 0.992), lawn(5.68, 8.941)],
      height: 1.315,
      depth: 0.764,
      tint: '#778938',
    },
    { kind: 'board', line: [paved(-3.193, 0.965), paved(-0.048, 0.453)], height: 1.806, tint: '#705745' },
    { kind: 'palings', line: [paved(-1.816, 0.775), paved(-1.588, 9.789)], height: 0.906, tint: '#916b47' },
    {
      kind: 'privet',
      line: [paved(5.537, 0.908), paved(5.591, 9.239)],
      height: 1.114,
      depth: 0.69,
      tint: '#748639',
    },
    {
      kind: 'hedge',
      line: [paved(11.553, 1.558), paved(11.742, 8.406)],
      height: 0.796,
      depth: 0.511,
      tint: '#776846',
    },
    {
      kind: 'privet',
      line: [store(6.801, 1.731), store(7.073, 7.822)],
      height: 0.982,
      depth: 0.618,
      tint: deep,
    },
    { kind: 'palings', line: [store(7.371, 3.616), store(7.442, 8.019)], height: 0.921, tint: '#d8d1ac' },
    {
      kind: 'privet',
      line: [corner(-0.089, 0.898), corner(-0.083, 8.491)],
      height: 1.139,
      depth: 0.742,
      tint: '#486032',
    },
  ],
  shrubs: [
    [...gates(8.019, 4.279), 0.756, '#677a37'],
    [...gates(8.059, 5.231), 0.754, '#904b37'],
    [...gates(8.094, 6.269), 0.783, '#667130'],
    [...gable(2.491, 2.97), 1.642, olive],
    [...gable(1.875, 3.804), 0.771, '#717637'],
    [...garden(3.062, 1.529), 0.487, '#674426'],
    [...garden(3.471, 1.601), 0.621, olive],
    [...garden(3.929, 1.558), 0.438, '#805039'],
    [...garden(4.184, 3.835), 0.753, '#ba8b27'],
    [...garden(5.362, 2.111), 0.753, '#4f7338'],
    [...garden(11.152, 1.122), 0.865, '#68843e'],
    [...red(2.826, 0.778), 0.611, '#6a6c39'],
    [...red(3.446, 0.882), 0.473, deep],
    [...red(4.971, 0.817), 0.65, olive],
    [...red(6.466, 4.26), 1.596, '#68803f'],
    [...red(7.511, 4.714), 1.037, '#476428'],
    [...lawn(4.645, 1.447), 0.879, '#5f712f'],
    [...lawn(5.254, 1.716), 1.493, deep],
    [...lawn(5.978, 2.645), 0.764, olive],
    [...lawn(6.017, 5.612), 0.788, '#7d7c28'],
    [...paved(4.982, 3.062), 0.624, '#557934'],
    [...paved(4.673, 4.273), 0.441, '#76653a'],
    [...store(1.936, 1.344), 0.653, '#666737'],
    [...store(0.642, 2.597), 0.713, '#803c35'],
    [...store(2.127, 4.239), 1.304, '#9b9e68'],
    [...store(0.202, 5.616), 0.853, '#606a2e'],
    [...store(0.042, 6.92), 1.523, '#536d26'],
  ],
  sheds: [
    {
      at: store(6.201, -2.733),
      yaw: storeYaw,
      size: [1.365, 4.182, 1.982, 2.432],
      walls: 'matte:#c1baa4',
      roof: 'matte:#6c6255',
      door: '#b9ae98',
    },
  ],
  bins: [
    [...red(11.595, -1.175), Math.atan2(-4.7, -3), '#324c77'],
    [...paved(-0.592, 1.688), pavedYaw, '#45413a'],
  ],
  cars: [
    { at: glass(1.746, 3.923), yaw: glassYaw - 0.109, paint: 3, scale: 0.898 },
    { at: gable(7.684, -2.096), yaw: carportYaw + Math.PI, paint: 1, scale: 0.887 },
  ],
}
const guard = guards(gardens)
export default {
  bounds: [2014, -2040, 2109, -1899],
  trees: [
    [...flats(7.083, 4.044), 9.774, 7.275],
    [...red(8.527, 6.188), 7.913, 5.812],
  ],
  walls: guard.walls,
  solids: [...guard.solids, ...bushes(gardens)],
} satisfies PlacePlan
