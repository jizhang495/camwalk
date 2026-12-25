import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import {
  door,
  lights,
  lintel,
  onEdge,
  onFront,
  opening,
  pitch,
  ridge,
  sill,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 59A Gwydir Street, a long single-storey workshop in the yard behind 57. No
// photograph shows it. The length, the eaves and the ridge come from the map and
// the 2019 survey. The gault brick, the slates and every opening are guesses in
// the plain manner of the other back buildings of the street.
const brick: Bands = [[99, coat('gault:#a0916c')]]
const slates = coat('slate:#68655f')
const eaves = 2.7,
  top = 4.5
const frame = '#e4e0d4',
  green = '#4d5a50',
  iron = '#2b2c2e'
const light = (x: number, w = 1.3) => opening(x, w, 1.02, 2.14, 0.1)

function side(k: Kit, s: Site, p: Vec2, q: Vec2, panes: Opening[], leaf?: Opening) {
  wall(k, s, p, q, { tops: eaves, bands: brick, ops: leaf ? [...panes, leaf] : panes }, () => {
    for (const o of panes) {
      lights(k, o, { frame, parts: 3, transom: 1.76 })
      sill(k, o, '#8d8674', 0.05, 0.08)
      lintel(k, o, '#a89a78', 0.22, 0.02, 0.07, 0.006)
    }
    if (!leaf) return
    door(k, leaf, { paint: green, frame: green, kind: 'boards', step: '#96918a' })
    lintel(k, leaf, '#a89a78', 0.22, 0.02, 0.07, 0.006)
  })
}

const model: BuildingDetail = {
  id: 'w860363289',
  name: 'Workshop at 59A Gwydir Street',
  view: [1449.2, 105.5, 1455.1, 111, 2.4],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      const [south, back, north, front] = s.ring
      const gable = (w: number): Vec2[] => [
        [0, eaves],
        [w / 2, top],
        [w, eaves],
      ]
      const west = { ...light(s.width / 2, 1.5), top: 2.3 }
      wall(k, s, front, south, { tops: gable(s.width), bands: brick, ops: [west] }, (w) => {
        lights(k, west, { frame, parts: 3, transom: 1.86 })
        sill(k, west, '#8d8674', 0.05, 0.08)
        lintel(k, west, '#a89a78', 0.22, 0.02, 0.07, 0.006)
        k.box(w / 2, 3.55, 0.01, 0.4, 0.4, 0.05, '#3b3c3b')
        for (let i = 0; i < 4; i++) k.box(w / 2, 3.42 + i * 0.09, 0.035, 0.36, 0.05, 0.03, '#4d4f4d', 0.5)
      })
      const wide = Math.hypot(back[0] - north[0], back[1] - north[1])
      // Doors to the yard of 57 and 59.
      const yard = opening(wide / 2, 2.1, s.grade(2.7, -21.7) + 0.03, 2.25, 0.12)
      wall(k, s, back, north, { tops: gable(wide), bands: brick, ops: [yard] }, () => {
        for (const d of [-0.525, 0.525])
          door(
            k,
            { ...yard, x: yard.x + d, w: 1.05 },
            { paint: green, frame: green, kind: 'boards', step: false }
          )
        lintel(k, yard, '#a89a78', 0.24, 0.05, 0.08, 0.006)
      })
      const leaf = opening(13.6, 0.95, s.grade(5.2, -13.6) + 0.03, 2.12, 0.12)
      side(
        k,
        s,
        south,
        back,
        [3, 6.4, 9.8, 17.6].map((x) => light(x)),
        leaf
      )
      side(
        k,
        s,
        north,
        front,
        [5.2, 15.6].map((x) => light(x, 1.1))
      )
      const roof = {
        eaves,
        rise: top - eaves,
        out: 0.16,
        ends: [0.08, 0.08] as Vec2,
        paint: slates,
        trim: '#cfcabc',
        gutter: iron,
      }
      pitch(k, s, south, back, { ...roof, run: s.width / 2 })
      pitch(k, s, north, front, { ...roof, run: s.width / 2 })
      const mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
      const [a, b] = [mid(front, south), mid(back, north)]
      ridge(k, [a[0], top, a[1] + 0.08], [b[0], top, b[1] - 0.08])
      onEdge(k, front, south, (w) => verge(k, gable(w), 0.04, '#cfcabc', 0.12, 0.08))
      onEdge(k, back, north, (w) => verge(k, gable(w), 0.04, '#cfcabc', 0.12, 0.08))
    })
    return true
  },
}
export default model
