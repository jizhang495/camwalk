import type { Feature } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { coat } from '../homeFinish'
import { roadSection } from '../roadSection'
import { lamps, wall, walls, type Lamp } from './plans/gwydirWest'

// Lamps, double yellow lines and one garden wall of Gwydir Street.
//
// The lines run along the whole west side in the views of 22 and 24 June 2008,
// https://www.geograph.org.uk/photo/854144, 854154 and 858071, and still do in
// https://www.geograph.org.uk/photo/7880562 (19 September 2024). The short
// ones on the east side by No. 26 are in 858071. The corners at Norfolk Street
// are in https://www.geograph.org.uk/photo/5688018 (22 February 2018).
// Estimated: where the lines end, within about 3 m, the height of the wall and
// that of the lamps, whose lanterns hang just below the gutters.
const steel = '#8f989a',
  yellow = 'marking:#cbb057'

type Line = [way: string, segment: number, side: -1 | 1, from: number, to?: number]
/** Metres along one segment of the map. The west side is the left one, looking north. */
const lines: Line[] = [
  ['w3128387', 0, -1, 6],
  ['w3128387', 1, -1, 0],
  ['w3128387', 2, -1, 0],
  ['w3128387', 3, -1, 0],
  ['w3128387', 4, -1, 0],
  // Up to the way into the yard.
  ['w3128387', 5, -1, 0, 40.4],
  ['w3128387', 5, 1, 37.5],
  ['w177429419', 0, -1, 4.6, 7.8],
  ['w177429419', 0, 1, 0, 7.8],
  ['w4678100', 1, -1, 0, 55.5],
  ['w4678100', 1, 1, 0, 11.5],
  ['w4678100', 1, 1, 50, 57],
]
const ways = new Map<string, Feature>()
for (const f of region.roads) if (lines.some(([id]) => id === f.id)) ways.set(f.id, f)

function doubleLine(k: Kit, [id, segment, side, from, to]: Line) {
  const { point, d, half } = roadSection(ways.get(id)!, segment)
  const [s, t] = [from / d, to === undefined ? 1 : to / d]
  for (const inset of [0.15, 0.3]) {
    const [near, far] = [-1, 1].map((e) => side * (half - inset) + e * 0.025)
    const [a, b, c, e] = [
      point(s, near, 0.002),
      point(s, far, 0.002),
      point(t, far, 0.002),
      point(t, near, 0.002),
    ]
    k.tri(a, b, c, yellow)
    k.tri(a, c, e, yellow)
  }
}

/** Flat lantern with its arm along X, from the column at 0. */
function lantern(k: Kit, x: number, y: number) {
  const tilt = 0.1
  k.box(x + 0.02, y, 0, 0.2, 0.1, 0.12, '#7f888a', 0, 0, tilt)
  k.box(x + 0.36, y + 0.045, 0, 0.6, 0.07, 0.2, '#a7afaf', 0, 0, tilt)
  k.box(x + 0.4, y + 0.095, 0, 0.44, 0.04, 0.13, '#a7afaf', 0, 0, tilt)
  // Clear bowl below, and the light cell on top.
  k.box(x + 0.4, y + 0.005, 0, 0.44, 0.05, 0.15, '#dfe0d8', 0, 0, tilt)
  k.cyl(x + 0.2, y + 0.12, 0, 0.032, 0.036, 0.08, '#5c6365', 8)
}

function lamp(k: Kit, { at: [x, z], out, arm, limit, tall }: Lamp) {
  const turn = Math.atan2(-out[1], out[0])
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, turn, () => {
      const top = tall ?? (arm ? 4.95 : 5.3)
      k.cyl(0, 0.6, 0, 0.07, 0.072, 1.26, steel, 12)
      k.cyl(0, 1.25, 0, 0.05, 0.07, 0.06, steel, 12)
      k.cyl(0, (top + 1.25) / 2, 0, 0.034, 0.048, top - 1.25, steel, 12)
      // Door to the cables.
      k.box(0.069, 0.72, 0, 0.012, 0.5, 0.075, '#848d8f')
      if (arm) k.rod(0, top - 0.02, 0, arm, top + 0.2, 0, 0.03, steel, 10)
      lantern(k, arm ?? 0, top + (arm ? 0.21 : 0.03))
      if (!limit) return
      for (const face of [0, Math.PI])
        k.at(0, 2.5, 0, face, () => {
          k.cyl(0, 0, 0.056, 0.15, 0.15, 0.01, 'enamel:#b8262b', 24, Math.PI / 2)
          k.cyl(0, 0, 0.0595, 0.113, 0.113, 0.01, '#eceae2', 24, Math.PI / 2)
          k.sign(0, 0, 0.068, 0.19, 0.11, '20', 'transparent', '#1f2022', 0, {
            border: false,
            height: 1.05,
            weight: 700,
            font: 'Arial,sans-serif',
            pixelsPerMetre: 720,
          })
        })
    })
  )
}

/** Brick on edge along the top, as on the other old garden walls of these streets. */
function gardenWall(k: Kit, [a, b]: (typeof walls)[number]) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1])
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as const
  rigid(k, k.ground(...mid), () =>
    k.at(mid[0], 0, mid[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const top = wall.high - 0.08
      k.box(0, top / 2 - 0.1, 0, long, top + 0.2, wall.deep, coat('gault:#bda878').tint)
      k.box(0, top + 0.04, 0, long, 0.08, wall.deep + 0.03, coat('gault:#a08e66').tint)
    })
  )
}

const place: Place = {
  *paint(k) {
    terrain(k, () => lines.forEach((line) => doubleLine(k, line)))
    yield
    for (const item of lamps) lamp(k, item)
    for (const line of walls) gardenWall(k, line)
  },
}
export default place
