import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import {
  crossing,
  libraryFront,
  lineOf,
  middle,
  on,
  southCourt,
  terrace,
  throughSouth,
  westFront,
} from './johnsThirdPlan'

// Cobbles between the walls of Third Court and its two lawns, with a flagged
// way from Shrewsbury Tower to the frontispiece. The lawns and the way are
// mapped. The views of 16 February 2011 and 29 December 2018 show the cobbles.
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_third_court_04.JPG
// https://www.geograph.org.uk/photo/6010739
export const cobbles = 'cobble:#cfcabd',
  flagstones = 'flags:#d6ccb8'
const points = (list: { id: string; points: Vec2[] }[], id: string) =>
  list.find((f) => f.id === id)?.points ?? []
const up = (ring: Vec2[]) => {
  const area = ring.reduce((sum, [x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return sum + x * v - u * z
  }, 0)
  return area > 0 ? ring.slice().reverse() : ring
}
export function courtGround(k: Kit) {
  if (k.scope === 'building') return
  const north = points(region.grass, 'w158914157'),
    south = points(region.grass, 'w158914165'),
    way = points(region.roads, 'w158914097')
  if (north.length !== 4 || south.length !== 4 || way.length !== 2) return
  const foot = terrace.foot - 0.12
  const west = lineOf(on(westFront, 0, foot), on(westFront, 10, foot))
  const inner: Vec2[] = [south[3], north[2], north[1], south[0]],
    outer: Vec2[] = [crossing(west, southCourt), crossing(west, libraryFront), libraryFront.b, southCourt.a]
  const lay = (ring: Vec2[], y: number, tint: string) => terrain(k, () => k.convexGround(up(ring), y, tint))
  // The mapped path around the lawns lies just below.
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    lay([inner[i], inner[j], outer[j], outer[i]], -0.013, cobbles)
  }
  lay([south[2], south[1], north[0], north[3]], -0.013, cobbles)
  // Large flags lead across to the middle arch.
  const line = lineOf(way[0], on(westFront, middle.x, foot))
  const half = 0.92
  lay(
    [on(line, 0, -half), on(line, line.w, -half), on(line, line.w, half), on(line, 0, half)],
    -0.006,
    flagstones
  )
  // The passage through the south range is flagged as well.
  lay(throughSouth, -0.009, flagstones)
}
