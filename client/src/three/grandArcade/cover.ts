import type { Pose } from '@camwalk/shared'
import type { Color } from 'three'
import { arcadeFloor, doorLocal, doorPoint, hallLocal, lobbyWidth } from '../arcadePlan'
import { nearest } from '../roadPlan'
import { arcadeHeight } from './collision'
import { cabinAt } from './decks'
import { jlStreetEntrances, jlStreetRing } from './jlStreetPlan'
import { church, fisher, north, petty } from './plan'
import { shopAt } from './retailPlan'

const [x, z] = doorPoint
const entrances = jlStreetEntrances.map(jlStreetRing)
const fade = (t: number) => t * t * (3 - 2 * t)

// The glazed lobby extends onto the street flags. Keep its original
// transition from three metres outside the doors to three metres inside.
export function arcadeCover(p: Pose) {
  if (Math.abs(p.x - x) < 5 && Math.abs(p.z - z) < 5) {
    const [across, depth] = doorLocal(p.x, p.z)
    if (Math.abs(across) <= lobbyWidth && Math.abs(depth) < 3)
      return p.y < arcadeFloor - 1 || p.y > arcadeFloor + 3 ? 0 : fade(0.5 - depth / 6)
  }
  // Follow the listener's own deck. Only ground-level passages have
  // street openings, with a four-metre fade from the pavement inwards.
  const floor = arcadeHeight(p.x, p.z, p.y)
  // The floor query can pick the underside of an overlapping escalator
  // within standing height of the ground. Both surfaces are sheltered.
  if (floor === undefined || p.y < floor - 1.8 || p.y > floor + 3) return cabinAt(p.x, p.z, p.y) ? 1 : 0
  if (Math.abs(floor - arcadeFloor) > 3) return 1
  const [u, s] = hallLocal(p.x, p.z)
  for (const [a, b] of entrances) {
    const d = nearest(u, s, a, b)
    if (d >= 16) continue
    // The apron extends 45 cm into the street. Only fade on the store side.
    if ((u - a[0]) * (b[1] - a[1]) > (s - a[1]) * (b[0] - a[0])) return 0
    return fade(Math.sqrt(d) / 4)
  }
  const distance2 = Math.min(
    nearest(u, s, north[3], north[4]),
    nearest(u, s, fisher[3], fisher[4]),
    nearest(u, s, church[2], church[3]),
    nearest(u, s, petty[2], petty[3])
  )
  // The shop at the mouth of Church Walk opens down the passage. Keep
  // the street fade in the passage and out of its solid return wall.
  if (distance2 >= 16 || shopAt(p.x, p.z, p.y)) return 1
  return fade(Math.sqrt(distance2) / 4)
}

// A lift wall can shorten the camera arm to 70 cm. Fade the local coat
// and head before they fill the doorway, keeping the view through the
// cabin and tight shop aisles clear without moving the camera or player.
export function arcadeSelfOpacity(p: Pose, distance: number) {
  if (distance >= 1.55) return 1
  const close = Math.min(1, (1.55 - distance) / 0.5)
  return 1 - fade(close) * arcadeCover(p)
}

// The avatar uses Lambert materials without the environment reflections
// that light the interiors. Bring the colour of the floor and ceiling
// onto the same cloth as it crosses the fade at each street entrance.
export function arcadeTint(colour: Color, p: Pose, night: number, rain: number) {
  const cover = arcadeCover(p)
  if (!cover) return colour.setRGB(1, 1, 1)
  const fill = cover * (night ? 4.3 : rain ? 1.22 : 0.79)
  return colour.setRGB(1 + fill, 1 + fill * 0.87, 1 + fill * 0.73)
}
