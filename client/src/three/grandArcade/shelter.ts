import type { Vec2 } from '../../geo'
import { arcadeDoor, arcadeFloor, arcadeLip, arcadeYaw, hallEnd, hallPoint, hallYaw } from '../arcadePlan'
import { jlApproach } from './jlApproach'
import { jlBounds, jlHeights } from './jlPlan'
import { jlStreetEntrances, jlStreetHead, jlStreetRing } from './jlStreetPlan'
import { rectangle, type Deck } from './levels'
import {
  church,
  court,
  fisher,
  link,
  lion,
  mallFar,
  mallNear,
  north,
  northLiftEdge,
  northLobbyEdge,
  petty,
  south,
} from './plan'
import { churchDeck } from './upperChurch'
import { courtDeck } from './upperCourt'
import { southDeck } from './upperSouth'
import { yardDeck } from './upperYard'

// Compile the few broad roof spans once. Allow a return behind the glass
// so drops don't appear among window displays. At each street opening
// the actual edge of the plan cuts the span back to the sloping frontage.
function span(points: Vec2[], margin = 0.05) {
  function range(axis: 0 | 1) {
    const values = points.map((p) => p[axis])
    const lo = Math.min(...values),
      hi = Math.max(...values)
    return [(lo + hi) / 2, (hi - lo) / 2 + margin]
  }
  const [x, w] = range(0),
    [s, d] = range(1)
  return `all(lessThanEqual(abs(hall - vec2(${x}, ${s})), vec2(${w}, ${d})))`
}

function inward(points: Vec2[], edge: number) {
  const [x, s] = points[edge],
    [u, v] = points[(edge + 1) % points.length]
  return `dot(hall - vec2(${x}, ${s}), vec2(${v - s}, ${x - u})) >= 0.`
}

// Include the upper galleries and projecting stair and lift housings.
// Each stack of floors still costs one rectangle in the rain shader.
function roof(deck: Deck, ground: Vec2[] = []) {
  return span(
    [...ground, ...deck.slabs.flatMap((s) => s.points), ...deck.walls.flatMap((w) => [w.a, w.b])],
    1.2
  )
}

const { left, right, near, far } = jlBounds
const store = span(rectangle(left, right, near, far), 0.45)
const approaches = jlStreetEntrances.map((entry) => {
  const points = jlStreetRing(entry)
  const face = inward([points[1], points[0]], 0)
  return `(drop.y < ${arcadeFloor + entry.base + jlStreetHead} && ${span(points, 0.45)} && ${face})`
})

const mall: Vec2[] = [
  [12, mallNear(12) - 2.9],
  [12, mallFar(12) + 2.9],
  [72, mallFar(72) + 2.9],
  [72, mallNear(72) - 2.9],
]

// Rain follows the camera. Reject individual drops under the roof, so it
// still rains across the pavement when looking back through the doors.
// Split the two doglegs either side of Fisher Square to keep the square wet.
const [x, z] = hallPoint(0, 0)
export const arcadeShelter = `
  vec3 drop = (modelMatrix * vec4(position, 1.)).xyz;
  vec2 centre = drop.xz - vec2(${hallPoint(38, 64).join(',')});
  if (drop.y < ${arcadeFloor + jlHeights.at(-1)! + 5} && dot(centre, centre) < 142. * 142.) {
    vec2 offset = drop.xz - vec2(${x}, ${z});
    vec2 right = vec2(${Math.cos(hallYaw)}, ${-Math.sin(hallYaw)});
    vec2 hall = vec2(dot(offset, right), dot(offset, vec2(right.y, -right.x)));
    vec2 outward = vec2(${Math.sin(arcadeYaw)}, ${Math.cos(arcadeYaw)});
    if (${store} || ${approaches.join(' || ')}) alpha = 0.;
    else if (drop.y < ${arcadeFloor + 16.6} && (
        (abs(hall.x) < 5.3 && hall.y < ${hallEnd + 0.25} &&
         dot(drop.xz - vec2(${arcadeDoor.join(',')}), outward) < ${arcadeLip}) ||
        ${roof(courtDeck, court)} || ${roof(southDeck, south)} || ${roof(jlApproach)} ||
        (${span(mall)} && ${inward(mall, 1)} && ${inward(mall, 3)}) ||
        ${span([...northLobbyEdge, ...northLiftEdge])} ||
        (${span(north.slice(2, 6))} && ${inward(north, 3)}) ||
        ${span(link)})) alpha = 0.;
    else if (drop.y < ${arcadeFloor + 10.6} && (
        ${roof(yardDeck, lion)} || ${roof(churchDeck)} ||
        (${span(church, 1.2)} && ${inward(church, 2)}) ||
        (${span(petty, 1.2)} && ${inward(petty, 2)}) ||
        ${span([fisher[0], fisher[6]])} || ${span([fisher[2], fisher[6]])} ||
        (${span(fisher.slice(2, 6))} && ${inward(fisher, 3)}))) alpha = 0.;
  }
`
