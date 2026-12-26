import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Church Street w513369695. Metres from Chapel Street along segment 2,
// then from the turn on segment 3. Positive offsets face Pye Terrace.
export const at = (u: number, v: number): Vec2 => [
  1578.3 + u * 0.789178 + v * 0.614165,
  -1438 - u * 0.614165 + v * 0.789178,
]
const bend = (u: number, v: number): Vec2 => [
  1627 + u * 0.729696 + v * 0.683771,
  -1475.9 - u * 0.683771 + v * 0.729696,
]

// The long green edge on the Mansfield side and low walls opposite,
// looking south-west, April 2026. The brickwork, gates and railings are
// part of the house plans. Leave both flagged walks clear to 4.43 m.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=VyrL14i1xjtHrhtNuHt4-Q&heading=226.88&pitch=-6.30&fov=90
// EA TL4555, 2022 composite. First returns about 1–2 m above terrain
// near 57–62 m support a low hedge. Estimate planting, heights and
// breaks around the mapped fronts. Keep the drive at 36.8 m open.
// https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
// https://environment.data.gov.uk/dataset/13787b9a-26a4-4775-8523-806d13af58fc
type Runs = NonNullable<PlacePlan['walls']>
export const hedges: Runs = [
  ['westcroft', [at(20.38, -5.48), at(22.03, -5.48)], 0.83, 1.07],
  ['elms', [at(25.22, -5.59), at(27.93, -5.59)], 0.91, 1.26],
  ['court', [at(39.13, -5.39), at(41.36, -5.39)], 0.75, 1.03],
  ['middle', [at(45.02, -5.37), at(46.43, -5.37)], 0.75, 1.28],
  ['east', [at(50.36, -5.37), at(53.41, -5.37)], 0.81, 1.19],
  // Step behind the bins, then follow the public verge only. A double
  // opening on the turn serves the two doors either side of 61.36 m.
  ['almshouse', [at(55.68, -6.55), at(57.21, -6.55)], 0.74, 1.43],
  ['verge', [at(57.92, -5.01), at(59.62, -5.01)], 0.71, 1.26],
  ['bend', [bend(1.89, -5.04), bend(5.49, -5.04)], 0.74, 1.07],
  // The depth of the Pye gardens dwindles to a metre at the bend.
  ['terrace-west', [at(13.15, 5.34), at(15.17, 5.34)], 0.68, 1.15],
  ['terrace-middle', [at(35.6, 5.39), at(37.53, 5.39)], 0.68, 1.16],
  ['terrace-east', [bend(2.02, 5.21), bend(3.62, 5.21)], 0.4, 1.04],
]

export const shrubs: [u: number, v: number, size: number, tint: string][] = [
  [17.26, -5.93, 1.32, '#547d4b'],
  [52.54, -6.73, 1.25, '#74914f'],
  [61.36, -5.14, 0.54, '#688b4b'],
  [17.81, 7.25, 1.37, '#73874f'],
  [32.29, 5.73, 0.86, '#5e784e'],
  [42.26, 6.23, 0.96, '#647d49'],
  [43.31, 5.91, 0.72, '#77944d'],
  [51.97, 5.76, 0.93, '#60814c'],
  [55.23, 5.59, 1.02, '#607d43'],
  [60.79, 5.39, 0.56, '#7f9b4d'],
]

const walls = hedges.slice()
for (const [i, [u, v, h]] of shrubs.entries()) {
  const r = 0.56 * h
  walls.push(['shrub-' + i, [at(u - r, v), at(u + r, v)], 2 * r, h])
}

export default { bounds: [1586, -1485, 1635, -1440], walls } satisfies PlacePlan
