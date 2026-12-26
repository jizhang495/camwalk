import { joinery } from '../regional/cityRoadTerraces'
import { door, eavesGutter, house, pierced, sash, scanOf, slate } from '../regional/johnStreetParts'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// The Hall on the east side of Christchurch Street, a small gabled hall behind Christ Church. No
// photograph was found. Outline, eaves and ridge are measured (survey of 2019), and the brick, the
// tall windows and the doors are estimates in the manner of small parish halls nearby.
const brick = 'clay:#a9745c',
  band = 'gault:#cdbb8e'
const model: BuildingDetail = {
  id: 'w137145300',
  name: 'Hall, Christchurch Street',
  view: [1057.2, -402.2, 1065.6, -402, 2.4],
  wall: scanOf(brick),
  roof: scanOf(slate),
  eaves: 3.75,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    const f = axes(p[5], p[0])
    const tall = (x: number) => sash(x, 1.15, 1, 1.85, { cols: 2, rails: [0.68], paint: joinery, reveal: undefined, ledge: 'stone:#cfc6b4', arch: 0.14, head: band, high: 0.24, deep: 0.12 })
    house(k, site, f, [0, 0, f.w, 7.6], { eaves: 3.75, ridge: 5.95, at: 3.8, ends: 0.12, over: 0.25 }, (side, { w, ring, ground }) => {
      if (side === 'front') {
        const foot = ground(4.67) + 0.1
        pierced(k, ring, brick, [tall(1.4), tall(7.9), door(4.67, foot, 1.5, 2.6 - foot, '#2f4a3d', { light: 0.36, frame: joinery, reveal: undefined, head: band, high: 0.24 })])
        k.box(w / 2, 1.02, 0.012, w, 0.08, 0.03, scanOf(band))
        k.box(4.67, foot + 1, -0.13, 0.025, 1.98, 0.03, '#1d2f27')
        eavesGutter(k, [0, w], 3.75, 0.25)
      } else if (side === 'rear') {
        pierced(k, ring, brick, [tall(2), tall(4.6)])
        eavesGutter(k, [0, w], 3.75, 0.25)
      } else {
        pierced(k, ring, brick, [tall(w * 0.3), tall(w * 0.7)])
        k.cyl(w / 2, 4.75, 0.02, 0.3, 0.3, 0.05, joinery, 12, Math.PI / 2)
        for (let i = -2; i <= 2; i++) k.box(w / 2, 4.75 + i * 0.1, 0.05, 0.46, 0.035, 0.02, '#c9c5b8')
      }
    })
    house(k, site, f, [0, 7.58, 3.25, 9.75], { eaves: 2.7, ridge: 2.72, at: 7.6, rear: 2.35, ends: 0.06, over: 0.1 }, (side, { ring }) => {
      if (side !== 'front') pierced(k, ring, brick, side === 'rear' ? [sash(1.6, 1.1, 0.9, 0.9, { cols: 2, rails: [], reveal: undefined })] : [])
    })
    return true
  },
}
export default model
