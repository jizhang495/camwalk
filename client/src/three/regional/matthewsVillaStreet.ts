import type { Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import { coat, panel, slope } from './defrevilleParts'
import { both } from './matthewsCornerParts'
import { box, deepBay, hipped, roofOver, type Body } from './matthewsRoofs'
import { buff, cream, villa, type House } from './matthewsVillaHouse'
import { blocks, splay, street, type Canted } from './matthewsVillaPlan'
import {
  bracket,
  entrance,
  entryPanel,
  flashing,
  fit,
  pipe,
  roundLamp,
  stack,
  type Window,
} from './matthewsVillaParts'

// 177 to 201 and 49 to 61 St Matthew's Gardens, the brick blocks in the middle of the
// two short streets. One design in two heights, four storeys and two: a splayed brick
// bay at each end and a cream one between them, which starts over the open porch.
//
// 177 to 201: Geograph 8287697 (3 April 2026), along the street from the west. 49 to 61:
// Geograph 7354497 (2 December 2022), from the west as well. Both look along the front, so
// the flat walls between the bays, the inside of the porch and the backs are estimates
// after the blocks on the lawn. Roofs follow the Environment Agency survey of 11 December
// 2019: ridge at 13.5 m and 8.3 m over the pavement.

type Row = { low: number; top: number; foot: number }
const tall: Row[] = [
  { low: 3.28, top: 4.78, foot: 2.72 },
  { low: 5.9, top: 7.4, foot: 5.35 },
  { low: 8.87, top: 9.95, foot: 8.4 },
]
const short: Row[] = [{ low: 3.56, top: 4.7, foot: 2.75 }]
const ground = { low: 0.12, top: 2.18 },
  over = 0.65,
  sillTint = '#ebe8df'

/** White sill which runs round a bay under the windows of one floor. */
function sills(h: House, line: Vec2[], y: number, tint = sillTint) {
  for (let i = 1; i < line.length; i++)
    h.wall(line[i - 1], line[i], (w) => {
      // The course stops where the side of the bay meets the front.
      const [a, b] = [i === 1 ? 0.28 : -0.035, i === 3 ? w - 0.28 : w + 0.035]
      h.k.box((a + b) / 2, y - 0.055, 0.035, b - a, 0.115, 0.13, tint)
    })
}

function paint(h: House): Body[] {
  const { k, w, d } = h
  const mid = w / 2,
    high = h.villa.id === 'w884149375'
  const rows = high ? tall : short
  const edge = high ? 10.55 : 5.35,
    soffit = edge - 0.25,
    pitch = 0.53
  const last = rows.length - 1
  const left = street.bay,
    right = { ...street.bay, at: w - street.bay.at }
  const cap = (i: number) => (i === last ? 'soldiers' : 'arch') as Window['head']

  // Front wall with the porch under the cream bay.
  const g = h.ground([mid, -0.3])
  const under = Math.max(2.42, g + 2.2),
    { half, deep } = street.porch
  h.side([0, 0], [w, 0], {
    top: edge,
    windows: [5.35, w - 5.35].flatMap((at): Window[] => [
      { kind: 'sash', at, low: 0.42, top: 2.18, head: 'arch' },
      ...rows.map((r, i): Window => ({ kind: 'sash', at, low: r.low, top: r.top, head: cap(i) })),
    ]),
    holes: [{ at: mid, w: 2 * half, low: Math.min(0, g - 0.2), top: under, deep }],
    more(l) {
      const x = l / 2
      k.at(x, 0, -deep, 0, () => {
        panel(k, -half, half, g - 0.2, under, 0, buff)
        entrance(k, 0.42, g + 0.02, 1, 2.02)
        // Narrow white window beside the door.
        k.at(-0.62, 0, 0.1, 0, () =>
          fit(k, { kind: 'slim', at: 0, w: 0.5, low: g + 0.75, top: g + 2.02 }, 0, buff)
        )
      })
      k.at(x + half, 0, -deep / 2, -Math.PI / 2, () => {
        roundLamp(k, 0.1, g + 1.8)
        entryPanel(k, -0.2, g + 1.4)
      })
      for (const s of both) {
        // Large curved brackets carry the eaves beside the bays of the tall block.
        if (high)
          for (const at of [0.14, 4.32]) bracket(k, x + s * (x - at), soffit, 1.12, 0.92, 0.09, '#e4dfcf')
        pipe(k, x + s * (x - 4.62), edge - 0.06, h.ground([mid + s * (mid - 4.62), -0.1]), over + 0.02)
      }
    },
  })

  for (const bay of [left, right]) {
    const line = h.bay(
      bay,
      edge,
      [
        { ...ground, front: 0.86, side: 0.8, head: 'arch' },
        ...rows.map(({ low, top }, i) => ({ low, top, front: 0.82, side: 0.8, head: cap(i) })),
      ],
      { bare: true }
    )
    for (const { low } of rows) sills(h, line, low)
  }
  const middle: Canted = { ...street.middle, at: mid }
  const walls = h.bay(
    middle,
    edge,
    rows.map((r) => ({ low: r.low, top: r.top, front: 0.76, side: 0.74 })),
    { base: under - 0.02, paint: () => cream, bare: true }
  )
  for (const { low } of rows) sills(h, walls, low, '#cfc9b6')
  for (let i = 1; i < walls.length; i++)
    h.wall(walls[i - 1], walls[i], (l) => {
      k.box(l / 2, under + 0.06, 0.02, l + 0.05, 0.16, 0.07, sillTint)
      for (const r of rows.slice(1)) k.box(l / 2, r.foot + 0.05, 0.004, l, 0.02, 0.02, '#b9b096')
    })
  const floor = walls.map(([u, v]): [number, number, number] => [u, under - 0.02, -v])
  for (let i = 2; i < 4; i++) k.tri(floor[0], floor[i], floor[i - 1], '#d5cdb4')

  // Ends without openings, and the court side after the blocks on the lawn.
  h.side([w, 0], [w, d], { top: edge })
  h.side([0, d], [0, 0], { top: edge })
  back(h, rows, edge, high)

  const bodies: Body[] = [{ ring: box([0, w], [0, d], over), pitch, edge, over }]
  if (high) {
    // Broad eaves cover both brick bays, square to the street.
    const front = street.bay.out + 0.32
    for (const [from, to, sides] of [
      [0, 4.05, [front, 0.45, 0, over]],
      [w - 4.05, w, [front, over, 0, 0.45]],
    ] as [number, number, [number, number, number, number]][])
      bodies.push({ ring: box([from, to], [0, 5], sides), pitch: [pitch, pitch, 0, pitch], edge, over: sides })
  } else
    for (const bay of [left, right])
      bodies.push({
        ring: deepBay(splay(bay, 0.6), 4.7),
        pitch: [pitch, pitch, pitch, pitch, 0, pitch],
        edge,
        over: [0.6, 0.6, 0.6, 0.6, 0, 0.6],
      })
  bodies.push({
    ring: deepBay(splay(middle, 0.5), 4.6),
    pitch: [pitch, pitch, pitch, pitch, 0, pitch],
    edge,
    over: [0.5, 0.5, 0.5, 0.5, 0, 0.5],
  })
  const { half: rear, out } = street.rear
  bodies.push({
    ring: box([mid - rear, mid + rear], [d - 5, d + out[h.villa.id]], [0, over, over, over]),
    pitch: [0, pitch, pitch, pitch],
    edge,
    over,
  })
  hipped(k, bodies)
  const ridge = d / 2,
    peak = roofOver(bodies)([mid, ridge])
  for (const s of both) {
    const u = mid + s * (high ? 3.2 : 2.7)
    stack(k, u, ridge, peak - 0.6, peak + 1.08, 2, 1, 0.74)
    flashing(k, u, ridge, peak - 0.12, 1, 0.74, true)
  }

  // Yard behind the railings, brick piers and the way in.
  const v = -street.rail[h.villa.id]
  h.lay(
    [
      [0, v],
      [w, v],
      [w, 0],
      [0, 0],
    ],
    'flags:#c3bba9'
  )
  h.lay(box([mid - half, mid + half], [-0.02, deep]), 'flags:#c3bba9')
  for (const { from, to } of blocks(h.villa).filter((m) => m.high < 1.45)) h.pier(from, to, 1.32)
  return bodies
}

/** Court side: glazed doors behind railings at both ends and a projection in the middle. */
function back(h: House, rows: Row[], edge: number, high: boolean) {
  const { k, w, d } = h
  const { half, out: far } = street.rear
  const [u0, u1] = [w / 2 - half, w / 2 + half],
    fore = d + far[h.villa.id]
  const last = rows.length - 1
  const wing = (from: number, to: number, at: (t: number) => number) =>
    h.side([from, d], [to, d], {
      top: edge,
      windows: [
        { kind: 'pair', at: at(1.75), low: 0.12, top: 2.18, head: 'arch' },
        { kind: 'slim', at: at(3.9), low: 0.95, top: 2.18, head: 'arch' },
        ...rows.flatMap((r, i): Window[] => {
          const roof = i === last,
            head = (roof ? 'soldiers' : 'arch') as Window['head']
          return [
            roof && high
              ? { kind: 'sash', at: at(1.75), low: r.low, top: r.top, head }
              : { kind: 'pair', at: at(1.75), ...r, railed: true, head },
            { kind: 'slim', at: at(3.9), low: Math.max(r.low, r.top - 1.22), top: r.top, head },
          ]
        }),
      ],
      more: () => pipe(k, at(0.3), edge - 0.06, h.ground([from - at(0.3), d + 0.2]), over + 0.02),
    })
  wing(w, u1, (t) => t)
  wing(u0, 0, (t) => u0 - t)
  h.side([u1, d], [u1, fore], { top: edge })
  h.side([u0, fore], [u0, d], { top: edge })
  h.side([u1, fore], [u0, fore], {
    top: edge,
    windows: [
      ...(high ? [{ kind: 'triple', at: half, low: 0.55, top: 2.18, head: 'arch' } as Window] : []),
      ...rows.map(
        (r, i): Window => ({
          kind: 'triple',
          at: half,
          low: r.low,
          top: r.top,
          head: i === last ? 'soldiers' : 'arch',
        })
      ),
    ],
  })
  if (high || !h.villa.step) return
  // Flat-roofed store behind the low block.
  const [a, b, out] = h.villa.step,
    top = 3.3
  const [l, r, end] = [w - b, w - a, d + out]
  const stone = { top }
  h.side([r, d], [r, end], stone)
  h.side([l, end], [l, d], stone)
  h.side([r, end], [l, end], {
    ...stone,
    holes: [{ at: (r - l) / 2, w: 1.7, low: 0, top: 2.12, deep: 0.12 }],
    more: (m) => entrance(k, m / 2, 0.02, 1.54, 2, '#e4e2da'),
  })
  for (const [p, q] of [
    [
      [r, d + 1],
      [r, end],
    ],
    [
      [r, end],
      [l, end],
    ],
    [
      [l, end],
      [l, d + 1],
    ],
  ] as [Vec2, Vec2][])
    h.wall(p, q, (m) => k.box(m / 2, top + 0.02, 0.02, m + 0.1, 0.1, 0.16, '#d9d4c5'))
  slope(
    k,
    box([l, r], [d, end]).map(([u, v]): [number, number, number] => [u, top + 0.02, -v]),
    coat('zinc:#6f7375')
  )
}

export const streetVilla = (id: string, name: string, view: BuildingDetail['view'], floors: 2 | 4) =>
  villa(id, name, view, floors === 4 ? { eaves: 10.55, rise: 2.86 } : { eaves: 5.35, rise: 2.86 }, buff, paint)
