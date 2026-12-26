import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side } from './catharineParts'
import { floor, laps, leaf, lid, pane, patch, shell, verge, wovenPanels } from './coleridgeVillasParts'
import { frameOf, modern as plan } from './coleridgeVillasPlan'
import { type Bands, type Site } from './gwydirParts'
import { coat, dim } from './homeFinish'
import { along } from './placeParts'
import { at, P } from './rossParts'

// 203 and 205 Coleridge Road, two houses of one design from 2016 and 2017: boxes of pale grey
// boards over a rendered ground floor, and a black metal wing at the north end.
//   https://www.geograph.org.uk/photo/5122721 (19 September 2016, being built, before the grey boards)
//   https://www.geograph.org.uk/photo/5383636 (9 May 2017, finished, from the south-west)
//   https://www.geograph.org.uk/photo/7341763 (15 November 2022, with the open garage and the fence)
// all by John Sutton, CC BY-SA 2.0. The survey of 2019 shows nothing here, so heights scale to the
// fence and the door heights in the pictures. The fence hides the ground floor. Its glazing, the
// backs and the roofs are estimates.
const render = coat('render:#d9d8d1'),
  pale = coat('render:#a9aba8'),
  black = coat('zinc:#34363a'),
  frame = '#3a3d40',
  edge = '#6c7072',
  deck = '#8b8c88'
const { deep, back } = plan,
  high = 2.72,
  top = 5.7
const lower: Bands = [[99, render]],
  boxes: Bands = [[99, pale]],
  metal: Bands = [[99, black]]
const slot = (mid: number, w: number, low: number, head: number, parts = 1) =>
  pane(mid, w, low, head, { parts, frame, sill: frame, deep: 0.07 })
const glazed = (mid: number, w: number, parts: number) => pane(mid, w, 0.1, 2.25, { parts, frame, sill: false })

type Faces = Parameters<typeof shell>[5]
/** Walls of level boards round a rectangle. */
function boarded(k: Kit, s: Site, u: Vec2, v: Vec2, bands: Bands, faces: Faces, tint = '#7f8280') {
  const lined: Faces = {}
  for (const name of ['front', 'right', 'back', 'left'] as const) {
    const one = faces[name]
    if (one)
      lined[name] = {
        ...one,
        paint: (w) => {
          laps(k, w, one, tint)
          one.paint?.(w)
        },
      }
  }
  shell(k, s, u, v, bands, lined)
}
/** Dark trim along the head of a boarded box, and its roof. */
function cap(k: Kit, u: Vec2, v: Vec2) {
  lid(k, u, v, top + 0.02, deck, edge)
}
function seams(k: Kit, w: number, low: number, head: (x: number) => number) {
  const n = Math.round(w / 0.43)
  for (let i = 0; i <= n; i++) {
    const x = Math.min(w - 0.015, Math.max(0.015, (i * w) / n)),
      y = head(x)
    k.box(x, (low + y) / 2, 0.016, 0.022, y - low, 0.034, '#2c2e31')
  }
}

export function northHouse(k: Kit, s: Site) {
  const { wide, black: b } = plan
  shell(k, s, [b[1], wide], [0, deep], lower, {
    front: { tops: high, items: [glazed(1.65, 2.3, 3), leaf(3.9, 0.95, 2.15, '#54585a', { frame })] },
    back: { tops: high, items: [glazed(2.4, 3.4, 4)] },
  })
  lid(k, [b[1], wide], [0, back + 0.1], high + 0.02, deck, '#e2e1da')
  // Black wing: its roof falls to the north, and the south wall runs up as a parapet.
  const w = b[1] - b[0],
    heads: Vec2[] = [
      [0, 4.35],
      [0.5, 4.9],
      [w, 5.25],
    ]
  const roof = (x: number) => (x < 0.5 ? 4.35 + x * 1.1 : 4.9 + ((x - 0.5) * 0.35) / (w - 0.5))
  shell(k, s, b, [0, deep], metal, {
    front: { tops: heads, items: [glazed(2.4, 1.5, 2)], paint: () => seams(k, w, 2.3, roof) },
    back: {
      tops: heads.map(([x, y]): Vec2 => [w - x, y]).reverse(),
      items: [glazed(2.2, 2.6, 3), slot(2.2, 1.6, 3.4, 4.6, 2)],
      paint: () => seams(k, w, 4.7, (x) => roof(w - x)),
    },
    left: {
      tops: 4.35,
      items: [slot(5.6, 0.7, 3, 4.05), slot(2.2, 1.1, 1.2, 2.1, 2)],
      paint: (long) =>
        seams(k, long, 0.05, (x) => (Math.abs(x - 5.6) < 0.4 || Math.abs(x - 2.2) < 0.6 ? 1.1 : 4.35)),
    },
  })
  const parapet: Vec2[] = [
    [0, 5.25],
    [0.95, 5.75],
    [deep, 5.75],
  ]
  side(
    k,
    s,
    P([b[1], 0]),
    P([b[1], deep]),
    {
      tops: parapet,
      base: high - 0.1,
      bands: metal,
      items: [
        {
          ...pane(2.05, 2.2, 3.32, 4.56, { parts: 3, frame: '#54575a', sill: '#3a3c3f' }),
        },
      ],
    },
    () => {
      const n = 8
      for (let i = 0; i <= n; i++) {
        const x = 0.02 + (i * (back - 0.04)) / n,
          y = x < 0.95 ? 5.25 + (x * 0.5) / 0.95 : 5.75
        const hit = x > 0.9 && x < 3.2
        if (hit) {
          k.box(x, (high + 3.26) / 2, 0.016, 0.022, 3.26 - high, 0.034, '#2c2e31')
          k.box(x, (4.6 + y) / 2, 0.016, 0.022, y - 4.6, 0.034, '#2c2e31')
        } else k.box(x, (high + y) / 2, 0.016, 0.022, y - high, 0.034, '#2c2e31')
      }
      verge(k, parapet, '#2b2d30', { z: 0, high: 0.05, deep: 0.16 })
    }
  )
  k.at(b[1] - 0.14, 0, -deep, Math.PI * 1.5, () =>
    patch(
      k,
      [
        [0, 5.1],
        [deep, 5.1],
        [deep, 5.25],
        [deep - 0.95, 5.75],
        [0, 5.75],
      ],
      black
    )
  )
  const over = 0.05
  plane(
    k,
    s,
    black,
    4.9,
    at([b[0] + 0.5, -over], 4.92),
    at([b[1], -over], 5.27),
    at([b[1], deep + over], 5.27),
    at([b[0] + 0.5, deep + over], 4.92)
  )
  plane(
    k,
    s,
    black,
    4.35,
    at([b[0] - 0.02, -over], 4.35),
    at([b[0] + 0.5, -over], 4.92),
    at([b[0] + 0.5, deep + over], 4.92),
    at([b[0] - 0.02, deep + over], 4.35)
  )
  const u: Vec2 = [b[1], wide - 0.06]
  boarded(k, s, u, [back, deep], boxes, {
    front: { tops: top, base: high - 0.15, items: [slot(0.5, 0.7, 2.8, 4.7), slot(3.15, 1.25, 3.4, 4.65, 2)] },
    right: { tops: top, base: high - 0.15, paint: () => downpipe(k, 0.35, high, top - 0.45, 0.08) },
    back: { tops: top, base: high, items: [slot(1.4, 1.5, 3.4, 4.7, 2), slot(3.6, 0.8, 3.4, 4.7)] },
  })
  k.box(u[1] + 0.09, top - 0.36, -back - 0.35, 0.16, 0.22, 0.2, '#4b4e50')
  cap(k, u, [back, deep])
}

export function southHouse(k: Kit, s: Site) {
  const { wideSouth: wide, gap } = plan
  shell(k, s, [0, wide], [0, deep], lower, {
    front: {
      tops: high,
      items: [glazed(3.2, 3.4, 4), leaf(6.6, 0.95, 2.15, '#54585a', { frame }), glazed(1, 0.8, 1)],
    },
    right: { tops: high },
    back: { tops: high, items: [glazed(2.8, 3.4, 4), pane(6.4, 1.6, 0.95, 2.2, { frame, sill: frame })] },
  })
  lid(k, [0, wide], [0, back + 0.1], high + 0.02, deck, '#e2e1da')
  lid(k, [0, gap.to], [back, gap.back + 0.1], high + 0.02, deck)
  boarded(k, s, [0, gap.to], [gap.back, deep], boxes, {
    front: { tops: top - 0.25, base: high - 0.1, items: [slot(0.9, 0.7, 2.85, 4.7)] },
    back: { tops: top - 0.25, base: high - 0.02 },
  })
  lid(k, [0, gap.to], [gap.back, deep], top - 0.23, deck, edge)
  const u: Vec2 = [gap.to, wide]
  boarded(k, s, u, [back, deep], boxes, {
    left: { tops: top, base: high - 0.1, items: [slot(deep - back - 1.1, 0.62, 2.85, 4.7)] },
    front: { tops: top, base: high - 0.15, items: [slot(0.7, 0.7, 2.8, 4.75), slot(5.7, 0.7, 2.8, 4.75)] },
    right: { tops: top, base: high, paint: () => downpipe(k, 0.4, 0.1, top - 0.45, 0.08) },
    back: { tops: top, base: high, items: [slot(1.6, 1.5, 3.4, 4.7, 2), slot(4.9, 1.5, 3.4, 4.7, 2)] },
  })
  k.box(wide + 0.09, top - 0.36, -back - 0.4, 0.16, 0.22, 0.2, '#4b4e50')
  cap(k, u, [back, deep])
}

/** Woven fence to the pavement with the shared gate, which stands open. */
export function northYard(k: Kit) {
  const map = frameOf({ id: plan.north, edge: plan.edge })
  if (!map || k.scope === 'building') return
  const { fence, gate, wide, black: b } = plan
  wovenPanels(
    k,
    [map(b[0], 0.6), map(fence.from, 0.6), map(fence.from, fence.line), map(gate[0], fence.line)],
    fence.high
  )
  wovenPanels(k, [map(gate[1], fence.line), map(wide, fence.line)], fence.high)
  along(k, [map(gate[1], fence.line + 0.06), map(gate[1], fence.line + 1.06)], 2, (w) => {
    const wood = '#8d8472'
    for (let i = 0; i < 8; i++)
      k.box(
        -w / 2 + ((i + 0.5) * w) / 8,
        0.95,
        0,
        w / 8 - 0.012,
        1.76,
        0.022,
        dim(wood, 0.92 + ((i * 3) % 4) * 0.05)
      )
    for (const y of [0.35, 1.6]) k.box(0, y, -0.035, w, 0.1, 0.045, dim(wood, 0.82))
  })
}
export function southYard(k: Kit) {
  const map = frameOf({ id: plan.south, edge: plan.edge })
  if (!map || k.scope === 'building') return
  const { fence, wideSouth: w } = plan
  wovenPanels(k, [map(0, fence.line), map(w, fence.line), map(w, 0)], fence.high)
}

/** Open garage of both houses at the north end of the plot, with a store behind a picket gate. */
export function carport(k: Kit, s: Site) {
  const { u, v, store, high: h } = plan.carport,
    [l, r] = u,
    [f, b] = v,
    m = (f + b) / 2,
    peak = 3.65,
    pitch = (peak - h) / ((b - f) / 2),
    out = 0.22,
    slates = coat('slate:#5e6468'),
    boards: Bands = [[99, coat('render:#bcb9ac')]],
    lap = '#8f8c80',
    dark = 'board:#4b443b'
  const gable: Vec2[] = [
    [0, h],
    [m - f, peak],
    [b - f, h],
  ]
  boarded(k, s, [l, r], [f, b], boards, { front: { tops: h }, back: { tops: h }, left: { tops: gable } }, lap)
  // Gable over the open end between two boarded piers.
  side(k, s, P([r, f]), P([r, b]), { tops: gable, base: h - 0.05, bands: boards }, (w) => {
    laps(k, w, { tops: gable, base: h }, lap)
    k.box((b - f) / 2, h - 0.08, 0.02, b - f, 0.2, 0.1, '#bdbaae')
    verge(
      k,
      [
        [-out, h - out * pitch],
        [m - f, peak],
        [b - f + out, h - out * pitch],
      ],
      '#bdbaae',
      { z: 0.16, high: 0.16, deep: 0.05 }
    )
  })
  for (const w of [f + 0.24, b - 0.24]) k.box(r - 0.1, h / 2, -w, 0.24, h, 0.45, '#b4b1a4')
  // Dark boards inside, and the ceiling under the slates.
  k.box((l + r) / 2, h / 2, -f - 0.07, r - l - 0.2, h, 0.05, dark)
  k.box((l + r) / 2, h / 2, -b + 0.07, r - l - 0.2, h, 0.05, dark)
  k.box(l + 0.07, h / 2, -m, 0.05, h, b - f - 0.1, dark)
  k.box((l + r) / 2, h - 0.03, -m, r - l - 0.1, 0.05, b - f - 0.1, '#3a352f')
  k.box((l + r) / 2, h / 2, -m, 0.14, h, 0.14, '#5a5145')
  const e = 0.16
  plane(
    k,
    s,
    slates,
    h,
    at([l - e, f - out], h - out * pitch),
    at([r + e, f - out], h - out * pitch),
    at([r + e, m], peak),
    at([l - e, m], peak)
  )
  plane(
    k,
    s,
    slates,
    h,
    at([r + e, b + out], h - out * pitch),
    at([l - e, b + out], h - out * pitch),
    at([l - e, m], peak),
    at([r + e, m], peak)
  )
  k.rod(l - e, peak + 0.03, -m, r + e, peak + 0.03, -m, 0.08, '#54595c', 6)
  const [sf, sb] = [f + 0.4, b - 1.2]
  boarded(
    k,
    s,
    [store, l],
    [sf, sb],
    boards,
    { front: { tops: 2.1 }, left: { tops: 2.1 }, back: { tops: 2.1 } },
    lap
  )
  lid(k, [store, l], [sf, sb], 2.13, '#6d7174', '#bdbaae')
  // Pale picket gate in the front of the store.
  for (let i = 0; i < 9; i++) k.box(l - 1.35 + i * 0.13, 0.95, -sf + 0.04, 0.085, 1.65, 0.025, '#dedbd0')
  for (const y of [0.35, 1.45]) k.box(l - 0.83, y, -sf + 0.022, 1.2, 0.09, 0.03, '#cfccc0')
  if (k.scope === 'building') return
  floor(
    k,
    [
      [l + 0.1, -b + 0.1],
      [plan.fence.from - 0.05, -b + 0.1],
      [plan.fence.from - 0.05, 3.35],
      [l + 0.1, 3.35],
    ],
    0.01,
    'asphalt:#77777a'
  )
  plan.bins.u.forEach((x, i) => {
    const tint = ['#2f4a7c', '#2c4470', '#3d6b48'][i],
      z = -plan.bins.v
    k.box(x, 0.56, z, 0.54, 0.98, 0.62, tint)
    k.box(x, 1.08, z + 0.02, 0.58, 0.08, 0.7, dim(tint, 0.85))
  })
}
