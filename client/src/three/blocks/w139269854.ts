import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { ground, plane, side, type Item } from '../regional/catharineParts'
import { buff, copper, copperRoof, glassDoor, panelWhite, steel, steelLight } from '../regional/clareCastleEnd'
import { onFront, verge, type Bands, type Site } from '../regional/gwydirParts'
import { flat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// The activity rooms at the north end of Castle End, a low wing of yellow brick under a
// copper roof. Three rooms open on a terrace towards the green.
// Seen: the garden front with its glass canopy and glazed doors in 2025,
// https://stories.clare.cam.ac.uk/ClareNews2025-hidden-gem-clare/ .
// Measured: the roof in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the other sides. The terrace stands a few steps above the garden. Here it lies
// level with the ground, which the terrain survey shows without steps.
const bands: Bands = [[99, buff]]

function paint(k: Kit, s: Site) {
  const { ring: p, width: w } = s
  const y = s.grade(w / 2, 1.2) + 0.03,
    eaves = y + 5.45,
    crest = y + 6.9,
    mid = -4.2
  const upper = [2.65, 5.15, 7.65, 10.15, 12.6]
  const doors: Item[] = [],
    posts: number[] = []
  for (const x of [1.35, 3.95, 6.55, 9.15, 11.75]) {
    doors.push(glassDoor(x - 0.52, 0.9, y + 2.3), glassDoor(x + 0.52, 0.9, y + 2.3))
    posts.push(x)
  }
  side(k, s, p[0], p[1], {
    tops: eaves,
    bands,
    items: [...doors, ...upper.map((x) => steelLight(x, 1.0, y + 3.05, y + 5.0, [0.85, 0.65, 0.45]))],
  }, () => {
    for (const x of posts) {
      k.box(x, y + 1.15, 0.0, 0.16, 2.3, 0.06, panelWhite)
      for (const t of [-1, 1]) k.box(x + t * 1.14, y + 1.9, 0.06, 0.12, 0.62, 0.12, '#dfe3dc')
    }
    for (const x of upper) k.box(x, y + 5.18, 0.0, 1.1, 0.34, 0.05, steel)
    k.box(w / 2, y + 2.93, 0.0, w, 0.18, 0.06, panelWhite)
    // Glass canopy on slender posts.
    const out = 1.75,
      top = y + 2.62
    k.box(w / 2, top + 0.06, out / 2, w, 0.02, out, 'glass:#8fa3a3')
    for (const z of [0.06, out]) k.box(w / 2, top, z, w, 0.12, 0.09, steel)
    for (let x = 0.05; x < w; x += 1.15) k.box(x, top + 0.02, out / 2 + 0.06, 0.06, 0.13, out + 0.14, steel)
    for (const x of [0.4, 3.25, 6.1, 8.95, 11.8]) k.cyl(x, (top + s.grade(x, out)) / 2, out - 0.02, 0.05, 0.05, top - s.grade(x, out), '#56616c', 8) // prettier-ignore
  }) // prettier-ignore
  const plain = (at: number, wide = 1.1) => [
    steelLight(at, wide, y + 0.9, y + 2.4, [0.9, 0.5]),
    steelLight(at, wide, y + 3.5, y + 4.95, [0.9, 0.5]),
  ]
  side(k, s, p[2], p[3], { tops: eaves, bands, items: [1.6, 4.3, 7.1, 9.9, 12.6].flatMap((x) => plain(x)) })
  const end = -p[3][1]
  const gable = (rear: boolean) => {
    const [a, b] = rear ? [p[1], p[2]] : [p[3], p[0]]
    const n = Math.hypot(b[0] - a[0], b[1] - a[1]),
      m = rear ? -mid : end + mid
    side(k, s, a, b, {
      tops: [
        [0, eaves],
        [m, crest],
        [n, eaves],
      ],
      bands,
      items: rear ? [] : plain(4.2, 1.6),
    }, () => verge(k, [[-0.25, eaves + 0.05], [m, crest + 0.14], [n + 0.25, eaves + 0.05]], 0.05, copper, 0.2, 0.26)) // prettier-ignore
  }
  gable(true)
  gable(false)
  const far = p[2][1],
    o = 0.3,
    lean = (crest - eaves) / -mid
  for (const [z, t] of [
    [0, 1],
    [far, -1],
  ]) {
    const e = eaves - o * lean + 0.1
    plane(k, s, flat(copperRoof), e, [-0.12, e, z + t * o], [w + 0.05, e, z + t * o], [w + 0.05, crest + 0.1, mid], [-0.12, crest + 0.1, mid]) // prettier-ignore
    k.box(w / 2, e - 0.05, z + t * o, w + 0.2, 0.14, 0.1, copper)
    k.box(w / 2, e - 0.08, z + (t * o) / 2, w, 0.1, o, '#5b5146')
    const deep = Math.abs(mid - z)
    for (let x = 0.5; x < w; x += 0.75)
      k.box(x, (eaves + crest) / 2 + 0.12, (z + mid) / 2, 0.035, 0.05, Math.hypot(deep, crest - eaves), '#7fae9d', t * Math.atan(lean)) // prettier-ignore
  }
  k.box(w / 2, crest + 0.13, mid, w + 0.2, 0.08, 0.2, copper)
  ground(k, 0.03, 'pavement:#c3bcae', [0, 0], [0, 2.9], [w, 2.9], [w, 0])
}

export default {
  id: 'w139269854',
  name: 'Castle End activity rooms',
  partOf: 'w137995633',
  view: [-138.6, -917.2, -149.8, -928.7, 3.4],
  wall: buff.tint,
  roof: copperRoof,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 4) return false
    onFront(k, b, 0, (s) => paint(k, s))
    return true
  },
} satisfies BuildingDetail
