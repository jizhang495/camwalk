import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { eavesGutter, glaze, house, pierced, plate, scanOf, type Opening } from '../regional/johnStreetParts'
import { rearSash } from '../regional/johnStreetRow'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { box } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// The Old Stables, John Street: a former repository between 17 and 18, now flats. The gable
// to the street has three tall lights in four tiers under segmental heads, a black hoist
// between them, a grey board with the name, and a buff ground floor.
// https://www.geograph.org.uk/photo/6455910 (27 April 2020)
// Kite Conservation Area Appraisal, Cambridge City Council, draft of 26 November 2013 (the conversion)
// Only the gable and the start of the east wall are in the photograph. The rest is an estimate.
const eaves = 7.7,
  ridge = 10.4,
  upper = 'gault:#b9b78a',
  lower = 'gault:#b1966c',
  grey = '#b9b9ad',
  iron = 'metal:#232323',
  split = 3.4

const model: BuildingDetail = {
  id: 'w171282510',
  name: 'The Old Stables, John Street',
  aliases: ['The Old Stables'],
  view: [1006.2, -83.8, 999.3, -80.4, 4.6],
  wall: scanOf(upper),
  roof: scanOf('slates:#6d6a68'),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 5) return false
    const f = axes(p[0], p[1])
    house(k, site, f, [3.6, 0, f.w, 7.25], { eaves, ridge, ends: 0.1, over: 0.22, cover: 'slates:#6d6a68' }, (side, wall) => {
      const { w, ring, ground } = wall
      if (side === 'right') street(k, wall)
      else if (side === 'left') pierced(k, ring, upper, [tier(3.6, 4.2, 1.5, 3.2, 2)])
      else {
        const tall = [2.2, 5.6, 9]
        pierced(k, ring, upper, [
          ...tall.map((x) => tier(x, 4.1, 1.2, 2.75, 2)),
          ...tall.slice(0, 2).map((x) => rearSash(x, 1.05, 1.15, 1.5)),
          ...(side === 'front'
            ? [
                {
                  x: 9,
                  sill: ground(9) + 0.1,
                  w: 1,
                  h: 2.15,
                  deep: 0.3,
                  fill: (kit: Kit, o: Opening) => entrance(kit, o),
                },
              ]
            : [rearSash(9, 1.05, 1.15, 1.5)]),
        ])
        k.box(w / 2, eaves - 0.26, 0.05, w, 0.1, 0.1, scanOf(upper))
        eavesGutter(k, [0, w], eaves, 0.22)
      }
    })
    // Low rooms behind, under a flat roof.
    house(k, site, f, [0, 0, 3.6, 7.25], { eaves: 3.5, ridge: 3.62, ends: 0.08, over: 0.1, cover: 'metal:#73777a' }, (side, wall) => {
      if (side !== 'right') pierced(k, wall.ring, upper, side === 'left' ? [rearSash(2, 0.95, 1.5, 1.4), rearSash(5.2, 0.95, 1.5, 1.4)] : [rearSash(1.8, 0.95, 1.3, 1.4)])
    })
    return true
  },
}

/** Tall light of four tiers, the lowest a pivot, in pale grey frames. */
function tier(x: number, foot: number, w: number, h: number, leaves: number, arch = 0.18): Opening {
  return { x, sill: foot, w, h, arch, leaves, rails: [0.27, 0.5, 0.73], paint: grey, ledge: grey, deep: 0.13, rim: 0.07 }
}
/** Recessed door with a grey frame and a glazed side. */
function entrance(k: Kit, o: Opening) {
  const z = -(o.deep ?? 0.3),
    { x, sill: foot, w, h } = o
  plate(k, box(x - w / 2, foot, x + w / 2, foot + h), [], '#8c8c83', z)
  k.box(x + w * 0.12, foot + h * 0.47, z + 0.03, w * 0.66, h * 0.92, 0.05, '#7c5d42')
  k.box(x + w * 0.2, foot + h * 0.66, z + 0.06, 0.16, 0.62, 0.02, 'glass:#39424a')
  k.box(x - w * 0.36, foot + h * 0.47, z + 0.03, w * 0.2, h * 0.88, 0.04, 'glass:#39424a')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.05), foot + h / 2, z / 2, 0.1, h, -z - 0.02, grey)
  k.box(x, foot + h - 0.05, z / 2, w, 0.1, -z - 0.02, grey)
  k.box(x, foot + 0.03, z / 2, w, 0.06, -z, 'stone:#9c8f80')
}

function street(k: Kit, { w, base, ground, ring }: { w: number; base: number; ground: (x: number) => number; ring: Vec2[] }) {
  const foot = (x: number) => ground(x) + 0.07
  const window: Opening = {
    x: 1.25,
    sill: 1.18,
    w: 1.32,
    h: 1.3,
    arch: 0.07,
    paint: grey,
    ledge: grey,
    deep: 0.1,
    rim: 0.09,
    fill(kit, o) {
      glaze(kit, { ...o, cols: 2, rails: [0.5] })
      for (const y of [0.64, 0.8]) kit.box(o.x, o.sill + o.h * y, -0.085, o.w - 0.2, 0.022, 0.02, grey)
      for (const s of [-1, 1]) kit.box(o.x + s * 0.28, o.sill + o.h * 0.74, -0.085, 0.022, o.h * 0.42, 0.02, grey)
    },
  }
  const ways: Opening[] = [
    { x: 3.5, sill: foot(3.5), w: 1.32, h: 2.5 - foot(3.5), arch: 0.07, deep: 0.75, fill: entrance },
    { x: 5.65, sill: foot(5.65), w: 1.1, h: 2.5 - foot(5.65), arch: 0.06, deep: 0.45, fill: entrance },
  ]
  pierced(k, box(0, base, w, split), lower, [window, ...ways])
  // Paving up to the inner doors.
  for (const o of ways) k.box(o.x, o.sill - 0.04, -(o.deep ?? 0) / 2 - 0.01, o.w - 0.02, 0.1, (o.deep ?? 0.1) - 0.02, 'stone:#a99c8a')
  const lights = [tier(1.35, 3.74, 1.22, 3.35, 2, 0.24), { ...tier(3.62, 3.86, 1.5, 3.95, 3, 0.24) }, tier(5.88, 3.88, 1.2, 3.3, 2, 0.22)]
  pierced(k, [[0, split], [w, split], ...ring.slice(2)], upper, lights)
  // The lowest light on the left stands ajar in the photograph.
  k.box(1.35, 4.18, 0.03, 1.1, 0.86, 0.03, 'glass:#5a666e', 0.14)
  for (const s of [-0.53, 0, 0.53]) k.box(1.35 + s, 4.18, 0.05, 0.05, 0.86, 0.04, grey, 0.14)
  for (const y of [3.75, 4.6]) k.box(1.35, y, y < 4 ? 0.1 : -0.01, 1.1, 0.05, 0.04, grey)
  // Board with the name.
  k.box(w / 2, 3.56, 0.03, w - 0.36, 0.33, 0.06, '#b4b2a6')
  k.sign(3.62, 3.56, 0.066, 2.35, 0.27, 'THE OLD STABLES', '#b4b2a6', '#2a2927', 0, { height: 0.72, border: false })
  // Hoist: a post on two brackets, an arm and a strut, turned a little to the right.
  const x = 2.5
  for (const y of [4.62, 6.35]) k.box(x - 0.02, y, 0.09, 0.26, 0.34, 0.18, 'metal:#1f1f1f')
  k.rod(x, 4.5, 0.2, x, 6.5, 0.2, 0.035, iron, 8)
  k.rod(x, 6.3, 0.2, x + 0.5, 6.42, 1.75, 0.045, iron, 8)
  k.rod(x, 4.85, 0.2, x + 0.27, 6.34, 1, 0.032, iron, 8)
  k.cyl(x + 0.5, 6.42, 1.78, 0.09, 0.09, 0.1, iron, 10)
  for (const [at, s] of [
    [0.05, 1],
    [w - 0.05, -1],
  ]) {
    downpipe(k, at, ground(at), eaves - 0.35, iron, 0.1)
    k.box(at + s * 0.02, eaves - 0.28, 0.14, 0.34, 0.26, 0.26, iron)
    k.box(at + s * 0.02, eaves - 0.12, 0.15, 0.42, 0.1, 0.32, iron)
  }
  // Alarm box and a light over the doors.
  k.box(0.22, 2.55, 0.07, 0.22, 0.3, 0.13, '#e8e8e2')
}
export default model
