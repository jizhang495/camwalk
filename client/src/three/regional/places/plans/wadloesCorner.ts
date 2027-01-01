import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, post, type Yard } from '../../yardPlan'

// Hugh Venables, 5 June 2016, https://www.geograph.org.uk/photo/4995085.
// Stay clear of the footway and the separate cycle track along its west
// side. Two large trees already stand inside the curved corner in the map.
export const road: Vec2[] = [
  [3105.8, -976.2],
  [3113.9, -954.9],
]
export const kerbYaw = -Math.atan2(21.3, 8.1)
export const cabinets: [Vec2, number, string][] = [
  [offset(road, 5.98, -3.74), 0.52, '#405943'],
  [offset(road, 7.04, -3.74), 1.06, '#808c64'],
  [offset(road, 8.49, -3.74), 1.13, '#8c976c'],
]
export const limit = offset(road, 11.02, -3.29)
export const nameplate: Vec2 = [3121.83, -962.92]
// Keith Edkins, 1 April 2008, https://www.geograph.org.uk/photo/746949.
// The 2017 directory places CB5 49 here, https://www.theedkins.co.uk/postboxes/directory.htm.
export const pillar: Vec2 = [3169.49, -947.18]
export const lamps: Vec2[] = [
  [3118.3, -975.23],
  [3116.37, -989.89],
  [3130.47, -977.07],
]
export const seating: Vec2[] = [
  [3131.76, -974.09],
  [3131.58, -980.21],
]
export const cycles: Vec2[] = [
  [3130.56, -984.45],
  [3131.46, -984.45],
  [3132.36, -984.45],
]
export const bayAxis: Vec2[] = [
  [3116.91, -994.76],
  [3118.54, -976.25],
]
export const pitch = 2.62
export const border: Vec2[] = [
  [3115.02, -998.38],
  [3116.54, -982.8],
  [3117.79, -970.91],
  [3118.37, -967.94],
  [3120.95, -964.4],
  [3124.94, -960.95],
  [3131.52, -955.22],
  [3134.1, -952.86],
]
export const court: Yard = {
  paving: [
    {
      ring: [
        [3163.1, -949.56],
        [3170.39, -949.45],
        [3170.46, -944.06],
        [3163.1, -944.12],
      ],
      finish: 'aggregate:#a19886',
    },
    // The mapped drive runs partly under the east wall. Carry the
    // tarmac up to the windows, leaving space for the approach turn.
    {
      ring: [
        [3148.68, -1002.48],
        [3151.92, -1001.83],
        [3154.24, -991.24],
        [3155.26, -966.41],
        [3154.31, -959.67],
        [3151.57, -956.62],
        [3145.67, -955.34],
        [3143.35, -956.55],
        [3149.67, -960.19],
      ],
      finish: 'asphalt:#746e67',
    },
    {
      ring: [
        [3116.33, -994.78],
        [3118.68, -972.11],
        [3125.44, -965.56],
        [3135.86, -966.45],
        [3135.11, -987.71],
        [3144.96, -988.43],
        [3144.58, -994.98],
        [3126.24, -992.97],
      ],
      finish: 'asphalt:#746e67',
    },
    {
      ring: [
        [3128.69, -984.99],
        [3129.48, -969.02],
        [3134.31, -968.96],
        [3133.82, -972.03],
        [3135.85, -972.11],
        [3135.32, -985.54],
      ],
      finish: 'herringbone:#a78570',
      y: -0.025,
    },
    {
      ring: [
        [3133.7, -962.61],
        [3135.26, -959.48],
        [3145.97, -958.86],
        [3149.23, -961.96],
        [3149.17, -963.65],
        [3133.66, -964.09],
      ],
      finish: 'flags:#c4b8a1',
    },
  ],
  edges: [
    {
      kind: 'board',
      line: [
        [3156.76, -993.69],
        [3155.92, -966.64],
        [3155.78, -950.5],
        [3149.17, -951.53],
      ],
      height: 1.74,
      tint: '#776f53',
    },
  ],
  cars: [
    [0, 2],
    [1, 6],
    [3, 4],
    [5, 1],
    [6, 3],
  ].map(([bay, paint]) => {
    const s = pitch * (bay + 0.5)
    return parked(offset(bayAxis, s, -2.54), offset(bayAxis, s, bay === 3 ? 0 : -4.9), paint, 0.95)
  }),
}

const { solids, walls } = guards(court)
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [3104, -1003, 3172, -943],
  trees: [
    [3129.84, -989.3, 8.7, 7.6],
    [3138.74, -998.5, 9.36, 8.6],
    [3153.49, -953.42, 8.64, 6.9],
    [3155.81, -996.54, 10.7, 11.3],
    [3155.67, -981.04, 9.76, 9.28],
    [3155.71, -973.11, 8.8, 8.3],
    [3172.02, -948.89, 8.41, 7.23],
  ],
  walls: [...walls, ['border', border, 0.71, 1.14]],
  solids: [
    ...solids,
    ['zone', post(limit), 3.06],
    ['pillar', post(pillar, 0.51), 1.38],
    ['nameplate', plot(nameplate, -0.72, 0.98, 0.11), 1.04],
    ...cabinets.map(([p, w], i): Solid => ['cabinet-' + i, plot(p, kerbYaw, w, 0.47), 1.03]),
    ...lamps.map((p, i): Solid => ['lamp-' + i, post(p), i === 2 ? 2.31 : 4.61]),
    ...seating.map((p, i): Solid => ['table-' + i, plot(p, 0, 1.7, 1.54), 0.83]),
    ...cycles.map((p, i): Solid => ['stand-' + i, plot(p, 0, 0.08, 0.76), 0.78]),
  ],
} satisfies PlacePlan
