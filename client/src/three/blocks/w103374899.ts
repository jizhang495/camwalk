import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, side } from '../regional/catharineParts'
import { onFront, type Site } from '../regional/gwydirParts'
import { coat, dim, sheet } from '../regional/homeFinish'
import { cap, flatRoof, flushDoors, item, metalWindow, one, P } from '../regional/newStreetWorksParts'
import { falconId } from '../regional/newStreetWorksPlan'
import { hedge } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Falcon House, 20 Occupation Road: three storeys of red-brown brick with a flat roof. The two
// upper floors stand over a recessed ground floor on the road.
// https://www.geograph.org.uk/photo/7928873 (Hugh Venables, 21 August 2024, the road front)
// https://www.geograph.org.uk/photo/4078268 (Hugh Venables, 15 July 2014, the plain south wall
// with two white blind windows, before 75 New Street was built against it)
// Heights follow the survey of 2019. The recess behind the hedge, the door and the east end to
// the car park are estimates.
const brick = coat('gault:#9a6f52'),
  frame = '#4a4d50',
  top = 9.1,
  floor = 2.75,
  deep = 1.35

function house(k: Kit, s: Site) {
  const [w, d] = [7.08, 16.27]
  side(
    k,
    s,
    P([0, 0]),
    P([w, 0]),
    {
      tops: top,
      bands: one(brick),
      base: floor,
      items: [
        item(2, 1.7, 3.6, 5.2, metalWindow(2, frame)),
        item(2, 1.7, 6.35, 8.1, metalWindow(2, frame)),
        item(5.1, 1.1, 3.7, 5.1, metalWindow(1, frame, 4.6)),
        item(5.1, 1.1, 6.2, 8.35, metalWindow(1, frame, 7.35)),
      ],
    },
    (x) => {
      downpipe(k, x - 0.25, s.grade(w, 0.2), top - 0.9, 0.08, '#26282a', 0.055)
      k.box(x - 0.25, top - 0.8, 0.12, 0.26, 0.24, 0.2, '#26282a')
    }
  )
  // Recessed ground floor with its soffit and the end pier.
  side(k, s, P([0, deep]), P([w - 0.34, deep]), {
    tops: floor,
    bands: one(brick),
    items: [
      item(1.6, 1.6, 0.9, 2.2, metalWindow(2, frame)),
      item(4.9, 1.1, undefined, 2.25, (c, o) => {
        flushDoors(1, '#38424a')(c, o, brick)
        sheet(c, o.x - 0.3, o.x + 0.05, o.low + 0.9, o.top - 0.25, -o.deep + 0.052, 'glass:#5c6a70')
      }),
    ],
  })
  k.box(w / 2, floor - 0.03, -deep / 2, w, 0.06, deep, '#c9c4b8')
  side(k, s, P([w - 0.34, 0]), P([w, 0]), { tops: floor, bands: one(brick) })
  side(k, s, P([w - 0.34, deep]), P([w - 0.34, 0]), { tops: floor, bands: one(brick) })
  side(k, s, P([0, deep]), P([0, 0]), { tops: top, bands: one(brick), base: floor })
  side(k, s, P([w, 0]), P([w, d]), {
    tops: top,
    bands: one(brick),
    items: [4.1, 6.9].map((y) =>
      item(12.6, 1.05, y, y + 1.35, (c, o) => {
        c.box(o.x, (o.low + o.top) / 2, -0.07, o.w, o.top - o.low, 0.05, '#e6e6e0')
        for (const e of [-0.25, 0.25]) sheet(c, o.x + e - 0.2, o.x + e + 0.2, o.low + 0.08, o.top - 0.08, -0.04, '#d5d6d0')
      }, { deep: 0.1 })
    ),
  })
  side(k, s, P([w, d]), P([0.08, d]), {
    tops: top,
    bands: one(brick),
    items: [
      ...[3.6, 6.35].flatMap((y) => [1.8, 5.1].map((x) => item(x, 1.5, y, y + 1.6, metalWindow(2, frame)))),
      item(1.8, 1.5, 0.9, 2.3, metalWindow(2, frame)),
      item(5.1, 1, undefined, 2.2, flushDoors(1, '#38424a')),
    ],
  })
  side(k, s, P([0.08, d]), P([0, deep]), { tops: top, bands: one(brick) })
  flatRoof(k, [[0, 0], [w, 0], [w, d], [0.08, d]], top - 0.2)
  const ring: Vec2[] = [[0, 0], [w, 0], [w, d], [0.08, d]]
  ring.forEach((p, i) => cap(k, p, ring[(i + 1) % 4], top - 0.04, '#6e7377', { high: 0.1, deep: 0.34, out: 0.04 }))
  // The raised ends of the roof.
  for (const [f, b] of [
    [0.5, 2.4],
    [12.8, 15.8],
  ]) {
    k.box(w / 2, top + 0.35, -(f + b) / 2, w - 1.2, 1.1, b - f, '#85888a')
    k.box(w / 2, top + 0.93, -(f + b) / 2, w - 1, 0.1, b - f + 0.2, dim('#85888a', 0.8))
  }
}

export default {
  id: falconId,
  name: 'Falcon House, Occupation Road',
  view: [1447.6, -395.2, 1454.6, -401.2, 5.4],
  mass: (k, b) => {
    onFront(k, b, 3, (s) => house(k, s))
    if (k.scope === 'district') {
      const [a, c] = [b.points[3], b.points[0]],
        at = (t: number): Vec2 => [a[0] + (c[0] - a[0]) * t + 0.3, a[1] + (c[1] - a[1]) * t + 0.1]
      hedge(k, [at(0.04), at(0.9)], 1.15, 0.6, '#4b6b3a')
    }
    return true
  },
} satisfies BuildingDetail
