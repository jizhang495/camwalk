import type { Feature, Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { opening, sliders } from '../accordiaParts'
import { atFront, roof } from '../bartonCloseParts'
import { coat } from '../homeFinish'
import { light, pierced, type Opening } from '../ironworksParts'
import { strip } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { at, court } from './plans/alfredClose'

// Alfred Close, built 2016–19 at 3–5 Queen Edith's Way.
// John Sutton, 16 January 2020 https://www.geograph.org.uk/photo/6368639
// John Sutton, 11 February 2019 https://www.geograph.org.uk/photo/6056882
// Use the older shot for the established trees and gable alignment only.
// https://www.nparchitects.co.uk/portfolios/35-queen-ediths-way/ confirms
// the two rows of three, tall bays and recessed porches. Approximate ridge
// heights and lower garage roofs from the 2019 TL4555 surface. Secondary
// openings, doors out of view and planting are estimates.
const frame = 'metal:#333438'
const tile = coat('slate:#645f59').tint
const dark = 'metal:#313132'
const wallsOf = (colour: string) => coat('brick:' + colour + ':#c4b5a0').tint
const stock = wallsOf('#968272'),
  grey = wallsOf('#937e70')
const eaves = 6.04,
  ridge = 8.97

type House = {
  front: number
  back: number
  finish: string
  east?: boolean
  chimney?: boolean
  wing?: [number, number, number, number]
}

// The long front-left house is slightly skewed. Follow all four surveyed
// corners, with a continuous eave above each wall and very short verges.
function gables(k: Kit, site: Feature, { front, back, finish }: House) {
  const points = site.points
  const crown = (i: number): P3 => {
    const [x, z] = points[i],
      [u, v] = points[(i + 1) % points.length]
    const w = Math.hypot(u - x, v - z)
    atFront(k, site, i, () => {
      const peak: P3 = [w / 2, ridge, 0]
      sheet(k, [[0, eaves, 0], [w, eaves, 0], peak], finish)
      glazed(k, w / 2, 6.88, 0.861, 0.917, { frame, lights: 2, sill: '' })
      k.cyl(w / 2, 8.218, 0.028, 0.101, 0.101, 0.04, '#ede7d9', 14, Math.PI / 2)
      k.cyl(w / 2, 8.218, 0.056, 0.031, 0.031, 0.017, '#898379', 9, Math.PI / 2)
      for (const side of [0, w]) {
        k.rod(side, eaves + 0.056, 0.02, w / 2, ridge + 0.051, 0.02, 0.069, tile, 6)
        k.rod(side, eaves - 0.056, 0.023, w / 2, ridge - 0.062, 0.023, 0.042, '#e5ded4', 6)
      }
    })
    return [(x + u) / 2, ridge, (z + v) / 2]
  }
  const eave = (i: number): P3 => [points[i % points.length][0], eaves, points[i % points.length][1]]
  const l = eave(front),
    r = eave(front + 1),
    a = eave(back + 1),
    b = eave(back)
  const start = crown(front),
    end = crown(back)
  sheet(k, [a, l, start, end], tile)
  sheet(k, [r, b, end, start], tile)
  k.rod(...start, ...end, 0.097, tile, 7)
  k.rod(...l, ...a, 0.072, dark, 7)
  k.rod(...r, ...b, 0.072, dark, 7)
}

// Two storeys inside a single dark reveal, with a metal spandrel at
// first-floor level. Lower glazing has no access through it.
function bay(k: Kit, w: number) {
  panel(k, 0, 2.667, 0.012, w, 5.334, dark)
  for (const [y, h] of [
    [0.033, 2.23],
    [2.97, 2.325],
  ]) {
    k.at(0, y, 0.02, 0, () => sliders(2, 0)(k, w - 0.042, h, 0.125))
    k.box(0, y + 0.97, 0.047, w, 0.074, 0.057, frame)
  }
  k.box(0, 2.628, 0.116, w, 0.667, 0.063, frame)
}

function face(k: Kit, w: number, base: number, { finish, east }: House) {
  const sign = east ? -1 : 1
  const x = w * 0.217 * sign
  const wide = Math.min(2.67, w * 0.46)
  const door = -x * 1.18
  const cuts = [
    opening(x, 0.061, wide, 5.334, bay, 0.253, frame),
    opening(
      door,
      0.059,
      1.71,
      2.467,
      (k) => {
        panel(k, 0, 1.226, 0.009, 1.71, 2.467, dark)
        houseDoor(k, 0, 0.04, dark, frame, false)
        k.box(0.335, 1.139, 0.137, 0.029, 0.75, 0.034, 'metal:#c7c4b9')
      },
      0.752,
      finish
    ),
    opening(door, 3.083, 1.095, 2.297, light({ frame, rail: 0.96 }), 0.146, frame),
  ]
  pierced(k, [-w / 2, w / 2], [base, eaves], finish, cuts)
  k.box(door, 2.579, 0.115, 1.91, 0.067, 0.322, frame)
  k.box(x, 5.442, 0.019, wide + 0.235, 0.078, 0.138, frame)
}

function modern(house: House) {
  const { front, back, wing, finish, chimney } = house
  return (k: Kit, site: Feature) => {
    const hasReturn = front === 2 || back === 6
    walls(k, site, eaves, ({ w }, base, i) => {
      if (i === front) return face(k, w, base, house)
      const cuts: Opening[] = []
      const lower =
        hasReturn && (i === (front === 2 ? 0 : 2) || i === (front === 2 ? 6 : 4) || i === (front === 2 ? 7 : 3))
      if (i === back) {
        cuts.push(opening(0, 0.074, w - 0.89, 2.369, sliders(4, 0.224), 0.205, frame))
        for (const s of [-1, 1]) cuts.push(opening(s * w * 0.241, 3.48, w * 0.348, 1.86, sliders(2), 0.195))
      } else if (lower && w > 3.3) {
        cuts.push(opening(0, 0.94, Math.min(1.93, w - 0.69), 1.437, sliders(2), 0.165))
      } else if (w > 8.5 && (i !== 1 || front === 2)) {
        cuts.push(opening(0.18 * w, 0.919, 0.82, 1.619, sliders(1), 0.176))
        cuts.push(opening(0.18 * w, 3.716, 0.82, 1.469, sliders(1), 0.176))
      }
      pierced(k, [-w / 2, w / 2], [base, lower ? 3.15 : eaves], finish, cuts)
    })
    gables(k, site, house)
    if (hasReturn) {
      // Above each lower wing the upper-storey side remains exposed.
      const corner = (j: number, y: number): P3 => [site.points[j][0], y, site.points[j][1]]
      const [a, b] = front === 2 ? [6, 1] : [2, 5]
      sheet(k, [corner(a, 3.12), corner(b, 3.12), corner(b, eaves), corner(a, eaves)], finish)
      if (!wing)
        sheet(
          k,
          [2, 3, 4, 5].map((j) => corner(j, 3.153)),
          frame
        )
    }
    atFront(k, site, front, () => {
      if (chimney) {
        k.box(-0.093, 3.2, -3.53, 0.34, 7.16, 0.834, finish)
        k.box(-0.093, 6.817, -3.53, 0.393, 0.074, 0.876, frame)
      }
      if (wing) {
        const [l, r, f] = wing
        roof(k, wing, {
          eaves: 3.17,
          ridge: 5.73,
          wall: finish,
          finish: tile,
          trim: frame,
          over: 0.133,
          verge: 0.071,
        })
        const middle = (l + r) / 2
        k.box(middle, 4.411, -f - 0.667, 1.95, 1.439, 2.18, frame)
        k.at(middle, 0, -f + 0.43, 0, () => glazed(k, 0, 3.75, 1.81, 1.294, { frame, sill: '' }))
        k.box(middle, 5.147, -f - 0.641, 2.078, 0.09, 2.273, frame)
      }
    })
  }
}

function garage(front: number, doors: number) {
  return (k: Kit, site: Feature) => {
    walls(k, site, 2.622, ({ w }, base, i) => {
      const cuts: Opening[] = []
      if (i === front) {
        const step = w / doors,
          wide = Math.min(2.77, step - 0.42)
        for (let j = 0; j < doors; j++)
          cuts.push(
            opening(
              (j - (doors - 1) * 0.5) * step,
              0.034,
              wide,
              2.26,
              (k) => garageDoor(k, 0, 0, wide - 0.133, dark, frame),
              0.153
            )
          )
      }
      pierced(k, [-w / 2, w / 2], [base, 2.61], stock, cuts)
      k.box(0, 2.602, 0.03, w + 0.043, 0.215, 0.103, frame)
    })
    const lid = site.points.map(([x, z]): P3 => [x, 2.681, z])
    sheet(k, lid, frame)
  }
}

export default {
  homes: {
    w997208006: modern({ front: 0, back: 2, finish: stock }),
    w997208007: modern({ front: 0, back: 2, finish: grey, chimney: true }),
    w997208008: modern({ front: 0, back: 6, finish: stock, east: true }),
    w997208011: modern({ front: 0, back: 6, finish: grey, east: true, wing: [6.92, 11.48, 5.52, 11.12] }),
    w997208012: modern({ front: 2, back: 4, finish: stock, wing: [-3.69, 0.21, 5.61, 11.29] }),
    w997208013: modern({ front: 2, back: 4, finish: grey, wing: [-4.02, 0.07, 5.96, 11.76] }),
    w997208009: garage(0, 2),
    w997208010: garage(3, 2),
    w997208014: garage(1, 2),
    w997208015: garage(3, 2),
    w997208016: garage(1, 3),
  },
  *paint(k) {
    yield* paintYard(k, court)
    // White brick strips around the pair of parking spaces to the right.
    const line = (a: Vec2, b: Vec2) => strip(k, [a, b], -0.039, 0.039, -0.003, -0.003, 'marking:#e1ded2')
    terrain(k, () => {
      for (const v of [4.03, 6.43, 8.83]) line(at(21.83, v), at(v > 7 ? 24.55 : 26.67, v))
      line(at(21.83, 4.03), at(21.83, 8.83))
      line(at(21.39, 1.83), at(43.1, 1.68))
      line(at(21.61, -2.53), at(43.08, -2.45))
    })
  },
} satisfies Place
