import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { downpipe, ground, side, type Item } from '../regional/catharineParts'
import { black, brown, flatDoor, light, porch, redCourses, tiles } from '../regional/cromartyParts'
import { onFront, passage, type Site } from '../regional/gwydirParts'
import { flat } from '../regional/homeFinish'
import { cromarty as plan } from '../regional/rossPlan'
import { P, saddle, vergeLine } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Cromarty Place, the range on Ross Street. The sources are named in cromartyParts.ts.
// The places of the windows, the three porches and the beam over the car passage are
// measured in the picture of 2008. The survey of 2019 gives the depth and the heights.
// The side to the recreation ground is not on any picture and is an estimate.
const { from, to, front, back, passage: way, rails, railAt } = plan
const eaves = 5.35,
  ridge = 7.25,
  mid = (front + back) / 2,
  beam: Vec2 = [2.6, 3.06]
const bands: [number, typeof brown][] = [[99, brown]]
/** Along the front wall, which begins at the range to the north. */
const x = (u: number) => u - from
const span = (i: Item, by = 0.03): Vec2 => [i.from - by, i.to + by]

const upper: [u: number, w: number][] = [
  [1.35, 1.35],
  [5.25, 1.35],
  [8.3, 1.4],
  [12.6, 1.7],
  [15.65, 1.55],
  [20.5, 1.75],
  [24.2, 1.8],
  [27.7, 1.8],
]
const lower: [u: number, w: number][] = [
  [0.85, 1.1],
  [5.25, 1.35],
  [8.3, 1.4],
  [12.6, 1.7],
  [15.65, 1.55],
  [20.5, 1.75],
]
const doors: [u: number, paint: string][] = [
  [2.6, '#e6e8e6'],
  [10.15, '#ddddd6'],
  [18, '#7c2733'],
]
function streetFront(k: Kit, s: Site) {
  const high = upper.map(([u, w], i) => light(x(u), w, 3.42, 5.02, i % 2 > 0)),
    ground = lower.map(([u, w], i) => light(x(u), w, 0.72, 2.18, i % 2 > 0)),
    leaves = doors.map(([u, paint]) => flatDoor(x(u), paint))
  const open: Item = {
    from: x(way[0]),
    to: x(way[1]),
    low: s.grade((way[0] + way[1]) / 2, -front + 0.4) - 0.04,
    top: beam[0],
    deep: 0.02,
    paint: () => {},
  }
  side(
    k,
    s,
    P([from, front]),
    P([to, front]),
    { tops: eaves, bands, items: [...high, ...ground, ...leaves, open] },
    (w) => {
      const gate: Vec2 = [x(way[0]) - 0.1, w]
      redCourses(
        k,
        w,
        [...ground.map((i) => span(i)), ...doors.map(([u]): Vec2 => [x(u) - 1, x(u) + 1]), gate],
        high.map((i) => span(i)),
        eaves,
        [...leaves.map((i) => span(i)), gate]
      )
      k.box(
        (x(way[0]) + x(way[1])) / 2,
        (beam[0] + beam[1]) / 2,
        0.02,
        way[1] - way[0] + 0.5,
        beam[1] - beam[0],
        0.08,
        '#e2e3dd'
      )
      for (const u of [6.5, 22.75]) downpipe(k, x(u), s.grade(u, -front + 0.1), eaves - 0.18, 0.07, black)
    }
  )
  for (const [u] of doors) porch(k, s, u, front)
}
function carPassage(k: Kit, s: Site) {
  const u = (way[0] + way[1]) / 2
  passage(
    k,
    s,
    { x: u, w: way[1] - way[0], low: s.grade(u, -front + 0.4) + 0.012, top: beam[0], deep: back, from: front },
    brown,
    flat('asphalt:#8f8a84')
  )
  // Round plaque of the opening on the north wall. Its lettering cannot be read in the picture.
  k.at(way[0], 1.95, -front - 1.35, Math.PI / 2, () => {
    k.cyl(0, 0, 0.025, 0.36, 0.36, 0.05, '#23282c', 24, Math.PI / 2)
    k.cyl(0, 0, 0.03, 0.32, 0.32, 0.05, '#2f373d', 24, Math.PI / 2)
  })
  k.box(u, beam[0] - 0.03, -mid, 0.6, 0.05, 0.16, '#e9e6d8')
}
function rest(k: Kit, s: Site) {
  // Back, with the passage on the left.
  const b = (u: number) => to - u
  const windows = [1.4, 4.6, 7.6, 11, 14.2, 17.4, 20.8].map((u) => light(b(u), 1.4, 3.42, 5.02)),
    below = [1.4, 7.6, 11, 17.4, 20.8].map((u) => light(b(u), 1.4, 0.72, 2.18)),
    leaves = [4.6, 14.2].map((u) => flatDoor(b(u), '#e6e8e6')),
    over = [24.4, 27.4].map((u) => light(b(u), 1.4, 3.42, 5.02))
  const open: Item = {
    from: b(way[1]),
    to: b(way[0]),
    low: s.grade((way[0] + way[1]) / 2, -back - 0.3) - 0.04,
    top: beam[0],
    deep: 0.02,
    paint: () => {},
  }
  side(
    k,
    s,
    P([to, back]),
    P([from, back]),
    { tops: eaves, bands, items: [...windows, ...below, ...leaves, ...over, open] },
    (w) => {
      const gate: Vec2 = [0, b(way[0]) + 0.1]
      redCourses(
        k,
        w,
        [...below, ...leaves].map((i) => span(i)).concat([gate]),
        [...windows, ...over].map((i) => span(i)),
        eaves,
        [...leaves.map((i) => span(i)), gate]
      )
      k.box(
        (b(way[0]) + b(way[1])) / 2,
        (beam[0] + beam[1]) / 2,
        0.02,
        way[1] - way[0] + 0.5,
        beam[1] - beam[0],
        0.08,
        '#e2e3dd'
      )
      for (const u of [6.2, 15.8, 22.7]) downpipe(k, b(u), s.grade(u, -back - 0.1), eaves - 0.18, 0.07, black)
    }
  )
  const slope = (ridge - eaves) / (mid - front),
    deep = back - front
  const gable = (p: Vec2, q: Vec2, base?: number) =>
    side(
      k,
      s,
      P(p),
      P(q),
      {
        tops: [
          [0, eaves],
          [deep / 2, ridge],
          [deep, eaves],
        ],
        bands,
        base,
      },
      (w) => {
        redCourses(k, w, [], [], eaves)
        vergeLine(k, [
          [-0.22, eaves - slope * 0.22 + 0.05],
          [deep / 2, ridge + 0.05],
          [deep + 0.22, eaves - slope * 0.22 + 0.05],
        ])
      }
    )
  gable([to, front], [to, back])
  gable([from, back], [from, front])
}
/** Planted bed behind a low timber rail, with a way to each door and the drive to the passage. */
function bed(k: Kit, s: Site) {
  if (k.scope === 'building') return
  const soil = 'soil:#54463a'
  for (const [a, b] of rails) ground(k, 0.03, soil, [a, -railAt], [b, -railAt], [b, -front], [a, -front])
  for (const [u] of doors)
    ground(k, 0.025, 'pavers:#a39a8d', [u - 0.75, 0.3], [u + 0.75, 0.3], [u + 0.75, -front], [u - 0.75, -front])
  ground(
    k,
    0.018,
    'asphalt:#8f8a84',
    [way[0] - 0.3, 0.6],
    [to, 0.6],
    [to, -front - 0.05],
    [way[0] - 0.3, -front - 0.05]
  )
  // Yard behind the passage with room for cars, and a path along the homes.
  ground(k, 0.014, 'asphalt:#8f8a84', [12, -back], [to, -back], [to, -19.4], [12, -19.4])
  ground(k, 0.016, 'pavers:#a39a8d', [0.3, -back], [12, -back], [12, -back - 1.4], [0.3, -back - 1.4])
  for (let i = 0; i < 5; i++)
    ground(
      k,
      0.022,
      'marking:#d6d5cf',
      [12.2 + i * 2.6, -14.6],
      [12.3 + i * 2.6, -14.6],
      [12.3 + i * 2.6, -19.2],
      [12.2 + i * 2.6, -19.2]
    )
  terrain(k, () => {
    for (const [a, b] of rails) {
      const n = Math.max(1, Math.round((b - a) / 1.75))
      for (let i = 0; i <= n; i++)
        k.box(a + 0.06 + ((b - a - 0.12) * i) / n, 0.26, -railAt, 0.11, 0.56, 0.11, '#4a443c')
      // A board on edge with a metal strip on its sloping top.
      k.box((a + b) / 2, 0.5, -railAt, b - a, 0.13, 0.08, '#5b5348')
      k.box((a + b) / 2, 0.585, -railAt, b - a + 0.02, 0.025, 0.13, '#a9adab', 0.35)
    }
  })
  const greens = ['#5b7440', '#6e8450', '#4d683c', '#7e8f62'].map(foliage)
  let n = 0
  for (const [a, b] of rails)
    for (let u = a + 0.45; u < b - 0.3; u += 0.82, n++) {
      const v = 0.62 + (n % 3) * 0.24
      leafyShrub(
        k,
        [u, s.grade(u, -v), -v],
        0.6 + ((n * 5) % 4) * 0.07,
        0.5 + ((n * 7) % 5) * 0.075,
        greens[n % 4],
        {
          seed: n,
          cards: 22,
          sides: 5,
        }
      )
      if (n % 2 === 0)
        for (let i = 0; i < 5; i++) {
          const t = i * 2.4
          k.ball(
            u + 0.2 * Math.cos(t),
            s.grade(u, -v) + 0.55 + (i % 3) * 0.09,
            -v + 0.2 * Math.sin(t),
            0.045,
            0.07,
            0.045,
            ['#6a5aa6', '#d8c247', '#c4738f'][n % 3]
          )
        }
    }
}

export default {
  id: 'w129701924',
  name: 'Cromarty Place',
  view: [2144.9, 395, 2156.8, 390.1, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      streetFront(k, s)
      carPassage(k, s)
      rest(k, s)
      saddle(k, s, { u: [from, to], v: [front, back], eaves, ridge, paint: tiles, crest: true })
      bed(k, s)
    })
    return true
  },
} satisfies BuildingDetail
