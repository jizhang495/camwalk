import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// D10 B262, the five cottage gardens just round from Enniskillen Road.
// The brochure shows a garage with its studio in line behind. The EA
// survey distinguishes its long flat roof from mapped store w876585832.
// Keep the pedestrian way behind the cottages open to the drive.
// https://alto2-live.s3.amazonaws.com/LIBBrc2QFTr1GA5MGOIsOxYcJeg/xfnrP-ePUKEGHkydjjNIuLF7Xu4/Brochure/%5B0%5D/5T0ip-F4Zkm5pHm6k1xGpw.pdf#page=3
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
export const yaw = Math.atan2(-14.4, -13)
const front = frameAt([2000.2, -1876], yaw)
export const garage = { at: front(-1.714, -19.082), width: 3.073, depth: 9.361, top: 2.554 }
const wood = '#8f7756',
  shrubs = '#657a35'

// No. 178 has a gravel drive and pale timber palings. The next two low
// brick walls give way to privet up to the doors of the last pair.
// https://www.rightmove.co.uk/house-prices/details/382a0c36-194f-436f-9177-841a291cb57b
// https://www.rightmove.co.uk/house-prices/details/b1017b35-60ba-4ddd-b990-6abb03c6884e
export const cottages: Yard = {
  paving: [
    {
      ring: [front(-3.593, -14.824), front(-3.704, 4.723), front(-0.173, 4.706), front(-0.024, -14.824)],
      finish: 'looseGravel:#c2a574',
    },
    {
      ring: [front(-0.23, -12.973), front(-0.23, -11.783), front(19.417, -11.781), front(19.409, -12.954)],
      finish: 'aggregate:#998973',
    },
    {
      ring: [front(2.416, 0.026), front(2.426, 4.552), front(3.559, 4.53), front(3.577, 0.026)],
      finish: 'flags:#baa886',
    },
    {
      ring: [front(3.924, 0.013), front(4.145, 4.429), front(5.663, 4.42), front(5.68, 0.023)],
      finish: 'flags:#807a67',
    },
    {
      ring: [front(9.919, 0.022), front(10.201, 4.437), front(13.135, 4.432), front(13.24, 0.022)],
      finish: 'flags:#9d9278',
    },
    {
      ring: [front(17.663, 0.024), front(17.744, 4.476), front(19.339, 4.454), front(19.364, 0.024)],
      finish: 'aggregate:#94735c',
    },
  ],
  edges: [
    { kind: 'board', line: [front(-3.731, -14.598), front(-3.738, 2.867)], height: 1.337, tint: wood },
    {
      kind: 'palings',
      line: [front(-0.174, 0.341), front(-0.182, 2.988), front(2.307, 2.991)],
      height: 1.071,
      tint: '#9e8a65',
    },
    { kind: 'palings', line: [front(3.747, 2.994), front(3.728, 1.105)], height: 1.071, tint: '#9e8a65' },
    {
      kind: 'wall',
      line: [front(5.721, 2.987), front(7.785, 2.932), front(10.013, 2.916)],
      height: 1.106,
      tint: 'brick:#f1daba:#c6aa91:0.69',
    },
    {
      kind: 'wall',
      line: [front(7.776, 0.287), front(7.785, 2.971)],
      height: 1.158,
      tint: 'brick:#f1daba:#c6aa91:0.69',
    },
    {
      kind: 'privet',
      line: [front(11.636, 1.076), front(11.635, 2.682)],
      height: 1.71,
      depth: 0.54,
      tint: shrubs,
    },
    {
      kind: 'privet',
      line: [front(13.811, 2.579), front(17.468, 2.531)],
      height: 1.776,
      depth: 0.731,
      tint: '#839b37',
    },
    {
      kind: 'privet',
      line: [front(19.337, 0.541), front(19.269, 2.651)],
      height: 1.502,
      depth: 0.369,
      tint: '#778a35',
    },
  ],
  shrubs: [
    [...front(0.139, 1.312), 0.556, '#9b851a'],
    [...front(0.602, 2.363), 0.824, '#6b7128'],
    [...front(1.44, 2.368), 0.854, '#8f743f'],
    [...front(6.269, 1.936), 0.727, shrubs],
    [...front(6.941, 1.019), 0.433, '#8c583c'],
    [...front(8.478, 0.862), 0.823, '#716942'],
    [...front(9.508, 0.741), 0.699, '#5f6337'],
    [...front(14.717, 1.112), 1.428, '#5e6e33'],
  ],
  sheds: [
    {
      at: front(8.962, 2.06),
      yaw,
      size: [1.569, 0.836, 1.042, 1.387],
      walls: 'matte:#335442',
      roof: 'matte:#2a4739',
      door: '#315344',
    },
  ],
}
const wallwork = guards(cottages)
export default {
  bounds: [1983, -1883, 2021, -1852],
  walls: wallwork.walls,
  solids: [
    ...wallwork.solids,
    ...bushes(cottages),
    ['studio', plot(garage.at, yaw, garage.width, garage.depth), garage.top],
  ],
} satisfies PlacePlan
