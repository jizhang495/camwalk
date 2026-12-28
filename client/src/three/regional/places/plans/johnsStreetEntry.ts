import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The pedestrian controls south of the Bridge Street drive, beside w158932507.
// https://www.geograph.org.uk/photo/7534000 (Michael Garlick, 4 July 2023)
// https://www.geograph.org.uk/photo/5212931 (N Chadwick, 3 June 2016)
// https://www.geograph.org.uk/photo/4357830 (N Chadwick, 10 January 2015)
// Positions are estimates along this straight of w169496345. Positive offsets
// face the college. NorthPaving owns the flags, slot drain and 1.91 m kerb line.
const street = ruler([
  [53.44, -466.4],
  [45.01, -452.55],
])
export const upstream = street.yaw(0) - Math.PI / 2
export const zone = street.at(0.55, 3.97)
// Group the cabinet with the zone sign, leaving a way past the control to the No. 13 viewpoint.
export const cabinet = street.at(0.32, 3.54)
export const control = street.at(2.66, 3.33)
export const lamp = street.at(3.35, 3.71)
// The mapped shops close right up to the eastern kerb. Stand against the
// middle light of No. 13 and carry the warning plates out on a short arm.
export const warning = street.at(6.88, -1.92)
export const sleeve = street.at(9.4, 0)
export const posts = [5.1, 8.7, 12.3, 15.9].map((s) => street.at(s, 2.2))

export default {
  bounds: [41, -470, 54, -450],
  solids: [
    ...solids.posts('zone', [street.at(0.55, 3.87), street.at(0.55, 4.07)], 0.055, 3.32),
    ['cabinet', boxAt(cabinet, upstream, 0.44, 0.46), 1.53],
    ['control', boxAt(control, upstream, 0.13, 0.13), 1.41],
    ['lamp', boxAt(lamp, upstream, 0.14, 0.14), 4.45],
    ['warning', boxAt(warning, upstream, 0.1, 0.1), 2.44],
    ...solids.posts('post', posts, 0.15, 0.82),
  ],
} satisfies PlacePlan
