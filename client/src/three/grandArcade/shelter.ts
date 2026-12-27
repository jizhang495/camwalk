import type { Vec2 } from '../../geo'
import { arcadeDoor, arcadeFloor, arcadeLip, arcadeYaw, hallEnd, hallPoint, hallYaw } from '../arcadePlan'
import { jlApproach } from './jlApproach'
import { jlBounds, jlHeights } from './jlPlan'
import { jlStreetEntrances, jlStreetHead, jlStreetRing } from './jlStreetPlan'
import { rectangle, type Deck } from './levels'
import { libraryAreas, libraryCeiling, libraryFloor, libraryHead, type LibraryRect } from './libraryPlan'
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
import { shops } from './retailPlan'
import { shopPoint, type ShopWing } from './retailTypes'
import { churchDeck } from './upperChurch'
import { courtDeck } from './upperCourt'
import { southDeck } from './upperSouth'
import { yardDeck } from './upperYard'

// At each street opening, cut the roof back to the sloping frontage.
function inward(points: Vec2[], edge: number) {
  const [x, s] = points[edge],
    [u, v] = points[(edge + 1) % points.length]
  return { x, s, dx: v - s, ds: x - u }
}

function span(points: Vec2[], margin = 0.05, face?: ReturnType<typeof inward>) {
  function range(axis: 0 | 1) {
    const values = points.map((p) => p[axis])
    const lo = Math.min(...values),
      hi = Math.max(...values)
    return [(lo + hi) / 2, (hi - lo) / 2 + margin]
  }
  const [x, w] = range(0),
    [s, d] = range(1)
  return { x, s, w, d, face }
}

function mask({ x, s, w, d, face }: ReturnType<typeof span>) {
  const box = `all(lessThanEqual(abs(hall - vec2(${x}, ${s})), vec2(${w}, ${d})))`
  if (!face) return box
  return `(${box} && dot(hall - vec2(${face.x}, ${face.s}), vec2(${face.dx}, ${face.ds})) >= 0.)`
}

// Include the upper galleries and projecting stair and lift housings.
function levels(deck: Deck, ground: Vec2[] = []) {
  return [...ground, ...deck.slabs.flatMap((s) => s.points), ...deck.walls.flatMap((w) => [w.a, w.b])]
}

// Fold all sales floors into their wing once. Even the angled mall and
// its upper shops cost a single rectangle per drop in the rain shader.
function rooms(wing: ShopWing) {
  return shops
    .filter((shop) => shop.wing === wing)
    .flatMap((shop) => {
      const half = shop.width / 2
      return rectangle(-half, half, 0, shop.depth).map(([u, d]) => shopPoint(shop, u, d))
    })
}

const { left, right, near, far } = jlBounds
const store = mask(span(rectangle(left, right, near, far), 0.45))
const approaches = jlStreetEntrances.map((entry) => {
  const points = jlStreetRing(entry)
  const face = inward([points[1], points[0]], 0)
  return `(drop.y < ${arcadeFloor + entry.base + jlStreetHead} && ${mask(span(points, 0.45, face))})`
})

const mall: Vec2[] = [
  [12, mallNear(12) - 2.9],
  [12, mallFar(12) + 2.9],
  [72, mallFar(72) + 2.9],
  [72, mallNear(72) - 2.9],
]

function plate({ left, right, near, far }: LibraryRect) {
  return rectangle(left, right, near, far)
}

// Split the two doglegs either side of Fisher Square to keep the square wet.
export const arcadeRoofs = {
  arcade: {
    top: 16.6,
    spans: [
      span(rooms('hall'), 0.45),
      span([...levels(courtDeck, court), ...rooms('court')], 1.2),
      span([...mall, ...rooms('mall')], 0.45),
      span(levels(southDeck, south), 1.2),
      span(levels(jlApproach), 1.2),
      span([...northLobbyEdge, ...northLiftEdge]),
      span(north.slice(2, 6), 0.05, inward(north, 3)),
      span(link),
    ],
  },
  yard: {
    top: 10.6,
    spans: [
      span([...levels(yardDeck, lion), ...rooms('yard')], 1.2),
      span([...levels(churchDeck, church), ...rooms('church')], 1.2, inward(church, 2)),
      span([...petty, ...rooms('petty')], 1.2, inward(petty, 2)),
      span([fisher[0], fisher[6]]),
      span([fisher[2], fisher[6]]),
      span(fisher.slice(2, 6), 0.05, inward(fisher, 3)),
    ],
  },
  // The first plate encloses all three floors in plan. The third floor
  // steps back from the low roofs over Petty Cury and Fisher Square.
  library: { top: libraryHead(2), spans: [span(libraryAreas(1).flatMap(plate))] },
  libraryUpper: { top: libraryCeiling, spans: libraryAreas(3).map((area) => span(plate(area))) },
}

// Rain follows the camera. Reject individual drops under the roof, so it
// still rains across the pavement when looking back through the doors.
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
    else if (drop.y < ${arcadeFloor + arcadeRoofs.arcade.top} && (
        (abs(hall.x) < 5.3 && hall.y < ${hallEnd + 0.25} &&
         dot(drop.xz - vec2(${arcadeDoor.join(',')}), outward) < ${arcadeLip}) ||
        ${arcadeRoofs.arcade.spans.map(mask).join(' || ')})) alpha = 0.;
    else if (drop.y < ${arcadeFloor + arcadeRoofs.yard.top} && (
        ${arcadeRoofs.yard.spans.map(mask).join(' || ')})) alpha = 0.;
    else if (drop.y >= ${arcadeFloor + libraryFloor - 0.22} && ${mask(arcadeRoofs.library.spans[0])}) {
      // Use the lower endpoint of the 22 cm streak for both vertices.
      // There is less than a streak's length between ceiling and eaves.
      float tip = drop.y - tail * 0.22;
      if (tip < ${arcadeFloor + arcadeRoofs.library.top} ||
          (tip < ${arcadeFloor + arcadeRoofs.libraryUpper.top} && (
            ${arcadeRoofs.libraryUpper.spans.map(mask).join(' || ')}))) alpha = 0.;
    }
  }
`
