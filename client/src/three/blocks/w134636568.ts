import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { side, type Item } from '../regional/catharineParts'
import { onFront, type Site } from '../regional/gwydirParts'
import { coat, dim, sheet } from '../regional/homeFinish'
import { cap, flatRoof, flushDoors, item, metalSlope, metalWindow, one, P, peaks, plate, up } from '../regional/newStreetWorksParts'
import { laconId } from '../regional/newStreetWorksPlan'
import { pave } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Lacon House, 63 New Street: ten flats. No picture was found. Everything follows the words of
// the report on application 18/0090/FUL to the planning committee of 6 November 2019: four
// storeys, the fourth set back "with a saw tooth design" in "a darker material", "recessed
// elements within the front elevation", brick, aluminium and zinc, and winter gardens to New
// Street. The map names flats of this name here, so they were probably built. All sizes, the
// colours and the back are estimates.
// https://democracy.cambridge.gov.uk/documents/g3635/Public%20reports%20pack%2006th-Nov-2019%2010.00%20Planning.pdf?T=10#page=116
const brick = coat('gault:#c0a37c'),
  zinc = coat('zinc:#555b60'),
  frame = '#34383c',
  top = 9,
  set = 1.55
/** Room behind glass in a deep recess, with a second row of frames at the front. */
const winter: Item['paint'] = (k, o) => {
  metalWindow(3, frame)(k, { ...o, deep: 0.7 }, brick)
  k.box(o.x, o.low + 0.03, -0.35, o.w, 0.06, 0.7, '#a7a298')
  for (let i = 0; i <= 2; i++) k.box(o.x - o.w / 2 + 0.04 + (i * (o.w - 0.08)) / 2, (o.low + o.top) / 2, -0.12, 0.06, o.top - o.low, 0.08, frame)
  k.box(o.x, o.low + 0.58, -0.12, o.w, 1, 0.02, 'glass:#78868c')
  for (const y of [1.1, o.top - o.low - 0.05]) k.box(o.x, o.low + y, -0.12, o.w, 0.06, 0.08, frame)
}
const ring: Vec2[] = [
  [0, 0],
  [8.67, 0],
  [9.01, 14.31],
  [1.19, 14.37],
  [-0.06, 5.34],
]
function flats(k: Kit, s: Site) {
  side(
    k,
    s,
    P(ring[0]),
    P(ring[1]),
    {
      tops: top,
      bands: one(brick),
      items: [
        ...[3.3, 6.15].flatMap((y) => [1.62, 4.34, 7.05].map((x) => item(x, 2, y, y + 2.25, winter, { deep: 0.7, lining: '#8b8f91' }))),
        item(1.62, 2, 0.35, 2.55, winter, { deep: 0.7, lining: '#8b8f91' }),
        item(4.34, 1.5, undefined, 2.5, (c, o) => {
          flushDoors(1, '#3f474d')(c, o, brick)
          sheet(c, o.x - 0.6, o.x + 0.2, o.low + 0.12, o.top - 0.14, -o.deep + 0.052, 'glass:#5b686e')
        }, { deep: 0.5 }),
        item(7.05, 2, undefined, 2.4, flushDoors(2, '#5d6468'), { deep: 0.12 }),
      ],
    },
    (w) => {
      for (const y of [2.98, 5.83]) k.box(w / 2, y, 0.012, w, 0.09, 0.03, dim('#c0a37c', 0.72))
      // The old date stone, whose figures are not known.
      k.box(5.7, 1.75, 0.014, 0.5, 0.42, 0.04, 'stone:#c5b99f')
    }
  )
  const slit = (x: number, y: number) => item(x, 0.7, y + 0.4, y + 1.9, metalWindow(1, frame))
  side(k, s, P(ring[1]), P(ring[2]), { tops: top, bands: one(brick), items: [6.15].flatMap((y) => [4, 9.5].map((x) => slit(x, y))) })
  side(k, s, P(ring[2]), P(ring[3]), {
    tops: top,
    bands: one(brick),
    items: [0.4, 3.3, 6.15].flatMap((y) => [2, 5.6].map((x) => item(x, 1.7, y, y + 2.2, metalWindow(2, frame)))),
  })
  side(k, s, P(ring[3]), P(ring[4]), {
    tops: top,
    bands: one(brick),
    items: [3.3, 6.15].flatMap((y) => [2.4, 6.6].map((x) => item(x, 1.5, y, y + 2.1, metalWindow(2, frame)))),
  })
  side(k, s, P(ring[4]), P(ring[0]), { tops: top, bands: one(brick), items: [3.3, 6.15].map((y) => slit(2.7, y)) })
  flatRoof(k, ring, top - 0.2)
  ring.forEach((p, i) => cap(k, p, ring[(i + 1) % 5], top - 0.04, '#6c7174', { high: 0.1, deep: 0.32, out: 0.03 }))
  // Fourth storey in zinc, with three teeth to the street.
  const [l, r, back] = [0.4, 8.4, 13.6],
    n = 3,
    pitch = (r - l) / n,
    [low, high] = [10.5, 11.6]
  const line: Vec2[] = [[0, low]]
  for (let i = 0; i < n; i++) {
    line.push([(i + 0.86) * pitch, high], [(i + 1) * pitch, low])
  }
  const turned = line.map(([x, y]): Vec2 => [r - l - x, y]).reverse()
  const base = top - 0.3
  side(
    k,
    s,
    P([l, set]),
    P([r, set]),
    { tops: low, bands: one(zinc), base, items: [0, 1, 2].map((i) => item((i + 0.5) * pitch, 1.9, top + 0.05, 10.35, metalWindow(3, frame))) },
    (w) => {
      peaks(k, line, low, zinc)
      for (let x = 0.3; x < w; x += 0.45) k.box(x, 10.43, 0.012, 0.025, 0.14, 0.03, '#474c50')
    }
  )
  side(k, s, P([r, set]), P([r, back]), { tops: low, bands: one(zinc), base }, (w) => {
    for (let x = 0.3; x < w; x += 0.6) k.box(x, 9.7, 0.012, 0.025, 1.6, 0.03, '#474c50')
  })
  side(k, s, P([r, back]), P([1.3, back]), {
    tops: low,
    bands: one(zinc),
    base,
    items: [2, 5].map((x) => item(x, 1.6, top + 0.05, 10.35, metalWindow(2, frame))),
  }, () => {
    // The last tooth ends at the cut corner of the plan.
    const cut = r - 1.3,
      last = turned[turned.length - 2],
      edge = low + ((high - low) * (r - l - cut)) / (r - l - last[0])
    peaks(k, turned.slice(0, -2), low, zinc)
    peaks(k, [turned[turned.length - 3], last, [last[0], low]], low, zinc)
    plate(k, [[last[0], low], [cut, low], [cut, edge], last], 0, zinc)
  })
  side(k, s, P([1.3, back]), P([l, set]), { tops: low, bands: one(zinc), base })
  for (let i = 0; i < n; i++) {
    const [a, b, c] = [i, i + 0.86, i + 1].map((t) => l + t * pitch),
      A = i ? a : 1.3
    metalSlope(k, up([a, set - 0.12], low), up([A, back + 0.1], low + ((A - a) * (high - low)) / (b - a)), up([b, back + 0.1], high), up([b, set - 0.12], high), 'metal:#6a7074', 0.6, 0.02)
    k.tri(up([b, set - 0.12], high), up([b, back + 0.1], high), up([c, back + 0.1], low), 'glass:#66737a')
    k.tri(up([b, set - 0.12], high), up([c, back + 0.1], low), up([c, set - 0.12], low), 'glass:#66737a')
    k.rod(b, high + 0.02, -set + 0.12, b, high + 0.02, -back - 0.1, 0.05, '#474c50', 6)
  }
}

export default {
  id: laconId,
  name: 'Lacon House, New Street',
  view: [1417.2, -353.4, 1424.4, -361.8, 5],
  mass: (k, b) => {
    onFront(k, b, 1, (s) => flats(k, s))
    if (k.scope === 'district')
      pave(k, [b.points[1], b.points[2], [1430.1, -360.4], [1421.8, -357.7]], -0.03, 'pavement:#aea79b')
    return true
  },
} satisfies BuildingDetail
