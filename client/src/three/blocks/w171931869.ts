import type { Kit } from '../kit'
import { lights, onEdge, opening, pipe, sill, wall, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { shopDoors, shopFront } from '../regional/newmarketStores'
import { roller } from './henleyFittings'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// Photographed from the visitor parking area. The low bay has its
// own roof and a door facing the yard beside the tall roller shutter.
// https://assets.savills.com/properties/GB254CPA23343/Henley%20Way%2C%20Cambridge.pdf#page=3
const cream = '#eee7d8',
  cap = '#756757',
  top = 5.831
const brick = coat('brick:#ab805d')
const bands: [number, typeof brick][] = [[6, brick]]

function loading(k: Kit, s: Site) {
  const shutter = opening(1.916, 2.946, s.grade(-2.06, -0.994) + 0.025, 3.581, 0.164)
  const edge = [
    [0, 4.487],
    [3.471, 4.487],
    [3.471, top],
    [3.895, top],
  ] as [number, number][]
  wall(k, s, s.ring[0], s.ring[1], { tops: edge, bands, ops: [shutter] }, () => {
    roller(k, shutter)
    pipe(k, 0.191, -0.161, 4.239, 0.071, '#676255', 0.042)
    k.box(3.676, 3.817, 0.061, 0.162, 0.122, 0.141, '#dbd2b5')
  })
  const pane = opening(0.684, 0.948, 1.842, 2.495, 0.103, cap)
  wall(k, s, s.ring[1], s.ring[2], { tops: top, bands, ops: [pane] }, () => {
    lights(k, pane, { frame: cream, parts: 2, glass: clearPane })
    sill(k, pane, '#c7bb9e', 0.059, 0.069)
  })
  onEdge(k, s.ring[6], s.ring[0], (w) => {
    k.box(w / 2, 4.362, 0.022, w - 0.074, 0.047, 0.08, '#8c7e69')
    for (const x of [1.042, 7.938, 11.846]) k.box(x, 4.066, 0.132, 0.342, 0.148, 0.281, '#d6d4ca')
  })
}

function office(k: Kit, s: Site) {
  const high = [2.448, 4.68, 6.868, 9.103, 12.321].map((x, i) =>
    opening(x, i === 4 ? 2.743 : 1.471, 3.944, 5.087, 0.129, cap)
  )
  const low = [
    opening(1.596, 2.758, 1.842, 2.495, 0.142, cap),
    opening(4.67, 1.408, 1.842, 2.495, 0.142, cap),
    opening(6.934, 1.408, 1.842, 2.495, 0.142, cap),
  ]
  const door = opening(10.45, 3.783, s.grade(10.45, 0.34) + 0.057, 2.555, 0.278, cap)
  wall(k, s, s.ring[2], s.ring[3], { tops: top, bands, ops: [...high, ...low, door] }, (w) => {
    for (const o of high) {
      lights(k, o, { frame: cream, glass: 'plateGlass:#a1b3b8', parts: o.w > 2 ? 3 : 2, transom: 4.795 })
      sill(k, o, '#cdc7b8')
      k.box(o.x, 4.502, -0.693, o.w + 0.441, 1.528, 0.035, '#40484a')
    }
    for (const o of low) {
      lights(k, o, { frame: '#d6c8ac', glass: clearPane, parts: o.w > 2 ? 4 : 3 })
      sill(k, o, '#c7bb9e', 0.061, 0.065)
    }
    shopDoors(k, door, cream, 2.059)
    k.box(11.018, 3.264, 0.147, 5.394, 0.991, 0.314, brick.tint)
    k.box(11.018, 2.742, 0.226, 5.471, 0.083, 0.488, '#c4b695')
    k.box(11.018, 3.781, 0.192, 5.502, 0.085, 0.411, '#d2c5a9')
    for (const x of [1.381, 5.901, 14.972]) k.box(x, 4.87, 0.031, 0.068, 1.75, 0.087, '#796e5c')
    k.box(w / 2, 5.747, 0.043, w, 0.092, 0.119, '#958065')
    k.box(15.238, 4.993, 0.099, 0.326, 0.173, 0.202, '#e7e2ce')
    k.box(13.153, 2.171, 0.057, 0.273, 0.249, 0.124, '#5f625f')
  })
}

// High, narrow lights and an empty lobby behind the closed doors.
// The partition, internal doors and desk are estimates.
function lobby(k: Kit) {
  const finish = '#b9b4a8',
    wood = '#7b624a'
  k.box(7.971, -0.064, -2.437, 15.724, 0.122, 4.788, '#807b72')
  k.box(7.971, 2.927, -2.437, 15.724, 0.148, 4.788, '#d8d1be')
  k.box(7.971, 1.444, -4.718, 15.756, 2.978, 0.134, finish)
  for (const x of [7.962, 13.191]) k.box(x, 1.414, -2.461, 0.122, 2.956, 4.526, finish)
  k.box(0.1, 1.448, -3.038, 0.124, 2.925, 3.547, finish)
  for (const x of [4.606, 11.452]) {
    k.box(x, 1.075, -4.613, 1.039, 2.174, 0.076, '#4e5b5e')
    k.box(x, 1.495, -4.554, 0.571, 0.576, 0.055, '#30393b')
    k.box(x - 0.327, 1.046, -4.528, 0.136, 0.046, 0.058, 'metal:#9e978a')
  }
  k.box(8.526, 0.564, -2.911, 1.009, 1.139, 2.736, wood)
  k.box(8.547, 1.138, -2.911, 1.126, 0.094, 2.866, '#cebba1')
  for (const x of [1.851, 5.944, 10.497]) k.box(x, 2.815, -2.426, 1.146, 0.078, 0.271, '#e4dfce')
}

export default {
  id: 'w171931869',
  name: 'Henley Way offices',
  view: [1885.486, -547.828, 1879.268, -556.693, 2.346],
  mass(k, site) {
    return shopFront(k, site, [2, 0, 1], top, (k, s) => {
      loading(k, s)
      office(k, s)
      lobby(k)
    })
  },
} satisfies BuildingDetail
