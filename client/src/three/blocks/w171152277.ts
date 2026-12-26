import { whitewash } from '../regional/cityRoadTerraces'
import { eavesGutter, pierced, sash, scanOf, slopes, wallOn } from '../regional/johnStreetParts'
import { axes } from '../regional/quaysidePlan'
import { box } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// Low workshop behind the shop at 8 City Road, on Paradise Street. The white wall with a small
// window beside the corner house is on https://www.geograph.org.uk/photo/4363314 (9 February 2015).
// Its height is measured. The boarded doors and the rear are estimates.
const model: BuildingDetail = {
  id: 'w171152277',
  name: 'Workshop of 8 City Road, Paradise Street',
  partOf: 'w171152266',
  view: [952.4, -207.2, 949.7, -201.5, 1.8],
  wall: scanOf(whitewash),
  roof: 'metal:#73777a',
  eaves: 2.7,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    const f = axes(p[3], p[4]),
      split = 7.55
    // Flat part in the east, and a slated lean-to against the corner house.
    wallOn(k, site, f, [0, 0], [split, 0], ({ w, base, ground }) => {
      pierced(k, box(0, base, w, 2.7), whitewash, [
        {
          ...sash(2, ground(2) + 0.03, 2.3, 2.2, { reveal: undefined, ledge: false, deep: 0.12 }),
          fill(kit, o) {
            kit.box(o.x, o.sill + o.h / 2, -0.09, o.w, o.h, 0.05, 'enamel:#5d7f8c')
            for (let i = 1; i < 14; i++) kit.box(o.x - o.w / 2 + (i * o.w) / 14, o.sill + o.h / 2, -0.06, 0.012, o.h - 0.06, 0.008, 'enamel:#466571')
            kit.box(o.x, o.sill + o.h / 2, -0.055, 0.03, o.h, 0.012, 'enamel:#3b5660')
          },
        },
        sash(5.6, 1.3, 0.8, 0.75, { cols: 2, rails: [], paint: '#e9e6dc', ledge: '#dcd8cc' }),
      ])
      k.box(w / 2, 2.74, -0.08, w + 0.06, 0.1, 0.34, '#8f8b82')
    })
    wallOn(k, site, f, [split, 0], [f.w, 0], ({ w, base }) => {
      pierced(k, box(0, base, w, 3.3), whitewash, [sash(w * 0.55, 1.35, 0.6, 0.6, { cols: 1, rails: [], paint: '#e9e6dc', ledge: '#dcd8cc' })])
      eavesGutter(k, [0, w], 3.3, 0.1)
    })
    const ring: [number, number][] = [[split, 10.8], [-0.5, 10.6], [0, 0]]
    ring.slice(1).forEach((b, i) =>
      wallOn(k, site, f, ring[i], b, ({ w, base }) => pierced(k, box(0, base, w, 2.7), whitewash, i ? [] : [sash(4, 1, 1.4, 1.1, { cols: 2, rails: [], paint: '#e9e6dc' })]))
    )
    wallOn(k, site, f, [split, 6.95], [split, 10.8], ({ w, base }) => pierced(k, box(0, base, w, 2.7), whitewash, []))
    slopes(k, f, [[[-0.05, -0.02, 2.71], [split, -0.02, 2.71], [split, 10.85, 2.71], [-0.55, 10.65, 2.71]]], 'metal:#73777a')
    slopes(k, f, [[[split - 0.08, -0.1, 3.3], [f.w, -0.1, 3.3], [f.w, 7, 4.3], [split - 0.08, 7, 4.3]]], 'slates:#73757b')
    wallOn(k, site, f, [split, 7], [split, 0], ({ w }) => pierced(k, [[0, 2.6], [w, 2.6], [w, 3.3], [0, 4.28]], whitewash, []))
    // End beside the corner house, whose wall leaves a small gap at the pavement.
    wallOn(k, site, f, [f.w, 0], [f.w, 6.98], ({ w, base }) => pierced(k, [[0, base], [w, base], [w, 4.28], [0, 3.3]], whitewash, []))
    wallOn(k, site, f, [f.w, 6.98], [split, 6.98], ({ w, base }) => pierced(k, box(0, base, w, 4.28), whitewash, []))
    return true
  },
}
export default model
