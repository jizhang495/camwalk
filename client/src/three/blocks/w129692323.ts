import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { course, downpipe, ground, side, type Item } from '../regional/catharineParts'
import {
  archRing,
  door,
  eavesBoard,
  lintel,
  onFront,
  ridge as crest,
  sash,
  sill,
  stack,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim } from '../regional/homeFinish'
import { pair as plan, pairWalls } from '../regional/rossPlan'
import { at, P, slates, vergeLine } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// 80 and 82 Ross Street, one semi-detached pair. The map cuts it along the ridge and
// begins at the pavement. The survey of 2019 shows two homes side by side, 9.3 m wide
// and about 4 m behind that line, with a shared wing behind the middle. This model
// draws the pair, w430376606 its rear wing. No picture shows the front. It follows
// 84 and 86 beside it, so windows, doors and colours are estimates.
const eaves = 5.7,
  ridge = 7.7
const wallCoat = coat('gault:#a59471'),
  flank = coat('gault:#a08f69'),
  pale = '#c0ac88',
  redCoat = coat('brick:#a4553d'),
  slate = coat('slate:#5b5c60')
const { wide, front, back, wing, doors, wall } = plan
const mid = (front + back) / 2
const white = '#efece2'

const window = (x: number, w: number, low: number, top: number, plain = false): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low,
  top,
  deep: 0.1,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1, blind: x < 4 && low < 2 ? 0.5 : undefined })
    if (!plain) lintel(k, o, pale, 0.22, 0.09, 0.05)
    sill(k, o, plain ? '#b5a78c' : '#e4e1d6')
  },
})
const roundDoor = (x: number, paint: string): Item => ({
  from: x - 0.46,
  to: x + 0.46,
  top: 2.62,
  deep: 0.2,
  paint: (k, o: Opening) => {
    const round = { ...o, round: true }
    door(k, round, { paint, frame: white, over: 0.5, step: '#a9a397' })
    archRing(k, round, pale, 0.2, 0.18, 0.025)
  },
})
function walls(k: Kit, s: Site) {
  side(
    k,
    s,
    P([0, front]),
    P([wide, front]),
    {
      tops: eaves,
      bands: [[99, wallCoat]],
      items: [
        ...[1.5, wide - 1.5].flatMap((x) => [window(x, 1.1, 0.8, 2.4), window(x, 1.05, 3.3, 4.8)]),
        { ...roundDoor(doors[0], '#2f4a3f') },
        { ...roundDoor(doors[1], '#33475f') },
      ],
    },
    (w) => {
      // Toothed red course under the gutter.
      course(k, 0, w, eaves - 0.36, eaves - 0.28, redCoat, 0.03)
      for (let x = 0.1; x < w; x += 0.225) k.box(x, eaves - 0.23, 0.035, 0.11, 0.075, 0.07, '#9b5440')
      downpipe(k, w / 2, s.grade(w / 2, -front + 0.1), eaves - 0.2, 0.07)
    }
  )
  const line: Vec2[] = [
      [0, eaves],
      [mid - front, ridge],
      [back - front, eaves],
    ],
    fall = (ridge - eaves) / (mid - front)
  const verge = () =>
    vergeLine(k, [
      [-0.2, eaves - 0.2 * fall + 0.05],
      [mid - front, ridge + 0.05],
      [back - front + 0.2, eaves - 0.2 * fall + 0.05],
    ])
  side(k, s, P([wide, front]), P([wide, back]), { tops: line, bands: [[99, flank]] }, verge)
  side(k, s, P([0, back]), P([0, front]), { tops: line, bands: [[99, flank]] }, verge)
  side(
    k,
    s,
    P([wide, back]),
    P([0, back]),
    {
      tops: eaves,
      bands: [[99, flank]],
      items: [1.2, wide - 1.45].flatMap((x) => [
        window(x, 0.95, 0.85, 2.3, true),
        window(x, 0.95, 3.4, 4.8, true),
      ]),
    },
    (w) => {
      for (const x of [0.15, w - 0.15]) downpipe(k, x, s.grade(wide - x, -back - 0.1), eaves - 0.2, 0.07)
    }
  )
}
function roof(k: Kit, s: Site) {
  const o = 0.2,
    fall = (ridge - eaves) / (mid - front),
    [l, r] = [-0.06, wide + 0.06]
  for (const [v, t] of [
    [front, -1],
    [back, 1],
  ]) {
    slates(
      k,
      s,
      slate,
      eaves,
      at([l, v + t * o], eaves - fall * o),
      at([r, v + t * o], eaves - fall * o),
      at([r, mid], ridge),
      at([l, mid], ridge)
    )
    const [p, q]: Vec2[] =
      t < 0
        ? [
            [0, v],
            [wide, v],
          ]
        : [
            [wide, v],
            [0, v],
          ]
    eavesBoard(k, P(p), P(q), eaves, { trim: '#2b2c2e', gutter: '#25272a', out: o, drop: fall * o })
  }
  crest(k, at([l, mid], ridge), at([r, mid], ridge))
  stack(k, {
    x: 0.36,
    z: -mid,
    long: 1.25,
    low: 6.9,
    top: 8.7,
    pots: 4,
    brick: coat('gault:#94845f'),
    clay: '#b5583c',
  })
}
function garden(k: Kit, s: Site) {
  if (k.scope === 'building') return
  const line = (u: number) => wall[0] + ((wall[1] - wall[0]) * u) / wide
  ground(k, 0.02, 'gravel:#a79d8b', [0, -line(0)], [wide, -line(wide)], [wide, -front], [0, -front])
  for (const u of doors)
    ground(
      k,
      0.034,
      'flags:#aaa498',
      [u - 0.5, -line(u) + 0.1],
      [u + 0.5, -line(u) + 0.1],
      [u + 0.5, -front],
      [u - 0.5, -front]
    )
  const brick = coat('gault:#9c8a66')
  const low = (a: Vec2, b: Vec2, half: number, high: number) => {
    const n = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [x, z] = [((b[0] - a[0]) / n) * half, ((b[1] - a[1]) / n) * half],
      top = Math.max(s.grade(a[0], a[1]), s.grade(b[0], b[1])) + high
    const c: Vec2[] = [
      [a[0] - z, a[1] + x],
      [b[0] - z, b[1] + x],
      [b[0] + z, b[1] - x],
      [a[0] + z, a[1] - x],
    ]
    c.forEach((p, i) => side(k, s, p, c[(i + 1) % 4], { tops: top, bands: [[99, brick]] }))
    k.box(
      (a[0] + b[0]) / 2,
      top + 0.035,
      (a[1] + b[1]) / 2,
      n + 0.06,
      0.07,
      2 * half + 0.07,
      '#8f8371',
      0,
      Math.atan2(a[1] - b[1], b[0] - a[0])
    )
  }
  for (const [a, b] of pairWalls(doors)) {
    low([a, -line(a)], [b, -line(b)], 0.1, 0.68)
    // Piers beside the ways.
    for (const u of [a, b])
      if (u > 0.1 && u < wide - 0.1)
        k.box(u + (u === a ? 0.1 : -0.1), s.grade(u, -line(u)) + 0.42, -line(u), 0.28, 0.9, 0.28, '#94825f')
  }
  low([wide / 2, -line(wide / 2) - 0.12], [wide / 2, -front + 0.03], 0.055, 0.68)
  terrain(k, () => {
    for (const [u, v, tint] of [
      [0.75, 1.6, '#2a2d30'],
      [1.45, 1.6, '#26406a'],
      [8.4, 1.4, '#2f4632'],
    ] as const) {
      k.box(u, 0.5, -v, 0.55, 0.96, 0.62, tint)
      k.box(u, 1.01, -v, 0.6, 0.07, 0.68, dim(tint, 1.25))
    }
  })
}

export default {
  id: 'w129692323',
  name: '80 and 82 Ross Street',
  aliases: ['80 Ross Street', '82 Ross Street'],
  view: [2093.8, 527.6, 2105.9, 530, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      walls(k, s)
      roof(k, s)
      garden(k, s)
    })
    return true
  },
} satisfies BuildingDetail
export const shared = { wing, flank, slate, window }
