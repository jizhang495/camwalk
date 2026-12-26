import type { Kit } from '../kit'
import { graphite, silver, louvres } from '../regional/babbageParts'
import { sheet, walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The 2012 outline sits in the open gap between the east lab and the
// service building on fig 41. Historic England records removals in the yard.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=34
// https://historicengland.org.uk/listing/the-list/list-entry/1438644
// P_10771, 11 Dec 2019, has no roof here. The few higher returns are
// concentrated near the NE corner. Keep the centre open to the sky.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://environment.data.gov.uk/geoservices/datasets/9f0fa3fc-a860-4729-adc9-47fe53f658d0/ogc/features/v1/collections/LIDAR_Composite_1m_Last_Return_DSM_2022_extents/items?bbox=0.082,52.21246,0.08234,52.21283
const slab = 0.26,
  concrete = 'stone:#aaa9a1',
  rail = 'metal:#7c898e'

// The map still blocks the entire outline. A low guard and a pair of
// closed leaves on the yard side mark that limit without enclosing a room.
function guard(k: Kit, w: number, side: number) {
  const n = side % 2 ? 5 : 6,
    bay = w / n
  for (let i = 0; i < n; i++) {
    const x = i * bay - w / 2
    k.box(x, slab + 0.03, 0, 0.167, 0.076, 0.16, graphite)
    k.cyl(x, 0.79, 0, 0.042, 0.042, 1.02, rail, 6)
    if (side === 2 && (i === 2 || i === 3)) continue
    k.box(x + bay / 2, 0.357, -0.013, bay - 0.026, 0.146, 0.048, rail)
    for (const y of [0.79, 1.29]) k.rod(x, y, 0, x + bay, y, 0, 0.032, silver, 6)
  }
  if (side !== 2) return
  for (const s of [-1, 1]) {
    const u = (s * bay) / 2
    for (const y of [0.38, 1.27]) k.box(u, y, 0, bay - 0.1, 0.079, 0.08, graphite)
    for (const x of [s * 0.068, s * (bay - 0.09)]) k.box(x, 0.82, 0, 0.076, 0.917, 0.096, graphite)
    k.rod(s * (bay - 0.102), 0.414, 0, s * 0.088, 1.24, 0, 0.029, rail, 6)
    for (const y of [0.48, 1.174]) k.box(s * (bay - 0.067), y, 0.056, 0.221, 0.068, 0.047, silver)
  }
  k.box(0, 0.924, 0.081, 0.388, 0.147, 0.054, rail)
  k.box(0.069, 0.917, 0.134, 0.066, 0.093, 0.07, graphite)
}

function cabinet(k: Kit, x: number, h: number) {
  k.at(x, slab, -1.22, Math.PI, () => {
    k.box(0, h / 2, 0, 1.53, h, 1.34, 'metal:#69787c')
    k.box(0, 0.09, 0, 1.595, 0.18, 1.395, graphite)
    k.box(0, h, 0, 1.618, 0.083, 1.44, silver)
    for (const s of [-1, 1]) k.box(0, h / 2 + 0.09, s * 0.68, 1.418, h - 0.34, 0.045, 'metal:#889497')
    k.at(0, 0, 0.7, 0, () => louvres(k, 0, h - 0.462, 1.081, 0.47, 5))
    k.box(-0.51, 0.535, 0.734, 0.047, 0.198, 0.071, graphite)
  })
}

export default {
  id: 'w164348286',
  name: 'Schlumberger east yard service pad',
  partOf: 'w164348238',
  view: [-2433.782, -955.744, -2420.391, -953.741, 0.924],
  wall: concrete,
  eaves: slab,
  roofRise: 0,
  mass(k, site) {
    sheet(
      k,
      site.points.map(([x, z]) => [x, slab, z]),
      'stone:#c2c0b6'
    )
    walls(k, site, slab, ({ w }, base, i) => {
      sheet(
        k,
        [
          [-w / 2, base, 0],
          [w / 2, base, 0],
          [w / 2, slab, 0],
          [-w / 2, slab, 0],
        ],
        concrete
      )
      guard(k, w, i)
      if (i === 0) {
        cabinet(k, 4.69, 1.74)
        cabinet(k, 2.97, 1.38)
      }
    })
    return true
  },
} satisfies BuildingDetail
