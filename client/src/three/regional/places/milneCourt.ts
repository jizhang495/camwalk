import { rigid, terrain, type Kit } from '../../kit'
import type { Point } from '../homeFinish'
import { casement } from '../homeFronts'
import { balustrade } from '../homeModern'
import { homePlans, longest, type HomePlan } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { tuft } from '../ruralParts'
import { threshold } from '../suburbanHome'
import { at } from './plans/milneCourt'

// Milne Avenue at Huxley Row, looking both ways. The folded cheeks meet
// the knee of the shared roof. Depth, seams and deck screens estimated.
// https://www.geograph.org.uk/photo/7479068 (10 May 2023)
// https://www.geograph.org.uk/photo/7642592 (2 June 2023)
const row = ['w1127507073', 'w1127507074', 'w1127507075', 'w993665359']
const frame = '#202326'
const zinc = '#84898b'

function foldedFront(k: Kit, { side, options, eaves, seed }: HomePlan, wide: number) {
  const [rise, inset] = options.knee!
  const x = (u: number) => (side === 1 ? wide - u : u)
  const top = eaves + rise
  const front = 0.04
  const bay = 2.38
  const centre = x(bay / 2)
  const sill = eaves + 0.32
  const head = top - 0.18
  const pane = head - sill
  const face = (a: Point, b: Point, c: Point) => {
    if (side === 1) k.tri(a, c, b, zinc)
    else k.tri(a, b, c, zinc)
  }

  // Unfold one triangular half of the mansard to the vertical. Leave
  // the other half of the zinc slope exposed below the diagonal seam.
  const foot: Point = [x(bay), eaves, front]
  const lintel: Point = [x(bay), top + 0.025, front]
  const peak: Point = [x(wide), top, -inset]
  const corner: Point = [x(0.015), top + 0.025, front]
  const back: Point = [x(0.015), top, -inset]
  face(foot, peak, lintel)
  face(corner, lintel, peak)
  face(corner, peak, back)
  face([x(0.015), eaves, front], corner, back)
  k.rod(...foot, ...peak, 0.022, '#686e70', 4)
  // Horizontal laps on the sloping panel stop at the diagonal fold.
  // The neighbouring upright cheek has the narrow vertical seams.
  for (let i = 1; i < 9; i++) {
    const t = i / 9
    const y = eaves + rise * t
    const z = 0.021 - inset * t
    const end = x(bay + t * (wide - bay))
    const l = Math.min(end, x(wide))
    const r = Math.max(end, x(wide))
    k.tri([l, y, z], [r, y, z], [r, y + 0.024, z - 0.011], '#3d4749')
    k.tri([l, y, z], [r, y + 0.024, z - 0.011], [l, y + 0.024, z - 0.011], '#3d4749')
  }
  for (const t of [0.2, 0.4, 0.6, 0.8]) {
    const at = x(bay + t * (wide - bay))
    const z = front - t * (inset + front)
    k.box(at, top - (rise * (1 - t)) / 2, z, 0.022, rise * (1 - t), 0.037, '#62696c')
  }
  k.box(centre, eaves + 0.16, -0.06, bay, 0.32, 0.2, '#6e7678')
  k.box(centre, top - 0.074, -0.06, bay, 0.212, 0.2, '#767c7d')
  for (const u of [0.112, bay - 0.112]) k.box(x(u), (sill + head) / 2, -0.06, 0.224, pane, 0.2, zinc)
  casement(k, centre, sill, bay - 0.44, pane, -0.12, 2, 'top', frame, seed, undefined, 'glass:#475866')
  balustrade(k, centre - 0.97, centre + 0.97, sill - 0.06, 0.015, frame)
}

function detail(k: Kit, home: HomePlan) {
  const { frame: at, datum, main, wings } = home
  const front = longest(main, 'front')
  if (!front) return
  rigid(k, datum, () =>
    k.at(at.x, 0, at.z, Math.atan2(-at.dz, at.dx), () => {
      alongEdge(k, front.p, front.q, (w) => foldedFront(k, home, w))
      const step = threshold(home)
      const [span, depth] = home.options.porchSize!
      const pane = 'glass:#52676c'
      // A narrow folded lining turns into the shelter, with brick above.
      k.box(home.door, step + 2.18, -depth / 2, span + 0.1, 0.15, depth + 0.12, frame)
      for (const s of [-1, 1]) {
        k.box(home.door + s * (span / 2 - 0.02), step + 1.05, -depth / 2, 0.074, 2.1, depth + 0.08, frame)
        const x = home.door + s * 0.96
        casement(k, x, step + 0.09, 0.85, 1.98, 0.024 - depth, 1, 'plain', frame, home.seed, undefined, pane)
      }
      for (const wing of wings) {
        if (!wing.wing || (wing.place !== 'left' && wing.place !== 'right')) continue
        const deck = wing.wing.eaves
        for (const { face, p, q } of wing.edges)
          alongEdge(k, p, q, (w) => {
            if (face === 'front' || face === 'rear') balustrade(k, 0, w, deck, -0.18, frame)
            if (face === 'front') {
              // Connect the sheltered screen to the entrance, leaving the
              // brick pier between neighbours. The home paints the glass.
              const right = wing.place === 'right'
              const middle = w / 2 + (right ? -0.07 : 0.07)
              k.box(right ? 0.075 : w - 0.075, 1.34, 0.01, 0.15, 1.86, 0.04, frame)
              k.box(middle, 0.17, 0.01, w - 0.14, 0.48, 0.04, frame)
              k.box(middle, 2.42, 0.01, w - 0.14, 0.3, 0.04, frame)
            }
            // Only one privacy screen between adjoining terraces.
            if (wing.place === 'right' && face === 'right' && w > 1.1)
              k.box(w / 2 + 0.35, deck + 0.9, -0.01, w - 1.1, 1.8, 0.085, 'wood:#51443e')
          })
      }
    })
  )
}

// Both photographs show double yellows beside the stone lip. On the SW
// side they turn into Aston Terrace. Stop before each side of that mouth.
function markings(k: Kit) {
  const yellow = 'marking:#d8bb60'
  for (const [a, b, side] of [
    [57.6, 88.8, 1],
    [57.6, 69, -1],
    [77.2, 88.8, -1],
  ])
    for (const offset of [2.59, 2.73]) {
      const l = side * offset - 0.03
      const r = l + 0.06
      k.convexGround([at(a, l), at(b, l), at(b, r), at(a, r)], -0.002, yellow)
    }
  // Paired dashes over the kerb, at estimated spacings along the verge.
  for (const s of [58.3, 61.3, 65.3, 68.3, 71.3, 74.3, 77.3, 80.3, 83.3, 86.3])
    for (const a of [s, s + 0.16]) {
      const b = a + 0.075
      k.convexGround([at(a, 2.95), at(b, 2.95), at(b, 3.12), at(a, 3.12)], 0.039, yellow)
    }
}

function verge(k: Kit, a: number, b: number) {
  // Carry the grass up to the 170 mm lip. Follow the same crossfall as
  // raisedFootway, 6 mm above the two courses of generic paving. The
  // existing grass and separate cycleway take over beyond the back edge.
  const point = (s: number, r: number, y: number): Point => {
    const [x, z] = at(s, r)
    return [x, y, z]
  }
  const l = point(a, 3.12, 0.04)
  const r = point(b, 4.43, 0.072)
  terrain(k, () => {
    k.tri(l, point(b, 3.12, 0.04), r, 'grass:#879857')
    k.tri(l, r, point(a, 4.43, 0.072), 'grass:#879857')
  })
  for (let s = a + 0.4; s < b - 0.3; s += 0.69) {
    const phase = Math.sin(s * 3.41)
    const height = 0.27 + 0.09 * Math.cos(s * 1.77)
    tuft(k, ...at(s, 5.17 + phase * 0.41), height, phase > 0 ? '#818b49' : '#707f45')
  }
}

export default {
  *paint(k) {
    terrain(k, () => markings(k))
    yield
    // Keep the path between the trees and the ramp at Stickfast open.
    verge(k, 57.6, 62.05)
    yield
    verge(k, 64.55, 87.9)
    yield
    for (const id of row) {
      for (const home of homePlans.get(id) ?? []) detail(k, home)
      yield
    }
  },
} satisfies Place
