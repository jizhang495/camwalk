import type { Kit } from '../kit'
import { forecourt, gambrel } from '../regional/coleridgeGambrel'
import { frameOf, hedge111, twins } from '../regional/coleridgeVillasPlan'
import { onFront } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { along, hedge } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// 111 Coleridge Road: pale stock brick with a white bay, behind a clipped hedge and a few brown
// pickets. Sources and estimates for both gambrel houses are in ../regional/coleridgeGambrel.ts.
const plan = twins.south
function garden(k: Kit) {
  const map = frameOf(plan)
  if (!map || k.scope === 'building') return
  const { line, u, high, pickets } = hedge111
  hedge(k, [map(u[0], line), map(u[1], line)], high, 0.8, '#5c7a34')
  along(k, [map(pickets[0], line + 0.25), map(pickets[1], line + 0.25)], 5, (w) => {
    const wood = '#8a5a32'
    for (const x of [-w / 2, w / 2]) k.box(x, 0.5, 0, 0.1, 1.1, 0.1, wood)
    for (const y of [0.25, 0.72]) k.box(0, y, -0.03, w, 0.08, 0.035, '#7a4f2c')
    for (let i = 0; i < 7; i++) k.box(-w / 2 + ((i + 0.5) * w) / 7, 0.48, 0.005, 0.08, 0.92, 0.025, wood)
  })
}
export default {
  id: plan.id,
  name: '111 Coleridge Road',
  view: [2000.4, 1199.8, 2015.4, 1198.6, 4],
  mass: (k, b) => {
    const brick = coat('gault:#8f8463')
    onFront(k, b, plan.edge, (s) => {
      gambrel(k, s, plan, {
        wall: brick,
        corbel: brick.tint,
        cover: coat('pantile:#8f4f38'),
        crest: '#8a4e38',
        edge: '#7d7058',
        bay: {
          coat: coat('render:#c3c0ae'),
          frame: '#eeeee9',
          parts: 3,
          bars: 0.66,
          cornice: '#e4e4de',
        },
        stack: { x: 0.35, v: 2.5, long: 0.75, brick: coat('gault:#8a7a5c'), pots: 2 },
        door: { side: 'right', paint: '#e4e4de' },
      })
      forecourt(k, 5.1, 7.9, 3.45, 'pavers:#a3978a')
    })
    garden(k)
    return true
  },
} satisfies BuildingDetail
