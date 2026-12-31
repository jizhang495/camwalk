import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  board,
  flags,
  lights,
  meet,
  onFront,
  opening,
  pipe,
  sill,
  slope,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import { pubBar, pubSnug } from '../regional/kiteTaprooms'
import { arch, leaves } from '../regional/tenisonMasonry'
import { cornerRoom, pendant } from './petersfieldBars'
import type { BuildingDetail } from './types'

// Newnham Croft Social and Sports Club, Hardwick Street. The entrance is
// in the low, set-back wing beside the boarded entrance to the old hall.
// https://www.geograph.org.uk/photo/4111493
const yellow = 'gault:#d2bf92:#9a856b:0.78',
  red = 'brick:#98503d:#85604e:0.62',
  dark = '#28292b',
  light = '#f3eee2',
  felt = 'felt:#5b5751',
  eaves = 3.71,
  low = 2.99
const stock = coat(yellow)
const bands: Bands = [
  [0.24, coat('gault:#9b8966')],
  [2.54, stock],
  [2.63, coat(red)],
  [4, stock],
]

// The parapet above the small steel window masks the lower felt roof.
// A higher part of the flat roof starts behind the street rooms.
function extension(k: Kit, s: Site) {
  const [back, left, right, jamb, corner, elbow, tip, far] = s.ring
  const p = meet(left, back, elbow, [0, elbow[1]])
  const q = meet(jamb, right, elbow, [0, elbow[1]])
  const r = meet(jamb, right, back, far)
  const pane = opening(5.41, 1.67, 2.18, 3.01, 0.16)
  wall(k, s, left, right, { tops: eaves, bands, ops: [pane] }, (w) => {
    flags(k, w, 0.61)
    lights(k, pane, { frame: light, parts: 6, transom: 2.72, glass: 'plateGlass:#789597' })
    arch(k, { x: pane.x, w: 1.84, sill: pane.low, head: 3.137, rise: 0.127 }, 0.226, 'stock:#bc674d')
    sill(k, pane, '#804834', 0.097, 0.13, 0.104)
    k.box(w / 2, eaves - 0.035, 0, w + 0.058, 0.108, 0.296, '#694837')
  })
  wall(k, s, right, jamb, { tops: eaves, bands }, (w) => {
    flags(k, w, 0.65)
    k.box(w / 2, eaves - 0.035, 0, w, 0.108, 0.29, '#694837')
  })
  wall(k, s, jamb, q, { tops: eaves, base: low, bands })
  wall(k, s, q, r, { tops: eaves, base: low, bands })
  wall(k, s, r, back, { tops: eaves, bands })
  wall(k, s, back, left, { tops: eaves, bands })

  const cap = (ring: Vec2[], h: number) =>
    slope(
      k,
      s,
      ring.map(([x, z]): Point => [x, h, z]),
      coat(felt),
      h
    )
  const inside: Vec2[] = [meet(left, back, [0, -0.19], [1, -0.19]), [right[0] - 0.18, -0.19]]
  cap([...inside, q, p], 3.24)
  cap([left, right, inside[1], inside[0]], eaves)
  cap([inside[1], right, q], eaves)
  cap([p, q, r, back], eaves)
  wall(k, s, inside[1], inside[0], { tops: eaves, bands, base: 3.24 })
  wall(k, s, p, q, { tops: eaves, bands, base: 3.24 })
  wall(k, s, q, inside[1], { tops: eaves, bands, base: 3.24 })

  cap([jamb, corner, elbow, q], low)
  cap([q, elbow, r], low)
  cap([elbow, tip, far, r], low)
  for (let i = 4; i < 7; i++) wall(k, s, s.ring[i], s.ring[i + 1], { tops: low, bands })
  wall(k, s, far, r, { tops: low, bands })
}

function entrance(k: Kit, s: Site) {
  const door = opening(3.33, 1.864, 0.176, 2.451, 0.167)
  wall(k, s, s.ring[3], s.ring[4], { tops: low, bands: [[3, coat('painted:#eee9db')]], ops: [door] }, (w) => {
    flags(k, w, 2.01)
    leaves(k, door.x, door.low, door.w, door.top - door.low, -door.deep, 2, dark, [[0.296, 2.123, true]], true)
    for (const sign of [-1, 1]) {
      k.box(door.x + sign * 0.093, 1.24, -0.101, 0.037, 0.393, 0.078, 'metal:#d9ccac')
      k.box(door.x + sign * 0.993, 1.33, -0.016, 0.122, 2.357, 0.142, dark)
      k.box(door.x + sign * 1.044, 2.502, 0.43, 0.091, 0.082, 1.035, dark)
      k.rod(door.x + sign * 1.044, 1.955, 0.012, door.x + sign * 1.044, 2.5, 0.702, 0.023, dark, 6)
    }
    k.box(door.x, 0.139, -0.011, 2.06, 0.093, 0.36, '#8c877b')
    k.box(door.x, 2.486, -0.029, 2.164, 0.122, 0.164, dark)
    k.box(w / 2, 2.861, 0.513, w + 0.073, 0.226, 1.167, dark, -0.098)
    k.box(w / 2, 2.795, 1.099, w + 0.083, 0.153, 0.088, '#424141')
    pipe(k, w - 0.136, 0.084, 2.834, 0.117, dark)
    k.box(1.19, 1.968, 0.044, 1.935, 0.721, 0.095, dark)
    board(
      k,
      1.19,
      1.968,
      0.097,
      1.88,
      0.679,
      (c, w, h) => {
        c.fillStyle = light
        c.fillRect(0, 0, w, h)
        c.fillStyle = dark
        c.font = 'bold ' + h * 0.394 + 'px Arial, sans-serif'
        c.fillText('Newnham Croft', w / 2, h * 0.272, w * 0.929)
        c.font = 'bold ' + h * 0.331 + 'px Arial, sans-serif'
        c.fillText('Social & Sports Club', w / 2, h * 0.709, w * 0.929)
      },
      { scale: 189 }
    )
  })
}

// The club describes a large social room and a smaller bar next to
// the snooker room. Only the lamps show through the high steel lights.
function room(k: Kit) {
  const h = 2.66
  cornerRoom(
    k,
    [
      [7.68, -1.618],
      [14.12, -1.618],
      [14.12, -7.74],
      [7.68, -7.74],
    ],
    1,
    h,
    light,
    '#744f44'
  )
  k.at(10.62, 0, -6.091, 0, () => pubBar(k, 3.75, '#653c2c', 2))
  k.at(8.56, 0, -3.69, Math.PI / 2, () => pubSnug(k, '#6d3230'))
  k.at(13.25, 0, -4.09, -Math.PI / 2, () => pubSnug(k, '#6d3230'))
  for (const x of [9.733, 11.795]) pendant(k, x, -4.845, h, '#cbaa68')
  cornerRoom(
    k,
    [
      [0.232, -0.152],
      [7.281, -0.152],
      [7.281, -5.33],
      [0.232, -5.33],
    ],
    1,
    3.029,
    '#665548',
    '#704537'
  )
  k.at(0, 0.411, 0, 0, () => pendant(k, 5.274, -2.32, 2.618, '#644836'))
}

export default {
  id: 'w174752205',
  name: 'Newnham Croft Social and Sports Club',
  aliases: ['Newnham Social Club', 'Newnham Croft Institute'],
  view: [-587.82, 974.02, -599.24, 968.73, 1.96],
  eaves,
  roofRise: 0,
  wall: yellow,
  roof: felt,
  mass(k, building) {
    if (building.points.length !== 8) return false
    onFront(k, building, 1, (s) => {
      extension(k, s)
      entrance(k, s)
      k.at(0, 0.176, 0, 0, () => room(k))
    })
    return true
  },
} satisfies BuildingDetail
