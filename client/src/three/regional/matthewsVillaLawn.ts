import type { Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import { coat, panel, sheet, slope } from './defrevilleParts'
import { both, white } from './matthewsCornerParts'
import { box, deepBay, hipped, roofOver, type Body } from './matthewsRoofs'
import { cream, pale, villa, type House } from './matthewsVillaHouse'
import { blocks, lawn, shed, splay, type Canted } from './matthewsVillaPlan'
import {
  blocksUnder,
  bracket,
  dish,
  entrance,
  entryPanel,
  flashing,
  louvredShed,
  pipe,
  roundLamp,
  stack,
  type Window,
} from './matthewsVillaParts'
import { hedge, shrub } from './placeParts'

// 28 to 52 and 112 to 136 St Matthew's Gardens, the two rendered blocks in the middle
// of the long sides of the lawn. Both have one design: four storeys, a half-octagon
// oriel over the entrance between two splayed bays, a hipped slate roof with two cream
// stacks, and a low entrance block with white doors on the court side.
//
// Lawn front: Geograph 7354502 (2 December 2022) and the squared view in an estate
// agent's listing of 48 St Matthew's Gardens (seen in 2025), with the entrance in another
// one, Rightmove 164307884. Court: Geograph 3154632
// (8 June 2012), 8286855 and 8287746 (3 April 2026). Heights are read from those views
// and agree with the Environment Agency survey of 11 December 2019: edge of the slates
// at 10.6 m and ridge at 13.4 m over the pavement.

const soffit = 10.3,
  edge = 10.55,
  over = 0.65,
  string = 8.88,
  base = 2.2
/** The doors to the lawn look almost black on both photographs. */
const dark = '#23262b'
const lined = (y: number) => (y < base ? pale : cream)
/** Heights of the openings from the first floor up. */
const first = { low: 3.5, top: 4.76, foot: 2.72 },
  second = { low: 6.12, top: 7.36, foot: 5.35 },
  top = { low: 8.96, top: 9.86 }

/** Outer part of the lawn front with its bay and the triple window under the eaves. */
function wing(h: House, from: number, to: number) {
  const { k } = h
  const inner = from ? from : to
  // The pipes of the northern block are painted like its walls.
  const pipes = h.villa.id === 'w884149355' ? { tint: '#d9cba3' } : {}
  const bay: Canted = { ...lawn.bay, at: from ? h.w - lawn.bay.at : lawn.bay.at }
  h.side([from, 0], [to, 0], {
    top: edge,
    paint: lined,
    lines: base,
    windows: [{ kind: 'triple', at: bay.at - from, ...top }],
    courses: [[string]],
    more(w) {
      for (const s of both)
        for (const at of [0.1, 0.33]) bracket(k, w / 2 + s * (w / 2 - at), soffit, over - 0.06, 0.62)
      blocksUnder(k, 0.62, w - 0.62, soffit, 0.42, 0.95, [0, w])
    },
  })
  const line = h.bay(
    bay,
    7.9,
    [
      { low: 0.42, top: 2.12, side: 0.46 },
      { low: first.low, top: first.top, side: 0.46 },
      { low: second.low, top: second.top, side: 0.46 },
    ],
    {
      paint: lined,
      lines: base,
      courses: [
        [first.low - 0.06, 0.1, 0.05],
        [second.low - 0.06, 0.1, 0.05],
        [7.66, 0.1, 0.06],
      ],
    }
  )
  hipped(k, [{ ring: splay(bay, 0.15), pitch: [0.78, 0.78, 0.78, 0], edge: 7.99, over: 0.16 }], {
    deep: 0.15,
    gutters: false,
    ridge: 0.05,
  })
  // Lead dressed up the wall over the bay.
  k.box((line[0][0] + line[3][0]) / 2, 8.74, 0.012, 1.2, 0.07, 0.03, '#8b9498')
  // The short wall back to the middle, with a pipe in the corner.
  const back: Vec2 = [inner, lawn.back]
  h.side(...((from ? [back, [inner, 0]] : [[inner, 0], back]) as [Vec2, Vec2]), {
    top: edge,
    paint: lined,
    lines: base,
    courses: [[string]],
  })
  h.wall([lawn.end, lawn.back], [h.w - lawn.end, lawn.back], (w) =>
    pipe(k, from ? w - 0.2 : 0.2, edge - 0.06, h.ground([inner, -0.1]), over + 0.02, pipes)
  )
}
/** Middle of the lawn front: glazed doors on both sides of the oriel and the entrance below it. */
function middle(h: House) {
  const { k, w } = h,
    mid = w / 2
  const [p, q]: [Vec2, Vec2] = [
    [lawn.end, lawn.back],
    [w - lawn.end, lawn.back],
  ]
  const long = q[0] - p[0],
    { half, deep: recess } = lawn.porch
  const g = h.ground([mid, lawn.back - 0.3])
  const under = Math.max(2.3, g + 2.12)
  const pairs = (o: Omit<Window, 'at' | 'kind'>) =>
    [1.15, long - 1.15].map((at): Window => ({ kind: 'pair', at, ...o }))
  h.side(p, q, {
    top: edge,
    paint: lined,
    lines: base,
    windows: [
      ...pairs({ low: 0.4, top: 2.14 }),
      ...pairs({ ...first, railed: true, head: 'label' }),
      ...pairs({ ...second, railed: true, head: 'label' }),
      ...[1.15, long - 1.15].map((at): Window => ({ kind: 'sash', at, ...top })),
    ],
    holes: [{ at: long / 2, w: 2 * half, low: Math.min(0, g - 0.2), top: under, deep: recess }],
    courses: [[string]],
    more(l) {
      const x = l / 2
      k.at(x, 0, -recess, 0, () => {
        panel(k, -half, half, g - 0.2, under, 0, pale)
        entrance(k, 0, g + 0.02, 1.56, 2, dark)
      })
      for (const s of both) {
        k.at(x + s * half, 0, -recess / 2, (-s * Math.PI) / 2, () => roundLamp(k, 0, g + 1.75))
        blocksUnder(k, x + s * 2.6 - 0.8, x + s * 2.6 + 0.8, soffit, 0.42, 1.6, [
          s < 0 ? 0 : x + 1.4,
          s < 0 ? x - 1.4 : l,
        ])
      }
      entryPanel(k, x + half + 0.12, g + 1.35)
    },
  })
  // Oriel from over the doors up to the eaves.
  const oriel: Canted = { ...lawn.middle, at: mid, from: lawn.back }
  const line = h.bay(
    oriel,
    edge,
    [
      { low: first.low, top: first.top + 0.04, front: 0.82, side: 0.42 },
      { low: second.low, top: second.top, front: 0.82, side: 0.42 },
      { low: top.low + 0.02, top: top.top, front: 0.82, side: 0.42 },
    ],
    {
      base: under - 0.04,
      courses: [
        [under + 0.05, 0.18, 0.05],
        [first.low - 0.06, 0.1, 0.05],
        [second.low - 0.06, 0.1, 0.05],
        [string, 0.12, 0.07],
        [soffit - 0.08, 0.16, 0.05],
      ],
    }
  )
  const floor = line.map(([u, v]): [number, number, number] => [u, under - 0.04, -v])
  for (let i = 2; i < 4; i++) k.tri(floor[0], floor[i], floor[i - 1], '#cfc5a6')
  return oriel
}

/** Court side of one end: glazed doors behind railings and a narrow sash on each floor. */
function rearWing(h: House, from: number, to: number) {
  const { k, d } = h
  const long = from - to,
    left = to > 0
  const at = (t: number) => (left ? t : long - t)
  const row = (o: Omit<Window, 'at' | 'kind'>, railed: boolean): Window[] => [
    { kind: 'pair', at: at(1.73), w: 1.16, ...o, railed, head: railed ? 'label' : undefined },
    {
      kind: 'slim',
      at: at(3.87),
      ...o,
      low: Math.max(o.low, o.top - 1.22),
      head: railed ? 'label' : undefined,
    },
  ]
  h.side([from, d], [to, d], {
    top: edge,
    paint: lined,
    lines: base,
    windows: [
      ...row({ low: 0.12, top: 2.12 }, false),
      ...row({ ...first, top: 4.7 }, true),
      ...row({ ...second, top: 7.32 }, true),
      { kind: 'sash', at: at(1.73), w: 0.76, ...top },
      { kind: 'slim', at: at(3.87), w: 0.54, ...top },
    ],
    courses: [[string]],
    more(w) {
      blocksUnder(k, 0, w, soffit, 0.42, 1.25)
      const x = left ? 0.3 : w - 0.3
      pipe(k, x, edge - 0.06, h.ground([from - x, d + 0.2]), over + 0.02)
      // Vents of the boilers beside the windows.
      for (const y of [4.35, 6.95]) k.cyl(at(2.95), y, 0.03, 0.06, 0.06, 0.08, '#3a3c3e', 8)
    },
  })
}
/** Court side: the middle stands forward, with the entrance block in front of it. */
function court(h: House) {
  const { k, w, d } = h
  const [a, b, out] = h.villa.step!
  const [right, left] = [w - a, w - b],
    fore = d + 1.3,
    high = 3.28
  rearWing(h, w, right)
  rearWing(h, left, 0)
  const plain = { top: edge, base: high - 0.1, courses: [[string]] as [number][] }
  h.side([right, d], [right, fore], plain)
  h.side([left, fore], [left, d], plain)
  h.side([right, fore], [left, fore], {
    ...plain,
    windows: [
      { kind: 'triple', at: (b - a) / 2, low: 3.56, top: 4.72, head: 'label' },
      { kind: 'triple', at: (b - a) / 2, low: 6.06, top: 7.3, head: 'relief' },
      { kind: 'triple', at: (b - a) / 2, low: 8.96, top: 9.86 },
    ],
    more(l) {
      blocksUnder(k, 0, l, soffit, 0.42, 1.2)
      if (h.villa.id === 'w884149338') dish(k, 0.86, 9.98)
    },
  })
  // Entrance block, coursed like stone.
  const [u0, u1, end] = [left - 0.15, right + 0.15, d + out],
    x = (b - a) / 2 + 0.15
  const g = h.ground([(u0 + u1) / 2, end + 0.3])
  const stone = { top: high - 0.02, paint: () => pale, lines: high - 0.3 }
  h.side([u1, d], [u1, end], stone)
  h.side([u0, end], [u0, d], stone)
  const door = { at: x, w: 1.8, low: g + 0.03, top: g + 2.12, deep: 0.14 }
  h.side([u1, end], [u0, end], {
    ...stone,
    holes: [door],
    more(l) {
      for (const s of both) {
        const m = x + s * 0.45
        k.box(m, g + 1.075, -0.11, 0.89, 2.09, 0.06, '#e9e8e2')
        k.box(m, g + 0.2, -0.076, 0.82, 0.3, 0.012, '#8d9090')
        k.box(x + s * 0.12, g + 1.1, -0.045, 0.035, 0.45, 0.035, '#b9bab6')
        for (const t of both)
          sheet(k, m + t * 0.2 - 0.004, m + t * 0.2 + 0.004, g + 0.37, g + 2.08, -0.079, '#c9c8c1')
        k.box(x + s * 0.93, g + 1.08, -0.02, 0.07, 2.12, 0.1, white)
      }
      k.box(x, g + 2.14, -0.02, 1.93, 0.08, 0.1, white)
      // Round light, entry panel and the board which both courts show at the other end.
      k.ball(x + 1.95, g + 1.95, 0.03, 0.17, 0.17, 0.07, '#d9d8d0')
      entryPanel(k, x + 1.22, g + 1.5)
      k.box(0.36, high - 0.42, 0.02, 0.56, 0.3, 0.02, '#e9e9e4')
      ;['NO BALL', 'GAMES'].forEach((text, i) =>
        k.sign(0.36, high - 0.355 - i * 0.13, 0.034, 0.5, 0.13, text, '#e9e9e4', '#23262a', 0, {
          border: false,
        })
      )
      // Low gable over the doors.
      const [half, up] = [1.3, 0.42]
      const y = high + 0.02
      k.tri([x - half, y, 0.02], [x + half, y, 0.02], [x, y + up, 0.02], '#e9dfc2')
      k.tri([x + half, y, -0.3], [x - half, y, -0.3], [x, y + up, -0.3], '#e9dfc2')
      const turn = Math.atan2(up, half),
        long = Math.hypot(up, half)
      for (const s of both)
        k.box(x + (s * half) / 2, y + up / 2 + 0.02, -0.08, long + 0.1, 0.11, 0.42, '#eee6cd', 0, 0, -s * turn)
    },
  })
  // Moulding round the top and the flat roof behind it.
  for (const [p, q, more] of [
    [[u1, d], [u1, end], 0],
    [[u1, end], [u0, end], 0.24],
    [[u0, end], [u0, d], 0],
  ] as [Vec2, Vec2, number][])
    h.wall(p, q, (l) => {
      k.box(l / 2, high - 0.04, 0.05, l + more, 0.09, 0.14, '#eee6cd')
      k.box(l / 2, high + 0.03, 0.07, l + more, 0.06, 0.2, '#f2ebd6')
      k.box(l / 2, high - 0.16, 0.02, l + more / 4, 0.07, 0.06, '#eee6cd')
    })
  slope(
    k,
    box([u0, u1], [d, end]).map(([u, v]): [number, number, number] => [u, high + 0.05, -v]),
    coat('zinc:#7d8183')
  )
}

/** The roof in five parts: long hip, the two outer parts of the front, the oriel and the middle of the court side. */
function roof(h: House, oriel: Canted): Body[] {
  const { w, d } = h
  const [a, b] = h.villa.step!
  const pitch = d > 9.5 ? 0.53 : 0.56
  const hip = [pitch, pitch, 0, pitch]
  return [
    { ring: box([0, w], [lawn.back, d], over), pitch, edge, over },
    { ring: box([0, lawn.end], [0, 5], [over, over, 0, over]), pitch: hip, edge, over },
    { ring: box([w - lawn.end, w], [0, 5], [over, over, 0, over]), pitch: hip, edge, over },
    {
      ring: deepBay(splay(oriel, 0.24), 4.2),
      pitch: [pitch, pitch, pitch, pitch, 0, pitch],
      edge,
      over: [0.24, 0.24, 0.24, 0.24, 0, 0.24],
    },
    {
      ring: box([w - b, w - a], [d - 5, d + 1.3], [0, over, over, over]),
      pitch: [0, pitch, pitch, pitch],
      edge,
      over,
    },
  ]
}

function paint(h: House): Body[] {
  const { k, w, d } = h,
    mid = w / 2
  wing(h, 0, lawn.end)
  wing(h, w - lawn.end, w)
  const oriel = middle(h)
  for (const [p, q] of [
    [
      [w, 0],
      [w, d],
    ],
    [
      [0, d],
      [0, 0],
    ],
  ] as [Vec2, Vec2][])
    h.side(p, q, {
      top: edge,
      paint: lined,
      lines: base,
      courses: [[string]],
      more: (l) => blocksUnder(k, 0, l, soffit, 0.42, 1.25),
    })
  court(h)
  const bodies = roof(h, oriel)
  hipped(k, bodies)
  const height = roofOver(bodies)
  const ridge = (lawn.back + d) / 2,
    peak = height([mid, ridge])
  // Three pots on the block at the southern court, two on the other.
  const pots = h.villa.id === 'w884149338' ? 3 : 2
  for (const s of both) {
    const u = mid + s * 2.85
    stack(k, u, ridge, peak - 0.6, peak + 1.12, pots, 1, 0.74)
    flashing(k, u, ridge, peak - 0.12, 1, 0.74, true)
  }
  for (let i = 0; i < 3; i++) {
    const v = ridge - 0.95
    k.box(mid + 0.55 + i * 0.5, height([mid, v]) + 0.05, -v, 0.26, 0.12, 0.24, '#33373b', 0.45)
  }

  // Entrance walls, the way in and planting behind the railings.
  const front = blocks(h.villa).filter((m) => m.high < 1.45)
  for (const { from, to } of front) h.pier(from, to, 1.32)
  const line = -lawn.rail,
    { gate } = lawn
  h.lay(box([mid - gate, mid + gate], [line - 0.6, lawn.back + 1]), 'pavers:#c4bba8')
  if (!h.street) return bodies
  for (const s of both) {
    const [near, far] = [mid + s * (gate + 0.1), mid + s * (w / 2 - 0.1)]
    const beds = box([Math.min(near, far), Math.max(near, far)], [line + 0.08, 0.3])
    h.lay(beds, 'soil:#6d5f49')
    // Clipped hedge behind the railings, and a taller shrub between the bay and the entrance.
    hedge(
      k,
      [
        [near + s * 0.15, 1.36],
        [far - s * 0.1, 1.36],
      ],
      1.12,
      0.5,
      '#66793c'
    )
    shrub(k, mid + s * 3.3, 0.55, 1.15, s > 0 ? '#5d7f45' : '#7a8443')
  }
  // Sheds in the court on both sides of its entrance.
  const [a, b, deep] = h.villa.step!
  const m = w - (a + b) / 2,
    v = d + deep + shed.gap + shed.deep / 2
  for (const s of both) {
    const u = m + s * (shed.near + shed.long / 2)
    const g = h.ground([u, v])
    k.at(u, g, -v, Math.PI, () => louvredShed(k, shed.long, shed.deep))
  }
  h.lay(box([m - 3.6, m + 3.6], [d + deep - 0.02, d + deep + 1.1]), 'flags:#b9b2a3')
  return bodies
}

export const lawnVilla = (id: string, name: string, view: BuildingDetail['view']) =>
  villa(id, name, view, { eaves: edge, rise: 2.85 }, cream, paint)
