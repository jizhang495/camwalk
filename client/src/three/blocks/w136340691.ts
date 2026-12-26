import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import { terrain } from '../kit'
import { brickFace, frame, side } from '../regional/westcottStone'
import { buff, cap, deck, guard, rail, tub, undercroft } from './malcolmPlace'
import type { BuildingDetail } from './types'

// Paved podium between the two rows, with the King Street steps at its east
// end. The private stair is recessed into this footprint to keep the street,
// the route to the steps and the established shops clear.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8242154.html
// https://www.jesus.cam.ac.uk/articles/archive-month-king-street-redevelopment
const paving = 'flags:#cec4b2'

export default {
  id: 'w136340691',
  name: 'Malcolm Place podium and garage court',
  view: [335.294, -397.485, 343.419, -395.999, 2.052],
  wall: buff,
  roof: paving,
  eaves: deck,
  roofRise: 0,
  mass(k, site) {
    const p = site.points,
      level = foundationLevel(site)
    const foot = (a: Vec2, b: Vec2) => (k.scope === 'building' ? -0.15 : wallFooting(a, b, level, -0.15))
    // The exposed returns in the yard behind the Brewhouse. The other long
    // faces touch w1037990951 and w93900091. Neither has a public shop here.
    const edge = (i: number, bays = 0, solid = false) => {
      const a = p[i],
        b = p[i + 1],
        base = foot(a, b)
      side(k, a, b, (w) => {
        const cuts = Array.from({ length: bays }, (_, index) =>
          frame(w * ((index + 0.5) / bays - 0.5), w / bays - 0.58, base, 2.34)
        )
        brickFace(
          k,
          -w / 2,
          w / 2,
          base,
          [
            [w / 2, deck],
            [-w / 2, deck],
          ],
          cuts,
          buff
        )
        cuts.forEach(({ x, w }, j) => undercroft(k, x, w, base, solid || (i === 3 && j === 2)))
        k.box(0, deck - 0.11, -0.055, w, 0.19, 0.17, cap)
        k.box(0, deck + 0.34, -0.113, w, 0.7, 0.226, buff)
        k.box(0, deck + 0.705, -0.11, w + 0.025, 0.055, 0.29, cap)
        guard(k, 0, w, deck + 1.04, -0.114)
        if (bays) {
          const x = w / 2 - 0.17
          k.box(x, 1.37, 0.08, 0.11, 3.14, 0.12, 'metal:#43575a')
          k.box(x, 2.88, 0.08, 0.2, 0.14, 0.19, 'metal:#526369')
        }
      })
    }
    edge(0, 3)
    edge(1)
    edge(2, 1, true)
    edge(3, 3)
    edge(4)
    edge(5)
    edge(6)
    edge(10, 1)
    // Foot of the steps at the east end of the shops. Keep the railing
    // closed at the boundary of the private footway.
    const left = -1.62,
      right = 0.85,
      run = 4.69
    const deckRing = p.slice(0, 10)
    side(k, p[9], p[10], (w) => {
      const base = foot(p[9], p[10]),
        low = k.scope === 'building' ? 0 : k.ground(0, 0) - level
      const slot = right - left,
        centre = (left + right) / 2
      for (const [a, b] of [
        [-w / 2, left],
        [right, w / 2],
      ]) {
        const x = (a + b) / 2
        k.box(x, (base + deck + 0.7) / 2, -0.105, b - a, deck + 0.7 - base, 0.21, buff)
        k.box(x, deck + 0.71, -0.114, b - a, 0.06, 0.28, cap)
        guard(k, x, b - a, deck + 1.04, -0.115)
      }
      const rise = deck - low,
        steps = 17
      for (let j = 0; j < steps; j++) {
        const y = low + (rise * (j + 1)) / steps
        k.box(
          centre,
          (y + base) / 2,
          (-run * (j + 0.5)) / steps,
          slot,
          y - base,
          run / steps,
          'portland:#afa89a'
        )
        k.box(centre, y - 0.022, 0.015 - (run * j) / steps, slot, 0.044, 0.04, cap)
      }
      for (const s of [-1, 1]) {
        const x = centre + (s * slot) / 2
        k.box(x + s * 0.105, (base + deck) / 2, -(run + 0.21) / 2, 0.21, deck - base, run - 0.21, buff)
        k.box(x + s * 0.105, deck + 0.035, -run / 2, 0.22, 0.07, run, cap)
        k.rod(x - s * 0.1, low + 1, 0, x - s * 0.1, deck + 1, -run, 0.039, rail)
        for (let j = 0; j <= 3; j++) {
          k.box(x - s * 0.1, low + (rise * j) / 3 + 0.54, (-run * j) / 3, 0.049, 0.98, 0.049, rail)
          k.box(x + s * 0.1, deck + 0.53, (-run * j) / 3, 0.05, 1.02, 0.05, rail)
        }
        k.box(x + s * 0.1, deck + 1.04, -run / 2, 0.056, 0.056, run, rail)
      }
      for (const v of [0.27, 1.05]) k.box(centre, low + v, 0.05, slot, 0.048, 0.051, rail)
      for (let j = 1; j < 17; j++) k.box(left + (slot * j) / 17, low + 0.66, 0.05, 0.025, 0.78, 0.03, rail)
      // A flush landing tapers to the 1.64 m private path w1465455784.
      // Its last section is centred on [398.9, -384.3] in the regional plan.
      if (k.scope === 'district')
        terrain(k, () => {
          k.tri([left, -0.008, 0], [-1.023, -0.021, 1.243], [0.596, -0.021, 0.986], 'pavement:#dbd6cb')
          k.tri([left, -0.008, 0], [0.596, -0.021, 0.986], [right, -0.008, 0], 'pavement:#dbd6cb')
        })
      // Turn the paving around the opening, leaving the stair uncovered.
      const dx = (p[10][0] - p[9][0]) / w,
        dz = (p[10][1] - p[9][1]) / w
      for (const [x, z] of [
        [left, 0],
        [left, -run],
        [right, -run],
        [right, 0],
      ])
        deckRing.push([p[9][0] + dx * (x + w / 2) - dz * z, p[9][1] + dz * (x + w / 2) + dx * z])
    })
    deckRing.push(p[10], p[11])
    const flat = deckRing.map((point) => new Vector2(...point))
    for (const [i, j, l] of ShapeUtils.triangulateShape(flat, [])) {
      const at = (n: number): [number, number, number] => [flat[n].x, deck, flat[n].y]
      k.tri(at(i), at(l), at(j), paving)
    }
    side(k, p[11], p[0], () => {
      for (const x of [-22, -11, 1.4, 13, 20, 26]) tub(k, x, deck, -2.4, 1.24)
    })
    tub(k, 333.1, deck, -393.54, 2.6)
    tub(k, 338.4, deck, -390.48, 1.5)
    return true
  },
} satisfies BuildingDetail
