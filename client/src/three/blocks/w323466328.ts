import type { Kit } from '../kit'
import { lights, onEdge, opening, wall, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { shopDoors, shopFront } from '../regional/newmarketStores'
import { posts, returns, supportLine } from '../regional/places/plans/newmarketParking'
import { bistro, counter } from './displayJoinery'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// Unit 11A is on the left in Hugh Venables’ photograph of 9 January
// 2022. The 2026 permission for alterations does not establish that
// the extension is complete or identify a current tenant.
// https://www.geograph.org.uk/photo/7346502
const dark = '#312f2c'
const bronze = 'metal:#675347'
const floor = 0.113
const door = 12.354
const head = 5.517
const awning = (k: Kit, x: number, w: number) => {
  k.box(x, 3.664, 0.073, w, 0.144, 0.114, bronze)
  k.box(x, 2.978, 0.621, w, 0.073, 1.429, dark, 0.567)
  k.box(x, 2.555, 1.214, w, 0.131, 0.052, dark)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 - 0.083)
    k.rod(u, 2.318, 0.029, u, 2.534, 1.184, 0.017, bronze, 6)
  }
}

function frontage(k: Kit, s: Site) {
  const left = opening(5.07, 8.873, 0.279, 3.232, 0.158, dark)
  const right = opening(18.096, 5.535, 0.279, 3.232, 0.158, dark)
  const entry = opening(door, 3.917, s.grade(door, 0.292) + 0.041, 2.953, 0.176, dark)
  wall(
    k,
    s,
    s.ring[0],
    s.ring[1],
    {
      tops: 6.39,
      bands: [
        [3.519, coat('board:#443e39')],
        [6.47, coat('zinc:#916344')],
      ],
      ops: [left, entry, right],
    },
    () => {
      for (const o of [left, right]) {
        lights(k, o, { parts: o === left ? 6 : 4, frame: dark, transom: 1.194, glass: clearPane })
        awning(k, o.x, o.w + 0.241)
      }
      shopDoors(k, entry, dark, 2.211)
      k.box(door, (entry.low + floor) / 2, -0.275, entry.w, floor - entry.low, 0.187, '#786d61')
      k.box(door, 4.108, 0.032, 4.814, 2.218, 0.206, dark)
      for (const x of [9.953, 14.817]) {
        k.box(x, 2.504, 0.055, 0.784, 5.392, 0.204, '#3a3835')
        k.box(x, 2.515, 0.184, 0.662, 5.16, 0.058, '#49433d')
      }
      for (const x of [11.369, 13.339]) k.box(x, 1.117, -0.077, 0.051, 2.159, 0.055, bronze)
    }
  )
  onEdge(k, s.ring[1], s.ring[2], () => awning(k, 4.027, 7.907))
}

// The forward lip of the roof appears rounded against the sky. A single
// soffit turns the corner over thin columns, well clear of the east footway.
function portico(k: Kit) {
  const y = head - 0.184
  k.box(10.772, y, 1.717, 23.514, 0.339, 3.591, '#614b3e')
  k.box(21.806, y, -4.124, 1.446, 0.339, 8.117, '#614b3e')
  k.rod(-0.986, y, 3.513, 22.577, y, 3.513, 0.183, bronze, 14)
  k.rod(22.531, y, 3.529, 22.531, y, -8.182, 0.183, bronze, 14)
  k.rod(-0.986, y, 3.529, -0.986, y, -0.079, 0.183, bronze, 14)
  for (const [x, z] of [...posts.map((u) => [u, supportLine]), ...returns.map((v) => [22.396, v])]) {
    k.cyl(x, (y - 0.553) / 2, z, 0.077, 0.077, y + 0.219, bronze, 10)
    k.cyl(x, 0.053, z, 0.108, 0.108, 0.451, dark, 9)
    k.cyl(x, y - 0.284, z, 0.119, 0.092, 0.298, bronze, 9)
  }
  for (let i = 0; i < 8; i++) k.box(0.237 + 3.017 * i, y - 0.197, 1.431, 0.209, 0.057, 0.213, 'light:#fff2ce')
}

// Modest neutral dining furniture behind the closed glazing. No details
// of a specific operator's fit-out are assumed.
function dining(k: Kit) {
  k.box(10.54, floor - 0.044, -5.637, 21.019, 0.088, 10.977, '#9e8065')
  k.box(10.54, 4.176, -5.637, 21.019, 0.138, 10.977, '#644e40')
  k.box(10.54, 2.107, -11.039, 21.178, 4.225, 0.146, '#986641')
  k.box(10.541, 2.089, -17.332, 18.938, 4.244, 12.664, '#5d5348')
  k.box(10.541, floor - 0.038, -17.339, 20.922, 0.076, 12.624, '#837668')
  for (const z of [-1.574, -4.187, -6.966]) {
    for (const x of [1.858, 4.927, 8.183, 16.065, 19.171]) {
      k.at(x, floor, z, x > 10 ? 0.094 : -0.167, () => bistro(k, '#9c6848', x < 7 ? '#53634e' : '#813f2e'))
      k.cyl(x, 3.312, z, 0.014, 0.014, 1.599, dark, 6)
      k.cyl(x, 2.631, z, 0.121, 0.266, 0.337, '#a68361', 9)
      k.cyl(x, 2.453, z, 0.258, 0.241, 0.026, 'light:#ffe9b3', 9)
    }
  }
  k.at(12.93, floor, -8.762, 0, () => counter(k, 7.75, '#504638', '#d3ad79'))
}

export default {
  id: 'w323466328',
  name: 'Unit 11A, Cambridge Retail Park',
  tenantUnverified: true,
  view: [1861.799, -478.349, 1855.442, -483.946, 2.263],
  mass(k, site) {
    return shopFront(k, site, 0, 6.39, (k, s) => {
      frontage(k, s)
      portico(k)
      dining(k)
    })
  },
} satisfies BuildingDetail
