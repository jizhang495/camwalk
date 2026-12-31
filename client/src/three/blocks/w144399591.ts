import type { Kit } from '../kit'
import { door, lights, opening, wall, type Bands, type Opening, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { shopDoors, shopFront } from '../regional/newmarketStores'
import { clearPane } from './norfolkJoinery'
import { slats } from './henleyFittings'
import type { BuildingDetail } from './types'

// The long metal fascia and glazed western corner are visible beyond
// 3 Coldhams Lane in https://www.geograph.org.uk/photo/8157963.
// Railpen's May 2025 consultation describes the old showroom as vacant.
const steel = '#393e43',
  metal = 'metal:#72777a'
const bands: Bands = [
  [0.613, coat('brick:#86624b')],
  [8, coat('zinc:#989b9b')],
]
const top = 6.716
const plate = (x: number, w: number, low = 0.518) => opening(x, w, low, 6.384, 0.194, steel)

function display(k: Kit, o: Opening) {
  const parts = Math.round(o.w / 1.316)
  lights(k, o, { parts, frame: steel, glass: clearPane })
  k.box(o.x, 3.154, -0.069, o.w, 0.315, 0.242, steel)
  k.box(o.x, 3.312, 0.058, o.w, 0.046, 0.066, metal)
  k.box(o.x, 5.632, -0.107, o.w, 0.059, 0.071, steel)
  for (let j = 2; j < parts; j += 2)
    k.box(
      o.x + ((o.w - 0.12) * j) / parts - o.w / 2 + 0.06,
      (o.low + o.top) / 2,
      -0.075,
      0.118,
      o.top - o.low,
      0.203,
      steel
    )
}

// Service shutters stay on the end towards Henley Way. The position
// of the vent is inferred from the earlier street study.
function rear(k: Kit, s: Site) {
  const panel = plate(14.586, 8.432)
  const high = plate(20.115, 2.364, 3.031)
  const service = opening(20.084, 1.185, 0.297, 2.645)
  const shutter = opening(5.478, 3.169, 0.226, 3.245)
  const air = opening(8.917, 1.428, 0.285, 2.365)
  wall(k, s, s.ring[2], s.ring[3], { tops: top, bands, ops: [panel, high, service, shutter, air] }, () => {
    display(k, panel)
    lights(k, high, { frame: steel, parts: 2, glass: clearPane })
    door(k, service, { paint: '#60676a', kind: 'plain', frame: steel })
    slats(k, shutter, 10)
    slats(k, air, 11)
    k.box(15.846, 6.539, 0.014, 11.549, 0.176, 0.213, steel)
    for (let i = 0; i < 10; i++) k.box(10.936, 7.358 + 0.179 * i, 0.021, 21.842, 0.024, 0.051, '#85898c')
  })
}

function side(k: Kit, s: Site) {
  const returns = plate(5.574, 10.319)
  const high = opening(19.616, 0.719, 1.58, 2.271)
  const exit = opening(37.449, 1.156, s.grade(-0.264, -1.795) + 0.031, 2.192)
  wall(k, s, s.ring[3], s.ring[0], { tops: top, bands, ops: [returns, high, exit] }, (w) => {
    display(k, returns)
    lights(k, high, { frame: metal, parts: 1 })
    door(k, exit, { paint: '#50595d', kind: 'plain', frame: steel })
    k.box(5.632, 6.539, 0.014, 11.262, 0.176, 0.213, steel)
    for (let i = 1; i < 31; i++)
      k.box(10.883 + ((w - 11.121) * i) / 31, 4.024, 0.019, 0.038, 4.863, 0.04, '#838889')
  })
}

function front(k: Kit, s: Site) {
  const left = plate(3.733, 6.62)
  const right = plate(16.251, 10.102)
  const over = plate(9.102, 3.697, 3.217)
  const entry = opening(9.102, 3.697, s.grade(9.102, 0.411) + 0.035, 2.951, 0.351, steel)
  wall(k, s, s.ring[0], s.ring[1], { tops: top, bands, ops: [left, right, over, entry] }, (w) => {
    display(k, left)
    display(k, right)
    lights(k, over, { parts: 3, frame: steel, glass: clearPane })
    shopDoors(k, entry, steel, 2.242)
    k.box(entry.x, (0.242 + entry.low) / 2, -0.558, entry.w, 0.242 - entry.low, 0.433, '#847e73')
    k.box(entry.x, 3.121, 0.522, 4.314, 0.171, 1.773, metal)
    k.box(w / 2, 6.539, 0.03, w - 0.471, 0.176, 0.213, steel)
    // Keep the central darker panels above the entrance in the street study.
    k.box(w / 2, 7.823, 0.062, 7.28, 2.382, 0.132, '#686f70')
    for (let i = -8; i <= 8; i++) k.box(w / 2 + i * 0.417, 7.823, 0.144, 0.031, 2.382, 0.046, '#888e8d')
  })
}

// A plain display shell behind closed glazing, without old furniture
// or a new tenant. The support and light spacing are estimates.
function hall(k: Kit) {
  k.box(10.875, 0.197, -19.565, 21.483, 0.087, 38.763, '#918d84')
  k.box(10.875, 6.627, -19.565, 21.483, 0.097, 38.763, '#a39f95')
  k.box(21.378, 3.364, -19.573, 0.132, 6.608, 38.694, '#9a9489')
  k.box(13.942, 3.366, -34.439, 0.174, 6.487, 8.992, '#7d7972')
  k.box(17.612, 3.366, -30.02, 7.471, 6.489, 0.135, '#88847b')
  for (let i = 0; i < 5; i++) {
    const z = -4.036 - i * 7.418
    k.box(10.867, 6.412, z, 21.482, 0.382, 0.204, '#666562')
    for (const x of [5.836, 14.814]) {
      k.box(x, 3.317, z, 0.236, 6.26, 0.198, '#626467')
      k.box(x, 0.596, z, 0.297, 0.782, 0.316, '#82807a')
    }
    for (const x of [3.021, 10.718, 18.123]) k.box(x, 6.138, z, 2.317, 0.096, 0.184, '#dedacf')
  }
}

export default {
  id: 'w144399591',
  name: 'Unit 11, Cambridge Retail Park',
  tenantUnverified: true,
  view: [1846.106, -455.535, 1834.217, -462.917, 2.848],
  mass(k, site) {
    return shopFront(k, site, [0, 2, 3], top, (k, s) => {
      front(k, s)
      rear(k, s)
      side(k, s)
      hall(k)
    })
  },
} satisfies BuildingDetail
