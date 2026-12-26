import type { Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import { coat, slope } from './defrevilleParts'
import { both, white } from './matthewsCornerParts'
import { box, hipped, roofOver, type Body } from './matthewsRoofs'
import { cream, pale, villa, type House } from './matthewsVillaHouse'
import { gabled } from './matthewsVillaPlan'
import { dish, entrance, flashing, label, pipe, roundLamp, stack, type Window } from './matthewsVillaParts'

// 113 to 127 St Matthew's Gardens, three rendered storeys with two gables on the east
// side of the lawn. The front follows an estate agent's photograph of 127 (listed in
// January 2025), with Geograph 1078205 (11 December 2008), 4025583 (2014) and 4813578
// (2015) for the gables, and 8287672 (3 April 2026) for the southern end. The back is an
// estimate. Roofs follow the Environment Agency survey of 11 December 2019: eaves at
// 7.9 m and ridge at 10.7 m over the pavement.

const edge = 7.9,
  soffit = 7.65,
  over = 0.65,
  pitch = 0.57,
  steep = 0.773,
  base = 2.46
const apex = 10.6,
  fall = 0.8
const lined = (y: number) => (y < base ? pale : cream)
const courses: [number, number, number][] = [
  [5.55, 0.07, 0.03],
  [base + 0.05, 0.1, 0.04],
]
const first = { low: 3.28, top: 4.78, foot: 2.76 },
  top = { low: 6.12, top: 7.26 }

/** Wall which carries the foot of a coping: the render runs out to it in a hollow curve. */
function kneeler(h: House, x: number, s: number, y: number) {
  const { k } = h
  const reach = 0.34,
    high = 0.95,
    n = 6
  const line = Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = i / n
    return [reach * t ** 1.8, y - high + high * t]
  })
  const { tint } = cream
  for (let i = 1; i <= n; i++) {
    const [a, b] = [line[i - 1], line[i]]
    const [p, q] = [x + s * a[0], x + s * b[0]]
    for (const z of [0, -0.3]) {
      const quad: [number, number, number][] = [
        [x, a[1], z],
        [p, a[1], z],
        [q, b[1], z],
        [x, b[1], z],
      ]
      const order = (z === 0) === s > 0 ? quad : quad.reverse()
      k.tri(order[0], order[1], order[2], tint)
      k.tri(order[0], order[2], order[3], tint)
    }
    const side: [number, number, number][] = [
      [p, a[1], 0],
      [p, a[1], -0.3],
      [q, b[1], -0.3],
      [q, b[1], 0],
    ]
    const order = s > 0 ? side : side.reverse()
    k.tri(order[0], order[1], order[2], tint)
    k.tri(order[0], order[2], order[3], tint)
  }
  k.box(x + s * (reach / 2 - 0.08), y + 0.05, -0.14, reach + 0.3, 0.1, 0.42, '#d9cda9')
  k.box(x + s * (reach / 2 - 0.08), y + 0.12, -0.14, reach + 0.18, 0.05, 0.36, '#cfc39f')
}

/** One gable from its outer to its inner corner or the other way round. */
function gable(h: House, from: number) {
  const { k } = h
  const w = gabled.w,
    mid = w / 2,
    foot = apex - fall * mid
  h.side([from, 0], [from + w, 0], {
    top: [
      [0, foot],
      [mid, apex],
      [w, foot],
    ],
    paint: lined,
    courses,
    windows: [
      { kind: 'broad', at: mid, low: 0.52, top: 2.16, foot: 0.12 },
      { kind: 'broad', at: mid, ...first, head: 'label' },
      { kind: 'twin', at: mid, ...top, head: 'relief' },
    ],
    more() {
      const long = Math.hypot(mid, mid * fall),
        turn = Math.atan2(fall, 1)
      for (const s of both) {
        const [x, y] = [mid + (s * mid) / 2, (apex + foot) / 2]
        k.box(x, y + 0.03, -0.14, long + 0.06, 0.1, 0.4, '#d9cda9', 0, 0, -s * turn)
        k.box(x, y + 0.1, -0.14, long + 0.02, 0.05, 0.34, '#cfc39f', 0, 0, -s * turn)
        // Moulding under the coping.
        k.box(x + s * 0.05, y - 0.09, 0.02, long - 0.1, 0.05, 0.05, '#e2d5ab', 0, 0, -s * turn)
        kneeler(h, mid + s * mid, s, foot - 0.06)
      }
    },
  })
}

/** White pediment on two piers in front of the wall between the gables. */
function porch(h: House, mid: number) {
  const { k } = h
  const { half, out } = gabled.porch,
    { back } = gabled
  const g = h.ground([mid, -out - 0.2]),
    beam = 2.32,
    head = 2.68
  for (const s of both) {
    const [u0, u1] = [mid + s * half, mid + s * (half - 0.3)]
    const [l, r] = [Math.min(u0, u1), Math.max(u0, u1)]
    // Piers and the walls behind them, which close the porch at the sides.
    const paint = { top: head - 0.02, paint: () => pale }
    h.side([l, -out], [r, -out], paint)
    h.side([r, -out], [r, back], paint)
    h.side([l, back], [l, -out], paint)
    k.box((l + r) / 2, g + 0.1, out / 2, 0.34, 0.24, out + 0.04, '#e4dcc6')
  }
  k.box(mid, (beam + head) / 2, out - 0.13, 2 * half + 0.02, head - beam, 0.26, white)
  k.box(mid, head - 0.03, out / 2, 2 * half + 0.24, 0.1, out + 0.34, white)
  k.box(mid, beam + 0.02, (out - back) / 2, 2 * half - 0.5, 0.05, out + back, '#e9e6dc')
  // Gable of the roof, its white boards and the lead behind them.
  const foot = head + 0.02,
    up = 0.62,
    front = out + 0.1,
    side = half + 0.14
  k.tri([mid - side, foot, out], [mid + side, foot, out], [mid, foot + up, out], '#e6dcc0')
  const long = Math.hypot(side, up),
    turn = Math.atan2(up, side)
  for (const s of both) {
    const [x, y] = [mid + (s * side) / 2, foot + up / 2]
    k.box(x, y - 0.035, front - 0.03, long + 0.04, 0.13, 0.12, white, 0, 0, -s * turn)
    slope(
      k,
      [
        [mid + s * (side + 0.03), foot + 0.015, front + 0.05],
        [mid, foot + up + 0.03, front + 0.05],
        [mid, foot + up + 0.03, -back],
        [mid + s * (side + 0.03), foot + 0.015, -back],
      ],
      coat('zinc:#8a9194')
    )
    k.rod(mid + s * side, foot - 0.01, front, mid + s * side, foot - 0.01, 0, 0.04, '#4c5054', 6)
  }
  k.rod(mid, foot + up + 0.04, front + 0.04, mid, foot + up + 0.04, -back, 0.035, '#7b8286', 6)
  h.lay(box([mid - half + 0.3, mid + half - 0.3], [-out - 0.1, back]), 'flags:#c3bba9')
}

function paint(h: House): Body[] {
  const { k, w, d } = h
  const mid = w / 2,
    { w: g, back } = gabled
  gable(h, 0)
  gable(h, w - g)
  // Wall between the gables with two narrow sashes on each floor.
  const long = w - 2 * g
  const step = h.ground([mid, 0.2])
  h.side([g, back], [w - g, back], {
    top: edge + 0.3,
    paint: lined,
    courses,
    windows: [first, top].flatMap(({ low, top }) =>
      both.map((s): Window => ({ kind: 'slim', at: long / 2 + s * 0.36, low, top, w: 0.46 }))
    ),
    more(l) {
      const x = l / 2
      for (const { top: y } of [first, top]) label(k, x, y + 0.17, 1.3)
      k.at(x, 0, 0.01, 0, () => {
        entrance(k, 0, step + 0.02, 1.16, 2.02)
        for (const s of both) roundLamp(k, s * 0.86, step + 1.78)
        k.box(0.86, step + 1.3, 0.02, 0.18, 0.26, 0.02, '#d9b534')
      })
      pipe(k, l - 0.16, soffit + 0.16, 3.3, 0.42)
    },
  })
  // The gables stand forward, and their sides close the roof over the narrow middle.
  h.side([g, 0], [g, 0.8], { top: 8.28, courses: courses.slice(0, 1) })
  h.side([w - g, 0.8], [w - g, 0], { top: 8.28, courses: courses.slice(0, 1) })
  h.side([w, 0], [w, d], {
    top: edge,
    paint: lined,
    courses,
    more: () => {
      dish(k, 0.62, 7.05)
      pipe(k, 0.2, edge - 0.06, h.ground([w + 0.2, 0.2]), over + 0.02)
    },
  })
  h.side([0, d], [0, 0], {
    top: edge,
    paint: lined,
    courses,
    more: (l) => pipe(k, l - 0.2, edge - 0.06, h.ground([-0.2, 0.2]), over + 0.02),
  })
  rear(h)
  porch(h, mid)

  const side = 0.12
  const gableRoof = (from: number): Body => ({
    // Just in front of the eaves of the main roof, which end against it.
    ring: box([from, from + g], [0.015, 6.2], [0, side, 0, side]),
    pitch: [0, steep, 0, steep],
    edge: edge + (over - side) * steep,
    over: 0,
  })
  const bodies: Body[] = [
    {
      ring: box([0, w], [back, d], [0.42, over, over, over]),
      pitch: [pitch, steep, pitch, steep],
      edge,
      over: [0.42, over, over, over],
    },
    gableRoof(0),
    gableRoof(w - g),
    {
      ring: box(
        [mid - gabled.rear.half, mid + gabled.rear.half],
        [d - 4.6, d + gabled.rear.out],
        [0, over, over, over]
      ),
      pitch: [0, pitch, pitch, pitch],
      edge,
      over,
    },
  ]
  hipped(k, bodies)
  const height = roofOver(bodies)
  for (const u of [g / 2, w - g / 2]) {
    const y = height([u, 1.3])
    stack(k, u, 1.3, y - 0.75, y + 1.3, 2, 0.94, 0.7)
    flashing(k, u, 1.3, y - 0.3, 0.94, 0.7, true)
  }
  return bodies
}

/** Garden side: doors and sashes after the other rendered blocks. */
function rear(h: House) {
  const { k, w, d } = h
  const { half, out } = gabled.rear
  const [u0, u1] = [w / 2 - half, w / 2 + half],
    fore = d + out
  const wing = (from: number, to: number, at: (t: number) => number) =>
    h.side([from, d], [to, d], {
      top: edge,
      paint: lined,
      courses,
      windows: [
        { kind: 'pair', at: at(1.6), low: 0.12, top: 2.16 },
        { kind: 'slim', at: at(3.3), low: 0.95, top: 2.16 },
        { kind: 'pair', at: at(1.6), ...first, railed: true, head: 'label' },
        { kind: 'slim', at: at(3.3), low: 3.56, top: first.top, head: 'label' },
        { kind: 'sash', at: at(1.6), ...top },
        { kind: 'slim', at: at(3.3), ...top },
      ],
      more: () => pipe(k, at(0.3), edge - 0.06, h.ground([from - at(0.3), d + 0.2]), over + 0.02),
    })
  wing(w, u1, (t) => t)
  wing(u0, 0, (t) => u0 - t)
  h.side([u1, d], [u1, fore], { top: edge, paint: lined, courses })
  h.side([u0, fore], [u0, d], { top: edge, paint: lined, courses })
  h.side([u1, fore], [u0, fore], {
    top: edge,
    paint: lined,
    courses,
    windows: [
      { kind: 'triple', at: half, low: 0.55, top: 2.16 },
      { kind: 'triple', at: half, low: first.low, top: first.top, head: 'label' },
      { kind: 'triple', at: half, ...top },
    ],
  })
}

export const gabledVilla = (id: string, name: string, view: BuildingDetail['view']) =>
  villa(id, name, view, { eaves: edge, rise: 2.78 }, cream, paint)
