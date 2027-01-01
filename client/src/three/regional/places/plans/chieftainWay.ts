import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, merge, post, type Yard } from '../../yardPlan'

// Tylers, 45 Chieftain Way. The low end turns onto the vehicular
// return w205959042. Its two square tree pits sit behind the kerb.
export const yaw = Math.atan2(-1.3, -12.5)
export const coach = frameAt([294.6, -3474.2], yaw)
export const longYaw = Math.atan2(22.9, -2.3)
export const along = frameAt([305.4, -3452.1], longYaw)
export const stems = [2.021, 9.893]

// Fronts of 49, 85 and 89. The first two photographs show a
// hedge behind the kerb trees. The later view at 89 has black rails.
const peachFront = frameAt([271.3, -3471.5], Math.atan2(-0.6, -5.3))
export const cabinet = peachFront(0.197, 5.981)
const bend = frameAt([138.2, -3391.6], Math.atan2(-2.7, -3.1))
const turnYaw = Math.atan2(-1.3, -4.7)
const turn = frameAt([131.3, -3387.9], turnYaw)
const path = (at: typeof turn, x: number, d: number) => ({
  ring: [at(x - 0.615, 0.019), at(x + 0.615, 0.019), at(x + 0.615, d), at(x - 0.615, d)],
  finish: 'flags:#bcb09a',
  y: -0.013,
})
const stem = -1.127
const apron: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [peachFront(-6.912, 3.024), peachFront(-4.644, 3.025)],
      tint: '#4d5f35',
      height: 0.632,
      depth: 0.588,
    },
    {
      kind: 'leaves',
      line: [peachFront(-2.624, 3.025), peachFront(3.014, 3.04)],
      tint: '#555e37',
      height: 0.691,
      depth: 0.617,
    },
    {
      kind: 'leaves',
      line: [peachFront(5.08, 3.03), peachFront(8.136, 3.014)],
      tint: '#616737',
      height: 0.677,
      depth: 0.585,
    },
    {
      kind: 'leaves',
      line: [peachFront(10.227, 3.017), peachFront(11.799, 3.024)],
      tint: '#626638',
      height: 0.758,
      depth: 0.595,
    },
    {
      kind: 'rails',
      line: [bend(-0.075, 0.128), bend(-0.068, 2.914), bend(0.742, 2.929)],
      height: 0.951,
      tint: '#3b3d3b',
      depth: 0.164,
    },
    {
      kind: 'rails',
      line: [bend(2.459, 2.923), turn(-3.719, 2.884), turn(-2.224, 2.828)],
      height: 0.968,
      tint: '#373535',
      depth: 0.157,
    },
    {
      kind: 'rails',
      line: [turn(-0.589, 2.849), turn(2.628, 2.862)],
      height: 0.949,
      tint: '#322f2e',
      depth: 0.154,
    },
    {
      kind: 'rails',
      line: [turn(4.382, 2.861), turn(7.934, 2.886)],
      height: 0.949,
      tint: '#343131',
      depth: 0.149,
    },
    {
      kind: 'rails',
      line: [turn(9.632, 2.883), turn(13.954, 2.913)],
      height: 0.929,
      tint: '#312e2c',
      depth: 0.152,
    },
  ],
  paving: [
    {
      ring: [
        peachFront(stem - 0.544, 5.156),
        peachFront(stem + 0.544, 5.156),
        peachFront(stem + 0.544, 6.183),
        peachFront(stem - 0.544, 6.183),
      ],
      finish: 'gravel:#cfbd92',
      y: -0.005,
    },
    path(peachFront, -3.63, 3.41),
    path(peachFront, 4.047, 3.41),
    path(peachFront, 9.164, 3.41),
    {
      ring: [
        peachFront(-6.947, 3.394),
        peachFront(11.838, 3.387),
        peachFront(11.798, 5.218),
        peachFront(-6.934, 5.308),
      ],
      finish: 'asphalt:#a7988d',
      y: -0.017,
    },
    // The broad surfaced strip outside the short paths continues
    // to the public footway around the corner at 91.
    {
      ring: [bend(-0.084, 3.092), turn(-3.708, 3.072), turn(-3.708, 7.145), bend(0.043, 6.255)],
      finish: 'asphalt:#998f87',
      y: -0.016,
    },
    {
      ring: [turn(-3.708, 3.072), turn(13.985, 3.08), turn(13.908, 6.239), turn(-3.708, 7.145)],
      finish: 'asphalt:#998f87',
      y: -0.016,
    },
    path(bend, 1.584, 3.087),
    path(turn, -1.418, 3.083),
    path(turn, 3.452, 3.085),
    path(turn, 8.803, 3.093),
    {
      ring: [
        [238.92, -3468.84],
        [237.668, -3468.697],
        [237.407, -3470.988],
        [238.659, -3471.131],
      ],
      finish: 'flags:#c7bba7',
      y: -0.013,
    },
    {
      ring: [
        [232.39, -3466.31],
        [231.373, -3465.567],
        [229.723, -3467.826],
        [230.74, -3468.569],
      ],
      finish: 'flags:#c7bba7',
      y: -0.013,
    },
  ],
  sheds: [
    {
      at: turn(12.56, 1.651),
      yaw: turnYaw,
      size: [1.99, 1.666, 1.864, 2.083],
      walls: '#c0b7aa',
      roof: '#50433d',
      door: '#9e9787',
      glass: true,
    },
  ],
  bins: [
    [...turn(10.337, 1.67), turnYaw, '#354670'],
    [...turn(10.976, 1.546), turnYaw - 0.095, '#425246'],
  ],
  shrubs: [
    [...peachFront(-5.672, 1.809), 0.716, '#956659'],
    [...peachFront(-4.886, 2.042), 0.633, '#526343'],
    [...peachFront(-2.373, 1.194), 1.118, '#698244'],
    [...turn(-3.384, 2.272), 1.632, '#405733'],
    [...turn(-2.696, 2.159), 1.187, '#6a8245'],
    [...turn(0.421, 1.925), 1.053, '#806554'],
    [...turn(1.511, 2.147), 1.833, '#546d3d'],
    [...turn(2.062, 2.246), 1.441, '#426039'],
  ],
}

const court: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [along(0.187, 1.628), along(3.56, 1.637)],
      height: 0.636,
      depth: 0.794,
      tint: '#596f3d',
    },
    {
      kind: 'leaves',
      line: [along(5.218, 1.642), along(12.142, 1.628)],
      height: 0.651,
      depth: 0.801,
      tint: '#5e733e',
    },
    {
      kind: 'leaves',
      line: [along(13.977, 1.63), along(22.841, 1.608)],
      height: 0.732,
      depth: 0.83,
      tint: '#5b6f43',
    },
    {
      kind: 'leaves',
      line: [coach(-8.491, 1.772), coach(-0.512, 1.768)],
      height: 0.61,
      depth: 0.764,
      tint: '#43583a',
    },
    {
      kind: 'leaves',
      line: [coach(0.088, 1.675), coach(5.337, 1.696)],
      height: 0.563,
      depth: 0.893,
      tint: '#485e39',
    },
    {
      kind: 'leaves',
      line: [coach(6.831, 1.725), coach(12.537, 1.721)],
      height: 0.622,
      depth: 0.817,
      tint: '#4f623a',
    },
  ],
  paving: [
    {
      ring: [
        coach(-8.424, 2.151),
        coach(12.666, 2.144),
        coach(12.698, 5.079),
        coach(-5.457, 5.075),
        coach(-8.432, 4.342),
      ],
      finish: 'asphalt:#958d84',
      y: -0.017,
    },
    {
      ring: [coach(5.464, -0.062), coach(6.829, -0.064), coach(6.829, 3.041), coach(5.44, 3.042)],
      finish: 'flags:#d0c198',
      y: -0.008,
    },
    {
      ring: [along(3.723, 0.026), along(5.067, 0.022), along(5.065, 4.924), along(3.72, 4.937)],
      finish: 'flags:#c1b5a4',
      y: -0.013,
    },
    {
      ring: [along(12.35, 0.025), along(13.79, 0.018), along(13.808, 4.865), along(12.336, 4.881)],
      finish: 'flags:#c7bba7',
      y: -0.013,
    },
    {
      ring: [coach(0.174, -0.023), coach(5.396, -0.023), coach(5.393, 1.532), coach(0.203, 1.598)],
      finish: 'soil:#594633',
      y: -0.016,
    },
  ],
  shrubs: [
    [...coach(1.107, 0.928), 1.071, '#687845'],
    [...coach(2.158, 0.911), 1.382, '#537344'],
    [...coach(3.241, 0.747), 1.45, '#638046'],
    [...coach(4.026, 0.822), 1.07, '#6e804e'],
    [...coach(4.717, 0.933), 0.956, '#718758'],
  ],
}
export const edge = merge(court, apron)
const { walls, solids } = guards(edge)
walls.push(['projecting-bay', [peachFront(0.552, 0.217), peachFront(2.713, 0.217)], 0.432, 8.208])
solids.push(...bushes(edge), ['cabinet', post(cabinet, 0.208), 0.867])

export default {
  homes: [
    'w869928327',
    'w869928326',
    'w869928325',
    'w869928331',
    'w869928332',
    'w869928408',
    'w869928407',
    'w869928406',
    'w869928405',
    'w869928299',
    'w869928324',
    'w869928323',
  ],
  bounds: [116, -3481, 310, -3385],
  walls,
  solids,
  trees: [
    [...peachFront(stem, 5.674), 10.926, 6.244],
    [...coach(stems[0], 5.783), 8.272, 5.019],
    [...coach(stems[1], 5.586), 8.469, 5.023],
    // The first returns pick out three crowns on each of the two
    // apartment frontages beyond the photographed gable.
    [312.442, -3430.903, 5.74, 4.3],
    [311.872, -3437.453, 4.9, 3.88],
    [311.781, -3445.497, 6.1, 6.9],
    [310.497, -3454.192, 5.05, 4.328],
    [308.997, -3462.731, 5.243, 4.16],
    [307.723, -3470.728, 5.118, 5.31],
  ],
} satisfies PlacePlan
