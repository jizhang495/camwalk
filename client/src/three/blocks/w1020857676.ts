import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onFront, opening, pipe, wall, type Site } from '../regional/gwydirParts'
import { entry, hardwickA } from '../regional/hardwickPlan'
import { entrance, frame, iron, joinery, roof, slate, stacks, upper, windows, yellow } from './hardwickHouse'
import type { BuildingDetail } from './types'

// Darwin College Accommodation Handbook 2023–24, upper photograph, p. 18.
// https://www.darwin.cam.ac.uk/wp-content/uploads/2023/09/Accommodation-Handbook-23_24_0.pdf#page=18
const eaves = 8.04,
  peak = 10.25
const bands = upper
const bays = (x: number) => [...windows(x), opening(x, 1.037, 6.728, 7.872, 0.127)]

function west(k: Kit, s: Site) {
  const [a, b] = s.ring,
    mid = s.width / 2
  const l: Vec2 = [mid - entry.half, 0],
    r: Vec2 = [mid + entry.half, 0]
  const backL: Vec2 = [l[0], -entry.depth],
    backR: Vec2 = [r[0], -entry.depth]
  for (const [i, ends] of [
    [a, l],
    [r, b],
  ].entries()) {
    const ops = (i ? [2.421, 6.311] : [2.756, 6.646]).flatMap(bays)
    wall(k, s, ends[0], ends[1], { bands, tops: eaves, ops }, (w) => {
      ops.forEach((o, j) => joinery(k, o, 3 * i + j))
      if (i) pipe(k, 0.073, 0.03, eaves)
      // The 2024 view along the road shows low ironwork above the curb.
      const centre = w / 2 + (i ? 0.707 : -0.707),
        width = w - 1.414
      k.box(centre, 0.097, 0.064, width, 0.238, 0.136, 'brick:#a15d48')
      k.box(centre, 0.216, 0.064, width, 0.039, 0.162, '#be9479')
      for (const y of [0.288, 0.804]) k.box(centre, y, 0.116, width, 0.038, 0.038, iron)
      const count = Math.round(width / 0.152)
      for (let n = 0; n <= count; n++)
        k.box(centre + width * (n / count - 0.5), 0.53, 0.116, 0.018, 0.611, 0.021, iron)
    })
  }
  for (const [p, q] of [
    [l, backL],
    [backR, r],
  ])
    wall(k, s, p, q, { tops: eaves, bands })
  const [, light, top] = bays(mid - l[0])
  const leaf = opening(light.x, 1.151, 0.173, 2.571, 0.144)
  wall(k, s, backL, backR, { bands, tops: eaves, ops: [leaf, light, top] }, (w) => {
    entrance(k, leaf)
    joinery(k, light, 8)
    joinery(k, top, 9)
    k.box(0.345, 1.333, 0.021, 0.078, 0.127, 0.045, iron)
    k.cyl(leaf.x, 3.042, 0.056, 0.166, 0.166, 0.104, iron, 12, Math.PI / 2)
    k.cyl(leaf.x, 3.042, 0.113, 0.131, 0.131, 0.021, frame, 12, Math.PI / 2)
    k.box(w / 2, 7.973, 0.247, w, 0.093, 0.529, frame)
    k.box(w / 2, 0.018, 0.19, w, 0.119, 0.566, 'asphalt:#514d4b')
  })
}

export default {
  id: 'w1020857676',
  name: 'Hardwick House',
  aliases: ['Darwin College Hardwick House', 'Hardwick House Block A'],
  view: [-588.1, 847.68, -576.92, 844.27, 4.36],
  wall: yellow,
  roof: slate,
  eaves,
  roofRise: peak - eaves,
  mass(k, building) {
    if (building.points.length !== 8) return false
    onFront(k, { ...building, points: hardwickA }, 0, (s) => {
      const [a, b, c, d, e, f, g, h] = s.ring
      west(k, s)
      // One narrow light on each floor of the Barton Road gable.
      const gable: Vec2[] = [
        [0, eaves],
        [3.55, peak],
        [7.1, eaves],
      ]
      const ops = bays(3.18).map((o) => ({ ...o, w: 0.917 }))
      wall(k, s, h, a, { tops: gable, bands, ops }, () => ops.forEach((o, i) => joinery(k, o, i + 11)))
      wall(k, s, b, c, { tops: gable, bands })
      const rear = eaves - ((peak - eaves) * 3.38) / 3.55
      wall(k, s, d, e, {
        tops: [
          [0, eaves],
          [3.38, rear],
        ],
        bands,
      })
      wall(k, s, f, g, {
        tops: [
          [0, rear],
          [3.38, eaves],
        ],
        bands,
      })
      for (const [p, q, xs] of [
        [c, d, [2.23, 6.24]],
        [e, f, [1.743, 4.041, 6.387]],
        [g, h, [1.81]],
      ] as const) {
        const openings = xs.flatMap((x) => (p === e ? windows(x) : bays(x)))
        wall(k, s, p, q, { tops: p === e ? rear : eaves, bands, ops: openings }, () => {
          openings.forEach((o, i) => joinery(k, o, i + 17))
        })
      }
      roof(k, s, s.width, eaves, peak, g[0], d[0], -e[1])
      stacks(k, [2.43, 8.51, 11.69, 18.17], peak, 11.756)
    })
    return true
  },
} satisfies BuildingDetail
