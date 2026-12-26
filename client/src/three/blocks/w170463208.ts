import { forecourt, gambrel } from '../regional/coleridgeGambrel'
import { twins } from '../regional/coleridgeVillasPlan'
import { onFront } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 109 Coleridge Road: white render, dark window frames and orange tiles. Sources and estimates
// for both gambrel houses are in ../regional/coleridgeGambrel.ts.
const plan = twins.north
export default {
  id: plan.id,
  name: '109 Coleridge Road',
  view: [2001.2, 1189.2, 2016.8, 1191.4, 3.6],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      gambrel(k, s, plan, {
        wall: coat('render:#e4e3df'),
        corbel: '#dbdad5',
        cover: coat('pantile:#ab5f3c'),
        crest: '#a05c3e',
        edge: '#8d7d68',
        bay: { coat: coat('render:#eceded'), frame: '#2b2e33', parts: 1, glass: '#66747e', cornice: '#2b2e33' },
        stack: { x: 0.25, v: 3.4, long: 1.05, brick: coat('brick:#7d6551'), pots: 2 },
        dormer: [4.1, 7.1],
        door: { side: 'left', paint: '#2f3338' },
      })
      forecourt(k, -0.6, 6.3, 3.45, 'pavers:#8f8d8b')
    })
    return true
  },
} satisfies BuildingDetail
