import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { sheet, type P3 } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import { chalk, officeGable, officeRoof, olive, pine, red, stairRoof } from './schofieldEntrance'

// Roof sections read across the building from the west, starting at
// the photographed south end. Metres above the local foundation.
// EA last-return DSM, P_10771, 11 December 2019.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
export function schofieldRoof(k: Kit, site: Feature) {
  const sw = site.points[1]
  const angle = yawOf(sw, site.points[2])
  const c = Math.cos(angle),
    s = Math.sin(angle)
  const local = ([x, z]: Vec2): P3 => [(x - sw[0]) * c - (z - sw[1]) * s, 0, (x - sw[0]) * s + (z - sw[1]) * c]
  const p = site.points.map(local),
    q = site.holes![0].map(local)
  const at = ([x, , z]: P3, h: number): P3 => [x, h, z]
  const along = (a: P3, b: P3, t: number, h: number): P3 => [
    a[0] + (b[0] - a[0]) * t,
    h,
    a[2] + (b[2] - a[2]) * t,
  ]
  const across = (a: P3, b: P3, x: number, h: number) => along(a, b, (x - a[0]) / (b[0] - a[0]), h)
  const north = (a: P3, b: P3, v: number, h: number) => along(a, b, (-v - a[2]) / (b[2] - a[2]), h)
  function span(front: P3[], rear: P3[], color = olive) {
    for (let j = 1; j < front.length; j++) sheet(k, [front[j - 1], front[j], rear[j], rear[j - 1]], color)
  }
  function apron(line: P3[], bottom: number, finish: string) {
    for (let j = 1; j < line.length; j++) {
      const a = line[j - 1],
        b = line[j]
      sheet(k, [at(a, bottom), at(b, bottom), b, a], finish)
    }
  }

  k.at(sw[0], 0, sw[1], angle, () => {
    const first = stairRoof.map(([x, h]): P3 => [x, h, 0])
    const porch = stairRoof.map(([x, h]): P3 => [x, h, -3.16])
    porch[3] = at(p[3], 5.6)
    porch[0] = north(p[1], p[0], 3.16, 2.35)
    first[3] = at(p[2], 5.6)
    span(first, porch)
    const office = officeRoof.map(([x, h]): P3 => [x, h, -3.16])
    office[2] = at(p[3], 6.04)
    k.at(0, 0, -3.16, 0, () => officeGable(k))
    // Western lean-to and the ribbon of office glazing above it.
    const junction: P3 = [3.72, 3.37, -3.16]
    const high: P3 = [3.72, 6.13, -16.8]
    const low = at(high, 3.37)
    span([porch[0], junction], [at(p[0], 2.35), low])
    const run = 16.8 - 3.16
    k.at(3.72, 0, -3.16 - run / 2, -Math.PI / 2, () => {
      panel(k, 0, 3.92, 0, run, 1.3, red)
      panel(k, 0, 5.31, 0, run, 1.48, 'glass:#657f80')
      for (let j = 0; j <= 12; j++) k.box(run * (j / 12 - 0.5), 5.31, 0.027, 0.057, 1.48, 0.108, pine)
      k.box(0, 6.057, 0.102, run, 0.145, 0.41, olive)
      k.box(0, 4.57, 0.026, run, 0.085, 0.177, pine)
    })
    // The eaves of the west workshop step out nearly four metres.
    const west = at(p[11], 3.35)
    const change: P3 = [7.97, 8.32, -16.8]
    const east: P3 = [14.07, 6.04, -16.8]
    const side = north(p[4], p[5], 16.8, 3.55)
    span([...office, at(p[4], 3.55)], [high, change, east, side])
    const joint = at(p[0], 4.82)
    // Return above the lean-to. Split the roof at the actual corner,
    // since the two long walls differ slightly in bearing.
    sheet(k, [at(p[0], 2.35), low, high, joint], chalk)
    const w1 = north(p[11], p[10], 22.77, 3.35)
    const w2 = north(p[11], p[10], 33.77, 3.35)
    const e1 = north(p[4], p[5], 22.66, 3.55)
    const e2 = north(p[4], p[5], 33.75, 3.55)
    const hip: P3 = [7.97, 8.32, -20.4]
    const south: P3[] = [w1, [3.72, 5.96, -22.77], at(q[3], 3.8), at(q[2], 5.96), [14.07, 6.04, -22.66], e1]
    const middle: P3[] = [w2, [3.72, 5.96, -33.77], at(q[0], 3.8), at(q[1], 5.96), [14.07, 6.04, -33.75], e2]
    sheet(k, [west, joint, w1], olive)
    sheet(k, [joint, high, south[1], w1], olive)
    sheet(k, [high, change, hip, south[1]], olive)
    sheet(k, [change, east, south[4], hip], olive)
    for (let j = 1; j < 4; j++) sheet(k, [south[j], south[j + 1], hip], olive)
    span([east, side], [south[4], e1])
    // Deliberately omit the central bay above the 11 m light court.
    span(south.slice(0, 3), middle.slice(0, 3))
    span(south.slice(3), middle.slice(3))
    apron(south.slice(2, 4).reverse(), 3.66, chalk)
    apron(middle.slice(2, 4), 3.66, chalk)
    const inner: P3[] = [at(p[10], 3.35), at(p[9], 4.69), [5.45, 4.69, -41.88]]
    span(middle.slice(0, 3), inner, 'metal:#74775e')
    const sideBay = across(p[7], p[8], 5.45, 3.14)
    span(inner.slice(1), [at(p[8], 3.14), sideBay])
    // North lab ridge and two much lower flanking workshop roofs.
    const ridge: P3 = [9.84, 7.98, -33.75]
    const left = at(middle[2], 6.54),
      right = at(middle[4], 6.54)
    const peak = across(p[6], p[5], 9.84, 7.98)
    const l = across(p[6], p[5], 5.45, 6.54)
    const r = across(p[6], p[5], 14.07, 6.54)
    const flare = at(inner[2], 6.54)
    span([left, ridge, right], [flare, [9.84, 7.98, -41.88], [14.07, 6.54, -41.88]])
    span([flare, [9.84, 7.98, -41.88], [14.07, 6.54, -41.88]], [l, peak, r])
    sheet(k, [middle[2], middle[3], ridge, left], chalk)
    sheet(k, [middle[3], middle[4], right, ridge], chalk)
    sheet(k, [inner[2], middle[2], left, flare], 'metal:#acb0a1')
    sheet(k, [at(l, 3.14), at(inner[2], 3.14), flare, l], 'metal:#a6ac9b')
    const lean = at(right, 4.19)
    sheet(k, [lean, at(r, 4.19), r, right], 'metal:#a8aea1')
    span([lean, e2], [at(r, 4.19), at(p[5], 3.55)], 'metal:#71765b')
    sheet(k, [lean, e2, middle[4]], pine)
    const w = at(p[7], 3.14),
      tip = at(p[6], 3.14)
    const spine = along(w, tip, 0.5, 4.4),
      end = along(sideBay, l, 0.5, 4.4)
    span([w, spine, tip], [sideBay, end, at(l, 3.14)], 'metal:#797b68')
    apron([tip, spine, w], 3.12, chalk)
    apron([at(p[5], 3.55), at(r, 4.19)], 3.09, chalk)
    apron([r, peak, l], 3.09, 'metal:#a7ada2')
    apron([at(l, 3.14), tip], 3.09, chalk)
    k.rod(...ridge, ...peak, 0.092, olive, 6)
    k.rod(...office[1], ...hip, 0.076, olive, 6)
  })
}
