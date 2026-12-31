import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flatRoof } from '../regional/bandedWall'
import {
  along,
  door,
  lights,
  onFront,
  opening,
  pipe,
  room,
  sill,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { length } from '../streetPlan'
import type { BuildingDetail } from './types'

// Cherwell Court, Derby Street. The pre-2017 view across the old ambulance
// depot shows the west face, with raised splayed bays at both ends.
// https://www.greatercambridgeplanning.org/media/sglbrhgx/suburbs-and-approaches-barton-road.pdf#page=15
const brick = 'brick:#a17061:#a38e81:0.82',
  felt = 'matte:#605853',
  coping = '#6c5b50',
  frame = '#e2dfd6',
  height = 8.32
const bands: Bands = [
  [0.22, coat('brick:#745042')],
  [9, coat(brick)],
]

type Bay = [centre: number, width: number]

// Paired white lights in brown brick. A few of the short lights beside
// them are frosted. The shared stair door remains shut.
function elevation(
  k: Kit,
  s: Site,
  a: Vec2,
  b: Vec2,
  bays: Bay[],
  phase: number,
  top = height,
  entry?: number
) {
  const windows = bays.flatMap(([x, w], i) =>
    [0, 1, 2].map((level) => {
      const low = 0.89 + level * 2.65
      return { o: opening(x, w, low, low + 1.245, 0.122), key: phase + level + 3 * i }
    })
  )
  const leaf = entry ? opening(entry, 1.14, 0.147, 2.24, 0.17) : undefined
  const ops = windows.map(({ o }) => o)
  if (leaf) ops.push(leaf)
  wall(k, s, a, b, { tops: top, bands, ops, phase }, (w) => {
    for (const { o, key } of windows) {
      const narrow = o.w < 0.75
      lights(k, o, { frame, parts: narrow ? 1 : 2, glass: narrow ? 'glass:#78848a' : room(key) })
      if (!narrow && key % 4 === 2)
        sheet(k, o.x - o.w / 2 + 0.04, o.x + o.w / 2 - 0.04, o.low + 0.093, o.top - 0.05, -0.103, '#bab2a2')
      sill(k, o, '#cfc6b4', 0.042, 0.058, 0.037)
    }
    if (leaf) {
      door(k, leaf, { kind: 'glazed', paint: '#52616a', frame, glass: 'glass:#414f55' })
      k.box(leaf.x, 2.37, 0.304, 1.68, 0.108, 0.765, '#aca597')
      k.box(leaf.x + 0.826, 1.43, 0.038, 0.173, 0.316, 0.068, 'metal:#969495')
      pipe(k, w - 0.212, 0.06, top - 0.095)
    }
    k.box(w / 2, top + 0.005, -0.088, w + 0.032, 0.082, 0.246, coping)
  })
}

// The projecting brick bays wrap a short way round the parapet. Return
// the sides to the old wall and cap the back above the felt as well.
function towers(k: Kit, s: Site, a: Vec2, b: Vec2, phase: number) {
  const w = length(a, b)
  const out = (x: number): Vec2 => {
    const [u, v] = along(a, b, x)
    return [u - ((b[1] - a[1]) * 0.338) / w, v + ((b[0] - a[0]) * 0.338) / w]
  }
  let start = a
  for (const [index, x] of [1.96, w - 1.96].entries()) {
    const left = along(a, b, x - 1.52),
      right = along(a, b, x + 1.52)
    const face = out(x - 1.143),
      end = out(x + 1.143)
    const h = height + 0.586
    const back: Vec2[] = [left, right].map(
      ([u, v]): Vec2 => [u + ((b[1] - a[1]) * 0.8) / w, v - ((b[0] - a[0]) * 0.8) / w]
    )
    elevation(k, s, start, left, index ? [[length(start, left) / 2, 1.43]] : [], phase)
    elevation(k, s, left, face, [], phase, h)
    elevation(k, s, face, end, [[1.143, 1.454]], phase + index, h)
    elevation(k, s, end, right, [], phase, h)
    wall(k, s, right, back[1], { tops: h, bands, base: height })
    wall(k, s, back[1], back[0], { tops: h, bands, base: height })
    wall(k, s, back[0], left, { tops: h, bands, base: height })
    flatRoof(k, [left, face, end, right, back[1], back[0]], h, felt)
    start = right
  }
  elevation(k, s, start, b, [], phase)
}

export default {
  id: 'w174752225',
  name: 'Cherwell Court',
  view: [-551.03, 821.94, -548.07, 836.39, 3.59],
  wall: brick,
  roof: felt,
  eaves: height,
  roofRise: 0,
  mass(k, building) {
    if (building.points.length !== 16) return false
    onFront(k, building, 9, (s) => {
      s.ring.forEach((p, i) => {
        const q = s.ring[(i + 1) % s.ring.length]
        const w = length(p, q)
        if (i === 12 || i === 8) return towers(k, s, p, q, i)
        if (i === 7 || i === 4)
          return elevation(
            k,
            s,
            p,
            q,
            [
              [1.19, 1.39],
              [3.21, 0.497],
              [4.18, 0.497],
            ],
            i,
            height,
            w - 1.39
          )
        const n = Math.max(1, Math.round(w / 3.43))
        const bays: Bay[] = Array.from({ length: n }, (_, j) => [
          ((j + 0.5) * w) / n,
          (i + j) % 5 === 1 ? 0.67 : 1.41,
        ])
        elevation(k, s, p, q, bays, i)
      })
      flatRoof(k, s.ring, height, felt)
    })
    return true
  },
} satisfies BuildingDetail
