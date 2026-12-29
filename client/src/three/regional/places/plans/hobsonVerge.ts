import type { Feature, Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { centre, yaw } from './hobsonMainWalk'

// Hobson's Brook along the Botanic Garden, N Chadwick, 16 July 2023.
// https://www.geograph.org.uk/photo/7780696 (CC BY-SA 2.0)
// The mapped w784275647 is a buffered stream line here. Tie into the
// two original straight edges at each end of the surveyed reach.
type Section = { west: Vec2; east: Vec2; rise: number }
const section = (z: number, west: number, east: number, rise: number): Section => ({
  west: [west, z],
  east: [east, z],
  rise,
})
const tie = (z: number) =>
  section(z, 377 + ((z - 1112.5) * 68.1) / 162.7, 379.2 + ((z - 1111.7) * 68.1) / 162.5, 0)
const north = tie(1152)
const south = tie(1207)

// The EA 1 m ground model flattens at 10.87 m ODN north of the crossing
// and 11.00 m south. Estimate the 5–6 m water width from those edges.
// The oblique ends meet the abutments in the frame of w682249275.
const at = frameAt(centre, yaw)
const shoe = (s: number): Section => ({ west: at(-2.7, s), east: at(2.7, s), rise: 0 })
export const brook: Section[] = [
  north,
  section(1157.5, 394.91, 400.03, 0.09),
  section(1163.8, 397.48, 403.09, 0.16),
  section(1171.3, 400.41, 405.84, 0.12),
  section(1176.3, 402.29, 408.02, 0.11),
  section(1181.4, 404.52, 410.32, 0.16),
  section(1184.5, 405.71, 411.76, 0.1),
  section(1186.18, 406.46, 412.23, 0.07),
  shoe(-1.08),
  shoe(1.08),
  section(1190.54, 407.89, 413.52, 0.12),
  section(1192.9, 408.86, 414.54, 0.14),
  section(1194.94, 409.69, 415.46, 0.09),
  section(1198.18, 411.17, 416.86, 0.13),
  section(1201.8, 412.62, 418.11, 0.08),
  south,
]

// Keep all three parts with the original water tile. Each cut crosses
// exactly one edge on each bank. Keep the outer runs in their map order.
export function hobsonWater(f: Feature): Feature[] {
  if (f.id !== 'w784275647') return [f]
  const before = f.points.findIndex(([, z]) => z < north.west[1])
  const after = f.points.findIndex(([, z], i) => i > before && z > south.west[1])
  if (before < 1 || after < 0) return [f]
  return [
    { ...f, points: [north.east, ...f.points.slice(before, after), north.west] },
    {
      ...f,
      id: 'w784275647-mainWalk',
      points: [...brook.map((p) => p.west), ...brook.map((p) => p.east).reverse()],
    },
    { ...f, points: [...f.points.slice(0, before), south.east, south.west, ...f.points.slice(after)] },
  ]
}

// Cover the wider wet ground up to the two parapets. Leave the crossing
// itself to the Main Walk plan, with both public ways clear to the west.
const wet: NonNullable<PlacePlan['solids']> = []
for (let i = 1; i < brook.length; i++) {
  const a = brook[i - 1],
    b = brook[i]
  if (!a.rise && !b.rise) continue
  wet.push(['water-' + i, [a.west, a.east, b.east, b.west], 0.35])
}

export default {
  bounds: [392, 1150, 429, 1208],
  solids: wet,
  // The darker scrub at the foot of the trees is on the garden side.
  // The near bank, fenced by the Main Walk plan, carries loose grasses.
  walls: [
    [
      'scrub',
      [
        [400.4, 1153.5],
        [403.6, 1157.7],
        [405.7, 1161.5],
      ],
      2.1,
      2.77,
    ],
    [
      'wood',
      [
        [406.5, 1162.5],
        [410.8, 1165.4],
        [415.4, 1166.4],
        [420.8, 1168],
      ],
      2.4,
      3.36,
    ],
  ],
  // EA first returns in w375944235. Stem centres and spreads are
  // estimates from the gaps to the last returns and the July canopy.
  trees: [
    [407.3, 1152.2, 10.3, 9.6],
    [407.9, 1161.1, 11.7, 12.1],
    [417.6, 1152.9, 9.1, 8.7],
    [416.8, 1163.8, 11.6, 9.4],
    [422.5, 1166.7, 12.9, 9.2],
    [421.6, 1195.9, 14.2, 10.3],
  ],
} satisfies PlacePlan
