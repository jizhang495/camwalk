import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'
import type { Quad } from './yardPlan'

// Origin is the middle of the street elevation. These are fitted to
// the 2023 and 2026 views of Jupiter Way and constrained to the mapped
// kerbs at the west end. Transverse positions differ by under a metre.
// https://www.geograph.org.uk/photo/7675790
// https://www.geograph.org.uk/photo/8385441
function plot(x: number, z: number, yaw: number, w: number, d: number, n?: number) {
  const at = frameAt([x, z], yaw)
  const ring: Quad = [at(-w / 2, 0), at(w / 2, 0), at(w / 2, -d), at(-w / 2, -d)]
  return { at, ring, w, d, yaw, n }
}
export type Plot = ReturnType<typeof plot>

// No. 8 is legible from the west. The postcode record differs from the
// map around the bend, so the eastern doors have no number plates.
export const west = [
  plot(-978.453, 4267.709, -0.72805, 5.055, 9.675, 10),
  plot(-973.313, 4273.512, -0.72805, 5.055, 9.132, 8),
  plot(-965.078, 4281.795, -0.63121, 4.365, 9.412, 6),
  plot(-959.058, 4286.671, -0.63121, 4.365, 9.412, 4),
  plot(-952.76, 4291.455, -0.63121, 4.365, 9.412, 2),
]
export const bend = [
  plot(-939.145, 4300.952, -0.63355, 4.365, 9.412),
  plot(-932.042, 4305.433, -0.63355, 4.365, 9.412),
]

// Keep the narrow planted strips behind the 1.48 m footway. The
// nearest jambs stand about 4.65 m from the road centre line.
export const east = [
  plot(-925.178, 4309.822, -0.61073, 4.36, 9.412),
  plot(-917.188, 4314.806, -0.63275, 4.36, 9.412),
  plot(-910.338, 4319.127, -0.63275, 4.36, 9.412),
]
export const gable = plot(-928.05, 4284, -2.20188, 4.488, 9.569, 1)
export const corner = plot(-896.3, 4304.1, 0.9151, 4.488, 9.569)
export const plots: Record<string, Plot> = {
  w995663253: west[0],
  w995663252: west[1],
  w995663246: west[2],
  w995663247: west[3],
  w995663251: west[4],
  w995663199: bend[0],
  w995663200: bend[1],
  w995663201: east[0],
  w995663198: east[1],
  w995663202: east[2],
  w1165492968: gable,
  w1165459848: corner,
}
