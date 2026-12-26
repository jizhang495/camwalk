import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, side, type Item } from '../regional/catharineParts'
import { onEdge, onFront, type Site } from '../regional/gwydirParts'
import { coat, dim, sheet } from '../regional/homeFinish'
import { cap, flatRoof, flushDoors, item, metalWindow, one, P } from '../regional/newStreetWorksParts'
import { balconies, flatsAt, flatsId, patio } from '../regional/newStreetWorksPlan'
import { gardenWall, pave } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// 75 New Street, fourteen flats of 2015 on the corner of Occupation Road.
// https://www.geograph.org.uk/photo/4583222 (Hugh Venables, 22 July 2015: the side to Occupation
// Road almost finished, scaffolding on New Street, and a picture of the finished corner on the
// hoarding, with the bronze frame, its balconies and the dark top floor)
// https://www.geograph.org.uk/photo/7928873 (Hugh Venables, 21 August 2024: the north end of that side)
// Heights follow the survey of 2019. The windows of the New Street front east of the balconies,
// the ground floor and the back are estimates in the manner of the side that is seen.
const brick = coat('gault:#b9936a'),
  grey = '#868d92',
  dark = '#43484d',
  bronze = '#7d5a3a',
  smoke = 'glass:#4a4f55',
  top = 8.8,
  coping = '#7c8286'
const floors = [0.62, 3.42, 6.3],
  tall = 2.02
/** Three equal lights in a flush grey frame. */
const wide = (x: number, y: number, w = 1.95): Item => item(x, w, y, y + tall, metalWindow(3, grey), { deep: 0.13 })

/** Side to Occupation Road: a glazed stair bay under grey canopies, then three rows of windows. */
function west(k: Kit, s: Site) {
  side(
    k,
    s,
    P([-0.01, 13.47]),
    P([0, 0]),
    {
      tops: top,
      bands: one(brick),
      items: [
        ...floors.flatMap((y) => [6.35, 9.2, 12.05].map((x) => wide(x, y))),
        item(0.62, 0.5, 6.95, 7.5, metalWindow(1, grey)),
        item(0.62, 0.5, 4.05, 4.6, metalWindow(1, grey)),
        item(2.55, 1.9, undefined, 2.45, (c, o) => {
          flushDoors(1, '#50575c')(c, o, brick)
          sheet(c, o.x - 0.75, o.x + 0.1, o.low + 0.15, o.top - 0.16, -o.deep + 0.052, 'glass:#5c6a70')
          sheet(c, o.x + 0.3, o.x + 0.82, o.low + 0.15, o.top - 0.16, -o.deep + 0.052, 'glass:#5c6a70')
        }, { deep: 0.35 }),
      ],
    },
    (w) => {
      // The bay of two floors stands forward in its grey frame.
      const [l, r, out] = [1.55, 3.6, 0.28]
      for (const [low, high] of [
        [3.12, 5.55],
        [5.95, 8.3],
      ]) {
        k.box((l + r) / 2, (low + high) / 2, out / 2 - 0.02, r - l, high - low, out - 0.05, dim(grey, 0.75))
        sheet(k, l + 0.1, r - 0.1, low + 0.1, high - 0.08, out - 0.03, 'glass:#5f6d74')
        for (const x of [l + 0.05, l + 0.78, l + 1.42, r - 0.05]) k.box(x, (low + high) / 2, out - 0.01, 0.09, high - low, 0.08, grey)
        for (const y of [low + 0.05, low + 0.72, high - 0.05]) k.box((l + r) / 2, y, out - 0.012, r - l, 0.09, 0.075, grey)
        k.box(2.1, high + 0.17, 0.3, 4.15, 0.3, 0.86, dark)
      }
      k.box(2.55, 2.92, 0.42, 2.5, 0.16, 1, dark)
      downpipe(k, 4.35, s.grade(-0.3, -9), top - 0.3, 0.07, '#4b5054', 0.045)
      k.box(w / 2, 0.02, 0.006, w, 0.5, 0.04, '#77695a')
    }
  )
}
/** Bronze frame with nine balconies in front of glazed rooms. */
function south(k: Kit, s: Site) {
  const { out, posts } = balconies
  side(k, s, P([0, 0]), P([8.7, 0]), {
    tops: top,
    bands: one(brick),
    items: [0.02, 2.95, 5.82].flatMap((y) =>
      [1.53, 4.35, 7.16].map((x) => item(x, 1.9, Math.max(0.03, y + 0.05), y + 2.32, metalWindow(3, dark), { deep: 0.12 }))
    ),
  })
  const z = out
  for (const x of posts) {
    k.box(x, 4.2, z, 0.17, 8.6, 0.2, bronze)
    for (const y of [2.84, 5.72, 8.4]) k.box(x, y, z / 2, 0.12, 0.2, z, bronze)
  }
  for (const y of [2.84, 5.72, 8.42]) k.box(4.35, y, z, 8.7, 0.22, 0.2, bronze)
  for (const y of [2.9, 5.78]) {
    k.box(4.35, y, z / 2, 8.5, 0.1, z - 0.1, '#8d8981')
    for (let i = 0; i < 3; i++) {
      const [a, b] = [posts[i] + 0.1, posts[i + 1] - 0.1],
        m = (a + b) / 2
      k.box(m, y + 0.62, z + 0.02, b - a, 1, 0.02, smoke)
      k.box(m, y + 1.14, z + 0.02, b - a, 0.05, 0.06, dark)
    }
    for (const x of [0.12, 8.56]) k.box(x, y + 0.62, z / 2, 0.02, 1, z - 0.2, smoke)
  }
  // Slats beside the glass.
  for (const x of posts.slice(0, 3))
    for (let i = 0; i < 4; i++) k.box(x + 0.3 + i * 0.09, 4.2, 0.05, 0.035, 8.3, 0.05, dim(bronze, 1.15))
}
function rest(k: Kit, s: Site) {
  const split = 18,
    f = -2.44,
    b = 7.8,
    low = 5.8
  side(k, s, P([8.7, 0]), P([8.69, f]), { tops: top, bands: one(brick), items: floors.map((y) => item(1.2, 0.6, y + 0.5, y + tall, metalWindow(1, grey))) })
  side(k, s, P([8.69, f]), P([split, f]), {
    tops: top,
    bands: one(brick),
    items: floors.flatMap((y) => [1.75, 4.65, 7.55].map((x) => wide(x, y))),
  })
  side(
    k,
    s,
    P([split, f]),
    P([22.79, f]),
    { tops: low, bands: one(brick), items: [wide(2.6, floors[0]), wide(2.6, floors[1])] },
    (w) => k.box(w / 2, low + 0.02, 0.25, w, 0.16, 0.6, dark)
  )
  side(k, s, P([22.79, f]), P([22.69, b]), {
    tops: low,
    bands: one(brick),
    items: [item(3, 1.2, 3.42, 5.2, metalWindow(2, grey)), item(7.4, 1.2, 3.42, 5.2, metalWindow(2, grey))],
  })
  side(k, s, P([22.69, b]), P([split, b]), {
    tops: low,
    bands: one(brick),
    items: [wide(2.3, floors[1]), item(2.3, 1.1, undefined, 2.2, flushDoors(1, dark))],
  })
  side(k, s, P([split, b]), P([16.02, b]), { tops: top, bands: one(brick) })
  side(k, s, P([split, f]), P([split, b]), { tops: top, bands: one(brick), base: low - 0.4 })
  side(k, s, P([16.02, b]), P([16, 13.44]), {
    tops: top,
    bands: one(brick),
    items: floors.map((y) => item(2.8, 1.3, y, y + tall, metalWindow(2, grey))),
  })
  side(k, s, P([16, 13.44]), P([-0.01, 13.47]), {
    tops: top,
    bands: one(brick),
    items: floors.slice(1).flatMap((y) => [3.5, 8.5, 13].map((x) => item(x, 0.7, y + 0.5, y + tall, metalWindow(1, grey)))),
  })
  // Flat roofs with their capping, and the dark set-back floor under its thin roof.
  flatRoof(k, [[0, 0], [8.7, 0], [8.7, 13.45], [0, 13.45]], top - 0.25)
  flatRoof(k, [[8.7, f], [split, f], [split, b], [8.7, b]], top - 0.25)
  flatRoof(k, [[8.7, b], [16, b], [16, 13.45], [8.7, 13.45]], top - 0.25)
  flatRoof(k, [[split, f], [22.78, f], [22.69, b], [split, b]], low - 0.15)
  const ring: Vec2[] = [[0, 0], [8.7, 0], [8.69, f], [split, f], [split, b], [16.02, b], [16, 13.44], [0, 13.47]]
  ring.forEach((p, i) => cap(k, p, ring[(i + 1) % ring.length], top - 0.04, coping, { high: 0.1, deep: 0.34, out: 0.04 }))
  for (const [p, q] of [
    [[22.79, f], [22.69, b]],
    [[22.69, b], [split, b]],
  ] as [Vec2, Vec2][])
    cap(k, p, q, low - 0.04, coping, { high: 0.1, deep: 0.34, out: 0.04 })
  const box: Vec2[] = [[2, 2.5], [9, 2.5], [9, 10], [2, 10]]
  box.forEach((p, i) =>
    onEdge(k, P(p), P(box[(i + 1) % 4]), (w) => {
      sheet(k, 0, w, top - 0.3, 11.2, 0, '#3d4247')
      const n = Math.round(w / 0.5)
      for (let j = 0; j <= n; j++) k.box((w * j) / n, 10, 0.012, 0.03, 2.4, 0.03, '#33373b')
      for (const x of i % 2 ? [2.2, 5.2] : [1.3, 3.5, 5.7]) {
        k.box(x, 10.1, 0.02, 1.5, 1.75, 0.05, '#23272b')
        sheet(k, x - 0.7, x + 0.7, 9.3, 10.9, 0.05, 'glass:#6b7a84')
        k.box(x, 10.1, 0.055, 0.06, 1.6, 0.03, '#23272b')
      }
    })
  )
  k.box(5.5, 11.29, -6.2, 8.4, 0.18, 8.9, '#d6d9d9')
  k.box(5.5, 11.19, -6.2, 8.1, 0.04, 8.6, '#6b7074')
}

export default {
  id: flatsId,
  name: '75 New Street',
  view: [1452.9, -377.2, 1459.6, -384.2, 5],
  mass: (k, b) => {
    onFront(k, b, 0, (s) => {
      west(k, s)
      south(k, s)
      rest(k, s)
    })
    if (k.scope === 'district') {
      const at = flatsAt
      gardenWall(k, patio, balconies.high, 'stock:#c2a27c', 'stone:#b9b2a4', 0.24)
      pave(k, [at(0.05, 0), at(0.05, -2.3), at(8.6, -2.3), at(8.6, 0)], -0.02, 'flags:#b7b1a6')
      pave(k, [at(-2.6, 13.5), at(0, 13.5), at(0, -2.3), at(8.7, -2.44), at(22.8, -2.44), at(22.8, -4), at(-2.6, -4)], -0.03, 'pavement:#aea79b')
    }
    return true
  },
} satisfies BuildingDetail
