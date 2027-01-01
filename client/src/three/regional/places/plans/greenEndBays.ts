import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// D10 B225. The four homes on the lawn turn away from Green End Road.
// Measurements start at the left corner of 135, by the path to its door.
// https://www.rightmove.co.uk/house-prices/details/8335d94e-1644-43d8-ac8e-303b49b34a2c
// https://www.rightmove.co.uk/house-prices/details/ebcd5370-b35f-4624-a0ff-dd7b5a42fa33
const lawn = frameAt([2060.8, -2030.9], Math.atan2(5.4, -2.2))

// North of Mace the hedge at 139, and the low store and row of bins
// between 143 and 145, interrupt the open parking. Leave the approach
// to each of the four entrance doors clear of the screens.
// https://www.rightmove.co.uk/house-prices/details/d3652532-8775-448a-a471-fb42d146b3f0
// https://www.rightmove.co.uk/house-prices/details/6d41dfb2-08fb-460e-bae5-d5dad0a3b098
const gravelYaw = Math.atan2(5.1, 3.1)
const gravel = frameAt([2038.2, -1995.1], gravelYaw)
const driveYaw = Math.atan2(5.1, 3)
const drive = frameAt([2032.1, -1985], driveYaw)
const green = '#436039'

export const gardens: Yard = {
  edges: [
    { kind: 'board', line: [lawn(5.813, 0.201), lawn(5.816, 7.914)], height: 0.825, tint: '#8d674c' },
    {
      kind: 'privet',
      line: [lawn(11.467, 0.183), lawn(11.469, 8.267)],
      height: 1.916,
      depth: 0.543,
      tint: '#667d36',
    },
    {
      kind: 'palings',
      line: [gravel(0.072, 0.226), gravel(0.134, 7.303)],
      height: 1.058,
      tint: '#526962',
    },
    {
      kind: 'palings',
      line: [gravel(-0.719, 7.303), gravel(0.739, 7.303)],
      height: 1.058,
      tint: '#526962',
    },
    {
      kind: 'privet',
      line: [gravel(5.748, 1.024), gravel(5.541, 7.498)],
      height: 1.794,
      depth: 0.763,
      tint: '#37532a',
    },
    {
      kind: 'privet',
      line: [drive(5.934, 2.19), drive(5.893, 6.594)],
      height: 1.026,
      depth: 0.789,
      tint: green,
    },
  ],
  sheds: [
    {
      at: drive(0.292, 5.286),
      yaw: driveYaw,
      size: [1.055, 2.027, 1.259, 1.412],
      walls: 'matte:#434c56',
      roof: 'matte:#3a4248',
      door: '#454e57',
    },
  ],
  shrubs: [
    [...lawn(-3.886, 1.986), 1.226, '#53642f'],
    [...lawn(-3.574, 2.722), 0.699, '#36552c'],
    [...lawn(-2.243, 0.412), 1.062, '#4a6537'],
    [...lawn(-1.18, 0.618), 0.764, green],
    [...lawn(0.346, 0.57), 0.468, green],
    [...lawn(1.918, 0.66), 0.449, '#596728'],
    [...lawn(4.871, 1.169), 0.72, '#425c32'],
    [...lawn(5.076, 2.055), 1.011, '#667639'],
    [...lawn(4.802, 2.833), 0.897, green],
    [...lawn(4.917, 3.989), 1.317, '#4c702d'],
    [...lawn(4.676, 5.088), 1.243, '#678134'],
    [...lawn(5.096, 5.751), 0.989, green],
    [...gravel(0.658, 0.331), 0.359, '#536b39'],
    [...gravel(2.095, 0.341), 0.466, '#697132'],
    [...gravel(5.187, 0.44), 0.446, green],
    [...drive(-5.619, 1.957), 1.361, '#6f7733'],
    [...drive(-5.712, 3.639), 1.572, green],
    [...drive(-5.559, 4.779), 1.042, '#6b7537'],
    [...drive(-2.545, 2.322), 0.884, '#54742f'],
    [...drive(11.617, 0.748), 1.093, '#364f29'],
    [...drive(2.26, 0.303), 0.418, '#4a632f'],
    [...drive(-3.078, 1.214), 0.742, green],
    [...drive(-4.231, 1.816), 0.652, '#516135'],
  ],
  bins: [
    [...gravel(0.522, 6.442), gravelYaw, '#24508a'],
    [...drive(-0.758, 6.941), driveYaw, '#292930'],
    [...drive(-0.091, 6.907), driveYaw + 0.032, '#195590'],
    [...drive(0.572, 6.898), driveYaw - 0.083, '#31633b'],
  ],
  cars: [{ at: drive(-3.819, 3.896), yaw: driveYaw, paint: 4, scale: 0.935 }],
}

const guard = guards(gardens)
export default {
  bounds: [2030, -2046, 2067, -1977],
  trees: [
    [...lawn(-2.386, 1.624), 8.492, 7.884],
    [...lawn(-7.235, 4.228), 8.274, 6.06],
  ],
  walls: guard.walls,
  solids: [...guard.solids, ...bushes(gardens)],
} satisfies PlacePlan
