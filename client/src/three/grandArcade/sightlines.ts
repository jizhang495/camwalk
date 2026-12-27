import { Frustum, Matrix4, Sphere, Vector3, type Camera } from 'three'
import type { Vec2 } from '../../geo'
import { arcadeFloor, hallEnd, hallHalf, hallPoint } from '../arcadePlan'
import { jlBounds, jlHeights, jlLift, jlVoid } from './jlPlan'
import { first, type Slab } from './levels'
import type { libraryRoom } from './libraryLayout'
import { inLibrary, libraryBase, libraryCeiling, libraryDoor, libraryFloor, libraryLevels } from './libraryPlan'
import { church, court, link, north, petty } from './plan'
import { localShop, shops } from './retailPlan'
import { churchDeck } from './upperChurch'
import { courtDeck } from './upperCourt'
import { galleryDeck } from './upperGalleries'
import { northDeck } from './upperNorth'
import { southDeck } from './upperSouth'
import { yardDeck } from './upperYard'

export const wings = ['hall', 'court', 'mall', 'north', 'yard', 'church', 'petty'] as const
export type Wing = (typeof wings)[number]

// The passages form a tree. A view through several of them has to fit
// through every opening along the way. Clip the view to the two jambs
// in plan. A sphere covers the height for the camera test.
function opening(a: Wing, b: Wing, from: Vec2, to: Vec2, h: number) {
  const u = (from[0] + to[0]) / 2
  const s = (from[1] + to[1]) / 2
  const width = Math.hypot(from[0] - to[0], from[1] - to[1]) / 2 + 0.65
  const [x, z] = hallPoint(u, s)
  const bounds = new Sphere(new Vector3(x, arcadeFloor + h / 2, z), Math.hypot(width, h / 2 + 1))
  return { a, b, u, s, width, bounds, du: to[0] - u, ds: to[1] - s }
}
const connections = [
  opening('hall', 'court', [-hallHalf, hallEnd], [hallHalf, hallEnd], 15),
  opening('court', 'mall', court[7], court[6], 15),
  opening('mall', 'north', north[0], north[6], 10),
  opening('mall', 'yard', link[0], link[1], 9),
  opening('yard', 'church', church[0], church[1], 10),
  opening('yard', 'petty', petty[0], petty[1], 10),
]

function room(x: number, s: number): Wing {
  if (s < hallEnd && x < 48) return 'hall'
  if (x < 12) return 'court'
  if (x < 89 && s > 105.5) return 'north'
  if (x < 72) return 'mall'
  if (x > petty[0][0] && (s >= church[0][1] || x > 132)) return 'petty'
  return s < church[0][1] ? 'church' : 'yard'
}

// Upstairs the court extends over the shops, well beyond the ground
// opening. Use the plans of the groups that actually draw the balconies.
// Include the ceilings over the stair returns and the open wells.
function balcony(wing: Wing, slabs: Slab[]) {
  const points = slabs.flatMap((slab) => slab.points)
  const us = points.map(([u]) => u)
  const ss = points.map(([, s]) => s)
  const left = Math.min(...us),
    right = Math.max(...us)
  const near = Math.min(...ss),
    far = Math.max(...ss)
  return { wing, gap: (u: number, s: number) => Math.max(left - u, u - right, near - s, s - far) }
}
const inHall = ({ points }: Slab) => points.every(([x]) => x <= hallHalf)
const balconies = [
  balcony('hall', galleryDeck.slabs.filter(inHall)),
  balcony(
    'mall',
    galleryDeck.slabs.filter((slab) => !inHall(slab))
  ),
  balcony('court', courtDeck.slabs),
  balcony('court', southDeck.slabs),
  balcony('north', northDeck.slabs),
  balcony('yard', yardDeck.slabs),
  balcony('church', churchDeck.slabs),
]

export function sightlines() {
  const view = new Frustum()
  const clip = new Matrix4()
  const origins = new Set<Wing>()
  const visible = new Set<Wing>()
  const prepare = new Set<Wing>()
  return (
    x: number,
    s: number,
    camera?: Camera,
    eye = camera ? camera.position.y - arcadeFloor : Infinity,
    occupied?: Wing
  ) => {
    if (camera)
      view.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    origins.clear()
    visible.clear()
    prepare.clear()
    if (occupied) origins.add(occupied)

    function visit(here: Wing, draw: boolean, previous?: Wing, heading = 0, span = Math.PI) {
      prepare.add(here)
      if (draw) visible.add(here)
      for (const gate of connections) {
        const next = gate.a === here ? gate.b : gate.b === here ? gate.a : undefined
        if (!next || next === previous) continue
        const dx = gate.u - x,
          ds = gate.s - s
        const distance = Math.hypot(dx, ds)
        const inView = draw && (!camera || view.intersectsSphere(gate.bounds))
        // Keep both neighbours at a turn. Do not narrow the view when
        // the camera is within the opening itself.
        if (distance < gate.width + 1) {
          visit(next, inView, here, heading, span)
          continue
        }
        if (distance < gate.width + 14) prepare.add(next)
        // Use the actual end points for oblique views. A bounding circle
        // alone lets the long gallery show through the shops on the turn.
        const cross = dx * gate.ds - ds * gate.du
        const dot = dx * gate.du + ds * gate.ds
        const edgeA = Math.atan2(cross, distance ** 2 + dot)
        const edgeB = Math.atan2(-cross, distance ** 2 - dot)
        const pad = 0.7 / (distance - gate.width)
        const angle = Math.atan2(ds, dx)
        const delta = angle - heading
        // Express both bearings about the current one across ±π.
        const offset = span < Math.PI ? Math.atan2(Math.sin(delta), Math.cos(delta)) : 0
        const left = Math.max(-span, offset + Math.min(edgeA, edgeB) - pad)
        const right = Math.min(span, offset + Math.max(edgeA, edgeB) + pad)
        if (left <= right) {
          visit(next, inView, here, (span < Math.PI ? heading : angle) + (left + right) / 2, (right - left) / 2)
        } else if (left - right < 2 / distance) prepare.add(next)
      }
    }
    // At full extension the chase camera can be 3.84 m off the deck,
    // looking up from the open well or back across a different gallery.
    // A high look angle puts it as low as 3.38 m above the ground floor.
    if (eye > 3.25) {
      for (const { wing, gap } of balconies) {
        const distance = gap(x, s)
        if (distance <= 4) origins.add(wing)
        else if (distance < 14) prepare.add(wing)
      }
    }
    // Below the balcony the ground passage can run a different way.
    // Use it alone for the street entrances beyond the elevated walks.
    if (eye <= first || !origins.size) origins.add(room(x, s))
    // The two upper links flank the ground-floor link. From either
    // landing the room across the divide spans the whole field of view.
    if (eye > 4 && x >= 54 && x <= 92 && s >= 87 && s <= 112) {
      origins.add('mall')
      origins.add('yard')
    }
    // Both Fisher Square entrances face the same small landing.
    if (s > 127 && x > 84) {
      origins.add('north')
      origins.add('yard')
    }
    // A balcony may also be visible through a narrow ground opening.
    // Start there with the full field of view for the next turn.
    for (const start of origins) visit(start, true)
    return { visible, prepare }
  }
}

const sales = ['lower', 'ground', 'first', 'second', 'third'] as const
export type Stock = `shop:${string}`
export type LibrarySection = 'library' | ReturnType<typeof libraryRoom>
export type Section =
  | LibrarySection
  | Wing
  | 'floor'
  | 'approaches'
  | 'store'
  | 'street'
  | (typeof sales)[number]
  | Stock

// A display window can still show the sales floor when the entrance is
// out of view. The whole frontage is the aperture, whatever the weather.
export const shopViews = shops.map((shop) => {
  const [x, z] = hallPoint(shop.x, shop.s)
  const half = shop.width / 2
  return {
    shop,
    half,
    key: `shop:${shop.id}` as const,
    cos: Math.cos(shop.yaw),
    sin: Math.sin(shop.yaw),
    bounds: new Sphere(
      new Vector3(x, arcadeFloor + shop.base + shop.head / 2, z),
      Math.hypot(half, shop.head / 2) + 0.5
    ),
  }
})

export function isStock(section: Section): section is Stock {
  return section.startsWith('shop:')
}
function nearWell(x: number, s: number, margin = 0) {
  return (
    x > jlVoid.left - 9 - margin &&
    x < jlVoid.right + 9 + margin &&
    s > jlVoid.near - 10 - margin &&
    s < jlVoid.far + 10 + margin
  )
}

const [doorX, doorZ] = hallPoint(libraryDoor.x, libraryDoor.s)
const libraryOpening = new Sphere(
  new Vector3(doorX, arcadeFloor + libraryFloor + libraryDoor.head / 2, doorZ),
  Math.hypot(1.65, libraryDoor.head / 2)
)

// The store connects at the dogleg behind Costa and the two open
// bridges. Walkers see straight down the street approaches. In each
// case build the next space before the turn, independently of the doors.
export function arcadeView() {
  const through = sightlines()
  const frustum = new Frustum()
  const clip = new Matrix4()
  const visible = new Set<Section>()
  const prepare = new Set<Section>()
  return (x: number, s: number, eye: number, camera?: Camera) => {
    visible.clear()
    prepare.clear()
    if (camera)
      frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    function want(section: Section, draw: boolean) {
      if (draw) visible.add(section)
      prepare.add(section)
    }
    // The library is above ground-level shops and opens on the bridge.
    // Let the lens see the foyer through both panes. A camera at the
    // return stair can also see the rooms above and below the landing.
    const inBooks = eye > libraryFloor - 0.05 && eye < libraryCeiling + 0.2 && inLibrary(x, s, 1, 0.04)
    const dx = Math.abs(x - libraryDoor.x)
    const back = s - libraryDoor.s
    const entrance = dx < 7 && back > -24 && back < 1 && eye > 3.2 && eye < 8.85
    if (inBooks || entrance) {
      // Build the bridge beneath a map arrival before the floors beyond
      // the glazing. From the other side the glass looks back down the
      // bridge even beyond the bounds of the Lion Yard balcony.
      if (!inBooks) want('yard', true)
      const near = inBooks || (dx < 4.3 && back > -19)
      want('library', near)
      if (!inBooks) {
        want('library1', near)
        if (near && back > -12) want('libraryStacks1', false)
      } else {
        const throughGlass = eye < libraryBase(2) && (!camera || frustum.intersectsSphere(libraryOpening))
        const at = eye - 1.62
        const well = x >= 77 && x < 108 && s > 110 && s < 125
        const here = libraryLevels.reduce((a, b) =>
          Math.abs(at - libraryBase(a)) < Math.abs(at - libraryBase(b)) ? a : b
        )
        want(`library${here}`, true)
        if (throughGlass && dx < 24) want('yard', true)
        if (here !== 3) want(`libraryStacks${here}`, true)
        for (const level of libraryLevels) {
          if (level === here) continue
          const dy = Math.abs(at - libraryBase(level))
          if (dy < 2.1 || well || (x < 122 && dy < 5.9)) want(`library${level}`, dy < 2.1 || (well && dy < 4.6))
          // Across the open stair the next floor's long aisle comes into
          // view. From reception the slabs conceal its shelves entirely.
          if (level !== 3 && (dy < 2.1 || (x > 81 && x < 122 && dy < 5.9)))
            want(`libraryStacks${level}`, dy < 2.1 || (well && x > 89 && dy < 4.6))
        }
        // Retain the view of Lion Yard from the desk, including a
        // third-person orbit behind a visitor leaving the library.
        if (dx > 7 || !throughGlass) {
          if (x < 98 && eye < 10.8) {
            want('yard', false)
            want('mall', false)
            want('floor', false)
          }
          return { visible, prepare, occupied: undefined }
        }
      }
    }
    const occupied = localShop(x, s, eye)
    const inside = !occupied && x >= jlBounds.left && x < -15 && s >= jlBounds.near && s < 58
    const street = !inside && ((s < 23 && x < -21) || (x < -62 && s < 41))
    const approach = !occupied && x < -4 && s >= 55 && s < 83
    const inStore = inside || street || approach
    const upper = eye > 4
    const connection = upper ? x < -3.8 && s > 59 && s < 66 : x < -9 && s > 55 && s < 82
    const onSale = inStore && (!approach || x < -11.5 || s < 58)
    if (inStore) {
      if (street) want('street', true)
      if (approach) want('approaches', true)
      want('store', onSale)
      // Finish the current floor first. Build the levels on either side
      // before reaching the well or boarding a lift. Only draw across the
      // open well, keeping the shaft and distant plates cheap.
      const well = nearWell(x, s)
      const adjacent = nearWell(x, s, 9) || (Math.abs(x - jlLift.x) < 6 && Math.abs(s - jlLift.s) < 6)
      const base = street ? 0 : eye - 1.65
      let nearest = 0
      for (let i = 1; i < jlHeights.length; i++)
        if (Math.abs(base - jlHeights[i]) < Math.abs(base - jlHeights[nearest])) nearest = i
      want(sales[nearest], onSale)
      for (const [i, y] of jlHeights.entries()) {
        const dy = Math.abs(base - y)
        const draw = dy < 3.4 || (well && dy < 6.2)
        if (draw || (well && dy < 10.5) || (adjacent && dy < 7.8)) want(sales[i], onSale && draw)
      }
      // The side aisles look straight into the approaches from the
      // opposite end of each sales floor, up to 48 metres away.
      if (inside && eye > -2 && eye < 6) want('street', true)
      if (inside && eye > -2 && eye < 15) want('approaches', true)
      if (approach && !upper && s < 71) want('street', false)
      if (street && x > jlBounds.left - 12 && s > jlBounds.near - 12) want('approaches', false)
    }

    if (!inStore || connection || approach || (inside && x > -34 && s > 41)) {
      const draw = !inStore || (approach && (upper ? x > -21 : s > 62))
      const { visible: seen, prepare: nearby } = through(x, s, camera, eye, occupied?.wing)
      want('floor', draw)
      if (occupied) {
        want(occupied.wing, true)
        want(`shop:${occupied.id}`, true)
      }
      for (const wing of nearby) want(wing, draw && seen.has(wing))
      if (connection) want(upper ? 'hall' : 'court', true)
      if (nearby.has('court') || (nearby.has('hall') && s > 28)) {
        want('approaches', draw && (seen.has('court') || (seen.has('hall') && s > 35)))
        if (!inStore && (Math.hypot(x + 10, s - 79) < 24 || (upper && Math.hypot(x + 4, s - 62) < 24))) {
          want('store', false)
          want(upper ? (eye > 10 ? 'second' : 'first') : 'ground', false)
        }
      }
    }
    for (const { shop, key, half, cos, sin, bounds } of shopViews) {
      if (shop === occupied || !prepare.has(shop.wing)) continue
      const dx = x - shop.x,
        ds = s - shop.s
      const depth = dx * sin - ds * cos
      const side = Math.max(0, Math.abs(dx * cos + ds * sin) - half)
      const height = Math.abs(eye - shop.base - shop.head / 2)
      // Keep the neighbouring displays ready across a turn. A partition
      // conceals the next stock room when walking deep into a shop.
      if (depth < -4 || depth > 21 || height > 7.5 || side > 19) continue
      const range = depth * depth + side * side + height * height
      if (range > 21 ** 2) continue
      const draw =
        visible.has(shop.wing) &&
        depth >= -0.4 &&
        range < 15 ** 2 &&
        side <= Math.max(1.8, depth * 2) &&
        height < 2.8 + Math.max(0, depth) * 0.33 &&
        (!camera || frustum.intersectsSphere(bounds))
      want(key, draw)
    }
    return { visible, prepare, occupied }
  }
}
