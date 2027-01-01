import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  sill,
  slope,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans, type Volume, type Wall } from '../regional/homeBlockPlan'
import { coat, sheet } from '../regional/homeFinish'
import type { Plane } from '../regional/homePlan'
import { front } from '../regional/places/plans/bradmoreCourt'
import { sheers } from './norfolkDomestic'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// TL4555, 2022. The mapped corner falls in the forecourt. Moving to the
// surveyed eaves on Palmers Walk would place the opposite hip against
// Swinhoe House. Shorten just that return, retaining its rows of windows.
const setback = 3.648
const north = 2.195
const trimBack = 2.928
// Keep both corners of the Palmers Walk arm fixed. Only vertices on
// the far end of the north arm are beyond 20 m in the plan frame.
const shorten = ([x, v]: Vec2): Vec2 => [x, v > 20 ? v - trimBack : v]
const edgeLength = ([x, v]: Vec2, [t, u]: Vec2) => Math.hypot(t - x, u - v)
function fitWall(w: Wall): Wall {
  // This edge meets our fitted wall. Omit the default bands over its glazing.
  if (w.source.includes(5)) return { ...w, kind: 'party', stretches: [], openings: [], patches: [], bays: [] }
  const p = shorten(w.p),
    q = shorten(w.q)
  const ratio = edgeLength(p, q) / edgeLength(w.p, w.q)
  if (Math.abs(ratio - 1) < 0.0001) return { ...w, p, q }
  const at = (u: number) => ratio * u
  const stretch = <T extends { x0: number; x1: number }>(s: T) => ({ ...s, x0: at(s.x0), x1: at(s.x1) })
  return {
    ...w,
    p,
    q,
    stretches: w.stretches.map(stretch),
    patches: w.patches.map(stretch),
    bays: w.bays.map(at),
    openings: w.openings.map((o) => ({ ...o, x: at(o.x), cell: [at(o.cell[0]), at(o.cell[1])] })),
  }
}

function fitted(v: Volume): Volume {
  const [street, back] = v.parts
  // Only the plane of the far hip changes with the length.
  const planes = back.planes.map(([a, b, y]): Plane => [a, b, y + Math.min(0, b) * trimBack])
  return {
    ...v,
    ring: v.ring.map(shorten),
    parts: [street, { ...back, planes, ring: back.ring?.map(shorten) }],
    walls: v.walls.map(fitWall),
  }
}

const white = '#e7e5dd'
const tone = '#ebe8df'
const dark = 'metal:#48433e'
const brick = coat('painted:#c6b795')
const lower = coat('gault:#bda985:#bdb39c:0.16')
const headers = coat('brick:#544f4d')
const eaves = 7.915

function raisedLight(k: Kit, o: Opening, i: number) {
  const { x, low, top, deep, w } = o
  if (i === 4) {
    // Seen in the 2026 photograph. One light tilts out at the bottom
    // ahead of its dark reveal. Keep an opaque backing to the room.
    const z = -deep + 0.054
    sheet(k, x - w / 2, x + w / 2, low, top, z - 0.023, '#322e2f')
    for (const side of [-1, 1])
      k.rod(x + side * (w / 2 - 0.037), top, z, x + side * (w / 2 - 0.037), low, z + 0.239, 0.041, tone, 4)
    for (let j = 0; j <= 3; j++) {
      const y = top - (j * (top - low)) / 3,
        d = z + (0.239 * j) / 3
      k.box(x, y, d, w, 0.049, 0.036, tone)
      if (j === 3) break
      const b = y - (top - low) / 3,
        r = x + w / 2,
        l = x - w / 2
      k.tri([l, b, d + 0.239 / 3], [r, b, d + 0.239 / 3], [r, y, d], 'glass:#82979f')
      k.tri([l, b, d + 0.239 / 3], [r, y, d], [l, y, d], 'glass:#82979f')
    }
  } else {
    lights(k, o, {
      frame: tone,
      parts: 1,
      bars: 3,
      glass: ['glass:#94a4ac', 'glass:#5b6869', 'glass:#8c908c', 'glass:#38464a'][i % 4],
    })
  }
  sill(k, o, '#b5ad9f', 0.061, 0.052, 0.031)
}

// White frames in a continuous buff wall. The path up to the
// intercom is visible. The flats behind it remain private.
// https://www.geograph.org.uk/photo/8389316
function lane(k: Kit, s: Site) {
  const ends: Vec2[] = [
    [-north, -setback],
    [s.width - north, -setback],
  ]
  const widths = [
    [1.361, 1.614],
    [6.033, 0.991],
    [11.913, 0.763],
    [16.338, 1.517],
    [20.332, 1.638],
    [24.419, 0.801],
    [27.554, 1.526],
    [30.426, 0.813],
  ]
  const upstairs = widths.map(([x, w], i) =>
    i === 1 ? opening(x, w, 3.581, 4.65, 0.115) : opening(x, w, 3.571, 5.108, 0.115)
  )
  const top = widths.map(([x, w], i) =>
    i === 1 ? opening(x, w, 5.397, 6.414, 0.109) : opening(x, w, 6.103, 7.623, 0.109)
  )
  const ground = widths.map(([x, w]) => opening(x, w, 0.538, 2.069, 0.12)).filter((_, i) => i !== 1)
  const entry = opening(6.043, 1.506, -0.058, 2.112, 0.197)
  wall(
    k,
    s,
    ends[0],
    ends[1],
    {
      tops: eaves,
      bands: [
        [0.212, headers],
        [0.714, lower],
        [0.792, headers],
        [1.341, lower],
        [1.424, headers],
        [2.092, lower],
        [2.18, headers],
        [eaves, brick],
      ],
      ops: [...ground, ...upstairs, ...top, entry],
    },
    (w) => {
      for (const [i, o] of upstairs.entries()) raisedLight(k, o, i)
      for (const [i, o] of top.entries()) raisedLight(k, o, 5 + i)
      for (const [i, o] of ground.entries()) {
        const sheer = i === 2 || i === 3
        if (sheer) sheers(k, o, white)
        lights(k, o, { frame: tone, parts: 1, bars: 3, glass: sheer ? clearPane : 'glass:#5a6668' })
        sill(k, o, '#a39c8f', 0.084, 0.062, 0.03)
      }
      k.box(w / 2, 2.237, 0.027, w, 0.136, 0.098, '#a49b8e')
      // The narrower stair lights sit between the regular floor levels.
      for (const x of [3.921, 8.128]) {
        k.box(x, 4.026, 0.143, 0.172, 7.831, 0.32, 'paintedStock:#bbab90')
        k.box(x, 2.237, 0.312, 0.212, 0.136, 0.057, '#aba397')
      }
      const x = entry.x
      lights(k, entry, { frame: white, parts: 1, glass: 'glass:#444c47' })
      k.box(x - 0.397, 1.027, -0.111, 0.073, 2.139, 0.072, tone)
      k.box(x, 0.056, -0.105, 1.462, 0.184, 0.086, tone)
      k.box(x + 0.475, 1.031, -0.062, 0.033, 0.479, 0.081, tone)
      k.box(x - 0.917, 1.322, 0.051, 0.161, 0.317, 0.114, dark)
      k.box(x, -0.334, 0.268, 1.869, 0.551, 0.945, '#999084')
      k.box(x, -0.419, 0.914, 1.956, 0.368, 0.347, '#a1988b')
      k.box(x, 2.19, 0.286, 2.908, 0.143, 0.677, 'metal:#c8c8bd')
      k.cyl(x, 2.642, 0.079, 0.146, 0.146, 0.108, 'metal:#9e9b92', 12, Math.PI / 2)
      k.cyl(x, 2.642, 0.139, 0.108, 0.108, 0.027, 'light:#eee4ca', 12, Math.PI / 2)
      k.box(7.313, 1.281, 0.074, 0.364, 0.655, 0.087, 'metal:#7b7771')
      for (let j = 0; j < 7; j++) k.box(7.313, 1.038 + 0.078 * j, 0.129, 0.322, 0.047, 0.031, tone)
      for (const z of [3.957, 7.522, 13.702, 22.181, 29.231]) {
        const d = z < 4 ? 0.358 : 0.112
        pipe(k, z, -0.36, eaves - 0.183, d, tone, 0.051)
        for (const y of [0.66, 3.62, 6.75]) k.box(z, y, d / 2, 0.133, 0.031, d + 0.048, 'metal:#90887b')
        k.rod(z, eaves - 0.22, d, z, eaves - 0.081, 0.296, 0.048, tone, 7)
      }
    }
  )
  const left = -north,
    right = s.width - north
  slope(
    k,
    s,
    [
      [left, eaves - 0.006, -setback + 0.012],
      [right, eaves - 0.006, -setback + 0.012],
      [right + 0.25, eaves - 0.145, -setback + 0.251],
      [left - 0.25, eaves - 0.145, -setback + 0.251],
    ],
    coat('slate:#656664'),
    eaves
  )
  eavesBoard(k, ends[0], ends[1], eaves, {
    trim: white,
    gutter: tone,
    out: 0.251,
    drop: 0.145,
    ends: [0.25, 0.25],
  })
}

export default {
  id: 'w134555064',
  name: 'Bradmore Court',
  view: [1078.938, 88.485, 1092.071, 86.597, 4.346],
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [x, z] = front(-north, -setback)
    paintBlockPlan(k, { ...plan, frame: { ...plan.frame, x, z }, volumes: [fitted(plan.volumes[0])] })
    onFront(k, site, 5, (s) => lane(k, s))
    return true
  },
} satisfies BuildingDetail
