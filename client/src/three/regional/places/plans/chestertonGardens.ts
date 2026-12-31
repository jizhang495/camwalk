import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { bushes, guards, parked, type Yard } from '../../yardPlan'

// Positive Z is towards the viewer in each street study. Keep planted
// strips inside the gardens, leaving the full width of both access lanes.
const martins = frameAt([1662.2, -1617.7], -Math.atan2(5.1, 3.2))
const porch = frameAt([1670.3, -1603.9], -Math.atan2(6.5, 3.7))
const drive = frameAt([1538.9, -1590.9], Math.atan2(4.1, -2.6))
const row = frameAt([1553.7, -1582.8], -Math.atan2(2.4, -4.1))
const beds = frameAt([1485.4, -1608.8], Math.atan2(4.5, -2.5))
const bays = frameAt([1560.2, -1609.8], -Math.atan2(3.3, -5))
export const yucca = row(11.562, 2.42)

function shrub(at: Frame, u: number, z: number, h: number, tint: string): [number, number, number, string] {
  return [...at(u, z), h, tint]
}

// Narrow gravel strip through the slabs at No. 123. The trunk stands
// in the middle strip. Keep all three surfaces clear of the door path.
function treePaving(left: number, right: number, finish = 'flags:#c6bca8') {
  return {
    ring: [porch(left, 4.478), porch(right, 4.478), porch(right, 6.995), porch(left, 6.995)],
    finish,
    y: -0.018,
  }
}

export const grounds: Yard = {
  // The service lane stops short of the doors of Nos. 24–28. Continue
  // the gravel over that gap and the narrow walk along the house fronts.
  paving: [
    // The small square flags around the young tree in No. 123's lawn.
    // https://www.rightmove.co.uk/properties/92202786
    treePaving(-1.072, -0.065),
    treePaving(-0.065, 0.507, 'looseGravel:#c7b99f'),
    treePaving(0.507, 1.859),
    {
      ring: [martins(0.61, 7.14), martins(1.824, 7.14), martins(1.824, 7.884), martins(0.61, 8.015)],
      finish: 'herringbone:#b1a18f',
      y: -0.018,
    },
    {
      ring: [row(0.024, 0.104), row(3.1, 0.104), row(3.1, 2.736), row(0.024, 2.736)],
      finish: 'looseGravel:#b29d7a',
      y: -0.018,
    },
    {
      ring: [
        row(2.913, 1.761),
        row(2.913, 2.583),
        row(9.458, 2.55),
        row(10.84, 2.264),
        row(10.735, 1.486),
        row(9.295, 1.752),
      ],
      finish: 'aggregate:#a7a297',
      y: -0.018,
    },
  ],
  // 119 and 121 High Street look towards Martin's Stile Lane. The
  // fence ends before w437668381. Its upper boards show over the roses.
  // https://www.rightmove.co.uk/house-prices/details/347c72f6-5f14-4339-95b7-4a3c11748965
  edges: [
    {
      kind: 'leaves',
      line: [porch(6.979, 0.716), porch(6.517, 5.824)],
      height: 2.431,
      depth: 0.796,
      tint: '#5e7634',
    },
    // Low staggered hedge between the bays of Nos. 36 and 38.
    // https://www.rightmove.co.uk/house-prices/details/e723293b-a028-4760-9fc8-9600703131ec
    {
      kind: 'leaves',
      line: [bays(-0.378, 1.784), bays(-0.434, 7.114)],
      height: 1.041,
      depth: 0.779,
      tint: '#69823c',
    },
    { kind: 'palings', line: [martins(6.043, 0.544), martins(6.043, 6.661)], height: 1.473, tint: '#988160' },
    {
      kind: 'hedge',
      line: [martins(-3.613, 1.817), martins(-3.613, 6.152)],
      height: 1.655,
      depth: 0.573,
      tint: '#688640',
    },
    {
      kind: 'hedge',
      line: [row(-0.738, 1.223), row(-0.738, 5.91)],
      height: 1.889,
      depth: 0.684,
      tint: '#627c3c',
    },
  ],
  shrubs: [
    shrub(porch, 3.863, 0.813, 0.948, '#687d41'),
    shrub(porch, 4.503, 0.984, 0.681, '#587037'),
    shrub(porch, 4.984, 0.978, 0.61, '#708443'),
    shrub(porch, 5.485, 1.011, 0.648, '#65803c'),
    shrub(porch, 6.154, 0.865, 0.955, '#50643d'),
    shrub(porch, -0.58, 0.727, 0.649, '#817a42'),
    shrub(bays, -0.069, 1.662, 0.772, '#718947'),
    shrub(bays, -0.121, 3.085, 0.913, '#668338'),
    shrub(bays, 0.102, 4.315, 0.674, '#789450'),
    shrub(martins, 5.314, 2.343, 1.13, '#475d33'),
    shrub(martins, 4.525, 1.102, 0.633, '#697945'),
    shrub(martins, 2.439, 0.963, 0.727, '#85684b'),
    shrub(martins, -2.89, 2.093, 0.761, '#69834e'),
    shrub(martins, -2.607, 5.349, 1.183, '#7c914f'),
    shrub(row, 3.287, 0.671, 0.643, '#668043'),
    shrub(row, 4.091, 0.667, 0.402, '#7c954a'),
    shrub(row, 13.801, 2.466, 2.203, '#586d3e'),
    shrub(row, 13.159, 3.629, 1.694, '#566747'),
    shrub(row, 12.193, 1.789, 1.427, '#647958'),
    shrub(row, 11.973, 3.461, 0.643, '#586d3b'),
    shrub(beds, 5.112, 1.602, 0.557, '#688443'),
    shrub(beds, 5.129, 2.461, 0.535, '#62873b'),
    shrub(beds, 5.091, 4.047, 0.483, '#668336'),
    shrub(beds, 5.082, 4.864, 0.509, '#7b8e46'),
    shrub(beds, 5.151, 5.671, 0.448, '#85914f'),
    shrub(beds, 15.339, 1.734, 0.463, '#739244'),
    shrub(beds, 15.457, 2.488, 0.331, '#91a146'),
  ],
  // Park within the gravel drive at Nos. 16 and 18 as on 25 May 2022.
  // https://www.rightmove.co.uk/house-prices/details/6847cdeb-0e7e-4599-a4f6-2ba8c47b176c
  cars: [
    parked(drive(1.567, 2.397), drive(1.613, 4.168), 0, 0.9),
    parked(drive(6.454, 2.525), drive(6.388, 4.134), 2, 0.91),
  ],
}

const { walls, solids } = guards(grounds)
export default {
  bounds: [1478, -1624, 1675, -1576],
  walls,
  solids: [...solids, ...bushes(grounds)],
  trees: [
    [...porch(0.221, 5.572), 4.515, 1.982],
    [...martins(5.591, 3.733), 4.282, 1.251],
    [...martins(6.996, 2.588), 6.013, 4.74],
    [...row(13.867, 3.165), 5.432, 3.247],
    [...beds(5.128, 3.218), 5.522, 3.36],
    [...beds(15.427, 3.977), 5.88, 3.383],
  ],
} satisfies PlacePlan
