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
// backs and the roofs are estimates. The map has a third house of the same width and depth south of
// them. A tree hides that place in the pictures, so its model repeats 205 and is an estimate.
const render = coat('render:#d9d8d1'),
  pale = coat('render:#a9aba8'),
  black = coat('zinc:#34363a'),
  frame = '#3a3d40',
  edge = '#6c7072',
  deck = '#8b8c88'
const { deep, back } = plan,
  top = 5.65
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
export function northHouse(k: Kit, s: Site) {
  const { wide, black: b, low } = plan,
    { front: f, high } = low
  shell(k, s, [b[1], wide], [f, deep], lower, {
    front: { tops: high, items: [glazed(2.4, 3.4, 4)] },
    back: { tops: high, items: [glazed(2.4, 3.4, 4)] },
  })
  lid(k, [b[1], wide], [f, back + 0.1], high + 0.02, deck, frame)
  // The fronts of the row turn by half a degree here, and a cover strip closes the joint.
  for (const v of [f - 0.01, deep + 0.01]) k.box(wide, high / 2, -v, 0.14, high, 0.05, '#cfcec7')
  // Metal wing: its roof falls to the north, and the south wall runs up as a parapet.
  const w = b[1] - b[0],
    [cut, head] = [0.75, 5.5],
    heads: Vec2[] = [
      [0, 4],
      [cut, 4.75],
      [w, 5],
    ]
  const roof = (x: number) => (x < cut ? 4 + x : 4.75 + ((x - cut) * 0.25) / (w - cut))
  // Openings as from, to, low and top. The seams end above and below them.
  const seamed = (long: number, from: number, top: (x: number) => number, ...holes: number[][]) => {
    const n = Math.round(long / 0.43)
    for (let i = 0; i <= n; i++) {
      const x = Math.min(long - 0.015, Math.max(0.015, (i * long) / n)),
        hit = holes.filter(([a, z]) => x > a - 0.07 && x < z + 0.07).sort((p, q) => p[2] - q[2])
      let y = from
      for (const [l, h] of [...hit.map(([, , l, h]) => [l - 0.08, h + 0.03]), [top(x), 0]]) {
        if (l - y > 0.05) k.box(x, (l + y) / 2, 0.016, 0.022, l - y, 0.034, '#2c2e31')
        y = h
      }
    }
  }
  shell(k, s, b, [0, deep], metal, {
    front: {
      tops: heads,
      items: [leaf(1.05, 1.02, 2.15, '#6a6e70', { frame, lights: 1 }), slot(2.5, 1, 0.95, 2.15)],
      paint: () => seamed(w, 0.05, roof, [0.54, 1.56, 0, 2.15], [2, 3, 0.95, 2.15]),
    },
    back: {
      tops: heads.map(([x, y]): Vec2 => [w - x, y]).reverse(),
      items: [glazed(1.8, 2.2, 3), slot(1.7, 1.6, 3.4, 4.5, 2)],
      paint: () => seamed(w, 0.05, (x) => roof(w - x), [0.7, 2.9, 0, 2.25], [0.9, 2.5, 3.4, 4.5]),
    },
    left: {
      tops: 4,
      items: [slot(5.6, 0.7, 2.8, 3.8), slot(2.2, 1.1, 1.2, 2.1, 2)],
      paint: () => seamed(deep, 0.05, () => 4, [5.25, 5.95, 2.8, 3.8], [1.65, 2.75, 1.2, 2.1]),
    },
    // Wide window over the yard, a third of it in a frame of its own.
    right: {
      tops: head,
      items: [slot(1.8, 0.85, 3.22, 4.47), slot(3.29, 2.05, 3.22, 4.47), glazed(1.35, 1.6, 2)],
      paint: () => {
        seamed(
          back,
          0.05,
          () => head,
          [1.375, 4.315, 3.22, 4.47],
          [0.55, 2.15, 0, 2.25],
          [f - 0.1, back, 0, high]
        )
        k.box(deep / 2, head + 0.01, -0.07, deep + 0.04, 0.05, 0.2, '#2b2d30')
      },
    },
  })
  // Inner side and front end of the parapet.
  k.tri(at([b[1] - 0.45, -0.004], 4.97), at([b[1], -0.004], 4.99), at([b[1], -0.004], head), '#34363a')
  k.box(b[1] - 0.09, (4.9 + head) / 2, -deep / 2, 0.15, head - 4.9, deep - 0.02, '#34363a')
  const over = 0.05,
    [n, c] = [b[0] - 0.02, b[0] + cut]
  plane(
    k,
    s,
    black,
    4.75,
    at([c, -over], 4.77),
    at([b[1], -over], 5.02),
    at([b[1], deep + over], 5.02),
    at([c, deep + over], 4.77)
  )
  plane(
    k,
    s,
    black,
    4,
    at([n, -over], 4),
    at([c, -over], 4.77),
    at([c, deep + over], 4.77),
    at([n, deep + over], 4)
  )
  const u: Vec2 = [b[1], wide - 0.06]
  boarded(k, s, u, [back, deep], boxes, {
    front: { tops: top, base: high, items: [slot(0.56, 0.8, 2.42, 4.68), slot(3.27, 1.25, 3.32, 4.55, 2)] },
    right: { tops: top, base: high, paint: () => downpipe(k, 0.35, high, top - 0.45, 0.08) },
    back: { tops: top, base: high, items: [slot(1.4, 1.5, 3.3, 4.6, 2), slot(3.6, 0.8, 3.3, 4.6)] },
  })
  k.box(u[1] + 0.09, top - 0.36, -back - 0.35, 0.16, 0.22, 0.2, '#4b4e50')
  cap(k, u, [back, deep])
}

export function southHouse(k: Kit, s: Site) {
  const { wideSouth: wide, mid, box, low } = plan,
    { front: f, high } = low,
    [l, m] = mid.u
  shell(k, s, [0, wide], [f, deep], lower, {
    front: {
      tops: high,
      items: [leaf(1, 1.02, 2.15, '#6a6e70', { frame, lights: 1 }), glazed(3.4, 2.6, 3), glazed(6.6, 2.6, 3)],
    },
    right: { tops: high },
    back: { tops: high, items: [glazed(2.8, 3.4, 4), pane(6.4, 1.6, 0.95, 2.15, { frame, sill: frame })] },
  })
  lid(k, [0, wide], [f, deep - 0.05], high + 0.02, deck, frame)
  const tall = (at: number) => slot(at, 0.66, 2.42, 4.68)
  // Set-back part with narrow windows round its north corner.
  boarded(k, s, mid.u, [mid.front, deep], boxes, {
    left: { tops: top, base: high, items: [tall(deep - mid.front - 0.62)] },
    front: { tops: top, base: high, items: [tall(0.6), tall(m - l - 0.6)] },
    back: { tops: top, base: high, items: [slot(1.8, 1.5, 3.3, 4.6, 2)] },
  })
  boarded(k, s, [m, wide], [box, deep], boxes, {
    left: { tops: top, base: high, items: [tall(deep - box - 0.75)] },
    front: {
      tops: top,
      base: high,
      items: [pane(0.58, 0.68, 2.38, 4.7, { parts: 1, frame, sill: frame, deep: 0.07, transom: 0.37 })],
    },
    right: { tops: top, base: high, paint: () => downpipe(k, 0.4, high, top - 0.45, 0.08) },
    back: { tops: top, base: high, items: [slot(1.9, 1.5, 3.3, 4.6, 2)] },
  })
  k.box(wide + 0.09, top - 0.36, -box - 0.4, 0.16, 0.22, 0.2, '#4b4e50')
  cap(k, [l, m + 0.05], [mid.front, deep])
  cap(k, [m, wide], [box, deep])
}

/** Woven fence to the pavement with the shared gate, which stands open. */
export function northYard(k: Kit) {
  const map = frameOf({ id: plan.north, edge: plan.edge })
  if (!map || k.scope === 'building') return
  const { fence, gate, black: b } = plan
  wovenPanels(k, [map(b[1], 0), map(fence.from, fence.line), map(gate[0], fence.line)], fence.high)
}
export function southYard(k: Kit) {
  const map = frameOf({ id: plan.south, edge: plan.edge })
  if (!map || k.scope === 'building') return
  const {
    fence: { line, high },
    wideSouth: w,
    gate: [, g],
  } = plan
  wovenPanels(k, [map(g, line), map(w, line), map(w, 0)], high)
  along(k, [map(g, line + 0.08), map(g, line + 1.06)], 2, (long) => {
    const wood = '#8d8472',
      n = 8
    for (let i = 0; i < n; i++)
      k.box(
        ((i + 0.5) / n - 0.5) * long,
        0.95,
        0,
        long / n - 0.012,
        1.76,
        0.022,
        dim(wood, 0.92 + ((i * 3) % 4) * 0.05)
      )
    for (const y of [0.35, 1.6]) k.box(0, y, -0.035, long, 0.1, 0.045, dim(wood, 0.82))
  })
}

/** Fence of the third house, with a way in beside the end of the fence of 205. */
export function lastYard(k: Kit) {
  const map = frameOf({ id: plan.last, edge: plan.edge })
  if (!map || k.scope === 'building') return
  const {
    fence: { line, high },
    wideSouth: w,
    lastGate,
  } = plan
  wovenPanels(k, [map(lastGate, line), map(w, line), map(w, 0)], high)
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
  // Drive before the garage and the metal wing.
  const [n, end] = [plan.black[0] - 0.05, plan.fence.from - 0.05]
  for (const [x0, x1, z] of [
    [l + 0.1, n, -b + 0.1],
    [n, end, 0.02],
  ])
    floor(
      k,
      [
        [x0, z],
        [x1, z],
        [x1, 3.35],
        [x0, 3.35],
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
