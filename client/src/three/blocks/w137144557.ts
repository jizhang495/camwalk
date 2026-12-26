import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { roof, rooflight } from '../regional/defrevilleParts'
import {
  backSlopes,
  courtLook,
  gridWall,
  sited,
  slates,
  tallBay,
  warm,
  type Grid,
} from '../regional/napierParts'
import { corner } from '../regional/napierPlan'
import type { BuildingDetail } from './types'

// Wellington Court, north side: two stepped offices of red brick with tall blue bays.
//
// Seen: Capturing Cambridge / Cambridge 2000, picture PC2355004e of 2011, for looking only: blue
// framed bays under blue bargeboards, square panes with blinds, and slate roofs with rooflights.
// Measured: footprints, eaves and ridges in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: which side each bay is on, and every window to Wellington Street and at the back.
const eaves = 6.1,
  ridge = 8.7
const rows: Vec2[] = [[0.9, 2.3], [3.7, 5.2]] // prettier-ignore
const lights = (at: number[], w = 1.3): Grid[] =>
  at.flatMap((x) => rows.map(([low, top]) => ({ x, w, low, top, cols: 2, rows: 3, blinds: true })))

type Unit = { u: Vec2; v: Vec2; bay: boolean }
function unit(k: Kit, { u: [a, b], v: [c, d], bay }: Unit, from: number) {
  const wide = d - c,
    tops: Vec2[] = [[0, eaves], [wide / 2, ridge], [wide, eaves]], // prettier-ignore
    base = (w: number) => k.box(w / 2, 0.1, 0.02, w, 0.5, 0.06, warm.tint)
  gridWall(k, [a, c], [b, c], eaves, courtLook, lights([1.7, b - a - 1.7]), base)
  gridWall(k, [b, d], [a, d], eaves, courtLook, lights([1.7, b - a - 1.7]), base)
  // South gable. The one inside the group shows only where the next unit steps back.
  gridWall(k, [b, c], [b, d], tops, courtLook, bay ? lights([0.95, wide - 0.95], 0.75) : [], (w) => {
    base(w)
    if (!bay) return
    const [head, peak] = [eaves - 0.35, 7.75]
    tallBay(k, w / 2, 1.75, 0.12, 3.15, head, peak)
    backSlopes(k, w / 2, 2.05, head - 0.05, peak + 0.2, 0.62, 0.02, slates)
  })
  gridWall(k, [a, d], [a, c], tops, courtLook, from ? [] : lights([2.2, wide - 2.2]), base)
  roof(k, { u: [a, b], v: [c, d], along: 'u', eaves, ridge, ends: [from ? 'plain' : 'gable', 'gable'], over: 0.3, verge: 0.28, cover: slates, board: '#3c54a6', gutter: '#27282b' }) // prettier-ignore
  const pitch = Math.atan2(ridge - eaves, wide / 2)
  for (const u of [a + 2.6, b - 2.2])
    rooflight(k, u, eaves + ((ridge - eaves) * 2.2) / (wide / 2) + 0.02, c + 2.2, 0, pitch, 0.8, 1.15)
  k.rod(a, ridge + 0.03, -(c + d) / 2, b, ridge + 0.03, -(c + d) / 2, 0.09, '#55575a', 6)
}

export default {
  id: corner.id,
  name: 'Wellington Court by Wellington Street',
  view: [1203.4, -409.8, 1209.4, -418.2, 3],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    sited(k, corner, () => {
      unit(k, { u: [0, 7.5], v: [0.25, 8.35], bay: false }, 0)
      unit(k, { u: [7.3, 13.25], v: [-0.2, 7.4], bay: true }, 7.3)
    })
    return true
  },
} satisfies BuildingDetail
