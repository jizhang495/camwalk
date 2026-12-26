import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBricks, downpipe, side, type Item } from '../regional/catharineParts'
import { eavesBoard, onEdge, onFront, passage, type Site } from '../regional/gwydirParts'
import { flat } from '../regional/homeFinish'
import { at, P, saddle, slates, stack, vergeLine } from '../regional/rossParts'
import {
  blueBrick,
  blueSlate,
  buffBrick,
  doorOf,
  fitting,
  rafterFeet,
  sashBay,
  sashOf,
  storeDoor,
  wallDoor,
} from '../regional/thodayCourtsParts'
import { briggsStreet as plan } from '../regional/thodayCourtsPlan'
import type { BuildingDetail } from './types'

// Bill Briggs Court on Ross Street: two mirrored homes of buff brick with canted bays, sashes
// under low brick arches and red ridge tiles, a wide arch to the yard behind at the north end,
// and a row of stores under a slate lean-to at the south end.
// Seen in John Sutton's pictures of 9 July 2025 (the front and the stores from the south),
// https://www.geograph.org.uk/photo/8092207, 20 December 2016 (the arch and the north end),
// https://www.geograph.org.uk/photo/5231450, and 5 January 2018 (stores from the court),
// https://www.geograph.org.uk/photo/5643827. The places along the front are measured in these
// pictures with the map, to about half a metre. The arch stands across a gap on the map, and
// both pictures give it about 6.6 m. The heights follow the survey of 2019. The west side, the
// doors in the arch and the middle of the row of stores are estimates.
const { deep, arch, store } = plan
/** The roof and the upper floor run on to the next outline. */
const end = 30.16
const eaves = 5.3,
  ridge = 7.5,
  mid = deep / 2,
  rise = (ridge - eaves) / mid
const bands: [number, typeof buffBrick][] = [[99, buffBrick]]
const crown = 2.72,
  curve = 0.34

const gate = (s: Site, from: number, to: number, z: number): Item => ({
  from,
  to,
  low: s.grade((arch[0] + arch[1]) / 2, z) - 0.02,
  top: crown,
  deep: 0.02,
  arch: curve,
  paint: (k, o) => archBricks(k, o, curve, buffBrick, 0.3),
})

function walls(k: Kit, s: Site) {
  side(
    k,
    s,
    P([0, 0]),
    P([end, 0]),
    {
      tops: eaves,
      bands,
      items: [
        gate(s, arch[0], arch[1], 0.3),
        ...[2.25, 3.62, 18.58, 19.95].map((x) => sashOf(x, 0.9, 3.42, 4.86, 0.12)),
        ...[6.4, 9.3, 12.5, 15.75, 24.5, 29.1].map((x) => sashOf(x, 1.02, 3.42, 4.86, 0.13)),
        ...[9.3, 12.5].map((x) => sashOf(x, 1.02, 0.78, 2.22, 0.13)),
        doorOf(6.4, 2.2, undefined, 0.3),
        doorOf(15.75, 2.2, undefined, 0.3),
      ],
    },
    () => {
      for (const x of [5, 17.05]) downpipe(k, x, s.grade(x, 0.15), eaves - 0.25, 0.08, '#3b3d40', 0.045)
      rafterFeet(k, 0.1, end - 0.3, eaves - 0.28 * rise - 0.15)
      k.cyl(10.95, 1.9, 0.05, 0.022, 0.022, 3.6, '#3b3d40', 6)
      k.cyl(end - 0.05, 1.6, 0.04, 0.02, 0.02, 3, '#c9b48c', 6)
      for (const [x, y] of [
        [0.75, 4.75],
        [1.1, 2.1],
      ])
        fitting(k, x, y, 0.22, 0.22, '#8b8069')
      fitting(k, 1.15, 0.45, 0.28, 0.42, '#d4d3ca')
    }
  )
  side(
    k,
    s,
    P([0, deep]),
    P([0, 0]),
    {
      tops: [
        [0, eaves],
        [mid, ridge],
        [deep, eaves],
      ],
      bands,
    },
    (w) =>
      vergeLine(k, [
        [-0.28, eaves - 0.28 * rise + 0.04],
        [mid, ridge + 0.04],
        [w + 0.28, eaves - 0.28 * rise + 0.04],
      ])
  )
  // Towards the court. X runs from the north end.
  const x = (u: number) => end - u
  side(
    k,
    s,
    P([end, deep]),
    P([0, deep]),
    {
      tops: eaves,
      bands,
      items: [
        gate(s, x(arch[1]), x(arch[0]), -deep - 0.3),
        ...[2, 5.2, 9.3, 12.7, 16.8, 20.2, 25, 28.4].map((u) => sashOf(x(u), 1.02, 3.42, 4.8, 0.09)),
        ...[2, 8.2, 13.8, 20.2].map((u) => sashOf(x(u), 1.02, 0.8, 2.2, 0.09)),
        ...[4.6, 6, 16, 17.4].map((u) => doorOf(x(u), 2.15)),
      ],
    },
    () => {
      for (const u of [7.1, 11, 14.9, 22.4])
        downpipe(k, x(u), s.grade(u, -deep - 0.15), eaves - 0.25, 0.08, '#3b3d40', 0.045)
    }
  )
  for (const u of plan.bays) sashBay(k, s, u, plan.bay, 3.02)
}

function archway(k: Kit, s: Site) {
  const x = (arch[0] + arch[1]) / 2,
    low = s.grade(x, 0.3)
  passage(k, s, { x, w: arch[1] - arch[0], low, top: crown + 0.01, deep }, buffBrick, flat('pavers:#77706b'))
  // Front doors under the arch.
  onEdge(k, P([arch[1], deep]), P([arch[1], 0]), () => {
    for (const d of [2.2, 5.1]) wallDoor(k, d, s.grade(arch[1] - 0.4, d - deep) + 0.03)
  })
  onEdge(k, P([arch[0], 0]), P([arch[0], deep]), () => wallDoor(k, 2.6, s.grade(arch[0] + 0.4, -2.6) + 0.03))
}

/** Stores under a lean-to before the south gable. */
function stores(k: Kit, s: Site) {
  const low = 2.56,
    high = 3.78,
    fall = (high - low) / store,
    walled: [number, typeof buffBrick][] = [
      [0.12, blueBrick],
      [99, buffBrick],
    ]
  side(
    k,
    s,
    P([-store, 0]),
    P([0, 0]),
    {
      tops: [
        [0, low],
        [store, high],
      ],
      bands,
    },
    (w) =>
      vergeLine(
        k,
        [
          [-0.16, low - 0.16 * fall + 0.05],
          [w, high + 0.05],
        ],
        '#e5dcc4'
      )
  )
  side(
    k,
    s,
    P([-store, deep]),
    P([-store, 0]),
    { tops: low, bands: walled, items: [1.05, 2.32, 3.6, 6.72].map((x) => storeDoor(x)) },
    (w) => {
      const floor = s.grade(-store - 0.2, -deep / 2)
      for (const [x, n] of [
        [1.05, '3'],
        [2.32, '2'],
        [3.6, '1'],
      ] as const)
        k.sign(x + 0.26, floor + 1.74, -0.008, 0.06, 0.1, n, '#1f3566', '#d9dde4', 0, { border: false })
      // Fire assembly point.
      k.box(0.28, 1.62, 0.012, 0.28, 0.42, 0.02, '#2f8f72')
      for (const [a, b] of [
        [-0.07, 0.1],
        [0.07, 0.1],
        [-0.07, -0.06],
        [0.07, -0.06],
      ])
        k.box(0.28 + a, 1.64 + b, 0.024, 0.035, 0.07, 0.006, '#e8f1ec')
      k.box(0.28, 1.66, 0.024, 0.06, 0.12, 0.006, '#e8f1ec')
      // Name of the court at the corner of the street.
      const x = w - 0.92,
        y = 2.275
      k.box(x, y, 0.014, 1.36, 0.16, 0.028, '#e9e9e3')
      k.sign(x, y, 0.03, 1.32, 0.14, 'BILL BRIGGS COURT', '#efeeea', '#1d1e20', 0, { border: false })
      downpipe(k, w - 0.14, s.grade(-store - 0.15, -0.15), low - 0.15, 0.07, '#55585a')
    }
  )
  side(
    k,
    s,
    P([0, deep]),
    P([-store, deep]),
    {
      tops: [
        [0, high],
        [store, low],
      ],
      bands: walled,
    },
    (w) =>
      vergeLine(k, [
        [0, high + 0.05],
        [w + 0.16, low - 0.16 * fall + 0.05],
      ])
  )
  const o = 0.16,
    foot = (v: number) => at([-store - o, v], low - o * fall)
  slates(
    k,
    s,
    blueSlate,
    low,
    foot(deep + 0.1),
    foot(-0.05),
    at([0.01, -0.05], high),
    at([0.01, deep + 0.1], high)
  )
  eavesBoard(k, P([-store, deep]), P([-store, 0]), low, {
    trim: '#26272a',
    out: o,
    drop: o * fall,
    ends: [0.08, 0.04],
  })
  // Lead where the slates meet the gable.
  onEdge(k, P([0, deep]), P([0, 0]), (w) => k.box(w / 2, high + 0.07, 0.015, w, 0.16, 0.03, '#8d9399'))
}

export default {
  id: 'w129701099',
  name: 'Bill Briggs Court',
  view: [2112.8, 500.9, 2108.1, 490.7, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      walls(k, s)
      archway(k, s)
      stores(k, s)
      saddle(k, s, {
        u: [0, end],
        v: [0, deep],
        eaves,
        ridge,
        out: 0.28,
        ends: [0.07, 0],
        paint: blueSlate,
        crest: true,
        gutter: '#3b3d40',
      })
      stack(k, {
        x: 22.1,
        z: -mid,
        wide: 0.8,
        long: 1.4,
        low: 6.8,
        top: 8.75,
        pots: 2,
        brick: buffBrick,
        clay: '#c0ab85',
        across: true,
        tall: 0.32,
      })
    })
    return true
  },
} satisfies BuildingDetail
