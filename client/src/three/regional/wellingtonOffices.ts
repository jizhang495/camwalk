import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { BuildingDetail } from '../blocks/types'
import { roof, rooflight } from './defrevilleParts'
import { backSlopes, courtLook, gridWall, sited, slates, tallBay, warm, type Grid } from './napierParts'
import type { Site } from './napierPlan'

// 8 and 10 Wellington Street, two offices of the 1980s with one design. No photograph of them was
// found, so brick, blue bays and windows follow Wellington Court across the street, which belongs
// to the same scheme. Measured: footprint, eaves, ridge and the cross gable on both long sides, in
// the Environment Agency 1 m survey of 11 December 2019.
const eaves = 7.1,
  ridge = 11,
  peak = 9.2,
  half = 1.55
const floors: Vec2[] = [[0.75, 2.05], [3.15, 4.45], [5.4, 6.6]] // prettier-ignore

function front(k: Kit, a: Vec2, b: Vec2, long: number, deep: number) {
  const places = [1.7, 4.4, long - 4.4, long - 1.7]
  const grids = places.flatMap((x) => floors.map(([low, top]): Grid => ({ x, w: 1.35, low, top, cols: 2, rows: 2, blinds: true }))) // prettier-ignore
  gridWall(k, a, b, eaves, courtLook, grids, (w) => {
    k.box(w / 2, 0.12, 0.02, w, 0.5, 0.06, warm.tint)
    for (const y of [2.72, 5.0]) k.box(w / 2, y, 0.006, w, 0.15, 0.04, warm.tint)
    tallBay(k, w / 2, half, 0.12, 3.05, eaves + 0.1, peak)
    backSlopes(k, w / 2, half + 0.3, eaves - 0.02, peak + 0.2, 0.42, ((peak + 0.2 - eaves) / (ridge - eaves)) * (deep / 2), slates) // prettier-ignore
    for (const x of [0.12, w - 0.12]) k.rod(x, 0, 0.09, x, eaves - 0.1, 0.09, 0.05, '#27282b', 6)
  })
}
export function office(
  site: Site,
  long: number,
  deep: number,
  name: string,
  view: BuildingDetail['view']
): BuildingDetail {
  const tops: Vec2[] = [[0, eaves], [deep / 2, ridge], [deep, eaves]] // prettier-ignore
  const end = [2.6, deep - 2.6].flatMap((x) => floors.map(([low, top]): Grid => ({ x, w: 1.35, low, top, cols: 2, rows: 2, blinds: true }))) // prettier-ignore
  const attic: Grid = { x: deep / 2, w: 1.4, low: 7.9, top: 9.1, cols: 2, rows: 2 }
  return {
    id: site.id,
    name,
    view,
    eaves,
    roofRise: ridge - eaves,
    mass: (k) => {
      sited(k, site, () => {
        front(k, [0, 0], [long, 0], long, deep)
        front(k, [long, deep], [0, deep], long, deep)
        gridWall(k, [long, 0], [long, deep], tops, courtLook, [...end, attic])
        gridWall(k, [0, deep], [0, 0], tops, courtLook, [...end, attic])
        roof(k, { u: [0, long], v: [0, deep], along: 'u', eaves, ridge, ends: ['gable', 'gable'], over: 0.3, verge: 0.3, cover: slates, board: '#3c54a6', gutter: '#27282b' }) // prettier-ignore
        const pitch = Math.atan2(ridge - eaves, deep / 2)
        for (const u of [2.6, 5, long - 5, long - 2.6])
          for (const [v, turn] of [[2.7, 0], [deep - 2.7, Math.PI]]) // prettier-ignore
            rooflight(k, u, eaves + (ridge - eaves) * (2.7 / (deep / 2)) + 0.02, v, turn, pitch, 0.75, 1.1)
        k.rod(0, ridge + 0.03, -deep / 2, long, ridge + 0.03, -deep / 2, 0.09, '#55575a', 6)
      })
      return true
    },
  }
}
