import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { plane, side, soldiers, type Item } from './catharineParts'
import { door, eavesBoard, lights, onFront, pipe, sash, verge, type Site } from './gwydirParts'
import { coat, dim, face, shaded, sheet, type Point } from './homeFinish'
import { flats, southStair } from './yorkMarksPlan'

// 46 to 88 York Terrace, gated flats of about 1990 in golden brick: gabled stair towers with
// steps up to black doors, French windows under white round heads, and dormers in one long white
// strip behind the parapet. A drive runs under the building to the car park behind it.
//
// Seen, all for looking only: the whole group from the car park,
// https://www.rightmove.co.uk/properties/166905551 (2025), the west front and the steps of the
// second tower, https://www.rightmove.co.uk/properties/147560693 (2024), the drive with its red
// lintel, https://www.rightmove.co.uk/properties/171835562 (2026).
// Measured: ridges, eaves, towers and the lower link over the drive, from the survey of 11
// December 2019, and heights in the photos against windows and doors.
// Estimated: every back wall, the date, the west end beyond its first windows, and the whole
// front of 46, of which only the end wall shows in the photo of 2025.
const brick = coat('gault:#ecca90'),
  end = coat('gault:#dcb87c'),
  redBrick = coat('brick:#b4583f'),
  tread = coat('brick:#a96a50'),
  slates = coat('slate:#595d63'),
  cream = coat('render:#e6e1d3'),
  white = '#f1f0eb',
  black = '#1d1f22',
  stone = '#d9d2c2',
  bands: [number, ReturnType<typeof coat>][] = [
    [6.05, brick],
    [99, brick],
  ]
const top = 6.05,
  terrace = 5,
  strip = 1.2,
  eave = 7.5,
  ridge = 10.95,
  mid = 5.3,
  low = 5.35
const { long, deep, drive, soffit, gable, link, towers, out, corner, wide } = flats
const linkRidge = 9.84,
  linkMid = 3.9,
  linkRear = 8.15
const southRidge = 10.6,
  southMid = 4.9

/** White sash with a row of bricks on end above it. */
const window = (x: number, y: number, w = 1.02, h = 1.36): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low: y,
  top: y + h,
  deep: 0.07,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1 })
    k.box(o.x, y - 0.035, 0.015, w + 0.1, 0.07, 0.1, white)
    soldiers(k, o.x - w / 2 - 0.02, o.x + w / 2 + 0.02, y + h, end)
  },
})
const lowSill = 0.2,
  upSill = 3
const pairOf = (...xs: number[]) => xs.flatMap((x) => [window(x, lowSill, 1.02, 1.3), window(x, upSill)])

/** Half-round field with bricks on end round it. */
function roundHead(k: Kit, x: number, y: number, r: number, tint: string) {
  const n = 14
  const at = (i: number, q: number, z: number): Point => {
    const a = Math.PI * (1 - i / n)
    return [x + q * Math.cos(a), y + q * Math.sin(a), z]
  }
  for (let i = 0; i < n; i++) {
    k.tri([x, y, 0.012], at(i + 1, r, 0.012), at(i, r, 0.012), tint)
    face(k, [at(i, r, 0.008), at(i + 1, r, 0.008), at(i + 1, r + 0.23, 0.008), at(i, r + 0.23, 0.008)], end, [
      [0, i * 0.15],
      [0, i * 0.15 + 0.15],
      [0.23, i * 0.15 + 0.15],
      [0.23, i * 0.15],
    ])
  }
}
/** Pair of glazed doors on to the balcony, under a white round head. */
const french = (x: number): Item => ({
  from: x - 0.62,
  to: x + 0.62,
  low: 2.42,
  top: 4.5,
  deep: 0.06,
  paint: (k, o) => {
    for (const s of [-1, 1])
      lights(k, { ...o, x: o.x + s * 0.31, w: 0.62 }, { frame: white, parts: 2, bars: 4 })
    k.box(o.x, 4.53, 0.02, 1.3, 0.1, 0.06, white)
    roundHead(k, o.x, 4.58, 0.62, white)
  },
})
/** Sash under the same head. */
const headed = (x: number, y: number): Item => ({
  ...window(x, y, 1.16, 1.02),
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1 })
    k.box(o.x, y - 0.035, 0.015, 1.26, 0.07, 0.1, white)
    k.box(o.x, y + 1.04, 0.02, 1.22, 0.1, 0.06, white)
    roundHead(k, o.x, y + 1.09, 0.6, white)
  },
})

/** Railings between two points of a front, with a rail along the top. */
function rails(k: Kit, a: Point, b: Point, high = 1, step = 0.115) {
  const d = Math.hypot(b[0] - a[0], b[2] - a[2]),
    n = Math.max(2, Math.round(d / step))
  k.rod(a[0], a[1] + high, a[2], b[0], b[1] + high, b[2], 0.021, black, 6)
  k.rod(a[0], a[1] + 0.1, a[2], b[0], b[1] + 0.1, b[2], 0.012, black, 4)
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      post = i % 9 === 0 || i === n
    const y = a[1] + (b[1] - a[1]) * t
    k.box(
      a[0] + (b[0] - a[0]) * t,
      y + high / 2 + (post ? -0.02 : 0.05),
      a[2] + (b[2] - a[2]) * t,
      post ? 0.032 : 0.013,
      post ? high : high - 0.1,
      post ? 0.032 : 0.013,
      black
    )
  }
}

/** One flight in its own frame: X across, Z down from the landing. Cheeks of brick carry the railings. */
function flight(
  k: Kit,
  half: number,
  y: number,
  foot: number,
  run: number,
  cheeks: [boolean, boolean] = [true, true]
) {
  const n = Math.max(4, Math.round((y - foot) / 0.165)),
    rise = (y - foot) / n,
    deepStep = run / (n - 1)
  for (let i = 1; i < n; i++) {
    const level = y - i * rise,
      z = (i - 0.5) * deepStep
    k.box(0, (level + foot) / 2 - 0.1, z, 2 * half, level - foot + 0.2, deepStep, tread.tint)
    k.box(0, level - 0.012, z + 0.02, 2 * half, 0.036, deepStep + 0.02, '#99604a')
  }
  cheeks.forEach((on, i) => {
    if (!on) return
    const s = i ? 1 : -1,
      x = s * (half + 0.11)
    const line: Vec2[] = [
      [0, y + 0.16],
      [run, foot + rise + 0.16],
    ]
    for (const t of [-1, 1])
      k.at(x + t * 0.11, 0, 0, (t * Math.PI) / 2, () => {
        const u = (z: number) => -t * z
        const ring: Point[] = [
          [u(0), foot - 0.2, 0],
          [u(run), foot - 0.2, 0],
          [u(run), line[1][1], 0],
          [u(0), line[0][1], 0],
        ]
        face(
          k,
          ring,
          brick,
          ring.map(([a, b]): Vec2 => [a, b])
        )
      })
    k.box(x, (foot + line[1][1]) / 2 - 0.1, run - 0.004, 0.22, line[1][1] - foot + 0.2, 0.01, brick.tint)
    const tilt = Math.atan2(line[0][1] - line[1][1], run)
    k.box(
      x,
      (line[0][1] + line[1][1]) / 2 + 0.03,
      run / 2,
      0.25,
      0.07,
      Math.hypot(run, line[0][1] - line[1][1]),
      end.tint,
      tilt
    )
    rails(k, [x, line[0][1] + 0.05, 0.04], [x, line[1][1] + 0.05, run - 0.06], 0.86, 0.13)
  })
}

/** Stair tower on a front whose wall lies at z 0. The steps are drawn apart. */
function tower(k: Kit, s: Site, [l, r]: Vec2) {
  const x = (l + r) / 2,
    half = (r - l) / 2,
    peak = 7.85,
    y = 6.2
  const entry: Item = {
    from: x - 0.52,
    to: x + 0.52,
    low: flats.door,
    top: flats.door + 2.12,
    deep: 0.06,
    paint: (k, o) => {
      door(k, o, { paint: black, frame: white, step: false })
      soldiers(k, o.x - 0.56, o.x + 0.56, o.top, end)
    },
  }
  side(
    k,
    s,
    [l, out],
    [r, out],
    { tops: y, bands: [[99, brick]], items: [{ ...entry, from: entry.from - l, to: entry.to - l }] },
    () => {
      const c = half
      // Entry panel and lamp
      k.box(c + 0.78, flats.door + 1.45, 0.03, 0.14, 0.24, 0.05, '#c3c7c6')
      k.box(c + 0.05, flats.door + 2.5, 0.06, 0.36, 0.11, 0.12, '#3a3c3d')
      // Window with a half-round foot
      const w = 0.5,
        head = 5.98,
        spring = 5.24
      k.box(c, (head + spring) / 2, 0.012, 2 * w, head - spring, 0.05, white)
      const n = 14
      const at = (i: number, q: number, z: number): Point => {
        const a = Math.PI * (1 + i / n)
        return [c + q * Math.cos(a), spring + q * Math.sin(a), z]
      }
      for (let i = 0; i < n; i++) {
        k.tri([c, spring, 0.036], at(i, w, 0.036), at(i + 1, w, 0.036), white)
        k.tri([c, spring, 0.042], at(i, w - 0.09, 0.042), at(i + 1, w - 0.09, 0.042), 'glass:#46505a')
        face(
          k,
          [at(i, w + 0.23, 0.008), at(i + 1, w + 0.23, 0.008), at(i + 1, w, 0.008), at(i, w, 0.008)],
          end,
          [
            [0, i * 0.12],
            [0, i * 0.12 + 0.12],
            [0.23, i * 0.12 + 0.12],
            [0.23, i * 0.12],
          ]
        )
      }
      sheet(k, c - w + 0.09, c + w - 0.09, spring + 0.05, head - 0.09, 0.042, 'glass:#3f4a55')
      k.box(c, spring + 0.01, 0.04, 2 * w, 0.085, 0.05, white)
      // White boarded gable
      k.tri([0, y, 0], [2 * half, y, 0], [c, peak - 0.03, 0], cream.tint, [
        [0, 0],
        [2 * half * 11, 0],
        [half * 11, 18],
      ])
    }
  )
  for (const [x0, turn] of [
    [l, -1],
    [r, 1],
  ] as const) {
    const [p, q]: Vec2[] =
      turn < 0
        ? [
            [x0, 0],
            [x0, out],
          ]
        : [
            [x0, out],
            [x0, 0],
          ]
    side(k, s, p, q, { tops: y, bands: [[99, brick]] })
    // The sides above the parapet, back to the dormers
    const [a, b]: Vec2[] =
      turn < 0
        ? [
            [x0, -strip],
            [x0, 0],
          ]
        : [
            [x0, 0],
            [x0, -strip],
          ]
    side(k, s, a, b, { tops: y, bands: [[99, brick]], base: terrace })
  }
  const over = 0.14,
    fall = (peak - y) / half,
    back = -strip - 0.45
  for (const t of [-1, 1]) {
    const e: Point = [x + t * (half + over), y - over * fall, out + 0.16]
    plane(k, s, slates, y, e, [e[0], e[1], back], [x, peak, back], [x, peak, e[2]])
    k.box(e[0] + t * 0.03, e[1] - 0.02, (e[2] - strip) / 2, 0.09, 0.09, e[2] + strip, black)
    sheetUnder(k, [x + t * half, y - 0.02], [e[0], e[1] - 0.02], e[2], -strip)
  }
  verge(
    k,
    [
      [l - over, y - over * fall],
      [x, peak],
    ],
    out + 0.15,
    white,
    0.24,
    0.05
  )
  verge(
    k,
    [
      [x, peak],
      [r + over, y - over * fall],
    ],
    out + 0.15,
    white,
    0.24,
    0.05
  )
  k.box(x, peak - 0.02, out + 0.18, 0.2, 0.2, 0.12, '#8b8478')
  k.rod(x, peak + 0.02, out + 0.16, x, peak + 0.02, back, 0.07, '#606469', 6)
}
/** Underside of an overhang, from the wall to the edge of the slates. */
function sheetUnder(k: Kit, [x, y]: Vec2, [X, Y]: Vec2, near: number, far: number) {
  const t = dim(white, 0.8)
  k.tri([x, y, near], [X, Y, near], [X, Y, far], t)
  k.tri([x, y, near], [X, Y, far], [x, y, far], t)
}

/** Parapet with its coping and back, and the white strip of dormers on the terrace behind it. */
function attic(
  k: Kit,
  s: Site,
  [l, r]: Vec2,
  windows: [x: number, n: number][],
  cuts: Vec2[],
  [stripL, stripR]: Vec2 = [l, r]
) {
  let from = l
  for (const [a, b] of [...cuts, [r, r] as Vec2]) {
    if (a - from > 0.05) {
      k.box((from + a) / 2, top + 0.02, -0.12, a - from, 0.07, 0.3, end.tint)
      k.box((from + a) / 2, (top + terrace) / 2, -0.24, a - from, top - terrace, 0.03, brick.tint)
    }
    from = b
  }
  plane(
    k,
    s,
    coat('felt:#6d6e6c'),
    terrace,
    [stripL, terrace, -0.2],
    [stripR, terrace, -0.2],
    [stripR, terrace, -strip],
    [stripL, terrace, -strip]
  )
  const items = windows.map(([x, n]): Item => {
    const w = 0.62 * n
    return {
      from: x - w / 2 - stripL,
      to: x + w / 2 - stripL,
      low: 6.12,
      top: 7.12,
      deep: 0.05,
      paint: (k, o) => {
        lights(k, o, { frame: white, parts: n })
        k.box(o.x, 6.09, 0.02, w + 0.1, 0.06, 0.12, white)
      },
    }
  })
  side(k, s, [stripL, -strip], [stripR, -strip], {
    tops: eave + 0.06,
    bands: [[99, cream]],
    items,
    base: terrace,
  })
  k.box((stripL + stripR) / 2, eave - 0.05, -0.98, stripR - stripL, 0.12, 0.28, white)
  k.box((stripL + stripR) / 2, eave - 0.01, -0.86, stripR - stripL, 0.1, 0.1, black)
}
/** Brick wing between two terraces, falling from the dormers to the parapet. */
function fin(k: Kit, x: number, wideAs = 0.24) {
  const ring: Vec2[] = [
    [0.2, terrace],
    [strip, terrace],
    [strip, 7.3],
    [0.2, top + 0.1],
  ]
  for (const t of [-1, 1])
    k.at(x + (t * wideAs) / 2, 0, 0, (t * Math.PI) / 2, () =>
      face(
        k,
        ring.map(([d, y]): Point => [t * d, y, 0]),
        brick,
        ring.map(([d, y]): Vec2 => [t * d, y])
      )
    )
  const tilt = Math.atan2(7.3 - top - 0.1, strip - 0.2)
  k.box(
    x,
    (7.3 + top + 0.1) / 2 + 0.02,
    -(strip + 0.2) / 2,
    wideAs + 0.05,
    0.06,
    Math.hypot(strip - 0.2, 1.15),
    end.tint,
    tilt
  )
}
function rooflight(k: Kit, x: number, y: number, z: number, pitch: number) {
  k.box(x, y + 0.05, z, 0.66, 0.07, 0.94, '#3c4043', pitch)
  k.box(x, y + 0.085, z, 0.52, 0.03, 0.78, 'glass:#8a9aa6', pitch)
}
const slopeOf = (rise: number, run: number) => Math.atan2(rise, run)

function balcony(k: Kit, l: number, r: number, foot: number, split?: number) {
  const x = (l + r) / 2,
    z = 1.16
  k.box(x, 2.31, z / 2, r - l, 0.16, z, '#e4e0d4')
  k.box(x, 2.395, z / 2, r - l - 0.04, 0.03, z - 0.06, '#8e8a80')
  const y = 2.38
  if (split === undefined) rails(k, [l + 0.03, y, z - 0.04], [r - 0.03, y, z - 0.04])
  else {
    rails(k, [l + 0.03, y, z - 0.04], [split - 0.14, y, z - 0.04])
    rails(k, [split + 0.14, y, z - 0.04], [r - 0.03, y, z - 0.04])
    k.box(split, (4 + 2.38) / 2, z / 2, 0.24, 4 - 2.38, z, brick.tint)
    k.box(split, 4.03, z / 2, 0.28, 0.07, z + 0.04, end.tint)
    k.box(split, (foot + 2.23) / 2, z / 2, 0.24, 2.23 - foot, z - 0.1, brick.tint)
  }
}
function drain(k: Kit, x: number, foot: number, from = top - 0.35) {
  pipe(k, x, foot, from, 0.07, black, 0.042)
  k.box(x, from + 0.06, 0.09, 0.22, 0.2, 0.17, black)
}

/** One level for the whole group, so that its ridges and parapets run through. */
function raised(k: Kit, site: Feature, edge: number, level: number, paint: (s: Site) => void) {
  const dy = k.scope === 'building' ? 0 : level - foundationLevel(site)
  onFront(k, site, edge, (o) =>
    k.at(0, dy, 0, 0, () =>
      paint({ ...o, grade: (x, z) => o.grade(x, z) - dy, foot: (p, q) => o.foot(p, q) - dy })
    )
  )
}

/** 68 to 88: the range along the car park, from the north. */
export function paintLong(k: Kit, site: Feature) {
  raised(k, site, 3, flats.level, (s) => {
    const [t1, t2] = towers,
      rise = (ridge - eave) / (mid - 0.95),
      rear = (ridge - low) / (deep - mid)
    const w = (l: number, items: Item[]) => items.map((i) => ({ ...i, from: i.from - l, to: i.to - l }))
    side(k, s, [0, 0], [t1[0], 0], { tops: top, bands, items: pairOf(1.25, 3.25) }, () =>
      drain(k, 4.45, s.grade(4.45, 0.1))
    )
    side(k, s, [t1[1], 0], [t2[0], 0], {
      tops: top,
      bands,
      items: w(t1[1], [
        french(9.75),
        french(13.75),
        window(9.1, lowSill, 1, 1.3),
        window(10.9, lowSill, 0.9, 1.3),
        window(12.8, lowSill, 0.9, 1.3),
        window(14.5, lowSill, 1, 1.3),
      ]),
    })
    side(k, s, [drive[0], 0], [drive[1], 0], {
      tops: top,
      bands,
      base: soffit,
      items: w(drive[0], [window(19.95, upSill + 0.25, 1.02, 1.3), window(21.45, upSill + 0.25, 1.02, 1.3)]),
    })
    side(
      k,
      s,
      [drive[1], 0],
      [long, 0],
      { tops: top, bands, items: w(drive[1], [headed(24.35, 0.3), headed(24.35, 3.05)]) },
      () => drain(k, 0.2, s.grade(22.85, 0.1))
    )
    for (const t of towers) tower(k, s, t)
    balcony(k, t1[1], t2[0], s.grade(11.75, 0.6), 11.75)

    // North end and the backs
    side(k, s, [0, -deep], [0, 0], {
      tops: [
        [0, low],
        [deep - mid, ridge],
        [deep - 0.95, eave],
        [deep - 0.95, top],
        [deep, top],
      ],
      bands: [
        [top, brick],
        [99, brick],
      ],
    })
    k.box(0.03, 6.8, -1.08, 0.24, 1.5, 0.26, brick.tint)
    const back = pairOf(1.4, 3.3, 6.2, 8.2, 11.2, 13.2, 16.4)
    side(k, s, [drive[0], -deep], [0, -deep], { tops: low, bands, items: back })
    side(k, s, [drive[1], -deep], [drive[0], -deep], {
      tops: low,
      bands,
      base: soffit,
      items: [window(1.9, upSill)],
    })
    side(k, s, [gable, -deep], [drive[1], -deep], { tops: low, bands })
    // South end of the main roof, above the link and beside it
    const at = (d: number) => ridge - (d - mid) * rear
    side(k, s, [gable, -link], [gable, -deep], {
      tops: [
        [0, at(link)],
        [deep - link, low],
      ],
      bands,
      items: [window(3.2, lowSill, 1.02, 1.3), window(3.2, upSill)],
    })
    side(k, s, [gable, -0.95], [gable, -link], {
      tops: [
        [0, eave],
        [mid - 0.95, ridge],
        [link - 0.95, at(link)],
      ],
      bands: [[99, brick]],
      base: eave,
    })
    side(k, s, [long, -link], [gable, -link], {
      tops: linkRear,
      bands,
      items: [window(1.2, lowSill, 1, 1.3), window(1.2, upSill)],
    })

    // The drive: its ceiling, side walls with the doors of the stores, and red bricks over it
    for (const [x, turn] of [
      [drive[0], 1],
      [drive[1], -1],
    ] as const) {
      const [p, q]: Vec2[] =
        turn > 0
          ? [
              [x, 0],
              [x, -deep],
            ]
          : [
              [x, -deep],
              [x, 0],
            ]
      side(k, s, p, q, { tops: soffit + 0.02, bands }, (run) => {
        if (turn < 0) return
        for (let i = 0; i < 4; i++) {
          const u = 4.2 + i * 1.5
          if (u + 0.7 > run) break
          k.box(u, 1.02, 0.03, 1.36, 2.06, 0.06, '#26282b')
          for (let j = 0; j < 9; j++) k.box(u - 0.6 + j * 0.15, 1.02, 0.066, 0.02, 1.9, 0.02, '#3a3d40')
        }
      })
    }
    const c = (drive[0] + drive[1]) / 2,
      span = drive[1] - drive[0]
    face(
      k,
      [
        [drive[0], soffit, 0],
        [drive[1], soffit, 0],
        [drive[1], soffit, -deep],
        [drive[0], soffit, -deep],
      ],
      shaded(cream, 0.62),
      [
        [0, 0],
        [4, 0],
        [4, 12],
        [0, 12],
      ]
    )
    k.at(drive[0], 0, 0.005, 0, () => soldiers(k, 0, span, soffit, redBrick, { high: 0.3, joint: '#8d5a48' }))
    // Board for tall vehicles. Its lettering cannot be read in the photo.
    k.box(c - 0.1, soffit + 0.33, 0.05, 1.5, 0.22, 0.03, '#e3b21c')
    for (const t of [-1, 1])
      for (let i = 0; i < 2; i++)
        k.box(c - 0.1 + t * (0.52 + i * 0.15), soffit + 0.33, 0.068, 0.07, 0.24, 0.006, '#1f2022', 0, 0, -0.5)
    k.box(c - 0.1, soffit + 0.33, 0.067, 0.72, 0.09, 0.004, '#26272a')

    // Behind the parapet, and the roofs
    attic(
      k,
      s,
      [0, long],
      [
        [2.1, 4],
        [9.6, 3],
        [13.6, 3],
        [20.3, 3],
      ],
      towers,
      [0.12, long + strip]
    )
    fin(k, 11.75)
    fin(k, 18.95)
    plane(
      k,
      s,
      slates,
      eave,
      [-0.14, eave, -0.9],
      [gable + 0.1, eave, -0.9],
      [gable + 0.1, ridge, -mid],
      [-0.14, ridge, -mid]
    )
    plane(
      k,
      s,
      slates,
      low,
      [gable + 0.1, low - 0.12, -deep - 0.16],
      [-0.14, low - 0.12, -deep - 0.16],
      [-0.14, ridge, -mid],
      [gable + 0.1, ridge, -mid]
    )
    k.rod(-0.14, ridge + 0.02, -mid, gable + 0.1, ridge + 0.02, -mid, 0.08, '#606469', 6)
    eavesBoard(k, [gable + 0.1, -deep], [-0.14, -deep], low, {
      trim: white,
      gutter: black,
      out: 0.15,
      drop: 0.11,
    })
    const reach = long + 0.95
    plane(
      k,
      s,
      slates,
      eave,
      [gable, eave, -0.9],
      [reach, eave, -0.9],
      [long + linkMid, linkRidge, -linkMid],
      [gable, linkRidge, -linkMid]
    )
    plane(
      k,
      s,
      slates,
      linkRear,
      [long + 1.84, linkRear, -link - 0.02],
      [gable, linkRear, -link - 0.02],
      [gable, linkRidge, -linkMid],
      [long + linkMid, linkRidge, -linkMid]
    )
    k.rod(gable, linkRidge + 0.02, -linkMid, long + linkMid, linkRidge + 0.02, -linkMid, 0.08, '#606469', 6)
    const p = slopeOf(ridge - eave, mid - 0.95)
    for (const x of [8.7, 15.2]) rooflight(k, x, eave + 2.1 * rise, -3, p)
    for (const x of [4.2, 10, 16])
      rooflight(k, x, ridge - 3 * rear, -mid - 3, -slopeOf(ridge - low, deep - mid))

    // Steps to both towers
    for (const [a, b] of towers) {
      const x = (a + b) / 2,
        { half, landing, run } = flats.stair,
        z = out + landing
      const foot = Math.min(s.grade(x, z + run), s.grade(x, out + 0.2)) - 0.02
      k.box(
        x,
        (flats.door + foot) / 2 - 0.1,
        out + landing / 2,
        2 * half + 0.44,
        flats.door - foot + 0.2,
        landing,
        brick.tint
      )
      k.box(x, flats.door - 0.005, out + landing / 2, 2 * half, 0.05, landing, '#99604a')
      k.at(x, 0, z, 0, () => flight(k, half, flats.door, s.grade(x, z + run), run))
      for (const t of [-1, 1]) {
        const u = x + t * (half + 0.11)
        k.box(u, flats.door + 0.09, out + landing / 2, 0.24, 0.18, landing, end.tint)
        rails(k, [u, flats.door + 0.16, out + 0.05], [u, flats.door + 0.16, z], 0.9, 0.13)
      }
      // Trellis on the south cheek
      k.at(x + half + 0.225, 0, z, Math.PI / 2, () => {
        for (let i = 0; i < 8; i++)
          k.box(-0.15 - i * 0.19, 0.45, 0.015, 0.03, 0.95 - i * 0.03, 0.015, '#6c4a35')
        for (let i = 0; i < 5; i++) k.box(-0.82, 0.1 + i * 0.2, 0.025, 1.45, 0.03, 0.015, '#6c4a35')
      })
    }
  })
}

/** 48 to 66: the range at the south end, seen from the drive. */
export function paintSouth(k: Kit, site: Feature) {
  raised(k, site, 2, flats.level, (s) => {
    const [P0, P1] = s.ring
    const [t0, t1] = flats.tower
    const w = (l: number, items: Item[]) => items.map((i) => ({ ...i, from: i.from - l, to: i.to - l }))
    side(k, s, [corner, 0], [t0, 0], {
      tops: top,
      bands,
      items: w(corner, [french(8.5), window(7.6, lowSill, 0.95, 1.3), window(9.4, lowSill, 0.95, 1.3)]),
    })
    side(k, s, [t1, 0], [wide, 0], { tops: top, bands, items: w(t1, pairOf(15, 16.7)) }, () =>
      drain(k, 0.2, s.grade(t1, 0.1))
    )
    tower(k, s, [t0, t1])
    balcony(k, corner + 0.02, t0, s.grade(8, 0.6))

    // West end, east end and back. The south ends of both lie beside the line of the front.
    const run = Math.hypot(P0[0] - wide, P0[1])
    side(k, s, [wide, 0], P0, { tops: 6.2, bands, items: [...pairOf(1.6, 5.7, 7.15), ...pairOf(10.1)] }, () =>
      drain(k, 8.6, s.grade(wide + 0.2, -8), 5.7)
    )
    const eastRun = Math.hypot(P1[0], P1[1]),
      slope = (southRidge - 5.1) / (-P1[1] - southMid)
    const d2 = (southRidge - linkRear) / 0.785
    side(k, s, P1, [0, 0], {
      tops: [
        [0, 5.1],
        [eastRun - southMid, southRidge],
        [eastRun - southMid + d2, linkRear],
        [eastRun, linkRear],
      ],
      bands: [
        [linkRear, brick],
        [99, brick],
      ],
      items: pairOf(3.4, 8.2),
    })
    const arm = { x: 15.3, y: 8.94, top: southMid + (southRidge - 8.94) / slope, foot: 11.3 }
    const S = -P1[1]
    const back: Vec2 = [arm.foot, P0[1] + ((P1[1] - P0[1]) * (P0[0] - arm.foot)) / (P0[0] - P1[0])]
    const total = P0[0] - arm.foot
    side(k, s, P0, back, {
      tops: [
        [0, 6.2],
        [P0[0] - 15.53, arm.y],
        [total, 5.1],
      ],
      bands: [[99, brick]],
    })
    side(k, s, back, P1, { tops: 5.1, bands, items: pairOf(1.6, 3.5, 6.4, 8.4, 10.4) })

    // Behind the parapet
    attic(
      k,
      s,
      [corner, wide],
      [
        [8.6, 3],
        [15, 2],
      ],
      [[t0, t1]],
      [corner - strip, 15.75]
    )
    fin(k, 10.5)
    // Roofs
    const hipX = 13.4
    const W = (d: number) => wide + 0.03 + (d * (P0[0] - wide)) / -P0[1]
    plane(
      k,
      s,
      slates,
      eave,
      [-0.14, eave, -0.9],
      [16.62, eave, -0.93],
      [hipX, southRidge, -southMid],
      [-0.14, southRidge, -southMid]
    )
    plane(
      k,
      s,
      slates,
      6.2,
      [15.75, 6.15, -0.02],
      [wide + 0.05, 6.15, -0.02],
      [16.6, eave, -0.93],
      [15.75, eave, -0.93]
    )
    // Cheek of the last dormer
    k.tri([15.75, 6, 0], [15.75, 6, -strip], [15.75, eave, -strip], slates.tint)
    k.tri([15.75, 6, 0], [15.75, eave, -strip], [15.75, eave, -0.9], slates.tint)
    plane(
      k,
      s,
      slates,
      6.2,
      [W(0) + 0.05, 6.15, -0.02],
      [W(arm.top) + 0.05, 6.15, -arm.top],
      [arm.x, arm.y, -arm.top],
      [hipX, southRidge, -southMid],
      [16.6, eave, -0.93]
    )
    plane(
      k,
      s,
      slates,
      6.2,
      [W(arm.top) + 0.05, 6.15, -arm.top],
      [P0[0] + 0.05, 6.15, P0[1]],
      [15.53, arm.y, P0[1]],
      [arm.x, arm.y, -arm.top]
    )
    plane(k, s, slates, 5.1, back2(back), [15.53, arm.y, P0[1]], [arm.x, arm.y, -arm.top])
    plane(
      k,
      s,
      slates,
      5.1,
      [P1[0] - 0.14, 5.02, -S - 0.1],
      [arm.foot, 5.02, back[1] - 0.1],
      [arm.x, arm.y, -arm.top],
      [hipX, southRidge, -southMid],
      [-0.14, southRidge, -southMid]
    )
    k.rod(-0.14, southRidge + 0.02, -southMid, hipX, southRidge + 0.02, -southMid, 0.08, '#606469', 6)
    k.rod(hipX, southRidge + 0.02, -southMid, wide, 6.22, 0, 0.065, '#606469', 6)
    k.rod(hipX, southRidge + 0.02, -southMid, arm.x, arm.y + 0.02, -arm.top, 0.065, '#606469', 6)
    k.rod(arm.x, arm.y + 0.02, -arm.top, 15.53, arm.y + 0.02, P0[1], 0.08, '#606469', 6)
    k.at(wide, 0, 0, Math.atan2(-P0[1], P0[0] - wide), () => {
      k.box(run / 2, 6.16, 0.03, run, 0.16, 0.08, white)
      k.box(run / 2, 6.17, 0.12, run, 0.09, 0.1, black)
    })
    eavesBoard(k, back, [P1[0], P1[1]], 5.1, { trim: white, gutter: black, out: 0.12, drop: 0.06 })
    const p = slopeOf(southRidge - eave, southMid - 0.95)
    for (const x of [4.6, 9.8]) rooflight(k, x, eave + 2 * 0.785, -2.95, p)
    for (const x of [2.6, 8]) rooflight(k, x, southRidge - 3 * slope, -southMid - 3, -Math.atan(slope))

    // Landing before the tower with steps down to both sides
    const {
      x,
      half,
      reach,
      out: [n, f],
    } = southStair
    const foot = s.grade(x, f) - 0.02,
      zc = (n + f) / 2,
      deepAs = f - n
    k.box(x, (flats.door + foot) / 2 - 0.1, zc, 2 * half, flats.door - foot + 0.2, deepAs, brick.tint)
    k.box(x, flats.door - 0.005, zc, 2 * half, 0.05, deepAs - 0.02, '#99604a')
    rails(k, [x - half, flats.door, f - 0.05], [x + half, flats.door, f - 0.05], 0.95, 0.13)
    for (const t of [-1, 1]) {
      const g = s.grade(x + t * reach, zc)
      k.at(x + t * half, 0, zc, (t * Math.PI) / 2, () =>
        flight(k, deepAs / 2 - 0.22, flats.door, g, reach - half)
      )
    }
    // Railings round the sunken windows of the corner
    const line = [
      [15.35, -1.55],
      [19.4, -1.55],
      [19.9, 11.4],
    ]
    line.slice(1).forEach(([u, d], i) => {
      const [a, b] = line[i]
      const parts = Math.max(1, Math.round(Math.hypot(u - a, d - b) / 2))
      for (let j = 0; j < parts; j++) {
        const at = (t: number): Point => {
          const [x, z] = [a + (u - a) * t, -(b + (d - b) * t)]
          return [x, s.grade(x, z), z]
        }
        rails(k, at(j / parts), at((j + 1) / parts), 1, 0.12)
      }
    })
  })
}
const back2 = ([x, z]: Vec2): Point => [x, 5.06, z - 0.06]

/** 46, between the flats and the old terrace. Only its end wall is known from a photo. */
export function paintEnd(k: Kit, site: Feature) {
  onFront(k, site, 3, (s) => {
    const [P0, P1, P2] = [s.ring[0], s.ring[1], s.ring[2]]
    const eavesAt = 6,
      peak = 9.8,
      backAt = 6.6,
      half = 4.4,
      n = -P1[1]
    const front: Item[] = [
      {
        from: 0.55,
        to: 1.55,
        top: 2.3,
        deep: 0.07,
        paint: (k, o) => {
          door(k, o, { paint: black, frame: white, step: stone })
          soldiers(k, o.x - 0.55, o.x + 0.55, o.top, end)
        },
      },
      window(3.2, 0.85, 1.05, 1.45),
      window(1.05, 3.35),
      window(3.2, 3.35),
    ]
    side(k, s, [0, 0], P0, { tops: eavesAt, bands: [[99, brick]], items: front }, (w) =>
      drain(k, w - 0.2, s.grade(w, 0.1), 5.6)
    )
    side(k, s, P1, P2, {
      tops: backAt,
      bands: [[99, brick]],
      items: [window(1.2, 0.85, 1.02, 1.36), window(3.3, 0.85), window(1.2, 3.35), window(3.3, 3.35)],
    })
    side(k, s, P2, [0, 0], {
      tops: [
        [0, backAt],
        [n - half, peak],
        [n, eavesAt],
      ],
      bands: [[99, brick]],
    })
    side(k, s, P0, P1, {
      tops: [
        [0, eavesAt],
        [half, peak],
        [n, backAt],
      ],
      bands: [[99, brick]],
    })
    const rise = (peak - eavesAt) / half,
      fall = (peak - backAt) / (n - half)
    plane(
      k,
      s,
      slates,
      eavesAt,
      [-0.12, eavesAt - 0.15 * rise, 0.15],
      [P0[0] + 0.12, eavesAt - 0.15 * rise, 0.15],
      [P0[0] + 0.12, peak, -half],
      [-0.12, peak, -half]
    )
    const [l, r] = [Math.min(P2[0], 0) - 0.12, Math.max(P1[0], P0[0]) + 0.12]
    plane(
      k,
      s,
      slates,
      backAt,
      [r, backAt - 0.12 * fall, P1[1] - 0.12],
      [l, backAt - 0.12 * fall, P1[1] - 0.12],
      [l, peak, -half],
      [r, peak, -half]
    )
    k.rod(l, peak + 0.02, -half, r, peak + 0.02, -half, 0.08, '#606469', 6)
    eavesBoard(k, [-0.12, 0], [P0[0] + 0.12, 0], eavesAt, { trim: white, gutter: black, out: 0.14, drop: 0.12 })
    eavesBoard(k, [r, P1[1]], [l, P1[1]], backAt, { trim: white, gutter: black, out: 0.12, drop: 0.08 })
    rooflight(k, 2.35, eavesAt + 2.2 * rise, -2.2, slopeOf(peak - eavesAt, half))
  })
}
