import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, type Item } from '../regional/catharineParts'
import { gutter, leaf, lid, pane, roofs, shell, verge } from '../regional/coleridgeVillasParts'
import { ashbury as plan } from '../regional/coleridgeVillasPlan'
import { onFront, ridge, type Bands, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { at, P } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Houses and flats of Ashbury Terrace behind Coleridge Road, built in steps after the permissions
// 10/1045/FUL (decided 27 June 2011) and 13/0095/FUL. Red brick under grey slates with grey clad
// links and bays.
//   https://www.geograph.org.uk/photo/6042063 (John Sutton, 2 February 2019, CC BY-SA 2.0)
// It stands only in the background of that picture. The blocks, ridges and eaves come from the
// height survey of 2019. The place of every door and window is an estimate, and so is the west side.
const brick = coat('brick:#a35f47'),
  head = coat('brick:#8a4c39'),
  slates = coat('slate:#5b6166'),
  clad = coat('zinc:#7c8386'),
  frame = '#4a4f53',
  lead = '#7b8184',
  crest = '#596066'
const bands: Bands = [[99, brick]],
  grey: Bands = [[99, clad]]
const win = { frame, head, sill: '#a9aaa5' }
const up = (mid: number, w = 1.1) => pane(mid, w, 3.45, 4.6, win),
  down = (mid: number, w = 1.5) => pane(mid, w, 0.95, 2.2, win),
  door = (mid: number, paint = '#4f5a60') => leaf(mid, 0.95, 2.12, paint, { frame, lights: 1 }),
  french = (mid: number, w = 1.8) => pane(mid, w, 0.1, 2.2, { frame, head, sill: false, parts: w > 2 ? 3 : 2 })

/** Two slopes along u, and the walls under them. */
function house(
  k: Kit,
  s: Site,
  u: Vec2,
  v: Vec2,
  eaves: number,
  top: number,
  items: { front?: Item[]; right?: Item[]; back?: Item[]; left?: Item[] }
) {
  const m = (v[0] + v[1]) / 2,
    pitch = (top - eaves) / (m - v[0]),
    gable: Vec2[] = [
      [0, eaves],
      [m - v[0], top],
      [v[1] - v[0], eaves],
    ]
  const edge = () =>
    verge(
      k,
      [
        [-0.2, eaves - 0.2 * pitch],
        [m - v[0], top],
        [v[1] - v[0] + 0.2, eaves - 0.2 * pitch],
      ],
      '#d9dad6',
      { z: 0.06, high: 0.16, deep: 0.05 }
    )
  shell(k, s, u, v, bands, {
    front: { tops: eaves, items: items.front },
    right: { tops: gable, items: items.right, paint: edge },
    back: { tops: eaves, items: items.back },
    left: { tops: gable, items: items.left, paint: edge },
  })
  const trim = { trim: '#d9dad6', tint: frame, out: 0.2 }
  gutter(k, [u[0], v[0]], [u[1], v[0]], eaves, pitch, trim)
  gutter(k, [u[1], v[1]], [u[0], v[1]], eaves, pitch, trim)
  ridge(k, at([u[0] - 0.08, m], top), at([u[1] + 0.08, m], top), crest)
  return {
    u: [u[0] - 0.08, u[1] + 0.08] as Vec2,
    v: [v[0] - 0.2, v[1] + 0.2] as Vec2,
    slopes: [
      [0, pitch, eaves - pitch * v[0]],
      [0, -pitch, eaves + pitch * v[1]],
    ] as [number, number, number][],
    paint: slates,
    eaves,
  }
}
/** Clad bay on the first floor with a small gable, and a slate porch below. */
function bayAndPorch(k: Kit, s: Site, mid: number, v: number, y: number) {
  const [l, r, out] = [mid - 1.1, mid + 1.1, 0.55],
    peak = y + 0.75
  shell(k, s, [l, r], [v - out, v], grey, {
    front: {
      base: 2.75,
      tops: [
        [0, y],
        [1.1, peak],
        [2.2, y],
      ],
      items: [pane(1.1, 1.5, 3.4, 4.6, { frame, parts: 3, sill: lead })],
    },
    left: { base: 2.75, tops: y },
    right: { base: 2.75, tops: y },
  })
  k.box(mid, 2.72, -v + out / 2, 2.24, 0.08, out, lead)
  const slope = 0.75 / 1.1,
    e = 0.12
  for (const t of [-1, 1] as const) {
    const a = at([mid + t * (1.1 + e), v - out - e], y - e * slope),
      b = at([mid, v - out - e], peak),
      c = at([mid, v + 2.4], peak),
      d = at([mid + t * (1.1 + e), v + 2.4], y - e * slope)
    if (t < 0) plane(k, s, slates, y, a, b, c, d)
    else plane(k, s, slates, y, b, a, d, c)
  }
  ridge(k, at([mid, v - out - e], peak), at([mid, v + 2], peak), crest, 0.06)
}
function porch(k: Kit, s: Site, mid: number, v: number) {
  const [l, r, out] = [mid - 0.85, mid + 0.85, 0.95]
  plane(k, s, slates, 2.4, at([l, v - out], 2.38), at([r, v - out], 2.38), at([r, v], 2.85), at([l, v], 2.85))
  k.box(mid, 2.33, -v + out - 0.04, 1.7, 0.1, 0.08, '#d9dad6')
  for (const x of [l + 0.05, r - 0.05]) {
    k.box(x, 2.33, -v + out / 2, 0.08, 0.1, out, '#d9dad6')
    k.box(x, 2.1, -v + 0.36, 0.07, 0.07, 0.72, '#d9dad6', 0.6)
  }
}

export default {
  id: plan.id,
  name: 'Houses and flats of Ashbury Terrace',
  view: [2024, 1478, 2006.4, 1473.6, 3.6],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      const { south, link, middle, gable, low, north, lean } = plan
      const bodies = [
        house(k, s, south.u, south.v, 4.9, 7.5, {
          front: [door(1.3), down(3.8), up(1.3, 0.8), up(3.8, 1.3)],
          left: [french(4.2, 2.6), up(4.2, 1.5)],
          back: [french(2), up(1.6), up(4)],
        }),
        house(k, s, middle.u, middle.v, 5.2, 8, {
          front: [door(3.9, '#7a3f37'), down(1.7, 1.6), up(1.7, 1.4), up(3.9, 0.7)],
          back: [french(2.2, 2.4), down(6.6), up(1.8, 1.3), up(4.9, 0.7), up(7.8, 1.3)],
          left: [up(3, 0.7)],
          right: [up(6.6, 0.8)],
        }),
        house(k, s, north.u, north.v, 4.9, 7.1, {
          front: [door(1.2), down(3.4), up(1.2, 0.8), up(5.6, 0.8)],
          back: [
            french(2.2, 2.4),
            down(5.6),
            french(9.4, 2.4),
            down(12.8),
            up(2.2, 1.3),
            up(5.6, 0.7),
            up(9.4, 1.3),
            up(12.8, 1.1),
          ],
          right: [up(4.5, 1.2), pane(5.6, 1.4, 0.95, 2.2, win)],
          left: [up(3, 0.7)],
        }),
      ]
      // Brick gable of the middle house on the drive.
      const g = (gable.u[1] - gable.u[0]) / 2,
        c = gable.u[0] + g,
        apex = 7.6,
        steep = (apex - 5.2) / g
      side(
        k,
        s,
        P([gable.u[0], gable.v]),
        P([gable.u[1], gable.v]),
        {
          tops: [
            [0, 5.2],
            [g, apex],
            [2 * g, 5.2],
          ],
          bands,
          items: [pane(g, 2, 0.6, 2.2, { ...win, parts: 3 }), pane(g, 1.7, 3.4, 4.7, { ...win, parts: 3 })],
        },
        () =>
          verge(
            k,
            [
              [-0.2, 5.2 - 0.2 * steep],
              [g, apex],
              [2 * g + 0.2, 5.2 - 0.2 * steep],
            ],
            '#d9dad6',
            { z: 0.06, high: 0.16, deep: 0.05 }
          )
      )
      side(k, s, P([gable.u[1], gable.v]), P([gable.u[1], middle.v[0]]), { tops: 5.2, bands })
      side(k, s, P([gable.u[0], middle.v[0]]), P([gable.u[0], gable.v]), { tops: 5.2, bands }, () =>
        downpipe(k, 0.3, s.grade(gable.u[0] - 0.2, -middle.v[0] + 0.3), 5, 0.08)
      )
      roofs(k, s, [
        ...bodies,
        {
          u: [gable.u[0] - 0.2, gable.u[1] + 0.2],
          v: [gable.v - 0.1, (middle.v[0] + middle.v[1]) / 2],
          slopes: [
            [steep, 0, 5.2 - steep * gable.u[0]],
            [-steep, 0, 5.2 + steep * gable.u[1]],
          ],
          paint: slates,
          eaves: 5.2,
        },
      ])
      ridge(k, at([c, gable.v - 0.1], apex), at([c, 6.4], apex), crest, 0.08)
      // Clad link between the first two houses, and the low part before the third.
      shell(k, s, link.u, link.v, grey, {
        front: { tops: 5.7, items: [pane(1.05, 1.1, 3.3, 4.7, { frame, sill: lead }), door(1.05, '#5b4a3e')] },
        back: { tops: 5.7, items: [pane(1.05, 1.1, 3.3, 4.7, { frame, sill: lead })] },
        left: { tops: 5.7, base: 4 },
        right: { tops: 5.7, base: 4 },
      })
      lid(k, link.u, link.v, 5.73, '#70757a', lead)
      shell(k, s, low.u, low.v, grey, {
        front: { tops: 2.8, items: [door(0.9, '#5b4a3e'), pane(2.3, 0.9, 0.9, 2.1, { frame, sill: lead })] },
        back: { tops: 2.8, items: [french(1.6)] },
      })
      lid(k, low.u, low.v, 2.83, '#70757a', lead)
      // Low rooms along the third house under a long slate roof with skylights.
      const [f, w] = [lean.v, lean.u[1] - lean.u[0]],
        fall = (4.3 - 2.5) / -f
      shell(k, s, lean.u, [f, 0], bands, {
        front: { tops: 2.5, items: [down(1.6, 1.4), door(3.5), door(5, '#7a3f37'), down(7, 1.4)] },
        right: {
          tops: [
            [0, 2.5],
            [-f, 4.3],
          ],
          items: [pane(2.4, 1.1, 0.95, 2.1, win)],
        },
        left: {
          tops: [
            [0, 4.3],
            [-f, 2.5],
          ],
          items: [pane(1.8, 1.1, 0.95, 2.1, win)],
        },
      })
      const e = 0.2
      plane(
        k,
        s,
        slates,
        2.5,
        at([lean.u[0] - 0.1, f - e], 2.5 - e * fall),
        at([lean.u[1] + 0.1, f - e], 2.5 - e * fall),
        at([lean.u[1] + 0.1, 0], 4.3),
        at([lean.u[0] - 0.1, 0], 4.3)
      )
      gutter(k, [lean.u[0], f], [lean.u[1], f], 2.5, fall, { trim: '#d9dad6', tint: frame, out: e })
      k.box((lean.u[0] + lean.u[1]) / 2, 4.32, 0.04, w + 0.2, 0.1, 0.08, lead)
      for (const x of [1.6, 4.3, 7]) skylight(k, lean.u[0] + x, 2.2, 2.5 + (-f - 2.2) * fall, fall)
      bayAndPorch(k, s, 11.7, north.v[0], 4.95)
      porch(k, s, north.u[0] + 1.2, north.v[0])
      porch(k, s, south.u[0] + 1.3, south.v[0])
      porch(k, s, middle.u[0] + 3.9, middle.v[0])
    })
    return true
  },
} satisfies BuildingDetail
/** Window in the slope of the low roof. Z is the distance from the house wall. */
function skylight(k: Kit, x: number, z: number, y: number, fall: number) {
  const turn = Math.atan(fall)
  k.box(x, y + 0.05, z, 0.82, 0.07, 1.2, '#4c5155', turn)
  k.box(x, y + 0.075, z, 0.66, 0.05, 1.02, '#8fa2ab', turn)
}
