import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

export const johnsCoping = { top: 0.7265, height: 0.107 }

// © OpenStreetMap contributors, Cambridgeshire extract 16 Dec 2026.
// The regional import omits these fences. See ../../geo/README.md.
// w158914195 joins the First Court east range to the chapel buttress.
const first: Vec2 = [27.98, -449.07]
const buttress: Vec2 = [31.72, -456.52]

// w158914191 surrounds the private yard on the other side of the chapel.
// n1710340817 lies on the straight portion, at the end of w158914070.
const gate: Vec2 = [48.02, -482.83]
const left: Vec2 = [46.38, -479.88]
const right: Vec2 = [50.1, -486.57]
const bearing = Math.atan2(left[1] - right[1], right[0] - left[0])
const at = (x: number): Vec2 => [gate[0] + x * Math.cos(bearing), gate[1] - x * Math.sin(bearing)]
const south: Vec2[] = [
  [35.56, -476.96],
  [37.49, -476.82],
  [38.46, -477.46],
  [39.43, -479.63],
  [42.1, -478.51],
  [43.15, -480.04],
  [44.85, -480.28],
  left,
]
const north: Vec2[] = [
  at(3.5),
  right,
  [48.81, -487.46],
  [48.96, -488.98],
  [47.19, -489.95],
  [47.67, -491],
  [47.51, -492.61],
  [46.13, -493.64],
]

type Part = 'screen' | 'rail' | 'gate' | 'pier'

// The mapped rails end against the piers, which stand 5.5 m apart. Heights are read
// from people beside the gate in https://www.geograph.org.uk/photo/6939631
// (21 August 2021). Give the piers their own footprints so the public apron
// stays clear on either side.
export const pierWide = 1.04
function span(id: string, part: Part, a: Vec2, b: Vec2, height: number, depth: number) {
  return { ...boundarySpan(a, b, depth), id, height, part }
}

function rails(name: string, line: Vec2[]) {
  return line.slice(1).map((p, i) => span('w158914191-' + name + i, 'rail', line[i], p, 2.55, 0.18))
}

export const johnsRails = [
  span('w158914195', 'screen', first, buttress, 3.33, 0.3),
  ...rails('s', south),
  ...rails('n', north),
  span('n1710340817', 'gate', at(-2.75), at(2.75), 3.15, 0.16),
  ...[-3.27, 3.27].map((x, i) =>
    span('w158914191-p' + i, 'pier', at(x - pierWide / 2), at(x + pierWide / 2), 3.9, pierWide)
  ),
]
