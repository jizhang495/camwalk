import type { Kit } from '../kit'
import { door, lights, opening, pipe, sill, wall, type Site } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { shopFront } from '../regional/newmarketStores'
import { roller } from './henleyFittings'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// The shallow warehouse and the concrete yard seen in Savills' January
// 2019 particulars. The second shutter is on the side of the short bay.
// https://assets.savills.com/properties/GB254CPA23343/Henley%20Way%2C%20Cambridge.pdf#page=3
const brick = coat('brick:#af805c')
const cream = '#e5ddce',
  trim = '#706c62'
const top = 4.25

function loading(k: Kit, s: Site) {
  const shutter = opening(8.188, 3.85, s.grade(8.188, 0.351) + 0.023, 3.544, 0.188, trim)
  const doors = [11.31, 15.812, 23.562, 27.691].map((x) => {
    const y = s.grade(x, 0.32) + 0.042
    return opening(x, 1.021, y, y + 2.036, 0.141, trim)
  })
  const bays = [
    opening(12.72, 0.645, 1.461, 2.064),
    opening(13.88, 0.831, 1.449, 2.071),
    opening(17.246, 1.388, 1.438, 2.039),
    opening(25.621, 1.493, 1.275, 1.882),
  ]
  wall(
    k,
    s,
    s.ring[3],
    s.ring[0],
    { tops: top, bands: [[5, brick]], ops: [shutter, ...doors, ...bays] },
    () => {
      roller(k, shutter)
      for (const [i, o] of doors.entries()) {
        door(k, o, { kind: 'plain', paint: ['#849095', '#bbb3a3', '#687580', '#474c4c'][i], frame: trim })
        k.box(o.x, o.top + 0.103, 0.12, 0.407, 0.126, 0.229, cream)
      }
      for (const o of bays) {
        lights(k, o, { frame: cream, glass: clearPane, parts: o.w > 1 ? 2 : 1 })
        sill(k, o, '#c1b9a5', 0.061, 0.067)
      }
      // A lintel and a patch of newer brick remain above and across the
      // infilled opening. Conduit steps down to the lamps over each door.
      k.box(20.489, 1.685, 0.018, 3.358, 3.412, 0.059, coat('brick:#bf916b').tint)
      k.box(20.489, 3.488, 0.054, 3.504, 0.097, 0.162, '#d8c3a3')
      k.box(15.153, 3.892, 0.051, 29.651, 0.064, 0.084, '#7c6853')
      for (const x of [5.823, 22.547]) pipe(k, x, -0.492, top, 0.092, '#b0aaa0', 0.063)
      for (const x of [3.844, 8.234, 14.192, 18.009, 28.977]) {
        k.box(x, 3.708, 0.142, 0.282, 0.138, 0.24, trim)
        k.box(x, 3.708, 0.282, 0.24, 0.104, 0.051, cream)
      }
    }
  )
}

// Dark wall bracing, brick piers and strip lights are visible inside the
// former depot. The exact truss spacing is estimated.
function shed(k: Kit) {
  const steel = '#53504b'
  k.box(15.19, -0.389, -7.915, 29.412, 0.093, 15.355, '#80796d')
  k.box(15.19, 2.074, -15.583, 29.475, 5.159, 0.106, brick.tint)
  for (const x of [0.536, 29.815]) k.box(x, 2.069, -7.887, 0.141, 5.154, 15.44, brick.tint)
  for (let i = 0; i < 5; i++) {
    const x = 3.578 + i * 5.713
    k.box(x, 2.035, -15.362, 0.36, 4.678, 0.406, brick.tint)
    k.box(x, 3.932, -7.884, 0.111, 0.163, 15.041, steel)
    k.box(x, 3.787, -6.662, 0.146, 0.076, 2.218, '#d5d2bd')
    if (i % 2 === 0) continue
    for (const side of [-1, 1]) k.box(x + 2.856, 1.727, -15.474, 6.76, 0.097, 0.071, steel, 0, 0, side * 0.561)
  }
  k.box(15.164, 2.114, -15.417, 29.12, 0.124, 0.201, steel)

  // Railpen recorded pallets of flooring arriving in 2024. The storage
  // bay and amount remaining are uncertain.
  // https://cambridgeahead.co.uk/wp-content/uploads/2025/05/Railpen_CircularEconomy-compressed_1.pdf#page=7
  for (const x of [24.946, 25.468, 25.99]) k.box(x, -0.286, -3.284, 0.112, 0.115, 1.202, '#a18567')
  k.box(25.468, -0.205, -3.284, 1.228, 0.048, 1.204, '#b59472')
  for (const x of [25.166, 25.77]) {
    for (let i = 0; i < 11; i++) k.box(x, i * 0.145 - 0.113, -3.284, 0.594, 0.136, 1.187, '#b6afa2')
    k.box(x, 0.619, -3.284, 0.032, 1.603, 1.191, '#57665f')
  }
}

function extension(k: Kit) {
  // Narrow ridges on the light metal extension below its darker trim.
  const left = 29.939,
    right = 42.003
  k.box((left + right) / 2, 4.398, 5.27, right - left, 0.21, 0.139, 'metal:#77796f')
  for (let i = 0; i < 65; i++) {
    const x = left + (i * (right - left)) / 65
    sheet(k, x, x + 0.034, 0.036, 4.288, 5.244, '#989587')
    sheet(k, x + 0.034, x + 0.068, 0.036, 4.288, 5.244, '#cbc8b9')
  }
}

export default {
  id: 'w171931881',
  name: 'Henley Way warehouse',
  view: [1829.544, -574.482, 1843.867, -580.686, 2.124],
  mass(k, site) {
    return shopFront(k, site, 3, top, (k, s) => {
      loading(k, s)
      shed(k)
      extension(k)
    })
  },
} satisfies BuildingDetail
