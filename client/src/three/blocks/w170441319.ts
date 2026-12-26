import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side } from '../regional/catharineParts'
import {
  boards,
  flatHood,
  floor,
  garageLeaf,
  gutter,
  leaf,
  pane,
  patch,
  roofs,
  shell,
  verge,
} from '../regional/coleridgeVillasParts'
import { frameOf, lichfield as plan } from '../regional/coleridgeVillasPlan'
import { broadTree } from '../regional/castleEndTrees'
import { onFront, ridge, stack, type Bands, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { at, P } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// 187 Coleridge Road on the corner of Lichfield Road: brown brick with a steep tiled roof, a
// tile-hung gable and a white bay to Lichfield Road, and a wide clad dormer to the east.
//   https://www.geograph.org.uk/photo/4021698 (10 June 2014, from the east)
//   https://www.geograph.org.uk/photo/8087348 (2 July 2025, from the north-east)
//   https://www.geograph.org.uk/photo/3543518 (1 July 2013)
// all by John Sutton, CC BY-SA 2.0. Eaves and ridge come from the height survey of 2019. No picture
// shows the front to Coleridge Road or the south side, so both are estimates.
const { wide, deep, bay, garage, fence, end, tree } = plan,
  brick = coat('brick:#876150'),
  head = coat('brick:#7d4c3a'),
  tiles = coat('plain:#48413c'),
  hung = coat('tile:#7d6a58'),
  clad = coat('zinc:#4d5a60'),
  render = coat('render:#dcdcd4'),
  white = '#f0efe9',
  crest = '#4a3d35'
const bands: Bands = [[99, brick]]
const eaves = 5.2,
  mid = wide / 2,
  top = 8.9,
  pitch = (top - eaves) / mid,
  over = 0.28
/** Gabled dormer over nearly the whole east slope. */
const dorm = { v: [0.85, 5.05] as Vec2, u: 1, low: 6, eaves: 7.35, apex: 8.72 }
const win = { head, frame: white, sill: '#cfcbc0' }

function gables(k: Kit, s: Site) {
  const tops: Vec2[] = [
    [0, eaves],
    [mid, top],
    [wide, eaves],
  ]
  const edge: Vec2[] = [
    [-over, eaves - over * pitch],
    [mid, top],
    [wide + over, eaves - over * pitch],
  ]
  side(
    k,
    s,
    P([0, 0]),
    P([wide, 0]),
    {
      tops,
      bands: [
        [5, brick],
        [99, hung],
      ],
      items: [
        pane(5.1, 0.72, 6.6, 7.5, { parts: 1, frame: white, sill: white }),
        pane(6.4, 1.1, 3.7, 4.75, win),
      ],
    },
    () => {
      k.box(wide / 2, 5.02, 0.04, wide, 0.16, 0.08, white)
      verge(k, edge, white, { z: 0.12, high: 0.2, deep: 0.05 })
    }
  )
  side(
    k,
    s,
    P([wide, deep]),
    P([0, deep]),
    { tops, bands, items: [pane(3.2, 0.8, 4, 5, { ...win, parts: 1 })] },
    () => verge(k, edge, white, { z: 0.12, high: 0.2, deep: 0.05 })
  )
  side(
    k,
    s,
    P([wide, 0]),
    P([wide, deep]),
    {
      tops: eaves,
      bands,
      items: [
        pane(1.6, 1.8, 3.75, 4.95, { ...win, parts: 3 }),
        pane(4.8, 1.8, 3.75, 4.95, { ...win, parts: 3 }),
        leaf(2.9, 0.95, 2.1, '#54635a', { side: 0 }),
        pane(5, 1.9, 0.8, 2.2, { ...win, parts: 3 }),
        pane(1.2, 0.8, 1.1, 2.1, { ...win, parts: 1 }),
      ],
    },
    () => {
      flatHood(k, 2.2, 3.6, 2.36, 0.7, white)
      downpipe(k, 6.1, s.grade(wide + 0.2, -6.1), eaves - 0.25, 0.08)
    }
  )
  side(
    k,
    s,
    P([0, deep]),
    P([0, 0]),
    {
      tops: eaves,
      bands,
      items: [
        pane(1.7, 1.7, 3.75, 4.95, { ...win, parts: 3 }),
        pane(4.5, 1.3, 3.75, 4.95, win),
        pane(1.9, 2.2, 0.12, 2.2, { ...win, parts: 3, sill: false }),
        pane(4.7, 1.5, 0.9, 2.2, { ...win, parts: 3 }),
      ],
    },
    () => downpipe(k, 3.2, s.grade(-0.2, -3.2), eaves - 0.25, 0.08)
  )
}

/** White bay through both floors under a small gable of its own. */
function bayWindow(k: Kit, s: Site) {
  const { u, out } = bay,
    w = u[1] - u[0],
    mid2 = w / 2,
    y = 5.15,
    peak = 6.05
  const panels: Bands = [[99, render]]
  const glass = (width: number, parts: number) =>
    (
      [
        [0.75, 2.35],
        [3.55, 4.95],
      ] as Vec2[]
    ).map(([a, b]) =>
      pane(width / 2, width - 0.16, a, b, { parts, frame: white, transom: 0.72, sill: white, deep: 0.05 })
    )
  shell(k, s, u, [-out, 0], panels, {
    front: {
      tops: [
        [0, y],
        [mid2, peak],
        [w, y],
      ],
      items: glass(w, 3),
      paint: () =>
        verge(
          k,
          [
            [-0.18, y - 0.18 * ((peak - y) / mid2)],
            [mid2, peak],
            [w + 0.18, y - 0.18 * ((peak - y) / mid2)],
          ],
          white,
          { z: 0.1, high: 0.15, deep: 0.05 }
        ),
    },
    left: { tops: y, items: glass(out, 1) },
    right: { tops: y, items: glass(out, 1) },
  })
  const c = u[0] + mid2,
    slope = (peak - y) / mid2,
    foot = y - 0.18 * slope
  plane(
    k,
    s,
    tiles,
    y,
    at([u[0] - 0.18, -out - 0.12], foot),
    at([c, -out - 0.12], peak),
    at([c, 0], peak),
    at([u[0] - 0.18, 0], foot)
  )
  plane(
    k,
    s,
    tiles,
    y,
    at([c, -out - 0.12], peak),
    at([u[1] + 0.18, -out - 0.12], foot),
    at([u[1] + 0.18, 0], foot),
    at([c, 0], peak)
  )
  ridge(k, at([c, -out - 0.12], peak), at([c, 0], peak), crest, 0.06)
}

function dormer(k: Kit, s: Site) {
  const [f, b] = dorm.v,
    w = b - f,
    c = w / 2,
    cheek: Bands = [[99, clad]],
    behind = mid - (top - dorm.eaves) / pitch
  side(
    k,
    s,
    P([dorm.u, b]),
    P([dorm.u, f]),
    {
      tops: [
        [0, dorm.eaves],
        [c, dorm.apex],
        [w, dorm.eaves],
      ],
      base: dorm.low,
      bands: cheek,
      items: [pane(c, 1.8, 6.85, 7.92, { parts: 3, frame: white, sill: white })],
    },
    () => {
      const glass = '#7f939e',
        rise = (dorm.apex - dorm.eaves) / c
      const roof = (x: number) => dorm.apex - Math.abs(x - c) * rise - 0.2
      for (const t of [-1, 1]) {
        // Side lights follow the slope of the roof, and two small lights fill the peak.
        const shape = (x0: number, x1: number, low: number, z: number, tint: string) => {
          const [a, d] = [c + t * x0, c + t * x1]
          const ring: Vec2[] = [
            [a, low],
            [d, low],
            [d, Math.max(low + 0.02, roof(d))],
            [a, roof(a)],
          ]
          patch(k, t > 0 ? ring : ring.reverse(), { tint, gain: 1, scale: 1 }, z)
        }
        shape(1, 1.92, 6.85, 0.012, white)
        shape(1.06, 1.78, 6.92, 0.024, glass)
        shape(0.05, 0.86, 8.02, 0.012, white)
        shape(0.1, 0.7, 8.07, 0.024, glass)
      }
      verge(
        k,
        [
          [-0.25, dorm.eaves - 0.25 * rise],
          [c, dorm.apex],
          [w + 0.25, dorm.eaves - 0.25 * rise],
        ],
        white,
        { z: 0.14, high: 0.17, deep: 0.05 }
      )
    }
  )
  side(k, s, P([dorm.u, f]), P([behind, f]), { tops: dorm.eaves, base: dorm.low - 0.2, bands: cheek })
  side(k, s, P([behind, b]), P([dorm.u, b]), { tops: dorm.eaves, base: dorm.low - 0.2, bands: cheek })
}

function garageWing(k: Kit, s: Site) {
  const { u, out, high } = garage,
    [l, r] = u,
    c = (l + r) / 2,
    peak = 3.6,
    e = 0.2,
    y = high - 0.08,
    run = c - l + e
  shell(k, s, u, [-out, 0], bands, {
    left: { tops: high, items: [pane(1.6, 0.9, 1.05, 2, { ...win, head: undefined })] },
    front: { tops: high },
    right: { tops: high, items: [garageLeaf(1.75, 2.35, 2.12, '#e3e2da')] },
  })
  plane(k, s, tiles, high, at([l - e, -out - e], y), at([r + e, -out - e], y), at([c, -out - e + run], peak))
  plane(
    k,
    s,
    tiles,
    high,
    at([r + e, -out - e], y),
    at([r + e, 0], y),
    at([c, 0], peak),
    at([c, -out - e + run], peak)
  )
  plane(
    k,
    s,
    tiles,
    high,
    at([l - e, 0], y),
    at([l - e, -out - e], y),
    at([c, -out - e + run], peak),
    at([c, 0], peak)
  )
  ridge(k, at([c, -out - e + run], peak), at([c, 0], peak), crest, 0.07)
  for (const x of [l - e, r + e]) ridge(k, at([x, -out - e], y), at([c, -out - e + run], peak), crest, 0.07)
  k.box(c, high - 0.06, out + e / 2, r - l + 2 * e, 0.12, e, white)
  for (const x of [l - e / 2, r + e / 2]) k.box(x, high - 0.061, out / 2, e, 0.118, out, white)
}

export default {
  id: plan.id,
  name: '187 Coleridge Road',
  view: [1950.2, 1630.8, 1931.4, 1639.2, 4],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      gables(k, s)
      bayWindow(k, s)
      dormer(k, s)
      garageWing(k, s)
      const rise = (dorm.apex - dorm.eaves) / ((dorm.v[1] - dorm.v[0]) / 2)
      roofs(k, s, [
        {
          u: [-over, wide + over],
          v: [-0.14, deep + 0.14],
          slopes: [
            [pitch, 0, eaves],
            [-pitch, 0, eaves + wide * pitch],
          ],
          paint: tiles,
          eaves,
        },
        {
          u: [dorm.u - 0.18, mid],
          v: [dorm.v[0] - 0.25, dorm.v[1] + 0.25],
          slopes: [
            [0, rise, dorm.eaves - rise * dorm.v[0]],
            [0, -rise, dorm.eaves + rise * dorm.v[1]],
          ],
          paint: tiles,
          eaves: dorm.eaves,
          loose: true,
        },
      ])
      ridge(k, at([mid, -0.14], top), at([mid, deep + 0.14], top), crest)
      const m = (dorm.v[0] + dorm.v[1]) / 2
      ridge(
        k,
        at([dorm.u - 0.18, m], dorm.apex),
        at([mid - (top - dorm.apex) / pitch, m], dorm.apex),
        crest,
        0.07
      )
      const trim = { trim: white, tint: '#2f2d2b', out: over }
      gutter(k, [wide, 0], [wide, deep], eaves, pitch, trim)
      gutter(k, [0, deep], [0, 0], eaves, pitch, trim)
      stack(k, {
        x: 2.4,
        z: -5.95,
        wide: 0.6,
        long: 0.75,
        low: 6.6,
        top: 9.3,
        pots: 1,
        brick: coat('brick:#a7603f'),
        across: true,
        tall: 0.28,
      })
      // Tall mast with two aerials beside the stack.
      k.rod(2.05, 8.6, -5.9, 2.05, 11.6, -5.9, 0.02, '#75787a', 4)
      for (const y of [11.5, 10.9]) {
        k.box(2.05, y, -5.9, 0.018, 0.018, 0.7, '#8b8d8e')
        for (let i = 0; i < 5; i++) k.box(2.05, y, -5.62 - i * 0.14, 0.42, 0.014, 0.014, '#8b8d8e')
      }
      if (k.scope === 'building') return
      floor(
        k,
        [
          [garage.u[1] + 0.02, 0.3],
          [12.6, 0.3],
          [12.6, 3.3],
          [garage.u[1] + 0.02, 3.3],
        ],
        0.012,
        'pavers:#9d9187'
      )
    })
    const map = frameOf(plan)
    if (k.scope !== 'building' && map) {
      boards(k, [map(fence.u[0], fence.line), map(fence.u[1], fence.line)], fence.high, '#a08b6a', '#8d7a5c')
      boards(k, [map(end.u[0], fence.line), map(end.u[1], fence.line)], end.high, '#a08b6a', '#8d7a5c')
      broadTree(k, {
        at: map(...tree.at),
        girth: tree.girth,
        h: 4.8,
        clear: 1.5,
        r: 1.9,
        tints: ['#6f8f3c', '#7c9a48', '#638235', '#8aa552'],
        bark: '#7b7060',
        limbs: 10,
        sprays: 48,
        size: 0.55,
      })
    }
    return true
  },
} satisfies BuildingDetail
