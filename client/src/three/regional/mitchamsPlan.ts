import type { Vec2 } from '../../geo'
import { frameAt, type Frame } from './solidSpans'

// Ground plans of the buildings round Mitcham's Corner whose walls leave the mapped
// outline: rear wings, recesses, cut corners and porches. Painters read the same figures.
// U runs along a front from the left as seen from the street, V into the plot. No drawing
// code here, because the route planner loads the plans first.
export type Front = [corner: Vec2, yaw: number]

/** Map positions of plan points on such a front. */
export function onFrontMap([corner, yaw]: Front): Frame {
  const at = frameAt(corner, yaw)
  return (u, v) => at(u, -v)
}
const mapped = (front: Front, ring: Vec2[]) => ring.map(([u, v]) => onFrontMap(front)(u, v))

/** Outer edge of wings side by side behind a wall at `near`, from left to right. */
function stepped(near: number, [start, end]: Vec2, wings: { u: Vec2; far: number }[]): Vec2[] {
  const stops = [...new Set([start, end, ...wings.flatMap(({ u }) => u)])].sort((a, b) => a - b)
  const line = stops.slice(1).flatMap((to, i): Vec2[] => {
    const from = stops[i],
      m = (from + to) / 2
    const far = Math.max(near, ...wings.filter(({ u }) => u[0] < m && m < u[1]).map((wing) => wing.far))
    return [
      [from, far],
      [to, far],
    ]
  })
  return line.filter(([u, v], i) => !i || u !== line[i - 1][0] || v !== line[i - 1][1])
}

/** 34 to 52 Chesterton Road: the back of the parade and its wings, with the end of each. */
export const parade = {
  front: [[623.5, -1162.4], -2.8215] as Front,
  /** Shops from number 52 to the house with the three arches, and their rear wall. */
  end: 41.3,
  deep: 8.7,
  wings: [
    { u: [3.03, 5.45], far: 11.55 },
    { u: [7.15, 10.6], far: 16.27 },
    { u: [10.6, 12.92], far: 16.25 },
    { u: [12.92, 16.71], far: 11.7 },
    { u: [18.58, 21.3], far: 13 },
    { u: [21.3, 23], far: 14.55 },
    { u: [23, 25.7], far: 14.56 },
    { u: [25.7, 27.2], far: 14.6 },
    { u: [27.2, 30], far: 13.2 },
    { u: [28.38, 31.6], far: 17.05 },
    { u: [30, 32.4], far: 13.2 },
    { u: [32.4, 35], far: 16.8 },
    { u: [35, 41.3], far: 16.7 },
    { u: [37.45, 41.3], far: 21.9 },
  ] as { u: Vec2; far: number }[],
  /** Two-storey building behind number 34, from its corner beside the last wing. */
  back: [
    [42.65, 21.9],
    [42.27, 26.76],
    [46.82, 27.15],
    [47.27, 17.5],
  ] as Vec2[],
  /** Corners of the stores behind the showroom, and the showroom from its cut corner to the end. */
  stores: [
    [47.27, 22.15],
    [58.66, 21.22],
    [58.57, 17.77],
  ] as Vec2[],
  corner: [
    [57.84, 0],
    [59.1, 0.95],
    [64.61, 16.61],
  ] as Vec2[],
  /** Open porch under the middle arch of number 36. */
  porch: { u: [38.03, 39.27] as Vec2, deep: 1.25 },
}
const paradeRing: Vec2[] = [
  [0, 0],
  [0, parade.deep],
  ...stepped(parade.deep, [0, parade.end], parade.wings),
  ...parade.back.slice(0, 3),
  // Where that building meets the wall of the stores.
  [47.05, 22.17],
  parade.stores[1],
  parade.stores[2],
  parade.corner[2],
  parade.corner[1],
  parade.corner[0],
  [parade.porch.u[1], 0],
  [parade.porch.u[1], parade.porch.deep],
  [parade.porch.u[0], parade.porch.deep],
  [parade.porch.u[0], 0],
]

/** 9 to 15 Victoria Avenue. The door of the corner shop stands across the corner, this far behind its line. */
export const avenueShops = {
  front: [[567.4, -1126.3], -1.5784] as Front,
  south: 26.2,
  door: [
    [25.05, 0.12],
    [26.08, 1.08],
  ] as [Vec2, Vec2],
  set: 0.3,
}
/** The mapped outline with its corner on Trafalgar Street cut back to that door. */
export function avenueShopsRing(outline: Vec2[]): Vec2[] {
  const { front, south, door, set } = avenueShops,
    [a, b] = door
  const at = onFrontMap(front),
    [x, z] = at(south, 0)
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  const inward = ([u, v]: Vec2): Vec2 => [u - ((b[1] - a[1]) / l) * set, v + ((b[0] - a[0]) / l) * set]
  const cut = [[a[0], 0] as Vec2, inward(a), inward(b), [south - 0.09, b[1]] as Vec2].map(([u, v]) => at(u, v))
  const open = outline.filter(([p, q], i) => !i || p !== outline[0][0] || q !== outline[0][1])
  const n = open.reduce(
    (best, [p, q], i) => (Math.hypot(p - x, q - z) < Math.hypot(open[best][0] - x, open[best][1] - z) ? i : best),
    0
  )
  // Keep the direction of the outline.
  const before = open[(n + open.length - 1) % open.length]
  const far = ([p, q]: Vec2) => Math.hypot(p - before[0], q - before[1])
  if (far(cut[0]) > far(cut[3])) cut.reverse()
  return [...open.slice(0, n), ...cut, ...open.slice(n + 1)]
}

/** The Waterman: the wing on Victoria Avenue, the one in the middle and the plain rear of the shop. */
export const waterman = {
  front: [[547.3, -1135.9], -2.8982] as Front,
  long: 15.35,
  deep: 6.7,
  splay: [
    [-4.18, 3.51],
    [0, 0],
  ] as [Vec2, Vec2],
  /** End of the wing on the avenue, then the end of the yard wall. */
  end: [-3.5, 12.6] as Vec2,
  yard: [-3.39, 14.13] as Vec2,
  wing: { u: [4.65, 9.95] as Vec2, far: 14 },
  /** Benches under the windows, by their middles. */
  benches: { at: [2.9, 5.95], out: 0.32, w: 1.9, d: 0.26, high: 0.5 },
}
const watermanRing: Vec2[] = [
  waterman.splay[1],
  [waterman.long, 0],
  [waterman.long, waterman.deep],
  [waterman.wing.u[1], waterman.deep],
  [waterman.wing.u[1], waterman.wing.far],
  [waterman.wing.u[0], waterman.wing.far],
  waterman.yard,
  waterman.end,
  waterman.splay[0],
]

/** Cloughmore House: a range set back beside a gable, an entry between them and a cut corner. */
export const cloughmore = {
  front: [[590.5, -1095.8], -3.033] as Front,
  nw: [21.22, 0] as Vec2,
  sw: [22.6, 12.63] as Vec2,
  se: [17.28, 12.7] as Vec2,
  inner: [16.9, 6.51] as Vec2,
  rear: [0.11, 6.53] as Vec2,
  joint: 15.5,
  set: 0.35,
  entry: { w: 0.95, deep: 1.5 },
  cut: [
    [19.82, 0],
    [21.36, 1.3],
  ] as [Vec2, Vec2],
}
const cloughmoreRing: Vec2[] = [
  [0, cloughmore.set],
  [cloughmore.joint - cloughmore.entry.w, cloughmore.set],
  [cloughmore.joint - cloughmore.entry.w, cloughmore.entry.deep],
  [cloughmore.joint, cloughmore.entry.deep],
  [cloughmore.joint, 0],
  ...cloughmore.cut,
  cloughmore.sw,
  cloughmore.se,
  cloughmore.inner,
  cloughmore.rear,
]

export const mitchamsRings: [id: string, ring: Vec2[]][] = [
  ['w166374918', mapped(parade.front, paradeRing)],
  ['w110256315', mapped(waterman.front, watermanRing)],
  ['w179645247', mapped(cloughmore.front, cloughmoreRing)],
]

/** Overstream House and the stone bay on its gable to the avenue, by the distance from the rear corner. */
export const overstreamFront: Front = [[571.1, -1075.8], 0.0823]
export const overstreamDeep = 5.1
export const overstreamBay = { x: 2.35, half: 1.5, front: 0.92, out: 0.75, high: 6 }
