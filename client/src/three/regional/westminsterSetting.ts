import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { kerbside } from './castleEndGround'
import { entry, mark } from './laidPavement'
import { along, hedge, lampColumn, pave, shrub } from './placeParts'
import {
  bollards,
  collegeCars,
  collegeOrigin,
  collegeYaw,
  eastWall,
  gateCentre,
  gateHalf,
  gateHedge,
  gatePiers,
  gateYaw,
  northWall,
  lamps,
  obelisk,
  onCollege,
  onGate,
  pierSize,
  pillarBox,
  poundGate,
  poundLeaf,
  refuge,
  refugeYaw,
  roundabout,
  streetNames,
  terrace,
  terraceLine,
  wallHigh,
  wallThick,
  westWall,
} from './westminsterPlan'
import { frameAt } from './solidSpans'
import { ashlar, black, taper, worn } from './westminsterParts'
import { letterBox } from './millFixtures'
import { parkedCar } from './parking'
import { prism } from './wesleyCourt'
import { both } from './wesleyRanges'

// Gates, forecourt and garden wall of Westminster College. The gates are
// listed Grade II with their railings and four stone piers topped by balls.
// https://historicengland.org.uk/listing/the-list/list-entry/1126155
// https://www.geograph.org.uk/photo/2369331 (19 March 2011, gates and sign)
// https://www.geograph.org.uk/photo/784835 (14 April 2008, piers and wall)
// https://www.geograph.org.uk/photo/783938 (14 April 2008, corner of Pound Hill)
const red = 'brick:#9d9d9b',
  coping = 'stone:#bdb7ab',
  gravel = 'aggregate:#cdbd9c',
  apron = 'asphalt:#a7a29a',
  verge = 'aggregate:#b7a88b'

export function westminsterSetting(k: Kit) {
  ground(k)
  gates(k)
  for (const line of [eastWall, northWall, westWall]) gardenWall(k, line)
  scrolls(k)
  poundHillGate(k)
  forecourt(k)
  streetFurniture(k)
  junction(k)
}

function gardenWall(k: Kit, line: Vec2[]) {
  along(k, line, 3, (size, i) => {
    k.box(0, wallHigh / 2 - 0.2, 0, size + 0.02, wallHigh + 0.3, wallThick, red)
    k.box(0, 0.2, 0, size + 0.02, 0.7, wallThick + 0.1, red)
    k.box(0, wallHigh + 0.01, 0, size + 0.03, 0.11, wallThick + 0.14, coping)
    k.box(0, wallHigh + 0.09, 0, size + 0.03, 0.07, wallThick - 0.02, coping)
    // Shallow piers in every other bay.
    if (i % 2 === 0) k.box(-size / 2, wallHigh / 2 - 0.15, 0, 0.5, wallHigh + 0.2, wallThick + 0.16, red)
  })
}
/** The wall sweeps up to the outer piers in a stone-edged scroll. */
function scrolls(k: Kit) {
  for (const s of both)
    k.at(gateCentre[0], 0, gateCentre[1], gateYaw, () => {
      const from = s * 12.1
      for (let i = 0; i < 6; i++) {
        const t = (i + 0.5) / 6,
          high = 1.25 * (1 - t) * (1 - t),
          x = from + s * t * 1.7
        k.box(x, wallHigh + high / 2, 0, 0.29, high + 0.06, wallThick, red)
        k.box(x, wallHigh + high + 0.07, 0, 0.36, 0.12, wallThick + 0.14, coping, 0, 0, -s * (1 - t) * 0.95)
      }
      k.cyl(from + s * 0.34, wallHigh + 1.3, 0, 0.26, 0.26, wallThick + 0.12, coping, 14, Math.PI / 2)
    })
}

function gates(k: Kit) {
  k.at(gateCentre[0], 0, gateCentre[1], gateYaw, () => {
    gatePiers.forEach((u, i) => pier(k, u, i === 1 || i === 2))
    for (const s of both) {
      bay(k, s * 3.66, s * 10.99)
      leaf(k, s)
    }
    overthrow(k)
    // Stone kerb of the drive between the piers.
    k.sign(3.1, 1.86, pierSize / 2 + 0.03, 0.66, 0.36, 'WESTMINSTER COLLEGE', '#17181a', '#d9cba0', 0, {
      height: 0.2,
      weight: 600,
      border: true,
    })
  })
}
/** Square stone pier with a moulded cap, four scrolls and a ball. */
function pier(k: Kit, u: number, carved: boolean) {
  const w = pierSize
  k.at(u, 0, 0, 0, () => {
    k.box(0, 0.12, 0, w + 0.34, 0.6, w + 0.34, worn)
    k.box(0, 0.5, 0, w + 0.18, 0.2, w + 0.18, ashlar)
    k.box(0, 2.3, 0, w, 3.6, w, ashlar)
    for (const s of both) {
      // Raised panels between the corners.
      k.box(0, 2.3, (s * w) / 2, w - 0.26, 3.2, 0.05, ashlar)
      k.box((s * w) / 2, 2.3, 0, 0.05, 3.2, w - 0.26, ashlar)
    }
    for (const [y, out, h] of [
      [4.1, 0.1, 0.12],
      [4.24, 0.26, 0.16],
      [4.4, 0.42, 0.16],
      [4.53, 0.3, 0.1],
    ])
      k.box(0, y, 0, w + out, h, w + out, y > 4.35 ? worn : ashlar)
    k.box(0, 4.68, 0, 0.62, 0.22, 0.62, worn)
    for (const [a, b] of [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      k.cyl(a * 0.3, 4.76, b * 0.3, 0.15, 0.15, 0.2, worn, 10, Math.PI / 2, (a * b * Math.PI) / 4)
      k.ball(a * 0.2, 4.95, b * 0.2, 0.13, 0.1, 0.13, worn)
    }
    // A smooth ball. Eight bands of sixteen faces hold up at close range.
    const r = 0.42,
      y = 5.36
    for (let j = 0; j < 8; j++) {
      const a = (j / 8) * Math.PI - Math.PI / 2,
        b = ((j + 1) / 8) * Math.PI - Math.PI / 2
      k.cyl(
        0,
        y + (r * (Math.sin(a) + Math.sin(b))) / 2,
        0,
        r * Math.cos(b),
        r * Math.cos(a),
        r * (Math.sin(b) - Math.sin(a)),
        worn,
        16
      )
    }
    if (!carved) return
    // Shield in a wreath with a cherub over it and drapery below, front and back.
    for (const s of both) {
      const z = s * (w / 2 + 0.05)
      k.box(0, 3.25, z, 0.42, 0.5, 0.08, worn)
      k.box(0, 3.25, z + s * 0.045, 0.3, 0.36, 0.05, ashlar)
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * 2 * Math.PI
        k.ball(0.34 * Math.cos(a), 3.25 + 0.4 * Math.sin(a), z, 0.12, 0.1, 0.07, i % 2 ? ashlar : worn)
      }
      k.ball(0, 3.78, z + s * 0.02, 0.1, 0.11, 0.09, ashlar)
      for (const t of both) k.ball(t * 0.2, 3.78, z, 0.14, 0.07, 0.05, worn)
      for (const [x, y2, h] of [
        [-0.24, 2.62, 0.2],
        [0.24, 2.62, 0.2],
        [0, 2.5, 0.26],
      ])
        k.ball(x, y2, z, 0.08, h, 0.06, worn)
    }
  })
}
/** Iron railings on a stone kerb between two piers. */
function bay(k: Kit, a: number, b: number) {
  const x = (a + b) / 2,
    w = Math.abs(b - a)
  k.box(x, 0.2, 0, w, 0.62, 0.36, worn)
  k.box(x, 0.53, 0, w, 0.08, 0.44, ashlar)
  for (const y of [0.72, 1.5, 2.55, 2.68]) k.box(x, y, 0, w, 0.045, 0.045, black)
  const n = Math.round(w / 0.15)
  for (let i = 1; i < n; i++) {
    const u = Math.min(a, b) + (i / n) * w,
      tall = i % 2 === 0
    k.box(u, tall ? 1.75 : 1.2, 0, 0.022, tall ? 2.4 : 1.3, 0.022, black)
    k.cyl(u, tall ? 3.02 : 1.91, 0, 0.003, 0.028, 0.16, black, 4)
  }
  // Stays with a scroll in every quarter.
  for (const f of [0.25, 0.5, 0.75]) {
    const u = a + (b - a) * f
    k.box(u, 1.7, 0, 0.06, 2.4, 0.06, black)
    k.rod(u, 2.2, 0, u, 0.5, -0.5, 0.018, black, 5)
    k.ball(u, 3, 0, 0.05, 0.09, 0.05, black)
  }
}
/** One leaf of the gates, turned back into the forecourt. */
function leaf(k: Kit, s: number) {
  k.at(s * (gateHalf - 0.05), 0, -0.3, s * (Math.PI / 2 - 0.06), () => {
    const w = 2.45,
      x = (s * w) / 2
    for (const y of [0.16, 1.15, 1.32, 2.5]) k.box(x, y, 0, w, 0.05, 0.045, black)
    for (const f of [0, 1]) k.box(s * f * w, 1.4, 0, 0.07, 2.7, 0.07, black)
    for (let i = 1; i < 17; i++) {
      const u = (s * i * w) / 17,
        top = 2.6 + 0.35 * Math.sin((i / 17) * Math.PI)
      k.box(u, (top + 0.16) / 2, 0, 0.022, top - 0.16, 0.022, black)
      k.cyl(u, top + 0.07, 0, 0.003, 0.026, 0.14, black, 4)
      if (i < 16) k.box(u + (s * w) / 34, 0.65, 0, 0.018, 0.98, 0.018, black)
    }
    scroll(k, x - 0.4, 1.8, 0.2)
    scroll(k, x + 0.4, 1.8, -0.2)
  })
}
/** Flat iron scroll. A negative size turns the other way. */
function scroll(k: Kit, x: number, y: number, size: number, turns = 1.35, spin = 0) {
  const n = 11,
    s = Math.sign(size)
  let last: Vec2 | undefined
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      r = Math.abs(size) * (1 - 0.75 * t),
      a = spin + t * turns * 2 * Math.PI
    const p: Vec2 = [x + s * r * Math.cos(a), y + r * Math.sin(a)]
    if (last) k.rod(last[0], last[1], 0, p[0], p[1], 0, 0.018, black, 4)
    last = p
  }
}
/** Wrought-iron overthrow with an oval badge. The small gilt tree in it is simplified. */
function overthrow(k: Kit) {
  const half = gateHalf
  for (const s of both) {
    // Fixed panels of scrolls beside the leaves.
    for (const u of [half - 0.02, half - 0.3]) k.box(s * u, 1.75, 0, 0.04, 3.4, 0.04, black)
    for (let y = 0.5; y < 3; y += 0.36) scroll(k, s * (half - 0.16), y, s * 0.12, 1.1)
  }
  for (const y of [3.05, 3.16, 3.42]) k.box(0, y, 0, 2 * half, 0.04, 0.05, black)
  for (let i = 1; i < 26; i++) k.box((i / 26 - 0.5) * 2 * half, 3.29, 0, 0.018, 0.24, 0.018, black)
  // An arched frame that climbs to the middle in steps.
  const line: Vec2[] = [
    [2.5, 3.45],
    [2.05, 3.62],
    [1.62, 4.06],
    [1.1, 4.24],
    [0.62, 4.62],
    [0, 4.86],
  ]
  for (const s of both) {
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      k.rod(s * a[0], a[1], 0, s * b[0], b[1], 0, 0.022, black, 5)
    }
    for (const [x, y, r] of [
      [2.05, 3.6, 0.16],
      [1.6, 3.74, 0.26],
      [1.02, 3.86, 0.34],
      [0.72, 4.34, 0.2],
      [0.45, 3.62, 0.17],
      [0.3, 4.66, 0.14],
    ] as const) {
      scroll(k, s * x, y, s * r, 1.4, 0.4)
      scroll(k, s * (x - r * 0.6), y + r * 0.7, -s * r * 0.6, 1.2)
    }
    for (const [x, y] of [
      [2.3, 3.62],
      [1.62, 4.2],
      [1.1, 4.42],
      [0.55, 4.8],
    ]) {
      k.box(s * x, y, 0, 0.018, 0.34, 0.018, black)
      k.cyl(s * x, y + 0.2, 0, 0.003, 0.03, 0.12, black, 4)
    }
  }
  k.box(0, 4.98, 0, 0.03, 0.5, 0.03, black)
  for (const [y, w] of [
    [5.02, 0.3],
    [5.14, 0.2],
  ])
    k.box(0, y, 0, w, 0.025, 0.025, black)
  k.cyl(0, 5.3, 0, 0.003, 0.04, 0.18, black, 4)
  // Oval badge.
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 2 * Math.PI,
      b = ((i + 1) / 16) * 2 * Math.PI
    k.rod(
      0.26 * Math.cos(a),
      3.98 + 0.36 * Math.sin(a),
      0,
      0.26 * Math.cos(b),
      3.98 + 0.36 * Math.sin(b),
      0,
      0.02,
      black,
      4
    )
  }
  k.box(0, 3.84, 0, 0.05, 0.22, 0.03, '#c9a64c')
  for (const [x, y, r] of [
    [0, 4.1, 0.11],
    [-0.1, 4.02, 0.08],
    [0.1, 4.02, 0.08],
  ])
    k.ball(x, y, 0, r, r * 1.2, 0.03, '#d6b65c')
}

/** Dark boarded gate on Pound Hill. Both leaves stand open. */
function poundHillGate(k: Kit) {
  const [a, b] = poundGate,
    yaw = Math.atan2(a[1] - b[1], b[0] - a[0]),
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yaw, () => {
    for (const s of both) {
      k.box(s * (w / 2 + 0.22), 1.1, 0, 0.5, 2.6, 0.5, red)
      k.box(s * (w / 2 + 0.22), 2.44, 0, 0.62, 0.14, 0.62, coping)
      const x = s * (w / 2 - 0.04)
      k.box(x, 1.02, -0.15 - poundLeaf / 2, 0.05, 1.8, poundLeaf, '#2d2f30')
      for (const y of [0.35, 1.7])
        k.box(x - s * 0.04, y, -0.15 - poundLeaf / 2, 0.05, 0.12, poundLeaf, '#232526')
    }
  })
}

function ground(k: Kit) {
  // Asphalt from the gates to both kerbs. It runs under the public footways.
  pave(
    k,
    [
      onGate(-13.2, 0.1),
      onGate(-3.6, 0.1),
      onGate(-3.6, -0.6),
      onGate(3.6, -0.6),
      onGate(3.6, 0.1),
      onGate(13.2, 0.1),
      [-371.6, -683.4],
      [-380.3, -680.6],
      [-388, -679.2],
      [-398.2, -686.4],
    ],
    0.008,
    apron
  )
  // Tarmac from the carriageway of Pound Hill to the wall, where cars park.
  pave(
    k,
    [
      [-304.4, -719.7],
      [-307.3, -723],
      [-316.3, -732.4],
      [-356.6, -765.4],
      [-351.4, -770],
      [-314.9, -733.4],
      [-299.4, -716.6],
      [-303.6, -715.6],
    ],
    0.008,
    apron
  )
  // The pavement widens at the corner of Pound Hill, up to the wall.
  kerbside(
    k,
    [
      [-324, -702.3],
      [-309.3, -709.2],
      [-305.45, -711.95],
      [-303.8, -715.6],
      [-304.5, -719.4],
    ],
    ['w3792618', 'w3994561'],
    apron,
    9
  )
  // The tip between the two streets, under both raised pavements.
  pave(
    k,
    [
      [-304.3, -712.6],
      [-300, -710.4],
      [-296.4, -712.4],
      [-298.7, -717.6],
      [-303.9, -717.8],
    ],
    -0.033,
    apron
  )
  // Loose gravel before the railings, as in every view from the road.
  for (const s of both)
    pave(
      k,
      [onGate(s * 3.6, 0.1), onGate(s * 11, 0.1), onGate(s * 11.2, 2), onGate(s * 4.2, 1.7)],
      0.016,
      verge
    )
  // Pale gravel between the gates and the lawns.
  pave(
    k,
    [
      onGate(-11, -0.4),
      onGate(11, -0.4),
      onCollege(33.2, 20.5),
      onCollege(33.6, 12.2),
      onCollege(31.7, 13.4),
      onCollege(-4.2, 13.4),
      onCollege(-6, 13.6),
      onCollege(-10, 22),
    ],
    0.012,
    gravel
  )
  // Flags from the steps to the door, between the two lawns.
  pave(
    k,
    [onCollege(13.3, 13.3), onCollege(16.2, 13.3), onCollege(15.9, 0.9), onCollege(13.1, 0.9)],
    0.014,
    'flags:#b9b2a4'
  )
}

/**
 * Painted roundabout before the gates, as in the views of 2008 and 2018, and the
 * refuge in Northampton Street. Its bollards were white and gold in 2008 and
 * yellow by 2023. Sizes were read against the gate piers, to about 0.5 m.
 * https://www.geograph.org.uk/photo/5711614 (roundabout and refuge)
 * https://www.geograph.org.uk/photo/7513258 (yellow bollards)
 */
function junction(k: Kit) {
  const white = 'marking:#dddbd1',
    yellow = 'enamel:#e8b321'
  const at = (turn: number, r: number): Vec2 => [
    roundabout[0] + r * Math.cos(turn),
    roundabout[1] + r * Math.sin(turn),
  ]
  pave(
    k,
    Array.from({ length: 28 }, (_, i) => at((i / 28) * 2 * Math.PI, 2)),
    0.005,
    white
  )
  for (let i = 0; i < 3; i++) {
    const from = 0.5 + (i * 2 * Math.PI) / 3
    mark(
      k,
      Array.from({ length: 8 }, (_, j) => at(from + j * 0.13, 3.4)),
      0.2
    )
    pave(k, [at(from + 0.9, 3), at(from + 0.9, 3.8), at(from + 1.2, 3.4)], 0.005, white)
  }
  // Traffic gives way where the two arms before the college come in.
  entry(k, [-377, -676.9], [-375.7, -672.9])
  entry(k, [-396.9, -680.6], [-394.5, -683.7])

  const [a, b] = refuge.line,
    long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    half = refuge.wide / 2
  // Feet stay on the road, so the stone edge only shows a low rim.
  const place = frameAt([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], refugeYaw),
    nose = half * 0.6
  const ring = both.flatMap((s) =>
    Array.from({ length: 7 }, (_, i) => {
      const t = (i / 6) * Math.PI
      return place(s * half * Math.cos(t), s * (long / 2 - nose + nose * Math.sin(t)))
    })
  )
  pave(k, ring, 0.018, 'asphalt:#8f8b84')
  along(k, [...ring, ring[0]], 1, (size) =>
    k.box(0, -0.02, 0, size + 0.02, 0.12, 0.14, 'stone:#b8babb')
  )
  for (const [x, z] of bollards)
    k.at(x, 0, z, refugeYaw, () => {
      k.box(0, 0.06, 0, 0.42, 0.14, 0.34, '#3a3c3d')
      k.box(0, 0.56, 0, 0.34, 0.94, 0.2, yellow)
      k.cyl(0, 1.03, 0, 0.17, 0.17, 0.2, yellow, 16, Math.PI / 2)
      for (const s of both)
        k.at(0, 0.84, s * 0.104, s > 0 ? 0 : Math.PI, () => {
          k.cyl(0, 0, 0, 0.13, 0.13, 0.012, '#eceae4', 18, Math.PI / 2)
          k.cyl(0, 0, 0.004, 0.116, 0.116, 0.012, 'enamel:#1f58a6', 18, Math.PI / 2)
          k.box(0.005, 0.005, 0.012, 0.022, 0.14, 0.006, '#f1efe9', 0, 0, -Math.PI / 4)
          k.box(-0.022, -0.042, 0.012, 0.08, 0.02, 0.006, '#f1efe9')
          k.box(-0.042, -0.022, 0.012, 0.02, 0.08, 0.006, '#f1efe9')
        })
    })
  for (const [[x, z], yaw, high] of lamps) lampColumn(k, x, z, yaw, high, black)
}

function streetFurniture(k: Kit) {
  // No photograph shows the cipher of the box or the words on the blue plaque.
  k.at(pillarBox[0], 0.01, pillarBox[1], gateYaw, () => letterBox(k, false))
  k.at(gateCentre[0], 0, gateCentre[1], gateYaw, () => {
    k.cyl(gatePiers[3] - 0.18, 2.5, pierSize / 2 + 0.045, 0.24, 0.24, 0.03, '#2a66b0', 24, Math.PI / 2)
  })
  for (const [name, at, yaw, wide] of streetNames)
    k.at(at[0], 0, at[1], yaw, () => {
      for (const s of both) k.box(s * wide * 0.4, 0.45, -0.03, 0.06, 1.1, 0.05, black)
      k.box(0, 0.98, -0.01, wide, 0.19, 0.03, '#f0efe9')
      k.sign(0, 0.98, 0.012, wide - 0.02, 0.17, name, '#f3f2ec', '#17181a', 0, {
        height: 0.62,
        weight: 700,
        border: true,
      })
    })
}

function forecourt(k: Kit) {
  // Obelisk on two octagonal steps in the turning circle.
  k.at(obelisk[0], 0, obelisk[1], collegeYaw, () => {
    const octagon = (r: number) =>
      Array.from({ length: 8 }, (_, i): Vec2 => {
        const a = ((i + 0.5) * Math.PI) / 4
        return [r * Math.sin(a), r * Math.cos(a)]
      })
    prism(k, octagon(1.8), -0.1, 0.26, worn, true)
    prism(k, octagon(1.28), 0.26, 0.47, worn, true)
    k.box(0, 0.6, 0, 0.98, 0.28, 0.98, ashlar)
    k.box(0, 1.22, 0, 0.82, 1, 0.82, ashlar)
    k.box(0, 1.78, 0, 1, 0.16, 1, worn)
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => k.box(0, 1.24, 0.42, 0.42, 0.42, 0.05, worn, 0, 0, Math.PI / 4))
    // Four-sided shaft with a small pyramid on top.
    taper(k, 0, 0, 1.85, 5.25, 0.33, 0.25, ashlar)
    taper(k, 0, 0, 5.25, 5.6, 0.25, 0, ashlar)
  })
  // Low retaining wall and planting before the range. The broad steps lie on the axis of the door.
  k.at(collegeOrigin[0], 0, collegeOrigin[1], collegeYaw, () => {
    for (const [l, r] of terrace) {
      const n = Math.ceil((r - l) / 3)
      for (let i = 0; i < n; i++) {
        const w = (r - l) / n,
          x = l + (i + 0.5) * w
        k.box(x, 0.12, terraceLine, w + 0.01, 0.72, 0.3, red)
        k.box(x, 0.51, terraceLine, w + 0.01, 0.09, 0.4, coping)
      }
    }
    for (const u of [13.05, 16.45]) k.box(u, 0.28, terraceLine, 0.46, 0.9, 0.46, ashlar)
    k.box(14.75, 0.02, terraceLine + 0.2, 2.9, 0.12, 0.9, ashlar)
    k.box(14.75, 0.05, terraceLine - 0.35, 2.9, 0.14, 0.7, worn)
  })
  // Clipped plants at the foot of the wall and round the lawns.
  for (const [u, v, h] of [
    [2.9, 1.1, 0.9],
    [6.4, 1.1, 1],
    [9.6, 1.1, 0.9],
    [17, 1.2, 0.9],
    [19.8, 1.1, 1],
    [23.1, 1.1, 1.1],
    [26.4, 1.1, 0.9],
    [30.2, 1.2, 1.2],
    [-1.2, 3.3, 0.9],
    // Beside the round bay and the stack, in the view of 31 March 2000
    [-4.7, 3.9, 0.85],
    [-5.2, 10.6, 1],
    [-5.1, 12, 0.8],
    [3, 12.5, 0.6],
    [6, 12.5, 0.7],
    [9, 12.5, 0.6],
    [20, 12.5, 0.7],
    [24, 12.5, 0.6],
    [28, 12.5, 0.7],
  ])
    shrub(k, ...onCollege(u, v), h, h > 1 ? '#4c6b35' : '#64853f')
  for (const car of collegeCars) parkedCar(k, car)
  // Dark hedge behind the west bay of the railings.
  hedge(k, gateHedge, 1.7, 1, '#4a6636')
}
