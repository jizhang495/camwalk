import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { flowerBed } from '../regional/chapelCourtLevels'
import { library, penroseRange, west } from '../regional/chapelCourtPlan'
import {
  aged,
  block,
  course,
  courtWall,
  downpipe,
  dressing,
  gap,
  iron,
  lead,
  leaded,
  northward,
  parapet,
  penroseBrick,
  penroseTile,
  south,
  splay,
  steel,
  stoneWindow,
  upper,
  westward,
  type Bay,
} from '../regional/chapelCourtStone'
import { doorwayArms } from '../regional/johnsArms'
import {
  bar,
  both,
  eachSide,
  fill,
  headLine,
  light,
  panel,
  parallel,
  pierced,
  pitch,
  prism,
  quad,
  rake,
  type Point,
} from '../regional/selwynStone'
import type { BuildingDetail } from './types'

// North half of F. C. Penrose's range of 1885 on the west side of Chapel Court,
// St John's College. A gabled bay with a carved coat of arms over its door
// stands beside the library, a timber bell turret rises behind it and three
// tall arched windows light the ground floor towards the north.
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_chapel_court_02.JPG
// https://www.geograph.org.uk/photo/6010736 (9 December 2018)
// https://c20society.org.uk/?p=34386 (undated view by Tim Soar, with
// the green board of the College Office beside the door)

const brick = 'stock:#c79c88',
  tile = 'slate:#8d7c71',
  timber = 'matte:#6d5a49',
  gold = 'metal:#c79a3c',
  worn = 'stone:#c8b89a'
// Survey lines of the range, in the frame of the library front.
const bay = { l: 26.42, r: 29.87, v: 2.86, mid: 28.1, shoulder: 12.42, apex: 14.6 }
const wall = { l: 30.02, r: 39.17, v: flowerBed.wall, back: -11.7 }
const top = 15.9

function doorway(k: Kit) {
  const x = 27.78,
    w = 1.56,
    spring = 1.86,
    rise = 0.86
  const door = light(x, w, 0.42, spring, rise, 0.42, aged)
  const l = x - 1.0,
    r = 29.12,
    head = 2.86
  // Square stone frame with carved spandrels under a label.
  pierced(k, l, r, 0.2, head, worn, [door], bay.v + 0.03)
  k.at(0, 0, bay.v + 0.03, 0, () => {
    for (const [out, z] of [
      [0.07, 0.05],
      [0.17, 0.03],
    ])
      bar(k, headLine(parallel(door, out)), z, 0.06, 0.06, worn)
    for (const s of both) {
      k.box(x + s * (w / 2 + 0.07), (0.4 + spring) / 2, 0.02, 0.06, spring - 0.4, 0.06, worn)
      k.box(x + s * 0.62, 2.63, 0.02, 0.3, 0.3, 0.04, aged, 0, 0, Math.PI / 4)
      k.ball(x + s * 0.62, 2.63, 0.04, 0.1, 0.1, 0.05, worn)
    }
    k.box((l + r) / 2, head + 0.06, 0.07, r - l + 0.24, 0.11, 0.16, worn)
    k.box((l + r) / 2, head + 0.14, 0.04, r - l + 0.18, 0.06, 0.1, worn)
    for (const u of [l - 0.07, r + 0.07]) {
      k.box(u, 2.44, 0.05, 0.09, 0.76, 0.12, worn)
      k.box(u, 2.02, 0.07, 0.2, 0.16, 0.15, worn)
    }
  })
  // One plank leaf stands open in the photographs, the other is shut.
  const z = bay.v - 0.38,
    leaf = 'matte:#6b4630'
  fill(k, door, z - 0.03, 'matte:#1e1a17')
  const head2 = headLine(door, 9).filter(([u]) => u >= x - 1e-6)
  head2.slice(1).forEach(([b, q], i) => {
    const [a, p] = head2[i]
    quad(k, [a, 0.45, z], [b, 0.45, z], [b, q, z], [a, p, z], leaf)
  })
  for (let i = 0; i <= 4; i++) {
    const u = x + 0.03 + i * 0.185,
      t = (u - x) / (w / 2),
      h = spring + rise * 0.96 * Math.sqrt(Math.max(0, 1 - t * t))
    k.box(u, (0.45 + h) / 2, z + 0.012, i ? 0.016 : 0.06, h - 0.45, 0.03, i ? '#38241a' : leaf)
  }
  for (const y of [0.82, 1.5, 2.12]) k.box(x + 0.36, y, z + 0.03, 0.66, 0.06, 0.03, iron)
  k.ball(x + 0.1, 1.28, z + 0.05, 0.05, 0.05, 0.03, iron)
  k.box(x, 0.4, bay.v - 0.12, w, 0.1, 0.6, aged)
  k.sign(29.56, 1.74, bay.v + 0.035, 0.5, 0.31, 'COLLEGE OFFICE', '#1f3a2c', '#d8c98f', 0, {
    height: 0.3,
    weight: 600,
    border: true,
    pixelsPerMetre: 500,
  })
}

/** Lamp on a bracket below the carved arms. */
function arms(k: Kit) {
  const x = 28.02,
    z = bay.v
  doorwayArms(k, x, 3.66, z + 0.01, 0.56, 'stone:#d2c6ae', 'stone:#8f8670')
  k.box(x + 0.02, 3.5, z + 0.12, 0.05, 0.06, 0.24, iron)
  k.box(x + 0.02, 3.34, z + 0.2, 0.12, 0.24, 0.12, 'light:#e6e2d4')
  k.box(x + 0.02, 3.47, z + 0.2, 0.15, 0.03, 0.15, iron)
}

function gabledBay(k: Kit, foot: number) {
  const { l, r, v, mid, shoulder, apex } = bay
  const windows: Bay[] = [
    { x: 28.03, kind: 'label', lights: 2, sill: 5.6, head: 6.96, wide: 0.4, glass: leaded, tint: worn },
    { x: 28.03, kind: 'label', lights: 2, sill: 8.64, head: 9.86, wide: 0.4, glass: leaded, tint: worn },
  ]
  const door = light(27.95, 2.3, 0.2, 2.84, 0, 0)
  const slit = light(27.97, 0.2, 11.3, 11.96, 0.08, 0.2, dressing)
  const outline: Vec2[] = [
    [l, shoulder],
    [mid, apex],
    [r, shoulder],
  ]
  pierced(k, l, r, foot, outline, brick, [...windows.map(gap), door, light(27.97, 0.56, 11.12, 12.2, 0, 0)], v)
  k.at(0, 0, v, 0, () => {
    for (const w of windows) stoneWindow(k, w)
    pierced(k, 27.67, 28.27, 11.1, 12.22, dressing, [slit], 0.02)
    fill(k, slit, -0.17, leaded)
    for (const y of [5.33, 8.42]) course(k, l, r, y)
    block(k, l, r, 0, 0.08, foot, 0.62, brick)
    course(k, l, 26.6, 0.68, dressing, 0.1, 0.1)
    course(k, 29.3, r, 0.68, dressing, 0.1, 0.1)
    for (const s of both) {
      // Carved corbels carry a narrow strip up to each kneeler.
      const u = s < 0 ? l + 0.14 : r - 0.14
      k.box(u, 11.55, 0.05, 0.28, 1.72, 0.12, brick)
      k.box(u, 10.62, 0.09, 0.42, 0.13, 0.22, dressing)
      k.ball(u, 10.48, 0.1, 0.17, 0.13, 0.13, aged)
      k.box(u + s * 0.02, shoulder + 0.03, -0.12, 0.46, 0.17, 0.56, dressing)
      rake(k, s < 0 ? l + 0.32 : r - 0.32, shoulder + 0.34, mid, apex + 0.12, 0.17, -0.12, 0.5, dressing)
    }
    k.box(mid, apex + 0.16, -0.12, 0.24, 0.2, 0.5, dressing)
  })
  // Sides, seen over the parapets.
  south(k, l, () => {
    panel(k, wall.back, v, foot, shoulder, 0, brick)
    for (const y of [5.33, 8.42, 11.36]) course(k, 0, v, y)
    k.box(v - 0.14, 11.55, 0.05, 0.28, 1.72, 0.12, brick)
  })
  northward(k, r, () => {
    panel(k, -v, -wall.back, foot, shoulder, 0, brick)
    for (const y of [5.0, 8.45, 11.36]) course(k, -v, -wall.v, y)
  })
  doorway(k)
  arms(k)
  // Ridge from gable to gable.
  const ridge = apex + 0.02,
    low = shoulder - 0.06
  for (const s of both) {
    const u = s < 0 ? l - 0.14 : r + 0.14,
      [a, b] = s < 0 ? [wall.back, v - 0.3] : [v - 0.3, wall.back]
    pitch(k, [u, low, a], [u, low, b], [mid, ridge, b], [mid, ridge, a], tile)
    k.box(u, low - 0.04, (a + b) / 2, 0.1, 0.1, Math.abs(b - a), steel)
  }
  k.box(mid, ridge + 0.03, (wall.back + v) / 2 - 0.1, 0.2, 0.1, v - wall.back - 0.3, 'slate:#a8968a')
  // Garden gable.
  westward(k, wall.back, () => {
    const rear = [6, 9.1].map((sill): Bay => ({ x: -mid, kind: 'plain', lights: 3, sill, head: sill + 1.36 }))
    pierced(
      k,
      -r,
      -l,
      foot,
      [
        [-r, shoulder],
        [-mid, apex],
        [-l, shoulder],
      ],
      brick,
      rear.map(gap)
    )
    for (const w of rear) stoneWindow(k, w)
    for (const s of both)
      rake(k, s < 0 ? -r + 0.1 : -l - 0.1, shoulder + 0.08, -mid, apex + 0.12, 0.17, -0.12, 0.44, dressing)
  })
}

function northPart(k: Kit, foot: number) {
  const { l, r, v, back } = wall
  const arches = [33.1, 35.55, 38.0].map(
    (x, i): Bay => ({
      x,
      kind: 'arch',
      lights: 3,
      sill: 1.5,
      head: 4.15,
      wide: 0.44,
      joined: i === 1 ? 2 : i ? -1 : 1,
      glass: leaded,
    })
  )
  const floors = [
    { sill: 5.68, head: 7.02 },
    { sill: 8.92, head: 10.2 },
  ]
  k.at(0, 0, v, 0, () => {
    courtWall(
      k,
      l,
      r,
      foot,
      [...arches, ...upper(33.3, 3, floors), ...upper(35.75, 1, floors), ...upper(38.1, 2, floors)].map(
        (b) => ({
          ...b,
          glass: leaded,
        })
      ),
      undefined,
      brick,
      [1.2, 5.02, 8.45]
    )
    downpipe(k, 30.3, 0.6, 10.7)
  })
  // Garden wall with the same storeys. Its windows are an estimate.
  westward(k, back, () => {
    const bays = [31.6, 34.4, 37.3].flatMap((x): Bay[] =>
      [1.5, 5.68, 8.92].map((sill) => ({
        x: -x,
        kind: 'plain',
        lights: 3,
        sill,
        head: sill + 1.4,
        glass: leaded,
      }))
    )
    pierced(k, -39.21, -bay.r, foot, 11.9, brick, bays.map(gap))
    for (const b of bays) stoneWindow(k, b)
    for (const y of [5.02, 8.45]) course(k, -39.21, -bay.r, y)
    block(k, -39.21, -bay.r, -0.2, 0.1, 11.8, 11.95, steel)
  })
  // Two roofs meet here. The one along the court runs on, the other ends in a hip.
  const x = 35.2,
    front = -3.2,
    rear = -8.1
  const eave = 11.75,
    v0 = v - 0.42
  const q = (a: Point, b: Point, c: Point, d: Point) => pitch(k, a, b, c, d, tile)
  q([bay.r - 1.2, eave, v0], [39.2, eave, v0], [39.2, top, front], [bay.r - 1.2, top, front])
  q([39.2, eave, back - 0.12], [bay.r - 1.2, eave, back - 0.12], [bay.r - 1.2, top, rear], [x, top, rear])
  q([39.2, eave, front - (top - eave)], [39.2, eave, back - 0.12], [x, top, rear], [x, top, front])
  k.tri([39.2, top, front], [39.2, eave, front - (top - eave)], [x, top, front], tile, [
    [0, 4.1],
    [0, 0],
    [4, 4.1],
  ])
  quad(k, [bay.r - 1.2, top, front], [x, top, front], [x, top, rear], [bay.r - 1.2, top, rear], lead)
  northward(k, 39.2, () => {
    const roof: Vec2[] = [
      [-v0, eave],
      [-front, top],
      [-front + top - eave, eave],
      [-back, eave],
    ]
    pierced(k, -v, -back, foot, [[-v, parapet - 0.1], [-v0, parapet - 0.1], ...roof], brick)
  })
  quad(k, [l, 11.52, v - 0.36], [r, 11.52, v - 0.36], [r, eave, v0 - 0.02], [l, eave, v0 - 0.02], lead)
}

/** Brick stack with an oversailing cap and round pots. */
function stack(k: Kit, u: number, v: number, w: number, d: number, low: number, high: number, pots: number) {
  block(k, u - w / 2, u + w / 2, v - d / 2, v + d / 2, low, high - 0.5, brick)
  for (const [y, h, o] of [
    [high - 0.5, 0.12, 0.05],
    [high - 0.38, 0.12, 0.1],
    [high - 0.26, 0.18, 0.13],
  ])
    block(k, u - w / 2 - o, u + w / 2 + o, v - d / 2 - o, v + d / 2 + o, y, y + h, brick)
  splay(
    k,
    [u - w / 2 + 0.05, u + w / 2 - 0.05, v - d / 2 + 0.05, v + d / 2 - 0.05],
    0.14,
    high - 0.08,
    high + 0.05,
    aged
  )
  for (let i = 0; i < pots; i++) {
    const z = v + (i - (pots - 1) / 2) * 0.5
    k.cyl(u, high + 0.38, z, 0.12, 0.15, 0.7, 'matte:#c79a6d', 12)
    for (const y of [0.2, 0.42, 0.64]) k.cyl(u, high + y, z, 0.16, 0.16, 0.06, 'matte:#b98a5f', 12)
  }
}

/** Lead covered foot, eight-sided timber lantern and a smaller stage under a dome with a weathervane. */
function bellTurret(k: Kit) {
  const u = 28.75,
    v = -5.1,
    seam = 'metal:#79828a'
  prism(k, 8, u, v, 14.4, 16.55, 1.36, 1.28, lead)
  eachSide(k, 8, u, v, 1.34, (_, w) => {
    // Raised seams make a chevron on every face.
    for (const s of both) k.rod(s * w * 0.46, 16.45, -0.04, 0, 15.3, 0.03, 0.035, seam, 6)
    k.box(0, 16.5, -0.02, w + 0.04, 0.12, 0.12, seam)
  })
  prism(k, 8, u, v, 16.55, 18.35, 1.26, 1.26, timber)
  eachSide(k, 8, u, v, 1.27, (_, w) => {
    const window = light(0, w - 0.26, 16.86, 17.75, 0.32)
    fill(k, window, 0.012, leaded)
    bar(k, headLine(window), 0.07, 0.07, 0.06, timber)
    k.box(0, 16.82, 0.04, w - 0.1, 0.08, 0.1, timber)
    for (const s of both) k.box(s * (w / 2 - 0.05), 17.4, 0.02, 0.12, 1.7, 0.12, timber)
    k.box(0, 17.4, 0.03, 0.03, 1.1, 0.03, timber)
    k.box(0, 18.3, 0.03, w + 0.05, 0.12, 0.14, timber)
  })
  // Swept lead eaves in three stages.
  for (const [low, high, a, b] of [
    [18.28, 18.36, 1.3, 1.82],
    [18.36, 18.78, 1.84, 1.12],
    [18.78, 19.1, 1.12, 0.72],
  ])
    prism(k, 8, u, v, low, high, a, b, lead)
  prism(k, 8, u, v, 19.0, 20.12, 0.66, 0.66, timber)
  eachSide(k, 8, u, v, 0.67, (_, w) => {
    panel(k, -w / 2 + 0.09, w / 2 - 0.09, 19.22, 19.94, 0.008, leaded)
    for (const s of both) k.box(s * (w / 2 - 0.02), 19.55, 0.01, 0.09, 1.1, 0.09, timber)
  })
  for (const [low, high, a, b] of [
    [20.08, 20.15, 0.7, 1.0],
    [20.15, 20.42, 1.01, 0.8],
    [20.42, 20.75, 0.8, 0.5],
    [20.75, 20.98, 0.5, 0.1],
  ])
    prism(k, 8, u, v, low, high, a, b, lead)
  // Iron finial with curled braces, gilt knops and a gilt cock.
  k.rod(u, 20.9, v, u, 23.35, v, 0.032, iron, 8)
  for (const [y, r] of [
    [21.18, 0.13],
    [21.55, 0.08],
    [22.5, 0.06],
  ])
    k.ball(u, y, v, r, r, r, gold)
  for (let i = 0; i < 4; i++) {
    const t = (i * Math.PI) / 2
    const at = (d: number, y: number): Point => [u + d * Math.sin(t), y, v + d * Math.cos(t)]
    const line = [at(0.3, 20.75), at(0.3, 21.4), at(0.16, 21.8), at(0.04, 21.95)]
    for (let j = 1; j < line.length; j++) k.rod(...line[j - 1], ...line[j], 0.02, iron, 6)
    k.rod(...at(0, 22.75), ...at(0.34, 22.75), 0.014, iron, 6)
    k.box(...at(0.36, 22.75), 0.07, 0.09, 0.07, iron)
  }
  // The bird faces along the court.
  k.at(u, 23.5, v, -0.5, () => {
    k.ball(0, 0, 0, 0.3, 0.13, 0.08, gold)
    k.ball(0.26, 0.16, 0, 0.09, 0.11, 0.06, gold)
    k.box(0.37, 0.15, 0, 0.1, 0.04, 0.03, gold)
    for (const t of [0.5, 0.85, 1.2]) k.box(-0.36, 0.09 + 0.1 * t, 0, 0.36, 0.06, 0.04, gold, 0, 0, -t)
  })
}

export default {
  id: 'w158913905',
  name: "Penrose's range, St John's College",
  partOf: 'w158913951',
  view: [-22.9, -512.6, -34.9, -521.6, 5.5],
  mass(k) {
    const foot = k.scope === 'building' ? -0.12 : -0.35
    // Its floor and strings line up with the library, which stands a little lower.
    const lift = foundationLevel(library) - foundationLevel(penroseRange)
    k.at(west.x, lift, west.z, west.yaw, () => {
      gabledBay(k, foot)
      northPart(k, foot)
      // The ridge of the library roof runs into the foot of the bell turret.
      for (const s of both) {
        const v = -5 + s * 1.9,
          [a, b] = s > 0 ? [26.4, 30] : [30, 26.4]
        pitch(k, [a, 13.8, v], [b, 13.8, v], [b, 15.8, -5], [a, 15.8, -5], penroseTile)
      }
      bellTurret(k)
      stack(k, 26.95, -7, 0.8, 0.8, 13, 17.4, 1)
      stack(k, 31.6, -7, 1.0, 1.5, 15.5, 19.2, 2)
      // Raised flower bed with a stone kerb below the tall windows.
      if (k.scope === 'district') {
        const { l, r, deep, top, kerb } = flowerBed
        block(k, l, r, wall.v, wall.v + deep, foot, top, penroseBrick)
        block(k, l - 0.06, r + 0.04, wall.v + deep - 0.15, wall.v + deep + 0.05, top, top + kerb, dressing)
      }
    })
    return true
  },
} satisfies BuildingDetail
