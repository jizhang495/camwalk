import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { signal } from '../coleridgeRoadParts'
import { arrow, cycle } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { gardenWall, lampColumn, pave } from '../placeParts'
import { strip, thicket } from '../ruralParts'
import approach from '../streets/w1392352803'
import {
  at,
  bend,
  boxEnd,
  east,
  flare,
  lampHeight,
  lamps,
  lights,
  screens,
  shortWall,
  west,
  yaw,
} from './plans/hillsLongRoad'

// Rod Allday, 14 November 2019. The high viewpoint shows the centre
// lead-in, double yellows, dark walks and the hedge over a brick base.
// https://www.geograph.org.uk/photo/6336827
// The completed scheme specifies an outbound lane between the two
// traffic lanes leading into a nine-metre advanced stop box.
// https://www.greatercambridge.org.uk/sustainable-transport-programme/active-travel-projects/hills-road-and-cambridge-biomedical-campus
// Widths, flare, signal positions and paint wear are estimated.
const white = 'marking:#dad9ce'
const worn = 'asphalt:#af837c'
const line = boxEnd - 9
const inbound = 2.64
const south = yaw + Math.PI

const lanes: NonNullable<Place['ribbon']> = (k, _f, i, section) => {
  const { d } = section
  const start = i === 0 ? 0 : bend
  const end = start + d
  const band = (l: number, r: number, finish: string, y: number, from: number, to: number) => {
    const a = Math.max(start, from),
      b = Math.min(end, to)
    if (b > a) strip(k, section, l, r, finish, y, (a - start) / d, (b - start) / d)
  }
  const stops = i === 0 ? [0, flare, bend] : [bend, boxEnd, end]
  const width = (s: number) => (s === 0 || s > boxEnd ? 0 : 1)
  for (const [j, a] of stops.slice(0, -1).entries()) {
    const b = stops[j + 1],
      from = (a - start) / d,
      to = (b - start) / d
    const edge = (side: -1 | 1, extra = 0): Vec2 => {
      const limit = side < 0 ? east : west
      const pos = (s: number) => side * (4 + width(s) * (limit - 4) + extra)
      return [pos(a), pos(b)]
    }
    strip(k, section, edge(-1), edge(1), approach.surface, -0.009, from, to)
    if (a >= boxEnd) continue
    for (const side of [-1, 1] as const) {
      strip(k, section, edge(side), edge(side, 0.147), 'stone:#a6a296', 0.009, from, to)
      strip(k, section, edge(side, -0.17), edge(side), 'asphalt:#74716b', -0.006, from, to)
      if (side === -1) {
        strip(k, section, edge(side, 0.147), edge(side, 1.86), 'asphalt:#756f68', -0.016, from, to)
        for (const inset of [0.23, 0.397])
          strip(k, section, edge(side, -inset), edge(side, -inset - 0.064), 'marking:#cfb655', 0.001, from, to)
      }
    }
  }
  if (!i) {
    // Pick up the mapped cycle line before the right-turn lane opens.
    const t = flare / d
    strip(k, section, [-0.62, -1.23], [0.62, 0.01], worn, -0.005, 0, t)
    for (const r of [-0.62, 0.62])
      strip(k, section, [r - 0.055, r - 0.665], [r + 0.055, r - 0.555], white, 0.001, 0, t)
    strip(k, section, [0.74, inbound - 0.05], [0.84, inbound + 0.05], white, 0.001, 0, t)
    band(-1.23, 0.01, worn, -0.005, flare, line)
    for (const r of [-1.23, 0.01]) band(r - 0.055, r + 0.055, white, 0.001, flare, line)
    for (const s of [23.15, 47.26]) cycle(k, ...at(s, -0.61), south)
    arrow(k, ...at(48.66, -2.71), south, 0)
    arrow(k, ...at(48.66, 1.31), south, 1)
  }
  for (let s = flare; s < line; s += 5.44)
    band(inbound - 0.053, inbound + 0.053, white, 0.001, s, Math.min(s + 3.18, line))
  band(-east, inbound, worn, -0.005, line, boxEnd)
  band(inbound - 0.055, inbound + 0.055, white, 0.001, line, boxEnd)
  for (const s of [line, boxEnd]) band(-east, inbound, white, 0.001, s - 0.21, s)
  if (i === 1) cycle(k, ...at(64.1, -0.62), south)
}

function* grounds(k: Kit) {
  // Keep the western bypass and the path across the stop line clear.
  for (const [i, p] of lamps.entries())
    lampColumn(k, ...p, yaw + ((i === 2 ? 1 : -1) * Math.PI) / 2, lampHeight, 'metal:#abadab')
  for (const p of lights) signal(k, p, [south], false)
  yield
  gardenWall(k, shortWall, 0.81, 'brick:#a4674d', 'brick:#884434', 0.23)
  for (const line of screens) {
    thicket(k, line, 1.36, 2.12, { size: 0.72, sprays: 4 })
    yield
  }
  // Dark foliage fills the crowns over the low brick wall and each
  // side of the driveway to 289. Leave the openings between hedges.
  const leaves = foliage('#566b38')
  for (const [s, r, size] of [
    [3.87, -9.55, 3.9],
    [6.9, -9.14, 4.54],
    [10.88, -9.97, 5.32],
    [14.77, -8.93, 5.58],
    [17.55, -9.37, 4.96],
    [25.12, -8.92, 5.56],
    [29.17, -9.89, 6.18],
    [32.58, -9.42, 5.13],
    [35.99, -9.49, 4.62],
    [44.66, -11.41, 5.02],
    [49.34, -12.91, 4.36],
    [53.65, -12.43, 3.85],
    [31.65, 15.39, 3.36],
    [36.49, 14.91, 4.75],
    [39.76, 13.88, 4.57],
    [45.37, 13.85, 4.95],
    [49.24, 13.36, 4.31],
    [52.68, 14.61, 4.77],
    [56.99, 15.37, 4.61],
    [60.09, 13.81, 5.32],
  ]) {
    const [x, z] = at(s, r)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.04, z], size, size, leaves, { seed: s, size: 1.03, sides: 8, cards: 105 })
    )
  }
  yield
  const drive = (outline: Vec2[]) => pave(k, outline, -0.028, 'looseGravel:#b39f83')
  drive([at(19.95, -6), at(23.28, -6), at(22.9, -19.8), at(20.06, -22.47)])
  drive([at(37.87, -6), at(41.66, -6), at(41.65, -29.2), at(37.62, -29.16)])
  drive([at(10.28, 11.17), at(14.97, 12.51), at(20.38, 20.47), at(13.53, 20.97)])
  pave(k, [at(62.03, -5.94), at(64.77, -5.94), at(64.72, -10.89), at(62.13, -10.88)], -0.026, 'asphalt:#998e82')
}

export default { ribbon: lanes, paint: grounds } satisfies Place
