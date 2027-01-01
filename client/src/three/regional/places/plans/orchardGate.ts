import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// Widen slightly into the court. The two jambs follow the service way
// w870571510 between w870571512 outside and w870571511 inside.
export const driveYaw = Math.atan2(-4.3, 2.4)
export const drive = frameAt([410.3, -3355.7], driveYaw)
export const west: Vec2[] = [
  [410.3, -3355.7],
  drive(0.372, 0),
  drive(-0.082, -8.014),
  [412.3, -3370.3],
  [419.4, -3375.1],
  [415.2, -3381.4],
  [405.3, -3374.6],
  [405.8, -3373.7],
  [403.5, -3372.3],
]
export const streetYaw = Math.atan2(-14, 11.2)
export const street = frameAt([412.7, -3351.4], streetYaw)
export const busYaw = Math.atan2(18.6, 24)
export const bus = frameAt([423.9, -3337.4], busYaw)
const rise = street(11.584, 0)
const inner: Vec2 = [424.6, -3348.9]
export const front: Vec2[] = [
  drive(4.361, 0),
  [412.7, -3351.4],
  rise,
  inner,
  [419.3, -3355.3],
  drive(4.037, -7.658),
]
export const tall: Vec2[] = [
  rise,
  [423.9, -3337.4],
  [447.9, -3356],
  [446.2, -3358.1],
  [442.9, -3361.5],
  [433.9, -3354.5],
  [433.3, -3355.4],
  inner,
]
// Short path w870571517 leads to the recess below the boarded
// two-storey end. It does not carry on through the private court.
export const end: Vec2[] = [
  tall[3],
  bus(30.35, -4.444),
  bus(32.716, -4.444),
  bus(32.771, -2.788),
  [451.6, -3362.6],
  [444.3, -3371.7],
  [438.5, -3367.1],
  tall[4],
]
export const soffit = 2.567
export const porch = [end[0], end[3], end[2], end[1]]
export const bridge = [drive(0.214, 0.074), drive(4.512, 0.074), drive(4.141, -7.651), drive(-0.159, -8.007)]
export const orchardPassage = {
  corners: 19,
  ring: west.flat(),
  parts: [
    [...front.slice(0, 3), ...tall.slice(1, 4), ...end.slice(1), ...tall.slice(5, 7), ...front.slice(3)].flat(),
  ],
  above: [
    [soffit, 3.083, bridge.flat()],
    [soffit, 6.144, porch.flat()],
  ] as [number, number, number[]][],
}

const long = frameAt(west[8], Math.atan2(-16.6, 6.8))
export const fence = [bus(3.168, 3.84), bus(28.871, 4.492)]
export const boxes: [number, number, number, number][] = [
  [9.682, 6.385, 1.316, 1.483],
  [13.022, 5.906, 0.563, 1.128],
  [35.965, 4.234, 0.96, 1.448],
]
export const rack = [11.694, 12.87, 14.044]
export const lamp = bus(3.874, 5.398)
export const signs = [street(3.944, 5.679), street(5.991, 5.921)]
export const garden: Yard = {
  paving: [
    {
      ring: [
        long(-0.19, 0.411),
        long(17.949, 1.316),
        long(17.972, 3.23),
        long(4.432, 1.564),
        long(-0.209, 1.682),
      ],
      finish: 'asphalt:#8d817a',
      y: -0.017,
    },
    {
      ring: [street(-0.28, 1.281), street(16.608, 1.354), street(16.814, 6.024), street(1.272, 4.116)],
      finish: 'asphalt:#978e84',
      y: -0.016,
    },
    {
      ring: [street(15.023, -0.204), bus(2.517, -0.023), bus(2.437, 6.642), street(15.034, 5.924)],
      finish: 'flags:#b2a188',
      y: -0.012,
    },
    {
      ring: [
        drive(-1.66, -8.109),
        drive(9.145, -8.32),
        drive(8.843, -26.177),
        drive(-3.419, -25.864),
        drive(-6.736, -19.326),
      ],
      finish: 'herringbone:#ac9580',
      y: -0.018,
    },
    {
      ring: [bus(30.455, -4.455), bus(32.706, -4.455), bus(32.774, -1.706), bus(30.523, -1.694)],
      finish: 'flags:#c5b494',
      y: -0.017,
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [long(-0.064, 0.569), long(4.931, 0.567), long(17.792, 1.027)],
      height: 1.195,
      depth: 0.56,
      tint: '#526521',
    },
    {
      kind: 'leaves',
      line: [street(0.194, 1.293), street(7.339, 1.288)],
      height: 1.153,
      depth: 0.704,
      tint: '#526931',
    },
    {
      kind: 'leaves',
      line: [bus(3.547, 2.701), bus(10.494, 2.941)],
      height: 0.834,
      depth: 0.866,
      tint: '#607a3e',
    },
    {
      kind: 'leaves',
      line: [bus(34.147, 2.586), bus(36.993, 2.604), bus(38.014, 2.964)],
      height: 1.427,
      depth: 1.025,
      tint: '#607733',
    },
    {
      kind: 'hedge',
      line: [bus(17.488, 3.324), bus(26.489, 3.755)],
      height: 0.748,
      depth: 0.837,
      tint: '#708046',
    },
  ],
  shrubs: [
    [...street(8.278, 1.177), 0.757, '#8d8b46'],
    [...street(9.103, 1.257), 0.63, '#8b9554'],
    [...street(9.802, 1.092), 0.787, '#738240'],
    [...bus(27.661, 3.139), 0.933, '#a7aa3e'],
    [...bus(28.528, 2.934), 0.919, '#a7af47'],
    [...bus(26.633, 2.518), 0.759, '#778e49'],
    [...bus(33.765, 2.869), 0.832, '#747b35'],
    [...bus(35.224, 3.323), 0.69, '#6a8035'],
    [...bus(20.286, 2.518), 0.806, '#99a751'],
    [...bus(18.456, 3.987), 0.739, '#938a58'],
  ],
}
const { walls, solids } = guards(garden)
walls.push(['rail', fence, 0.157, 1.07])
solids.push(['lamp', post(lamp, 0.154), 5.291])
for (const [i, p] of signs.entries()) solids.push(['sign-' + i, post(p, 0.135), 3.067])
for (const [i, u] of rack.entries()) {
  const bike = i === 1
  solids.push([
    'cycle-' + i,
    plot(street(u + (bike ? 0.136 : 0), 2.242), streetYaw, bike ? 0.582 : 0.131, bike ? 1.828 : 0.777),
    bike ? 1.129 : 0.841,
  ])
}
for (const [u, d, w, h] of boxes) solids.push(['cabinet-' + u, plot(bus(u, d), busYaw, w, 0.415), h])
export default {
  homes: ['w262729090'],
  bounds: [400, -3384, 458, -3329],
  trees: [
    [...long(0.373, 1.864), 6.927, 5.199],
    [...long(10.457, 2.551), 5.992, 4.913],
    [...bus(6.756, 3.526), 6.198, 3.713],
    [...bus(28.701, 4.16), 4.184, 2.977],
  ],
  walls,
  solids,
} satisfies PlacePlan
