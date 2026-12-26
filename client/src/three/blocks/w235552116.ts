import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { bush, pave } from '../regional/castleEndGround'
import { gutter, sashes, white } from '../regional/castleStreetHouses'
import { lodgeRails } from '../regional/castleStreetPlan'
import { course, plane, side, type Item } from '../regional/catharineParts'
import { door } from '../regional/clareDoor'
import { archRing, onFront, stack, type Opening, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// 42 Castle Street, once the caretaker's house of Shire Hall. It faces north-west
// across the car park and turns its side to the street.
// Seen: https://commons.wikimedia.org/wiki/File:42_Castle_Street,_Cambridge.jpg
// (31 October 2021) and https://www.geograph.org.uk/photo/7103490 (18 February 2022).
// Measured: roof in the Environment Agency 1 m survey of 11 December 2019, widths
// from the front view. Estimates: the back and both sides. The tenant is not known.
const blue = '#1f479c',
  brick = coat('gault:#8f8268'),
  slates = coat('slate:#77736c')

function house(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(w / 2, 0.6),
    eaves = y + 6,
    ridge = y + 7.75,
    bands: [number, typeof brick][] = [[99, brick]]
  const [p0, p1, p2, p3] = s.ring
  // Painted reveals make a broad white band round each sash.
  const six = (x: number, up: boolean, wide = up ? 1.14 : 1.24): Item => {
    const plain = sashes(x, wide, y + (up ? 4.08 : 0.94), y + (up ? 5.46 : 2.92), { rows: 2, head: 'none' })
    return {
      ...plain,
      lining: white,
      paint: (kit, o, own) => {
        plain.paint(kit, o, own)
        for (const t of [-1, 1]) kit.box(x + t * (wide / 2 + 0.045), (o.low + o.top) / 2, 0.012, 0.11, o.top - o.low + 0.14, 0.03, white)
        kit.box(x, o.top + 0.045, 0.012, wide + 0.2, 0.11, 0.03, white)
      },
    }
  }
  const trims = (n: number) => {
    // Plinth, string course and the corbelled bricks under the white cornice.
    course(k, 0, n, y - 0.6, y + 0.74, brick, 0.05)
    course(k, 0, n, y + 0.74, y + 0.82, brick, 0.08)
    course(k, 0, n, y + 3.42, y + 3.56, brick, 0.06)
    course(k, 0, n, eaves - 0.42, eaves - 0.34, brick, 0.05)
    course(k, 0, n, eaves - 0.24, eaves - 0.12, brick, 0.09)
    k.box(n / 2, eaves - 0.05, 0.14, n + 0.5, 0.17, 0.28, white)
  }
  const m = w / 2
  side(
    k,
    s,
    [0, 0],
    [w, 0],
    { tops: eaves, bands, items: [six(1.6, false), six(1.65, true), six(w - 1.6, false), six(w - 1.65, true)] },
    trims
  )
  // Doorway in a shallow brick frontispiece with a pediment.
  k.at(m, 0, 0.16, 0, () => {
    const o: Opening = { x: 1.2, w: 0.96, low: y + 0.22, top: y + 2.72, deep: 0.16, round: true }
    k.at(-1.2, 0, 0, 0, () => {
      side(k, s, [0, 0], [2.4, 0], {
        tops: y + 3.42,
        bands,
        base: y - 0.4,
        items: [
          {
            from: o.x - o.w / 2,
            to: o.x + o.w / 2,
            low: o.low,
            top: o.top,
            deep: 0.16,
            paint: (kit, q) => {
              q.round = true
              door(kit, q, { paint: blue, over: 0.52, kind: 'panels', step: '#c9c0ad' })
              archRing(kit, q, '#8f8060', 0.22, 0.12)
            },
          },
        ],
      })
      for (const x of [0.14, 2.26]) {
        k.box(x, y + 1.5, 0.03, 0.28, 3.8, 0.1, brick.tint)
      }
    })
    k.box(0, y + 3.495, -0.02, 2.62, 0.17, 0.36, '#8d7f63')
    k.tri([-1.3, y + 3.58, 0.02], [1.3, y + 3.58, 0.02], [0, y + 4.2, 0.02], brick.tint)
    for (const t of [-1, 1]) k.box(t * 0.68, y + 3.93, 0, 1.56, 0.13, 0.32, '#8d7f63', 0, 0, -t * 0.445)
    k.box(0, y + 2.98, 0.12, 0.13, 0.26, 0.13, '#20231f')
    for (const [x, tint] of [[-0.82, '#e8e6df'], [0.86, '#dfe4ea']] as const) k.box(x, y + 1.85, 0.03, 0.3, x < 0 ? 0.42 : 0.2, 0.02, tint) // prettier-ignore
  })
  side(k, s, p3, [0, 0], { tops: eaves, bands, items: [six(2.9, false, 0.9), six(2.9, true, 0.9)] }, trims)
  side(k, s, [w, 0], p0, { tops: eaves, bands, items: [six(2.6, true, 0.9), six(6.2, false, 0.9)] }, trims)
  side(k, s, p0, p1, { tops: eaves, bands, items: [six(2.3, true, 0.9), six(2.3, false, 0.9)] }, trims)
  side(k, s, p1, p2, { tops: eaves, bands }, trims)
  side(k, s, p2, p3, { tops: eaves, bands, items: [six(2.2, true, 0.9)] }, trims)
  // Hipped slates. The rear wing has a hip of its own.
  const o = 0.32,
    e = eaves + 0.02,
    d = -5.87,
    run = 2.94
  const A = [-o, e, o] as const,
    B = [w + o, e, o] as const,
    L = [run, ridge, -run] as const,
    R = [w - run, ridge, -run] as const
  const lay = (...p: (readonly [number, number, number])[]) => plane(k, s, slates, e, ...p.map((q) => [...q] as [number, number, number])) // prettier-ignore
  lay(A, B, R, L)
  lay([-o, e, d - o], A, L)
  lay([w + o, e, d - o], [-o, e, d - o], L, R)
  lay(B, [w + o, e, d - o], R)
  const c = (p1[0] + w) / 2,
    half = (w - p1[0]) / 2,
    top = e + ((ridge - e) * (half + o)) / (run + o),
    z = p0[1]
  lay([w + o, e, d], [w + o, e, z - o], [c, top, z + half], [c, top, -run - 0.4])
  lay([p1[0] - o, e, z - o], [p1[0] - o, e, d], [c, top, -run - 0.4], [c, top, z + half])
  lay([w + o, e, z - o], [p1[0] - o, e, z - o], [c, top, z + half])
  for (const [a, b] of [[L, R], [A, L], [B, R]]) k.rod(a[0], a[1] + 0.03, a[2], b[0], b[1] + 0.03, b[2], 0.075, '#7b7f80', 6) // prettier-ignore
  stack(k, { x: m + 0.1, z: -run - 0.1, wide: 0.75, long: 1.05, low: y + 7, top: y + 9.1, pots: 0, brick: brick, across: true }) // prettier-ignore
  k.cyl(w + 0.06, y + 2.9, -0.3, 0.045, 0.045, 5.9, gutter, 7)
}

function garden(k: Kit) {
  const iron = 'enamel:#20231f'
  const [a, b] = lodgeRails
  // Red tiles from the gate to the door.
  pave(k, [a[2], b[0], [-254.05, -907.55], [-254.95, -907]], -0.025, 'setts:#a5705c')
  terrain(k, () => {
    for (const line of lodgeRails)
      line.slice(1).forEach((q, i) => {
        const p = line[i],
          w = length(p, q),
          n = Math.max(1, Math.round(w / 1.6))
        for (let j = 0; j < n; j++) {
          const t = (j + 0.5) / n
          k.at(p[0] + (q[0] - p[0]) * t, 0, p[1] + (q[1] - p[1]) * t, yawOf(p, q), () => {
            const m = Math.round(w / n / 0.12)
            for (const v of [0.12, 0.92]) k.box(0, v, 0, w / n + 0.02, 0.035, 0.02, iron)
            for (let x = 0; x < m; x++) k.box((x / m - 0.5) * (w / n), 0.52, 0, 0.018, 1.04, 0.018, iron)
            k.box(-w / n / 2, 0.58, 0, 0.045, 1.16, 0.045, iron)
          })
        }
      })
  })
  bush(k, -259.3, -906.3, 0.75, 1.5, 421)
  bush(k, -250.6, -911.6, 0.7, 1.1, 422)
}

export default {
  id: 'w235552116',
  name: '42 Castle Street',
  tenantUnverified: true,
  view: [-259.4, -914.8, -254.5, -907.3, 3.2],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    onFront(k, b, 4, (s) => house(k, s))
    if (k.scope === 'district') garden(k)
    return true
  },
} satisfies BuildingDetail
