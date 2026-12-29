import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { doorBay as bayPlan, tower as plan, turrets } from './newCourtPlan'
import {
  aged,
  arch,
  barDepth,
  battlements,
  both,
  buttress,
  casement,
  chimneys,
  cinquefoil,
  course,
  deep,
  dressed,
  fillet,
  finial,
  gault,
  hole,
  ketton,
  label,
  lattice,
  latticePane,
  lead,
  light,
  mullion,
  oak,
  orders,
  pale,
  parallel,
  parapet,
  pierced,
  pinnacle,
  quad,
  rib,
  ring,
  roundel,
  slates,
  string,
  strip,
  wall,
  type Point,
  type Profile,
} from './newCourtStone'
import {
  bank,
  brickPlinth,
  creeper,
  cut,
  flat,
  front,
  ground,
  sash,
  storeys,
  type Gap,
  type Rows,
} from './newCourtRanges'
import { pitch } from './selwynStone'

// The middle of New Court: a square block with a turret at each corner and the
// lantern that undergraduates call the Wedding Cake. The heights were read from
// a square-on photograph of 2017 and checked against the roof survey.
const { axis, west, east, south, north, half } = plan
/** Spacing of the turrets from the axis, and half the width of an octagonal shaft. */
const { span } = turrets,
  apothem = 1.53
const rows: Rows = [
  { sill: 1.4, top: 2.86, label: 3.27 },
  { sill: 5.35, top: 7.1, label: 7.5 },
  { sill: 9.4, top: 11.17, label: 11.6 },
  { sill: 13.2, top: 14.44, label: 14.86 },
]
const top = { foot: 16.24, head: 16.62, gap: 17.62, top: 18.27 }
const wide = { pitch: 1.62, slot: 0.64, thick: 0.34 }
/** The bay with the door stands forward of the wall on either side of it. */
const { forward, half: bay } = bayPlan
const iron = 'enamel:#20231f'

export function* tower(k: Kit) {
  yield* southFront(k)
  for (const s of both) flank(k, s)
  yield
  northFront(k)
  yield
  for (const s of both) {
    turret(k, axis + s * span, south, s, true)
    yield
    turret(k, axis + s * span, turrets.v, s, false)
    yield
  }
  roof(k)
  passage(k)
  yield
  yield* lantern(k)
}

/** A flat rose or lily of carved stone between two strings. */
function patera(k: Kit, x: number, y: number, z: number, r = 0.15) {
  for (const t of [0, Math.PI / 4]) k.box(x, y, z + 0.03, r * 1.8, r * 1.8, 0.08, deep, 0, 0, t)
  k.box(x, y, z + 0.075, r * 0.8, r * 0.8, 0.05, aged, 0, 0, 0.4)
}

function* southFront(k: Kit) {
  for (const s of both) {
    const [l, r] = s < 0 ? [-span + 1.2, -bay] : [bay, span - 1.2]
    front(k, [axis + l, south], [axis + r, south], {
      top: top.foot,
      windows: storeys(rows, [[s * 6.15 - l, 2]]),
    })
    k.at(axis, 0, south, 0, () => {
      k.at(l, 0, 0, 0, () => battlements(k, r - l, top, wide))
      strip(k, l, r, 0, string(15.46, 15.6, 0.09), dressed, false)
      for (const x of [5.35, 7.35]) patera(k, s * x, 15.92, 0)
    })
  }
  yield
  k.at(axis, 0, south + forward, 0, () => {
    for (const _ of doorBay(k));
  })
}

/** The projecting bay in the middle, with the door, its panels and the oriel. */
function* doorBay(k: Kit) {
  const door = arch(0, half, ground, 2.15, 0.85, 0, dressed)
  const surround = parallel(door, 0.44)
  pierced(k, -bay, bay, ground, top.foot, ketton, [surround])
  for (const s of both) {
    wall(k, s < 0 ? [-bay, -forward] : [bay, 0], s < 0 ? [-bay, 0] : [bay, -forward], (w) => {
      quad(k, [0, ground, 0], [w, ground, 0], [w, top.gap, 0], [0, top.gap, 0], ketton)
      strip(k, -0.1, w + 0.1, 0, string(top.foot, top.head, 0.14), aged, false)
      strip(k, 0, w, 0, string(15.46, 15.6, 0.09), dressed, false)
    })
    const stages = [
      { top: 4.85, out: bayPlan.out },
      { top: 8.15, out: 0.78 },
      { top: 11.5, out: 0.6 },
      { top: 15.2, out: 0.4 },
    ]
    buttress(k, s * bayPlan.at, bayPlan.wide - 0.1, ground, stages, pale, 0.6)
    plinth(k, s * bayPlan.at, bayPlan.wide, bayPlan.out)
    // A second buttress turns the corner against the side of the bay.
    k.at(s * bay, 0, bayPlan.back, (s * Math.PI) / 2, () => {
      buttress(
        k,
        0,
        bayPlan.side - 0.1,
        ground,
        stages.map((q) => ({ ...q, out: q.out * 0.5 })),
        pale,
        0.45
      )
      plinth(k, 0, bayPlan.side, bayPlan.out / 2)
    })
    // The shafts of the pinnacles carry on up in front of the parapet.
    k.box(s * 3.36, 17.4, -0.24, 0.64, 1.6, 0.64, pale)
    pinnacle(k, s * 3.36, -0.24, { foot: 18.1, neck: 18.85, top: 22.25, half: 0.33 }, { levels: 6 })
    quad(
      k,
      [s * 3.36 - 0.2, 16.9, 0.086],
      [s * 3.36 + 0.2, 16.9, 0.086],
      [s * 3.36 + 0.2, 18.2, 0.086],
      [s * 3.36 - 0.2, 18.2, 0.086],
      aged
    )
    patera(k, s * 3.1, 15.92, 0, 0.17)
    for (const [l, r] of [s < 0 ? [-bay, -2.4] : [2.4, bay]])
      strip(k, l, r, 0, string(15.46, 15.6, 0.09), dressed, false)
  }
  k.at(-bay, 0, 0, 0, () => battlements(k, 2 * bay, top, { ...wide, pitch: 1.66 }))
  yield

  // The door stands in a square frame of its own, with a rose in each spandrel.
  orders(k, door, 0.44, 0, 0.5, 5, [dressed, pale])
  label(k, 0, 1.42, 3.56, 0.7, dressed)
  for (const s of both) {
    roundel(k, s * 1.12, 3.1, 0.2, 0.004, 0.06, dressed, deep)
    k.box(s * 1.42, 1.4, 0.03, 0.11, 4, 0.08, dressed)
    blindPanel(k, s * 2.2)
  }
  oriel(k)
}

/** The foot of a buttress, stepped forward under a weathered course. */
function plinth(k: Kit, x: number, w: number, out: number) {
  strip(
    k,
    x - w / 2,
    x + w / 2,
    0,
    [
      [out + 0.1, ground],
      [out + 0.1, 0.62],
      [out + 0.14, 0.68],
      [out + 0.14, 0.75],
      [out, 0.92],
      [0, 0.92],
    ],
    dressed
  )
}

/** Two blind lights with cusped ogee heads below smaller ones, beside the door. */
function blindPanel(k: Kit, x: number) {
  const w = 0.5,
    z = 0.004
  quad(k, [x - w, 0.55, z], [x + w, 0.55, z], [x + w, 3.42, z], [x - w, 3.42, z], aged)
  for (const s of both) {
    const m = x + s * w * 0.5
    cinquefoil(k, m, 1.86, w * 0.46, 2.36, z + 0.05, dressed, false)
    for (const f of both) cinquefoil(k, m + f * w * 0.25, 2.72, w * 0.23, 3.1, z + 0.05, dressed, false)
    k.box(x + s * w, 1.95, 0.04, 0.09, 3, 0.09, dressed)
    k.box(m, 2.62, 0.03, 0.05, 0.6, 0.05, dressed)
  }
  k.box(x, 1.95, 0.03, 0.07, 2.9, 0.07, dressed)
  k.box(x, 3.3, 0.04, 2 * w, 0.3, 0.07, dressed)
  k.box(x, 0.5, 0.05, 2 * w + 0.1, 0.14, 0.14, dressed)
}

/** The oriel of three storeys over the door, on a corbel with carved shields. */
function oriel(k: Kit) {
  const outline: Vec2[] = [
    [-2.35, 0],
    [-1.8, 0.66],
    [1.8, 0.66],
    [2.35, 0],
  ]
  const body = (profile: Profile, tint: string, shade?: number[]) =>
    course(k, outline, profile, tint, { caps: false, shade })
  body(
    [
      [-0.62, 3.62],
      [-0.4, 3.72],
      [-0.3, 3.84],
      [-0.06, 3.96],
      [0.08, 4.02],
      [0.08, 4.12],
      [0, 4.24],
    ],
    aged,
    [0.7, 0.8, 0.75, 0.95, 1, 1, 1]
  )
  // A band of carved leaves lies along the wall under it.
  k.rod(-1.86, 3.5, 0.06, 1.86, 3.5, 0.06, 0.13, deep, 8)
  for (let i = 0; i < 25; i++) {
    const x = -1.8 + i * 0.15
    if (i % 2) k.box(x, 3.5, 0.165, 0.12, 0.12, 0.09, aged, 0, 0, Math.PI / 4)
    else for (const s of both) k.box(x, 3.5 + s * 0.085, 0.13, 0.13, 0.08, 0.09, aged, -s * 0.7, 0, s * 0.35)
  }

  const n = 5,
    w = 3.6,
    each = w / n,
    r = each / 2 - 0.065
  k.at(0, 0, 0.66, 0, () => {
    const pane = -0.19
    for (const [low, high] of [
      [4.95, 7.2],
      [9.1, 11.12],
      [13.4, 15.26],
    ])
      latticePane(k, -w / 2, w / 2, low, high, pane)
    // Stone backs of the shields and of the panels between the storeys.
    for (const [low, high] of [
      [4.2, 4.95],
      [7.2, 9.1],
      [11.12, 13.4],
      [15.26, 15.4],
    ])
      quad(k, [-w / 2, low, -0.1], [w / 2, low, -0.1], [w / 2, high, -0.1], [-w / 2, high, -0.1], ketton)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * each
      roundel(k, x, 4.57, r * 0.98, -0.09, 0.07, dressed, aged)
      k.box(x, 4.6, -0.04, 0.24, 0.24, 0.07, dressed)
      k.box(x, 4.47, -0.04, 0.17, 0.17, 0.07, dressed, 0, 0, Math.PI / 4)
      // Tall lights below an ogee, with two small ones above it.
      lattice(k, x, 5.0, 6.62, r * 2 - 0.02, pane + barDepth)
      for (const s of both) {
        fillet(
          k,
          s < 0
            ? [
                [x - r, 6.24],
                [x - r * 0.8, 6.46],
                [x - r * 0.25, 6.6],
                [x, 6.84],
              ]
            : [
                [x, 6.84],
                [x + r * 0.25, 6.6],
                [x + r * 0.8, 6.46],
                [x + r, 6.24],
              ],
          pane + 0.03,
          0.075,
          0.08
        )
        cinquefoil(k, x + (s * r) / 2, 7.0, r / 2, 7.2, pane + 0.07, dressed, false)
      }
      k.box(x, 7.0, pane + 0.05, 0.05, 0.42, 0.08, dressed)
      for (const [low, high] of [
        [9.15, 11.12],
        [13.45, 15.26],
      ]) {
        lattice(k, x, low, high - 0.16, r * 2 - 0.02, pane + barDepth)
        cinquefoil(k, x, high - r * 1.42, r, high, -0.06, dressed)
      }
      // Pairs of cusped panels fill the storeys between the lights.
      for (const s of both) {
        const m = x + (s * r) / 2
        cinquefoil(k, m, 8.7, r / 2, 8.96, -0.06, dressed, false)
        cinquefoil(k, m, 13.0, r / 2, 13.26, -0.06, dressed, false)
        for (const f of both) k.box(m, 11.4, -0.07, 0.045, 0.52, 0.05, dressed, 0, 0, f * 0.62)
      }
      k.box(x, 8.1, -0.07, 0.05, 1.6, 0.06, dressed)
      k.box(x, 12.45, -0.07, 0.05, 1.5, 0.06, dressed)
    }
    for (let i = 0; i <= n; i++)
      mullion(k, (i - n / 2) * each, 4.2, 15.3, 0.05, i % n ? 0.13 : 0.19, pane, pale)
  })
  // The narrow sides hold blind lights.
  for (const s of both)
    wall(k, s < 0 ? outline[0] : outline[2], s < 0 ? outline[1] : outline[3], (span) => {
      quad(k, [0, 4.2, -0.08], [span, 4.2, -0.08], [span, 15.4, -0.08], [0, 15.4, -0.08], ketton)
      for (const high of [4.9, 7.14, 8.96, 11.08, 13.26, 15.2])
        cinquefoil(k, span / 2, high - 0.42, span / 2 - 0.1, high, -0.03, dressed, false)
      for (const x of [0.06, span - 0.06]) k.box(x, 9.8, -0.02, 0.12, 11.2, 0.12, dressed)
    })
  for (const y of [4.95, 7.26, 8.98, 11.16, 11.7, 13.3])
    body(
      [
        [0.0, y - 0.05],
        [0.05, y - 0.02],
        [0.05, y + 0.03],
        [-0.05, y + 0.1],
      ],
      pale
    )
  // Cornice, pierced parapet and the lead roof behind it.
  body(
    [
      [0, 15.2],
      [0.18, 15.4],
      [0.18, 15.52],
      [0.05, 15.62],
    ],
    aged,
    [0.7, 0.9, 1, 1]
  )
  body(
    [
      [0, 15.6],
      [0, 16.0],
    ],
    deep
  )
  body(
    [
      [0.02, 15.98],
      [0.08, 16.02],
      [0.08, 16.12],
      [-0.14, 16.2],
      [-0.2, 16.1],
      [-0.2, 15.7],
    ],
    aged
  )
  const lattices = (a: Vec2, b: Vec2, count: number) =>
    wall(k, a, b, (span) => {
      const p = span / count
      for (let i = 0; i < count; i++)
        for (const f of both) k.box((i + 0.5) * p, 15.8, 0.015, 0.07, p * 1.15, 0.06, dressed, 0, 0, f * 0.75)
      for (let i = 0; i <= count; i++) k.box(i * p, 15.8, 0.015, i % count ? 0.05 : 0.12, 0.4, 0.07, dressed)
    })
  lattices(outline[0], outline[1], 2)
  lattices(outline[1], outline[2], 10)
  lattices(outline[2], outline[3], 2)
  const lid = outline.map(([x, z]): Point => [x, 15.75, z - 0.1])
  k.tri(lid[0], lid[1], lid[2], lead)
  k.tri(lid[0], lid[2], lid[3], lead)
}

/** Side walls, seen from the court below and over the roofs of the links above. */
function flank(k: Kit, s: number) {
  const u = s < 0 ? west : east,
    link = -28.1,
    [a, b] = [south - 1.2, north + 1.9]
  const windows = storeys(rows, [[s < 0 ? 3.4 : a - link - 3.4, 2]])
  if (s < 0) front(k, [u, link], [u, a], { top: top.foot, windows })
  else front(k, [u, a], [u, link], { top: top.foot, windows })
  const [c, d]: Vec2[] =
    s < 0
      ? [
          [u, b],
          [u, link],
        ]
      : [
          [u, link],
          [u, b],
        ]
  wall(k, c, d, (w) => quad(k, [0, 12.8, 0], [w, 12.8, 0], [w, top.foot, 0], [0, top.foot, 0], ketton))
  wall(k, s < 0 ? [u, b] : [u, a], s < 0 ? [u, a] : [u, b], (w) => {
    battlements(k, w, top, wide)
    strip(k, 0, w, 0, string(15.46, 15.6, 0.09), dressed, false)
  })
  if (s > 0)
    // Eight flues stand in a row on the east wall.
    chimneys(
      k,
      u - 0.62,
      -33.1,
      Math.PI / 2,
      { count: 8, foot: 16.7, base: 17.75, cap: 19.72, top: 20.05 },
      0.66
    )
  else
    // The wall on the other side rises to battlements of its own.
    k.at(u + 0.62, 0, -33.3, 0, () => {
      k.box(0, 17.6, 0, 0.8, 2.6, 5.2, dressed)
      for (let i = 0; i < 4; i++) {
        k.box(0, 19.2, -2.1 + i * 1.4, 0.8, 0.7, 0.86, parapet)
        k.box(0, 19.57, -2.1 + i * 1.4, 0.92, 0.09, 0.96, aged)
      }
    })
}

/** The brick wall to the garden between the turrets. */
function northFront(k: Kit) {
  const [l, r] = [axis + span - 1.5, axis - span + 1.5]
  wall(k, [l, north], [r, north], (w) => {
    const m = l - plan.walk,
      windows: [x: number, sill: number, top: number, w: number][] = []
    for (const [i, { sill, top }] of rows.entries()) {
      for (const x of [m - 3.95, m + 1.95, m + 5.5]) windows.push([x, sill - 0.1, top + 0.1, 1.15])
      if (i % 3 === 0) windows.push([m - 6.7, sill, top, 0.6])
    }
    // The stair in the middle is lit half way between the floors.
    for (const sill of [4.35, 8.0, 12.3]) windows.push([m, sill, sill + 1.35, 0.6])
    const door = light(m, 2 * half, bank, 2.05, 0.8, 0, dressed)
    pierced(k, 0, w, bank, top.foot, gault, [...windows.map((o) => cut(...o)), parallel(door, 0.16)])
    for (const o of windows) sash(k, ...o, o[3] > 1)
    orders(k, door, 0.16, 0, 0.3, 1, [dressed])
    battlements(k, w, top, { pitch: 1.36, slot: 0.5, thick: 0.34 })
    brickPlinth(k, 0, m - half - 0.3)
    brickPlinth(k, m + half + 0.3, w)
    const gaps = windows.map(([x, sill, head, size]): Gap => [x, size / 2 + 0.35, sill - 0.5, head + 0.4])
    creeper(k, w, [...gaps, [m, 1.4, bank, 3.6]], 4, 13.6)
  })
}

/** Cusps reach in from each side of a panel and leave four leaves open between them. */
function leaves(k: Kit, w: number, low: number, high: number, z: number, thick: boolean) {
  const mid = (low + high) / 2,
    h = (high - low) / 2
  const edge: Vec2[] = [
    [-0.94, 1],
    [-0.5, 0.88],
    [-0.16, 0.62],
    [0, 0.3],
    [0.16, 0.62],
    [0.5, 0.88],
    [0.94, 1],
  ]
  for (let turn = 0; turn < 4; turn++) {
    const at = ([a, b]: Vec2, d = z): Point => {
      const [c, s] = [
        [a, b],
        [b, -a],
        [-a, -b],
        [-b, a],
      ][turn]
      return [(c * w) / 2, mid + s * h, d]
    }
    for (let i = 1; i < edge.length; i++) {
      if (i < edge.length - 1) k.tri(at([0, 1.02]), at(edge[i]), at(edge[i + 1]), dressed)
      if (thick)
        quad(
          k,
          at(edge[i - 1]),
          at(edge[i]),
          at(edge[i], z - 0.13),
          at(edge[i - 1], z - 0.13),
          aged,
          undefined,
          [0.8, 0.6]
        )
    }
    k.tri(at([0, 1.02]), at(edge[0]), at(edge[1]), dressed)
  }
}

/** An octagonal corner turret. The two to the garden stand on square brick shafts. */
function turret(k: Kit, x: number, z: number, side: number, fair: boolean) {
  const shaft = ring(x, z, apothem)
  const base = fair ? ground : 15.2
  const lit = fair ? [0, side > 0 ? 2 : 6] : []
  for (let i = 0; i < 8; i++)
    wall(k, shaft[i], shaft[(i + 1) % 8], (w) => {
      const windows = lit.includes(i)
        ? storeys(rows, [[w / 2, 1]]).map((c, row) => ({ ...c, w: 0.4, label: row ? c.label : undefined }))
        : []
      // The face inside the block shows only above its roof.
      const hidden = fair && i === (side > 0 ? 5 : 3)
      pierced(
        k,
        0,
        w,
        hidden ? 16 : base,
        20.7,
        ketton,
        windows.map((c) => hole(c))
      )
      for (const c of windows) casement(k, c, { fine: false, drop: 0.3, ties: true })
      if (fair && !hidden) patera(k, w / 2, 15.92, 0, 0.13)
      leaves(k, w - 0.12, 20.94, 21.93, -0.04, fair)
      k.box(0, 21.42, -0.02, 0.15, 1.1, 0.17, dressed, 0, -Math.PI / 8)
      // Merlons turn the corners, with a gap in the middle of each face.
      const arm = w / 2 - 0.2
      for (const f of both) {
        const u = f < 0 ? arm / 2 : w - arm / 2
        k.box(u, 23.5, -0.14, arm + 0.06, 0.46, 0.28, parapet)
        k.box(u, 23.76, -0.13, arm + 0.12, 0.08, 0.38, aged)
      }
      k.box(w / 2, 23.27, -0.13, 0.4, 0.08, 0.38, aged)
      for (const u of [0, w / 2]) patera(k, u, 22.1, 0.1, 0.08)
      if (fair && lit.includes(i)) badge(k, w / 2, side > 0 === (i === 0))
    })
  const band = (profile: Profile, tint: string, shade?: number[]) =>
    course(k, shaft, profile, tint, { closed: true, shade })
  if (fair) {
    band(
      [
        [0.11, ground],
        [0.11, 0.6],
        [0.15, 0.68],
        [0, 0.86],
      ],
      dressed
    )
    band(string(3.96, 4.18), aged)
    band(string(15.46, 15.6, 0.09), dressed)
  }
  band(string(top.foot, top.head, 0.2), aged)
  band(
    [
      [0, 20.66],
      [0.13, 20.76],
      [0.13, 20.84],
      [0.02, 20.96],
    ],
    aged
  )
  // A wall stands behind the open panels. To the garden they look into the dark.
  band(
    [
      [-0.24, 20.9],
      [-0.24, 22],
    ],
    fair ? pale : '#4a4238'
  )
  band(
    [
      [0, 21.92],
      [0.04, 22.02],
      [0.12, 22.08],
      [0.3, 22.28],
      [0.3, 22.4],
      [0, 22.56],
      [0, 23.27],
    ],
    fair ? dressed : parapet,
    [0.7, 0.7, 0.65, 0.9, 1, 1, 1]
  )
  band(
    [
      [-0.28, 23.27],
      [-0.28, 22.9],
      [-1.5, 23.0],
    ],
    lead
  )
  if (fair) return
  // Square below, with stone at the corners.
  const { a, b } = turrets
  const square: Vec2[] = [
    [x - a, z + b],
    [x + a, z + b],
    [x + a, z - b],
    [x - a, z - b],
  ]
  for (const i of [1, 2, 3])
    wall(k, square[i], square[(i + 1) % 4], (w) => {
      const windows =
        i === 2 ? rows.map(({ sill, top }): [number, number, number, number] => [w / 2, sill, top, 0.5]) : []
      pierced(
        k,
        0,
        w,
        bank,
        15.6,
        gault,
        windows.map((o) => cut(...o))
      )
      for (const o of windows) sash(k, ...o)
      if (i === 2)
        creeper(
          k,
          w,
          windows.map(([x, sill, head]): Gap => [x, 0.55, sill - 0.4, head + 0.4]),
          x,
          side > 0 ? 14.2 : 12
        )
      for (const f of [0, 1])
        for (let j = 0; j < 12; j++) {
          const long = (i + j) % 2 ? 0.32 : 0.5
          k.box(f ? w - long / 2 : long / 2, -0.5 + j * 1.2, 0, long, 0.5, 0.03, parapet)
        }
    })
  course(
    k,
    square,
    [
      [0, 15.5],
      [0.16, 15.66],
      [0.16, 15.76],
      [-0.25, 16.3],
    ],
    aged,
    { closed: true }
  )
}

/** A crown over the Beaufort portcullis or the Tudor rose. */
function badge(k: Kit, x: number, rose: boolean) {
  k.at(x, 0, 0.06, 0, () => {
    k.cyl(0, 17.98, 0.06, 0.4, 0.37, 0.16, aged, 12)
    k.ball(0, 18.14, 0.05, 0.38, 0.27, 0.34, aged)
    for (let i = -2; i <= 2; i++) k.box(i * 0.15, 18.12, 0.36 - Math.abs(i) * 0.07, 0.08, 0.16, 0.1, dressed)
    k.box(0, 18.5, 0.08, 0.08, 0.28, 0.08, aged)
    k.box(0, 18.53, 0.08, 0.22, 0.07, 0.07, aged)
    if (rose) {
      k.cyl(0, 17.35, 0.02, 0.4, 0.42, 0.16, aged, 10, Math.PI / 2)
      for (let i = 0; i < 5; i++) {
        const t = (i * Math.PI * 2) / 5
        k.box(0.24 * Math.sin(t), 17.35 + 0.24 * Math.cos(t), 0.1, 0.26, 0.26, 0.08, dressed, 0, 0, -t)
      }
      k.cyl(0, 17.35, 0.12, 0.13, 0.15, 0.12, aged, 8, Math.PI / 2)
    } else {
      k.box(0, 17.32, -0.02, 0.62, 0.84, 0.04, deep)
      for (let i = 0; i < 5; i++) k.box(-0.26 + i * 0.13, 17.28, 0.04, 0.055, 0.94, 0.07, dressed)
      for (let i = 0; i < 4; i++) k.box(0, 17.0 + i * 0.21, 0.06, 0.64, 0.055, 0.06, dressed)
    }
  })
}

function roof(k: Kit) {
  const [w, e, s, n] = [west + 0.4, east - 0.4, south - 0.35, north + 0.4],
    inset = 4.9,
    [low, high] = [16.95, 19.4]
  const [W, E, S, N] = [w + inset, e - inset, s - inset, n + inset]
  const a: Point = [w, low, s],
    b: Point = [e, low, s],
    c: Point = [e, low, n],
    d: Point = [w, low, n]
  const A: Point = [W, high, S],
    B: Point = [E, high, S],
    C: Point = [E, high, N],
    D: Point = [W, high, N]
  pitch(k, a, b, B, A, slates)
  pitch(k, b, c, C, B, slates)
  pitch(k, c, d, D, C, slates)
  pitch(k, d, a, A, D, slates)
  flat(
    k,
    [
      [W, S],
      [E, S],
      [E, N],
      [W, N],
    ],
    high
  )
  for (const [p, q] of [
    [a, A],
    [b, B],
    [c, C],
    [d, D],
  ])
    k.rod(p[0], p[1] + 0.03, p[2], q[0], q[1] + 0.03, q[2], 0.07, lead, 6)
  chimneys(k, axis - 5.75, -25.6, 0, { count: 4, foot: 17.6, base: 19.72, cap: 21.4, top: 21.72 }, 0.66)
  chimneys(k, axis + 5.8, -25.8, 0, { count: 4, foot: 17.6, base: 19.6, cap: 21.35, top: 21.66 }, 0.66)
  chimneys(
    k,
    axis + 3.15,
    -24.6,
    Math.PI / 2,
    { count: 3, foot: 17.8, base: 19.9, cap: 21.75, top: 22.08 },
    0.66
  )
}

/** The way through the block. Its two doors stand open, so that light falls in from the garden. */
function passage(k: Kit) {
  const [s, n] = [south + forward - 0.48, north + 0.28],
    crown = 3.0
  const line: Vec2[] = [
    [-half, ground],
    [-half, 2.15],
    [-half * 0.74, 2.64],
    [-half * 0.36, 2.9],
    [0, crown],
    [half * 0.36, 2.9],
    [half * 0.74, 2.64],
    [half, 2.15],
    [half, ground],
  ]
  // Darkest half way along.
  const steps = [s, s - 2.5, s - 6, (s + n) / 2, n + 6, n + 2.5, n],
    tones = [0.8, 0.5, 0.3, 0.24, 0.3, 0.5, 0.8]
  k.at(axis, 0, 0, 0, () => {
    for (let i = 1; i < steps.length; i++) {
      const [a, b] = [steps[i - 1], steps[i]],
        tone: [number, number] = [tones[i - 1], tones[i]]
      for (let j = 1; j < line.length; j++) {
        const [p, q] = [line[j - 1], line[j]]
        const uv: Vec2[] = [
          [a, j],
          [b, j],
          [b, j + (j === 1 || j === 8 ? 2.8 : 0.5)],
          [a, j + (j === 1 || j === 8 ? 2.8 : 0.5)],
        ]
        quad(k, [p[0], p[1], a], [p[0], p[1], b], [q[0], q[1], b], [q[0], q[1], a], ketton, uv, tone)
      }
      const y = (v: number) => 0.27 + (0.13 * (v - s)) / (s - n)
      quad(
        k,
        [half, y(a), a],
        [half, y(b), b],
        [-half, y(b), b],
        [-half, y(a), a],
        'flags:#cdbfa9',
        [
          [half, a],
          [half, b],
          [-half, b],
          [-half, a],
        ],
        tone
      )
    }
    // Worn thresholds carry the floor out to the paths.
    k.box(0, 0.175, s + 0.33, 2 * half, 0.2, 0.7, 'flags:#cdbfa9')
    k.box(0, 0.045, n - 0.24, 2 * half, 0.2, 0.52, 'flags:#cdbfa9')
    // Both leaves of the outer doors are folded back.
    for (const f of both) k.box(f * (half - 0.05), 1.4, s - 0.55, 0.07, 2.4, 0.85, oak)
    for (const v of [s - 6, n + 6]) {
      k.box(0, 2.62, v, 0.17, 0.26, 0.17, '#e8d9ae')
      k.box(0, 2.78, v, 0.22, 0.05, 0.22, iron)
      k.box(0, 2.88, v, 0.02, 0.2, 0.02, iron)
    }
  })
}

const centre: Vec2 = [axis, -30]
/** Distance of the outer piers from the middle, and that of the angles of the glazed stage. */
const outer = 3.2,
  angle = 2.18,
  face = 2.0

/** The clock stage, the glazed stage in its ring of flying buttresses, and the crown. */
function* lantern(k: Kit) {
  const [x, z] = centre
  const core = ring(x, z, face)
  const band = (profile: Profile, tint: string, shade?: number[]) =>
    course(k, core, profile, tint, { closed: true, shade })
  band(
    [
      [0.12, 17],
      [0.12, 21.2],
      [0, 21.42],
      [0, 24.1],
    ],
    dressed
  )
  band(
    [
      [0, 23.5],
      [0.14, 23.62],
      [0.14, 23.7],
      [0.04, 23.78],
      [0.04, 23.86],
      [-0.1, 24.12],
    ],
    aged
  )
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4
    k.at(x + face * Math.sin(t), 0, z + face * Math.cos(t), t, () => lanternFace(k, i % 2 === 0))
    if (i % 4 === 3) yield
  }
  for (let i = 0; i < 8; i++) {
    // The local X of each pier points away from the middle.
    const t = ((i + 0.5) * Math.PI) / 4
    k.at(x, 0, z, t - Math.PI / 2, () => pier(k))
    if (i % 2) yield
  }
  band(
    [
      [0, 27.42],
      [0.16, 27.54],
      [0.16, 27.64],
      [0.04, 27.76],
      [0.04, 28.14],
      [-0.18, 28.18],
      [-1.2, 28.1],
    ],
    dressed,
    [0.7, 1, 1, 1, 1, 0.9, 0.7]
  )
  yield
  crown(k)
}

/** One side of the lantern: a blank dial or a plain wall below, and a tall traceried window. */
function lanternFace(k: Kit, dial: boolean) {
  if (dial) {
    k.box(0, 22.5, 0.02, 1.76, 1.92, 0.05, dressed)
    k.box(0, 22.5, 0.045, 1.6, 1.76, 0.04, aged)
    // A hollow around the unnumbered dial. The pale centre sits below
    // the lip, clear of the square backing and the narrow dark bevel.
    const at = (i: number, r: number, z: number): Point => {
      const t = (i * Math.PI) / 12
      return [r * Math.cos(t), 22.5 + r * Math.sin(t), z]
    }
    for (let i = 0; i < 24; i++) {
      const a = at(i, 0.72, 0.21),
        b = at(i + 1, 0.72, 0.21)
      const c = at(i, 0.6, 0.11),
        d = at(i + 1, 0.6, 0.11)
      quad(k, at(i, 0.84, 0.06), at(i + 1, 0.84, 0.06), b, a, pale)
      quad(k, a, b, d, c, deep)
      k.tri([0, 22.5, 0.11], c, d, ketton)
    }
    k.cyl(0, 22.5, 0.13, 0.03, 0.03, 0.05, iron, 6, Math.PI / 2)
    // A small battlement runs along the top of the frame.
    for (let i = -4; i <= 4; i++) k.box(i * 0.19, 23.86, 0.06, 0.11, 0.14, 0.1, dressed)
  }
  const w = 0.6,
    pane = -0.24,
    [sill, head] = [24.24, 27.3]
  // The wall on each side splays towards the glass.
  for (const s of both) {
    const [a, b] = s < 0 ? [-0.86, -w] : [w, 0.86]
    const [p, q] = s < 0 ? [0, pane] : [pane, 0]
    quad(k, [a, sill - 0.2, p], [b, sill - 0.2, q], [b, 27.5, q], [a, 27.5, p], dressed, undefined, [1, 0.8])
  }
  quad(k, [-w, sill, pane], [w, sill, pane], [w, head, pane], [-w, head, pane], 'glass:#464341')
  k.box(0, sill - 0.08, pane + 0.08, 2 * w, 0.18, 0.18, dressed)
  k.box(0, head + 0.08, pane + 0.08, 2 * w, 0.2, 0.18, dressed)
  mullion(k, 0, sill, head, pane + 0.16, 0.16, pane, pale)
  for (const s of both) {
    const m = s * w * 0.5
    cames(k, m - 0.25, m + 0.25, sill, 26.05, pane + barDepth)
    // Ogee heads, then two narrow lights over each.
    fillet(
      k,
      [
        [m - 0.27, 25.72],
        [m - 0.2, 25.92],
        [m - 0.06, 26.04],
        [m, 26.22],
        [m + 0.06, 26.04],
        [m + 0.2, 25.92],
        [m + 0.27, 25.72],
      ],
      pane + barDepth,
      0.095,
      0.09,
      pale
    )
    k.box(m, 26.72, pane + 0.06, 0.09, 1.05, 0.12, pale)
    for (const f of both) {
      const u = m + f * 0.145
      for (const g of both) k.box(u + g * 0.052, 27.2, pane + 0.05, 0.05, 0.24, 0.08, dressed, 0, 0, g * 0.5)
    }
  }
  // Two gaps in the parapet are lined with lead.
  for (const u of [-0.2, 0.2]) k.box(u, 28.08, -0.06, 0.13, 0.22, 0.24, '#30343a')
  k.box(0, 28.22, -0.05, 1.5, 0.05, 0.28, aged)
}

/** Diamond panes in lead, clipped to an upright light. */
function cames(k: Kit, l: number, r: number, low: number, high: number, z: number) {
  const pitch = 0.25,
    slope = 1.7,
    t = 0.011
  const w = r - l
  for (const s of both)
    for (let c = -w * slope; c < high - low; c += pitch * slope) {
      // Y rises with X on one family of lines and falls on the other.
      const from = Math.max(0, -c / slope),
        to = Math.min(w, (high - low - c) / slope)
      if (to - from < 0.03) continue
      const at = (u: number, d: number): Point => [s > 0 ? l + u : r - u, low + c + u * slope + d, z]
      const p = [at(from, -t * 2), at(to, -t * 2), at(to, t * 2), at(from, t * 2)]
      if (s < 0) p.reverse()
      quad(k, p[0], p[1], p[2], p[3], '#23282d')
    }
}

/** A pier on an angle of the lantern with its flying arch. Local X points away from the middle. */
function pier(k: Kit) {
  // Solid from the roof to the glazed stage, with a weathered foot.
  const block = (from: number, to: number, w: number): Vec2[] => [
    [from, w / 2],
    [to, w / 2],
    [to, -w / 2],
    [from, -w / 2],
  ]
  course(
    k,
    block(1.7, 3.36, 0.78),
    [
      [0.16, 17],
      [0.16, 20.9],
      [0, 21.24],
      [0, 23.02],
      [-0.09, 23.6],
      [-0.03, 23.7],
      [-0.03, 23.8],
      [-0.16, 23.92],
    ],
    dressed,
    { closed: true }
  )
  k.box(2.4, 23.86, 0, 1.5, 0.1, 0.46, aged)
  // The pier steps in twice on its way up to the pinnacle.
  const stages = [
    [23.9, 25.1, 0.52, 0.42],
    [25.1, 26.3, 0.44, 0.36],
    [26.3, 26.8, 0.34, 0.32],
  ]
  for (const [low, high, d, w] of stages) {
    k.box(outer - 0.06 + (d - 0.52) / 2, (low + high) / 2, 0, d, high - low, w, dressed)
    k.box(outer - 0.06 + (d - 0.52) / 2, high - 0.05, 0, d + 0.07, 0.1, w + 0.08, aged)
  }
  pinnacle(k, outer - 0.14, 0, { foot: 26.6, neck: 26.95, top: 28.2, half: 0.15 }, { levels: 4 })
  // Three curved bars form the open flyer, with crockets on the top one.
  const curve: Vec2[] = [
    [outer - 0.3, 26.28],
    [2.62, 26.44],
    [2.42, 26.74],
    [2.28, 27.12],
    [2.2, 27.5],
  ]
  rib(k, curve, 0, 0.13, 0.2)
  rib(
    k,
    [
      [outer - 0.3, 25.62],
      [2.2, 26.62],
    ],
    0,
    0.09,
    0.16
  )
  rib(
    k,
    [
      [outer - 0.3, 25.02],
      [2.76, 25.46],
      [2.55, 25.68],
      [2.34, 25.46],
      [2.2, 25.02],
    ],
    0,
    0.09,
    0.16
  )
  for (const [a, b] of [
    [2.72, 26.46],
    [2.46, 26.76],
    [2.32, 27.12],
    [2.26, 27.42],
  ])
    k.box(a + 0.05, b + 0.07, 0, 0.17, 0.13, 0.15, dressed, 0.4, 0, 0.8)
  // The angle shaft of the glazed stage ends in a taller pinnacle.
  k.box(angle - 0.06, 25.9, 0, 0.3, 4.1, 0.36, dressed)
  pinnacle(k, angle - 0.04, 0, { foot: 27.7, neck: 28.5, top: 29.95, half: 0.16 }, { levels: 4 })
}

/** The flared stone crown with its crocketed ribs, finials and gilded vane. */
function crown(k: Kit) {
  const [x, z] = centre
  const outline: Vec2[] = [
    [1.72, 28.16],
    [1.36, 28.62],
    [1.0, 29.2],
    [0.68, 29.85],
    [0.44, 30.55],
    [0.32, 31.2],
    [0.27, 31.66],
  ]
  course(
    k,
    ring(x, z, 0.2),
    outline.map(([r, y]): Profile[number] => [r - 0.2, y]),
    aged,
    { closed: true }
  )
  for (let i = 0; i < 8; i++) {
    const t = ((i + 0.5) * Math.PI) / 4
    k.at(x, 0, z, t, () => {
      // Curled leaves grow smaller towards the top of each rib.
      for (let j = 0; j < 8; j++) {
        const y = 28.4 + j * 0.42,
          n = outline.findIndex(([, h]) => h >= y),
          [a, b] = [outline[n - 1], outline[n]],
          r = (a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])) * 1.06,
          size = 0.27 - j * 0.012
        k.box(0, y, r, 0.12, size, 0.12, dressed, -0.5)
        k.box(0, y + size * 0.45, r + 0.1, 0.13, size * 0.55, 0.16, dressed, 0.5)
      }
    })
  }
  course(
    k,
    ring(x, z, 0.24),
    [
      [0, 31.6],
      [0.12, 31.68],
      [0.12, 31.76],
      [-0.04, 31.86],
      [-0.06, 32.1],
    ],
    dressed,
    { closed: true }
  )
  k.at(x, 0, z, Math.PI / 8, () => {
    finial(k, 0, 31.98, 0, 0.42)
    k.at(0, 0, 0, Math.PI / 4, () => finial(k, 0, 31.98, 0, 0.42))
    k.cyl(0, 32.75, 0, 0.09, 0.12, 0.4, dressed, 8)
    finial(k, 0, 32.82, 0, 0.24)
  })
  k.cyl(x, 33.75, z, 0.02, 0.035, 1.3, iron, 6)
  k.ball(x, 33.18, z, 0.07, 0.07, 0.07, iron)
  const gold = 'metal:#e2b74a'
  // The flag bears a rose and swings about its rod. A crown tops it.
  k.at(x, 0, z, 0.35, () => {
    k.box(0.27, 33.82, 0, 0.46, 0.5, 0.02, gold)
    for (const [u, v] of [
      [0.52, 33.6],
      [0.52, 34.04],
      [0.27, 34.1],
      [0.27, 33.54],
      [0.54, 33.82],
    ])
      k.box(u, v, 0, 0.09, 0.09, 0.022, gold, 0, 0, Math.PI / 4)
    k.box(-0.2, 33.84, 0, 0.32, 0.03, 0.02, gold)
    k.box(-0.38, 33.84, 0, 0.1, 0.1, 0.02, gold, 0, 0, Math.PI / 4)
    k.cyl(0, 34.42, 0, 0.17, 0.13, 0.1, gold, 10)
    for (let i = 0; i < 5; i++) {
      const t = (i * 2 * Math.PI) / 5
      k.ball(0.15 * Math.sin(t), 34.52, 0.15 * Math.cos(t), 0.035, 0.045, 0.035, gold)
    }
  })
}
