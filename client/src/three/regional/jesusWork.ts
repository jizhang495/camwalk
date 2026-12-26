import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { sheet, wall, type Hole, type Point } from './magdaleneCourt'

// Shared masonry of the old courts of Jesus College: the ranges of Outer
// Court, the cloister ranges and the Master’s Lodge. All have the same
// window of two arched lights, the same stone strings and the same tall brick
// parapet. Sizes come from the frontal views of the gatehouse and of the
// north range, scaled on the heights of the public laser survey.
// https://www.geograph.org.uk/photo/8222017 (26 December 2025, gate tower)
// https://www.geograph.org.uk/photo/4261869 (28 August 2009, parapet and top windows)
// https://www.geograph.org.uk/photo/1062931 (12 May 2007, north range through the gate)
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
export { sheet, wall, type Hole, type Point }
export const both = [-1, 1]

// Tints are matched in full sun to the ratio of brick to dressed stone in the
// photographs. The survey list of finishes was too yellow and too red.
/** Brown and buff brick of the gatehouse and the south range. */
export const tudorBrown = 'stock:#c0af92',
  /** The redder mixture of the north range. */
  tudorMixed = 'stock:#b5a08d',
  /** Raised parapets of the south range and of the lodge. */
  tudorPatch = 'stock:#baa086',
  /** The bright red parapet of the north range. */
  tudorRed = 'brick:#b09a8e',
  lodgeBrown = 'stock:#c1bca3',
  /** Grey gault of 1822. */
  gaultOld = 'stock:#dfdfd2',
  courtStone = 'portland:#e2d0ac',
  courtPlinth = 'portland:#cfc0a0',
  /** Labels, sills and copings under soot and lichen. */
  courtWorn = 'portland:#a5977c',
  stackRed = 'brick:#b59d90',
  courtLead = '#7d8286',
  courtSlate = 'slate:#a7adb2',
  courtPane = 'glass:#39434a',
  courtWhite = '#ece9df',
  courtOak = 'matte:#5a5148',
  courtIron = 'enamel:#23262a'

/** Heights count from this level above the sea in every range, so that the
 * strings and copings meet where two buildings join. */
export const collegeDatum = 2.4
export const collegeShift = (site: Feature) => collegeDatum - foundationLevel(site)

/** String and coping levels of a three-storey range. */
export const parapetString = 9.55,
  copingTop = 10.62
/** Glass of the three storeys: sill and height of the lights. */
export const storeys = { ground: [1.07, 1.5], first: [4.2, 1.6], top: [7.3, 1.47] } as const

/** Paint one side of an outline in metres from its left end, as seen from
 * outdoors. The wall is at z = 0 and the rooms lie behind it. */
export function courtEdge(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  paint: (w: number, base: number, step: (x: number) => number) => void
) {
  const shift = collegeShift(site),
    w = length(a, b),
    yaw = yawOf(a, b),
    inside = k.scope === 'building'
  const base = (inside ? -0.12 : wallProfile(a, b, foundationLevel(site), -0.12).base) - shift
  // Thresholds meet the ground just outside each door.
  const step = (x: number) => {
    if (inside) return 0.02 - shift
    const u = a[0] + ((b[0] - a[0]) * x) / w + 0.3 * Math.sin(yaw),
      v = a[1] + ((b[1] - a[1]) * x) / w + 0.3 * Math.cos(yaw)
    return walkHeight(u, v) - collegeDatum + 0.02
  }
  k.at(a[0], shift, a[1], yaw, () => paint(w, base, step))
}

/** Heights from the college datum in map space, for roofs and stacks. */
export const overhead = (k: Kit, site: Feature, paint: () => void) => k.at(0, collegeShift(site), 0, 0, paint)
export const lift = ([x, z]: Vec2, y: number): Point => [x, y, z]
/** A point so many metres from a towards b, or beyond it. */
export const along = (a: Vec2, b: Vec2, by: number): Vec2 => {
  const t = by / length(a, b)
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
export const level = (w: number, y: number): Vec2[] => [
  [0, y],
  [w, y],
]

// Half of an arched head from the springing to the crown. A share of the
// straight-sided curve gives the flat shoulders of a four-centred arch.
const curve = (t: number) => 0.86 * Math.sin(t) + 0.14 * (1 - Math.cos(t))
export const headAt = (u: number) => curve(Math.acos(Math.min(1, Math.abs(u))))
/** Four-centred by default. A round head has a rise of half its width. */
export type Arch = { half: number; spring: number; rise: number; round?: boolean }
/** Left to right around the arch and its jambs, grown outwards by the same amount all round. */
export function archLine({ half, spring, rise, round }: Arch, foot: number, grow = 0, n = 5): Vec2[] {
  const r = half + grow,
    points: Vec2[] = [[-r, foot]]
  for (let i = 0; i <= 2 * n; i++) {
    const t = (Math.PI * i) / (2 * n)
    points.push([
      -r * Math.cos(t),
      spring + (rise ? (rise + grow) * (round ? Math.sin(t) : curve(i <= n ? t : Math.PI - t)) : 0),
    ])
  }
  points.push([r, foot])
  return points
}
/** A moulding between lines of the same number of points, each at its own depth. */
export function moulding(k: Kit, lines: Vec2[][], z: number[], tint: string, radial = false) {
  for (let j = 1; j < lines.length; j++) {
    const p = lines[j - 1],
      q = lines[j],
      m = p.length >> 1,
      depth = Math.hypot(q[m][0] - p[m][0], q[m][1] - p[m][1], z[j] - z[j - 1])
    let run = 0
    for (let i = 1; i < p.length; i++) {
      const a = run,
        b = (run += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
      // Bricks on end lie across the ring. Stones lie along it.
      const uv: Vec2[] = [
        [0, a],
        [depth, a],
        [depth, b],
        [0, b],
      ]
      sheet(
        k,
        [...p[i - 1], z[j - 1]],
        [...q[i - 1], z[j]],
        [...q[i], z[j]],
        [...p[i], z[j - 1]],
        tint,
        radial ? uv : uv.map(([u, v]): Vec2 => [v, u])
      )
    }
  }
}
/** Fill the corners between an arch and the square hole cut for it. */
export function haunches(k: Kit, x: number, line: Vec2[], top: number, tint: string, z = 0) {
  const r = line[line.length - 1][0]
  for (let i = 2; i < line.length - 1; i++) {
    const a = line[i - 1],
      b = line[i]
    k.tri([x + (a[0] + b[0] < -1e-6 ? -r : r), top, z], [x + a[0], a[1], z], [x + b[0], b[1], z], tint)
  }
  // The two halves leave one triangle over the crown.
  const crown = line[line.length >> 1]
  k.tri([x - r, top, z], [x + crown[0], crown[1], z], [x + r, top, z], tint)
}

export type CourtLight = {
  /** Middle of the opening, then the foot of the glass. */
  x: number
  sill: number
  h: number
  /** Width over all lights and mullions. */
  w?: number
  lights?: number
  /** One arch over all lights, as on the top floors. Otherwise a square head. */
  arch?: boolean
  hood?: 'label' | 'brick' | 'stone' | 'none'
  /** Panes across and up each light. */
  panes?: [number, number]
  /** Stopped up with this finish. */
  blind?: string
  jamb?: number
  tone?: string
  /** Heights of the transoms above the sill. */
  transoms?: number[]
  /** Dark glass in lead without the white casements. */
  leaded?: boolean
  /** Rise of the arch over the lights. */
  rise?: number
  /** Sliding sashes: plain glass below the meeting rail. */
  sash?: boolean
}
const widthOf = (o: CourtLight) => o.w ?? 0.45 * (o.lights ?? 2) + 0.1 * ((o.lights ?? 2) - 1)
export const courtHole = (o: CourtLight): Hole => {
  const j = o.jamb ?? 0.2
  return { x: o.x, w: widthOf(o) + 2 * j, low: o.sill - 0.13, high: o.sill + o.h + j }
}

// The flat outer face and the hollow of the stone frame.
const face = 0.014,
  back = -0.15
/** The stone window of the college. The opening must be cut in the wall first. */
export function courtLight(k: Kit, o: CourtLight, brick: string) {
  const { x, sill, h, arch } = o,
    lights = o.lights ?? 2,
    w = widthOf(o),
    j = o.jamb ?? 0.2,
    tone = o.tone ?? courtStone,
    [columns, rows] = o.panes ?? [2, 5],
    rise = arch ? (o.rise ?? 0.26 * Math.min(w, 1.6)) : 0,
    outerTop = h + j
  const main: Arch = { half: w / 2, spring: h - rise, rise }
  k.at(x, sill, 0, 0, () => {
    const line = (grow: number): Vec2[] =>
      arch
        ? archLine(main, -0.02, grow)
        : [
            [-w / 2 - grow, -0.02],
            [-w / 2 - grow, h + grow],
            [w / 2 + grow, h + grow],
            [w / 2 + grow, -0.02],
          ]
    const outer = line(j)
    moulding(k, [outer, line(0.1), line(0)], [face, face, back], tone)
    if (arch)
      k.at(-x, -sill, 0, 0, () =>
        haunches(
          k,
          x,
          outer.map(([u, v]) => [u, v + sill]),
          sill + outerTop,
          brick
        )
      )
    // Sloping sill, then the long stones that bond the jambs into the brick.
    k.box(0, -0.085, -0.07, w + 2 * j + 0.02, 0.09, 0.24, courtWorn)
    k.box(0, -0.025, -0.045, w + 0.12, 0.05, 0.23, tone, 0.3)
    const tall = h + j - (arch ? rise + j * 0.4 : 0),
      courses = Math.max(3, Math.round(tall / 0.29))
    for (let i = 0; i < courses; i += 2)
      for (const s of both)
        k.box(
          s * (w / 2 + j + 0.05),
          -0.04 + (tall * (i + 0.5)) / courses,
          -0.045,
          0.13,
          tall / courses - 0.01,
          0.12,
          tone
        )

    const mullion = lights > 1 ? 0.1 : 0,
      clear = (w - (lights - 1) * mullion) / lights,
      roof = (u: number) => (arch ? main.spring + rise * headAt(u / (w / 2)) : h),
      front = back + 0.07
    if (o.blind) sheet(k, [-w / 2, 0, front], [w / 2, 0, front], [w / 2, h, front], [-w / 2, h, front], o.blind)
    else sheet(k, [-w / 2, 0, back], [w / 2, 0, back], [w / 2, h, back], [-w / 2, h, back], courtPane)
    for (let i = 1; i < lights; i++) {
      const u = -w / 2 + i * (clear + mullion) - mullion / 2,
        top = roof(u) - 0.01
      k.box(u, top / 2, front - 0.055, mullion, top, 0.13, tone)
    }
    for (const t of o.transoms ?? []) k.box(0, t, front - 0.055, w, 0.1, 0.12, tone)

    const n = 3,
      lead = o.leaded ? '#4d5254' : courtWhite,
      bar = o.leaded ? 0.014 : 0.02,
      rim = o.leaded ? 0.02 : 0.036,
      z = back + 0.014
    const strip = (l: number, r: number, low: number, high: number) =>
      sheet(k, [l, low, z], [r, low, z], [r, high, z], [l, high, z], lead)
    for (let i = 0; i < lights; i++) {
      const u = -w / 2 + clear / 2 + i * (clear + mullion),
        rib = clear * (arch ? 0.56 : 0.42),
        half = clear / 2
      // Each light has its own head, tucked under the main arch or the square lintel.
      let foot = Infinity
      for (let q = -n; q <= n; q++) foot = Math.min(foot, roof(u + (q / n) * half) - 0.03 - rib * headAt(q / n))
      const cap = (q: number, by = 0) => foot + (rib - by) * headAt(q)
      for (let q = -n; q < n; q++) {
        const [a, b] = [q / n, (q + 1) / n],
          [p, v] = [u + a * half, u + b * half]
        sheet(
          k,
          [p, cap(a), front],
          [v, cap(b), front],
          [v, roof(v) + 0.01, front],
          [p, roof(p) + 0.01, front],
          tone
        )
        if (!o.blind)
          sheet(
            k,
            [p, cap(a, rim) - rim * 0.6, z],
            [v, cap(b, rim) - rim * 0.6, z],
            [v, cap(b), z],
            [p, cap(a), z],
            lead
          )
      }
      if (o.blind) continue
      const middle = h * 0.52,
        low = o.sash ? middle : 0
      for (const s of both) {
        const e = u + s * (half - rim / 2)
        strip(e - rim / 2, e + rim / 2, 0, foot)
      }
      strip(u - half, u + half, 0, rim * 1.3)
      for (let c = 1; c < columns; c++) {
        const t = (2 * c) / columns - 1
        strip(u + t * half - bar / 2, u + t * half + bar / 2, o.sash ? middle : 0, cap(t))
      }
      for (let r = 1; r < rows; r++) {
        const y = low + ((foot + rib * 0.55 - low) * r) / rows
        strip(u - half, u + half, y - bar / 2, y + bar / 2)
      }
      if (o.sash) strip(u - half, u + half, middle - 0.026, middle + 0.026)
    }
    // The small eyelet between the heads of a pair.
    if (arch && lights === 2 && !o.blind) {
      const y = main.spring + rise - 0.045
      k.tri([0, y - 0.13, front + 0.004], [0.06, y, front + 0.004], [-0.06, y, front + 0.004], '#5b5344')
    }

    const hood = o.hood ?? (arch ? 'brick' : 'label'),
      r = w / 2 + j + 0.05
    if (hood === 'label') {
      const y = outerTop + 0.045
      k.box(0, y, 0.035, 2 * r + 0.17, 0.09, 0.14, courtWorn)
      k.box(0, y - 0.055, 0.02, 2 * r + 0.06, 0.05, 0.1, tone)
      for (const s of both) {
        k.box(s * (r + 0.04), y - 0.17, 0.03, 0.09, 0.26, 0.12, tone)
        k.box(s * (r + 0.09), y - 0.3, 0.03, 0.17, 0.06, 0.12, courtWorn)
      }
    } else if (arch && hood !== 'none') {
      const round = (grow: number) => archLine(main, main.spring - 0.06, grow)
      if (hood === 'stone') moulding(k, [round(j + 0.09), round(j + 0.08), round(j)], [0, 0.07, 0.03], tone)
      const from = hood === 'stone' ? j + 0.09 : j
      moulding(k, [round(from + 0.21), round(from)], [0.008, 0.008], 'stock:#d3a98f', true)
      for (const s of both)
        k.box(s * (w / 2 + from + 0.12), main.spring - 0.08, 0.025, 0.25, 0.055, 0.1, courtWorn)
    }
  })
}

/** For a wall with a way through it. The mason closes the back of every wall
 * with one plain leaf. Here it stops on both sides of each way. */
export function openLeaf(k: Kit, w: number, ways: Hole[]): Kit {
  const mason = Object.create(k) as Kit
  mason.box = (_x, y, z, l, h, d, tint) => {
    let x = w / 2 - l / 2
    const end = x + l
    for (const o of [...ways].sort((p, q) => p.x - q.x)) {
      const stop = Math.min(end, o.x - o.w / 2 - 0.05)
      if (stop > x) k.box((x + stop) / 2, y, z, stop - x, h, d, tint)
      x = Math.max(x, o.x + o.w / 2 + 0.05)
    }
    if (end > x) k.box((x + end) / 2, y, z, end - x, h, d, tint)
  }
  return mason
}

/** Cut the openings, lay the brick, then fit the stone windows. */
export function courtWall(
  k: Kit,
  w: number,
  base: number,
  top: Vec2[],
  brick: string,
  lights: CourtLight[],
  more: Hole[] = [],
  /** Those of the openings that lead through the range. */
  ways: Hole[] = []
) {
  wall(ways.length ? openLeaf(k, w, ways) : k, w, base, top, brick, [...lights.map(courtHole), ...more])
  for (const o of lights) courtLight(k, o, brick)
}

/** Round-headed doorway of a staircase, dark inside, with a lantern over it. */
export function roundDoor(k: Kit, x: number, base: number, step: number, brick: string) {
  const arch: Arch = { half: 0.53, spring: 1.62 + step, rise: 0.53, round: true },
    at = (grow: number) => archLine(arch, base, grow, 5),
    outer = at(0.33)
  k.at(x, 0, 0, 0, () => {
    moulding(k, [outer, at(0.24), at(0.16), at(0.08), at(0)], [0.05, 0.05, -0.04, -0.05, -0.2], courtStone)
    // The passage behind stands open to the shade, with a door further in.
    const deep = archLine(arch, base, 0, 5)
    moulding(k, [deep, deep], [-0.2, -0.55], '#6d6557')
    k.box(0, step + 1.05, -0.56, 1.06, 2.2, 0.05, '#23272e')
    for (const t of [-0.26, 0.26])
      for (const y of [0.55, 1.45]) k.box(t, step + y, -0.53, 0.36, 0.7, 0.02, '#2d333c')
    k.box(0, step - 0.06, -0.15, 1.1, 0.12, 0.8, 'portland:#b9ad96')
    const hood = (g: number) => archLine(arch, arch.spring - 0.05, g, 5)
    moulding(k, [hood(0.46), hood(0.44), hood(0.33)], [0, 0.09, 0.05], courtWorn)
    for (const s of both) {
      k.box(s * (arch.half + 0.45), arch.spring - 0.08, 0.04, 0.2, 0.09, 0.13, courtWorn)
      for (let i = 0; i < 3; i++)
        k.box(s * (arch.half + 0.38), 0.95 + i * 0.52, -0.045, 0.14, 0.27, 0.115, courtStone)
    }
    // Lantern on a curved iron bracket.
    const y = arch.spring + 1.55
    k.rod(0, y + 0.14, 0.02, 0, y + 0.3, 0.34, 0.014, courtIron, 6)
    k.rod(0, y + 0.3, 0.34, 0, y + 0.22, 0.42, 0.014, courtIron, 6)
    k.cyl(0, y + 0.02, 0.42, 0.11, 0.07, 0.24, 'glass:#cfc9b6', 6)
    k.cyl(0, y + 0.18, 0.42, 0.03, 0.15, 0.1, courtIron, 6)
    k.cyl(0, y - 0.12, 0.42, 0.075, 0.03, 0.04, courtIron, 6)
  })
  haunches(k, x, outer, arch.spring + arch.rise + 0.33, brick)
}
roundDoor.hole = (x: number, base: number, step = 0.02): Hole => ({ x, w: 1.72, low: base, high: 2.48 + step })

/** A stone string between two stations, stopped on either side of the gaps. */
export function courtString(
  k: Kit,
  w: number,
  y: number,
  gaps: Vec2[] = [],
  { h = 0.13, out = 0.09, tint = courtStone } = {}
) {
  let x = 0
  for (const [a, b] of [...gaps, [w, w]]) {
    if (a > x + 0.02) {
      k.box((x + a) / 2, y, out / 2 - 0.05, a - x, h, out + 0.1, tint)
      // Weathered upper edge.
      k.box((x + a) / 2, y + h / 2 + 0.012, out / 2 - 0.055, a - x, 0.035, out + 0.06, courtWorn)
    }
    x = b
  }
}
export function plinthCourse(k: Kit, w: number, base: number, gaps: Vec2[] = [], top = 0.76) {
  let x = 0
  for (const [a, b] of [...gaps, [w, w]]) {
    if (a > x + 0.02) {
      k.box((x + a) / 2, (base + top - 0.12) / 2, -0.01, a - x, top - 0.12 - base, 0.16, courtPlinth)
      k.box((x + a) / 2, top - 0.055, -0.03, a - x, 0.13, 0.15, courtStone, 0.35)
    }
    x = b
  }
}

/** Brick band from the string to the coping, with a stone weathering on top.
 * The top line may rise to a low gable. */
export function courtParapet(
  k: Kit,
  w: number,
  { from = parapetString, top = level(w, copingTop), brick = tudorRed, ends = [0, 0], low = 10 } = {} as {
    from?: number
    top?: Vec2[]
    brick?: string
    /** Metres that the coping runs on past each end. */
    ends?: [number, number]
    /** Foot of the inner face, below the roof beside it. */
    low?: number
  }
) {
  const crown = top.map(([x, y]): Vec2 => [x, y - 0.12])
  courtString(k, w, from)
  for (let i = 1; i < top.length; i++) {
    const [a, y] = crown[i - 1],
      [b, v] = crown[i],
      l = i === 1 ? a - ends[0] : a,
      r = i === top.length - 1 ? b + ends[1] : b,
      turn = Math.atan2(v - y, b - a),
      run = Math.hypot(r - l, v - y)
    sheet(k, [a, from, 0], [b, from, 0], [b, v, 0], [a, y, 0], brick)
    sheet(k, [b, low, -0.36], [a, low, -0.36], [a, y, -0.36], [b, v, -0.36], brick)
    k.box((l + r) / 2, (y + v) / 2 + 0.05, -0.18, run + 0.02, 0.1, 0.52, courtWorn, 0, 0, turn)
    k.box((l + r) / 2, (y + v) / 2 + 0.105, -0.18, run + 0.02, 0.05, 0.36, courtStone, 0, 0, turn)
  }
}

/** Battlements that climb in steps. The line runs left to right along the
 * tops of the stone copings, with a riser wherever two points share a place. */
export function stepParapet(
  k: Kit,
  from: number,
  line: Vec2[],
  { brick = tudorBrown, low = from, thick = 0.42, string = true } = {}
) {
  const cap = 0.1
  for (let i = 1; i < line.length; i++) {
    const [a, y] = line[i - 1],
      [b, v] = line[i]
    if (b - a < 1e-3) {
      // Each riser is faced with an upright stone.
      const high = Math.max(y, v),
        side = v > y ? 1 : -1
      k.box(
        a + side * 0.045,
        (y + v) / 2 - 0.02,
        -thick / 2,
        0.11,
        Math.abs(v - y) + 0.02,
        thick + 0.05,
        courtStone
      )
      k.box(a + side * 0.02, high - cap / 2, -thick / 2, 0.16, cap, thick + 0.12, courtWorn)
      continue
    }
    const top = y - cap
    sheet(k, [a, from, 0], [b, from, 0], [b, top, 0], [a, top, 0], brick)
    sheet(k, [b, low, -thick], [a, low, -thick], [a, top, -thick], [b, top, -thick], brick)
    k.box((a + b) / 2, y - cap / 2, -thick / 2, b - a + 0.03, cap, thick + 0.12, courtWorn)
    k.box((a + b) / 2, y - cap - 0.02, -thick / 2, b - a, 0.05, thick + 0.05, courtStone)
  }
  if (string) courtString(k, line[line.length - 1][0], from)
}

/** Long and short corner stones. */
export function courtQuoins(k: Kit, x: number, side: number, low: number, high: number, out = 0.012) {
  const n = Math.max(2, Math.round((high - low) / 0.31)),
    h = (high - low) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? 0.2 : 0.36
    k.box(
      x + (side * w) / 2,
      low + h * (i + 0.5),
      out - 0.06,
      w,
      h - 0.01,
      0.12,
      i % 3 ? courtStone : 'portland:#d3c19c'
    )
  }
}

/** Carved leaf that curls out of a moulding. It leans to the left when lean is positive. */
export function crocket(k: Kit, x: number, y: number, z: number, size: number, lean: number, tint = courtWorn) {
  const u = -Math.sin(lean),
    v = Math.cos(lean)
  k.cyl(
    x + u * size * 0.25,
    y + v * size * 0.25,
    z,
    0.16 * size,
    0.42 * size,
    0.62 * size,
    tint,
    5,
    0.25,
    0,
    lean
  )
  k.ball(x + u * size * 0.62, y + v * size * 0.55, z + 0.18 * size, 0.27 * size, 0.22 * size, 0.27 * size, tint)
}

/** Lead pipe with the big cistern head just under the parapet string. */
export function courtPipe(k: Kit, x: number, base: number, top = 9.42) {
  const tint = '#737b80'
  k.cyl(x, (base + top) / 2, 0.1, 0.05, 0.05, top - base, tint, 8)
  k.box(x, top + 0.08, 0.13, 0.29, 0.24, 0.24, tint)
  k.box(x, top + 0.21, 0.135, 0.35, 0.05, 0.29, tint)
  k.box(x, top - 0.08, 0.12, 0.18, 0.12, 0.17, tint)
  for (let y = Math.max(1.6, base + 0.5); y < top - 1; y += 2.55) k.box(x, y, 0.075, 0.2, 0.08, 0.14, tint)
}

/** Tall red stack with two blind arches in each face and a corbelled cap. */
export function courtStack(
  k: Kit,
  x: number,
  z: number,
  foot: number,
  top: number,
  {
    size = 1.2,
    deep = size,
    yaw = 0,
    pots = 4,
    tint = stackRed,
  }: { size?: number; deep?: number; yaw?: number; pots?: number; tint?: string } = {}
) {
  const cap = top - 0.72,
    head = cap - 0.5,
    low = Math.max(foot, 10.7),
    // The dark core begins just inside the plain foot.
    core = low > foot ? low - 0.05 : foot
  k.at(x, 0, z, yaw, () => {
    k.box(0, (core + cap) / 2, 0, size - 0.16, cap - core, deep - 0.16, 'brick:#8d6f64')
    if (low > foot) k.box(0, (foot + low) / 2, 0, size, low - foot, deep, tint)
    for (const [turn, w, out] of [
      [0, size, deep / 2],
      [Math.PI / 2, deep, size / 2],
      [Math.PI, size, deep / 2],
      [-Math.PI / 2, deep, size / 2],
    ])
      k.at(0, 0, 0, turn, () => {
        const pier = w * 0.19,
          gap = (w - 3 * pier) / 2
        for (let i = 0; i < 3; i++) {
          const l = -w / 2 + i * (pier + gap)
          sheet(k, [l, low, out], [l + pier, low, out], [l + pier, cap, out], [l, cap, out], tint)
          if (i > 1) continue
          const m = l + pier + gap / 2,
            line = archLine({ half: gap / 2, spring: head - gap / 2, rise: gap / 2 }, head - gap / 2, 0, 2)
          haunches(k, m, line, cap, tint, out)
          for (const s of both)
            k.box(
              m + s * (gap / 2 + 0.01),
              (low + head - gap / 2) / 2,
              out - 0.045,
              0.025,
              head - gap / 2 - low,
              0.08,
              tint
            )
        }
      })
    // Five courses step out, then two draw in below the pots.
    for (let i = 0; i < 5; i++) {
      const g = [0.05, 0.12, 0.2, 0.28, 0.34][i]
      k.box(0, cap + 0.055 + i * 0.105, 0, size + g, 0.112, deep + g, tint)
    }
    k.box(0, cap + 0.6, 0, size + 0.22, 0.13, deep + 0.22, 'brick:#8f7a70')
    k.box(0, cap + 0.69, 0, size, 0.06, deep, 'plaster:#9b9184')
    const across = Math.max(1, Math.round(Math.sqrt((pots * size) / deep))),
      along = Math.ceil(pots / across)
    for (let i = 0; i < pots; i++) {
      const u = ((i % across) + 0.5) / across - 0.5,
        v = (Math.floor(i / across) + 0.5) / along - 0.5
      k.cyl(u * size * 0.86, top + 0.2, v * deep * 0.86, 0.12, 0.15, 0.44, '#b0583c', 8)
      k.cyl(u * size * 0.86, top + 0.424, v * deep * 0.86, 0.085, 0.085, 0.012, '#3a2c27', 8)
    }
  })
}

/** Low slate roof between two parapets. The first side runs from a to b and
 * the other back from c to d, left to right as seen from outdoors. Each end
 * leans against its gable or the next range. */
export function courtRoof(
  k: Kit,
  [a, b, c, d]: [Vec2, Vec2, Vec2, Vec2],
  ridge: number,
  { eave = 10.2, inset = 0.34, gutter = 0.5, tint = courtSlate } = {}
) {
  const across = (p: Vec2, q: Vec2, by: number): Vec2 => {
    const t = by / length(p, q)
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  }
  const mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
    r = mid(b, c),
    l = mid(a, d)
  const slope = (p: Vec2, q: Vec2, m: Vec2, n: Vec2) => {
    // P–Q is the wall, M and N are the ridge behind its far and near ends.
    const [u, v] = [across(p, n, inset), across(q, m, inset)],
      [s, t] = [across(p, n, inset + gutter), across(q, m, inset + gutter)]
    sheet(k, lift(u, eave), lift(v, eave), lift(t, eave), lift(s, eave), courtLead)
    const w = length(s, t),
      up = Math.hypot(length(t, m), ridge - eave)
    sheet(k, lift(s, eave + 0.02), lift(t, eave + 0.02), lift(m, ridge), lift(n, ridge), tint, [
      [0, 0],
      [w, 0],
      [w, up],
      [0, up],
    ])
  }
  slope(a, b, r, l)
  slope(c, d, l, r)
  k.rod(l[0], ridge + 0.02, l[1], r[0], ridge + 0.02, r[1], 0.09, courtLead, 6)
}
