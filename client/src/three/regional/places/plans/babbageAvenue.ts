import { boxAt, ruler, type Corners } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// North from Charles Babbage Road along w53600489. Probable view by
// Hugh Venables, 26 June 2014, https://www.geograph.org.uk/photo/4124452
// The two rows of single-arm lamps are estimated from the perspective
// and tree spacing. The 2019 last returns cannot confirm individual poles.
const road = ruler([
  [-2311.1, -678],
  [-2303.2, -728.4],
  [-2294.9, -790.6],
])
export const lampHeight = 5.4
function row(start: number, offset: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const s = start + i * 15
    return { at: road.at(s, offset), yaw: road.yaw(s) + (offset > 0 ? Math.PI : 0) }
  })
}
export const lamps = [...row(19.5, -4.2), ...row(17, 4.2)]

// Young broadleaves between the road and the two shared paths.
// EA 1 m last-return DSM minus DTM, TL4055, December 2019. Eleven
// clusters fit two rows 13.2 m apart at 7.5 m intervals. Along the road
// from the T the west hits are at 22.9, 39, 45.5, 75.5 and 105.7 m.
// East hits are at 16, 31, 53.7, 68.7, 75.8 and 105.5 m. Interpolate
// missing stations only inside this run. A hit need not be a trunk.
//
// The surveyed corridor lies east of the mapped one. Follow the game
// axis at 6.55 m each side, drawing the east row in where necessary to
// keep 2.37 m to the centre of w527098190. Heights and spreads estimated.
// West then east at each station. The species remains uncertain.
export default {
  bounds: [-2313, -773, -2293, -693],
  solids: lamps.map(({ at, yaw }, i): [string, Corners, number] => [
    'lamp-' + i,
    boxAt(at, yaw, 0.18, 0.18),
    lampHeight,
  ]),
  trees: [
    [-2315.09, -694.82, 5.8, 3.4],
    [-2302.15, -692.79, 6.2, 3.6],
    [-2314.02, -701.64, 5.5, 3.3],
    [-2300.99, -700.2, 5.9, 3.2],
    [-2312.79, -709.54, 6, 3.6],
    [-2299.83, -707.61, 5.5, 3.1],
    [-2311.53, -717.54, 6.1, 3.5],
    [-2298.83, -714.95, 5.7, 3.4],
    [-2310.53, -723.97, 5.4, 3.1],
    [-2297.88, -722.39, 5.8, 3.3],
    [-2309.38, -731.63, 5.8, 3.4],
    [-2296.87, -730.26, 6, 3.2],
    [-2308.4, -738.96, 5.6, 3.1],
    [-2295.97, -737.31, 5.6, 3.2],
    [-2307.41, -746.4, 5.9, 3.4],
    [-2294.97, -745.14, 6.2, 3.5],
    [-2306.45, -753.54, 5.5, 3.4],
    [-2294.07, -752.19, 5.7, 3.1],
    [-2305.44, -761.17, 5.9, 3.5],
    [-2293.14, -759.53, 5.5, 3.1],
    [-2304.44, -768.6, 5.7, 3.3],
    [-2292.09, -766.95, 5.8, 3.4],
    [-2303.45, -776.04, 6, 3.6],
    [-2291.02, -774.38, 5.4, 3.1],
    [-2302.46, -783.47, 6.1, 3.5],
    [-2289.99, -781.6, 5.5, 3.2],
  ],
} satisfies PlacePlan
