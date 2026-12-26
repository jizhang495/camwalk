import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { course, ground, plane, side, type Item } from './catharineParts'
import {
  endWall,
  entry,
  pane,
  rearBrick,
  row,
  slates,
  swept,
  weathered,
  white,
  yellow,
  type Home,
  type Shape,
} from './cavendishRow'
import { onEdge, type Bands, type Site } from './gwydirParts'
import { handed } from './handed'
import { coat } from './homeFinish'
import { northRow as plan } from './leahPlan'
import { hedge } from './placeParts'
import { glazing } from './stMartinParts'

// Forecourts of the two rows on the west and the north side of Cavendish Place, and the
// north row itself, which is higher and shallower than the others. cavendishRow.ts has the
// design they share with nos 19 to 33.

const leaf = [foliage('#7d9458'), foliage('#99a57c'), foliage('#6c8650'), foliage('#a5a18a')]
export const paviours = 'setts:#c6bfb0',
  kerbSetts = 'setts:#8d8981',
  soil = 'soil:#6a5a49'

/** What grows beside a drive: a clipped hedge, loose shrubs, or nothing. */
export type Strip = 'hedge' | 'shrubs' | undefined
/**
 * Block paving for one car before each home, with shrubs under the windows and planting
 * between the drives. X of the window and of the door count from the left end of a home.
 */
export function forecourt(
  k: Kit,
  s: Site,
  {
    from,
    step,
    homes,
    window,
    kerb,
    left = from,
    right = from + step * homes.length,
    strips,
    edge = 0.55,
  }: {
    from: number
    step: number
    homes: { front: number }[]
    window: number
    /** Distance of the kerb at both ends of the paving. */
    kerb: Vec2
    left?: number
    right?: number
    strips: Strip[]
    /** Width of the darker setts at the kerb. */
    edge?: number
  }
) {
  const at = (x: number) => kerb[0] + ((kerb[1] - kerb[0]) * (x - left)) / (right - left)
  homes.forEach(({ front }, i) => {
    const a = i ? from + i * step : left,
      b = i < homes.length - 1 ? from + (i + 1) * step : right
    ground(k, 0.012, paviours, [a, front], [b, front], [b, at(b) - edge], [a, at(a) - edge])
    // Darker setts at the kerb.
    if (edge) ground(k, 0.012, kerbSetts, [a, at(a) - edge], [b, at(b) - edge], [b, at(b)], [a, at(a)])
    const x = from + i * step + window,
      z = front + 0.42
    ground(
      k,
      0.03,
      soil,
      [x - 0.95, front],
      [x + 0.95, front],
      [x + 0.95, front + 0.85],
      [x - 0.95, front + 0.85]
    )
    const bed: [number, number, number][] = [
      [x - 0.62, 0.86, 0.66 + (i % 3) * 0.14],
      [x + 0.05, 0.74, 0.46 + ((i * 2) % 3) * 0.1],
      [x + 0.66, 0.9, 0.7 + ((i + 1) % 3) * 0.14],
    ]
    for (const [n, [u, size, high]] of bed.entries())
      leafyShrub(k, [u, s.grade(u, z), z], size, high, leaf[(i + n) % leaf.length], {
        seed: i * 2 + u,
        cards: 40,
        sides: 5,
        size: 0.24,
      })
  })
  strips.forEach((kind, i) => {
    if (!kind) return
    const x = from + (i + 1) * step - 0.18,
      start = Math.max(homes[i].front, homes[i + 1]?.front ?? -9) + (kind === 'hedge' ? 0.5 : 1),
      end = at(x) - 1.1
    ground(k, 0.03, soil, [x - 0.36, start], [x + 0.36, start], [x + 0.36, end], [x - 0.36, end])
    if (kind === 'hedge')
      return hedge(
        k,
        [
          [x, start + 0.05],
          [x, end - 0.05],
        ],
        0.85,
        0.72,
        '#6a8448'
      )
    const n = Math.round((end - start - 0.6) / 0.52)
    for (let j = 0; j <= n; j++) {
      const z = start + 0.3 + (j * (end - start - 0.6)) / n
      leafyShrub(
        k,
        [x + ((j % 2) - 0.5) * 0.14, s.grade(x, z), z],
        0.86,
        0.5 + ((i + 2 * j) % 4) * 0.11,
        leaf[(i + j) % leaf.length],
        { seed: i + j, cards: 34, sides: 5, size: 0.24 }
      )
    }
  })
}

// The survey gives the north row half a metre more than the others, and a depth of 5 m.
const shape: Shape = {
    band: 5.72,
    parapet: 6.6,
    brow: [0.95, 8.25],
    ridge: [3.25, 9.3],
    lift: 0.22,
    open: true,
  },
  valley = 7.5,
  peak = 9.05,
  low = 5.6
const doors = [
  '#43564c',
  '#2b3d63',
  '#e3ddc6',
  '#46555a',
  '#2b3d63',
  '#a3bfc6',
  '#b7a19a',
  '#e3ddc6',
  '#43564c',
]
const rearBands: Bands = [[99, rearBrick]],
  arch = coat('brick:#a9705a')

/** White casement of one or two lights at the back. */
const casement = (at: number, sill: number, wide: number, high = 1.05): Item => ({
  from: at - wide / 2,
  to: at + wide / 2,
  low: sill,
  top: sill + high,
  deep: 0.07,
  paint: (k, o) => {
    const light = { wide: 1, bars: [0.5], hinged: white }
    glazing(k, o, wide > 0.8 ? [light, light] : [light], { frame: white })
    k.box(o.x, o.low - 0.03, 0.01, o.w + 0.08, 0.06, 0.14, white)
    course(k, o.x - o.w / 2 - 0.1, o.x + o.w / 2 + 0.1, o.top, o.top + 0.2, arch, 0.006)
  },
})

/** The seven tall homes and the lower one at each end. Z = 0 is the front of the tall ones. */
export function north(k: Kit, s: Site) {
  const { from, to, end, front, back, set } = plan,
    count = 7,
    step = (to - from) / count,
    deep = back - front
  const homes: Home[] = doors.slice(1, 8).map((door) => ({ door }))
  row(k, s, { from, step, homes, doorLeft: true, pipes: [1, 3, 5], shape })
  // Curved walls at both ends of the mansard.
  const { parapet, ridge } = shape
  const profile: Vec2[] = [
    [0, parapet + 0.05],
    [0.06, parapet + 0.4],
    [0.2, parapet + 0.92],
    [0.42, parapet + 1.36],
    [0.72, 8.32],
    [1.1, 8.66],
    [ridge[0], 9.58],
    [4.2, 8.75],
    [deep - 0.02, 7.9],
  ]
  endWall(k, s, from, 0, profile, 'left')
  endWall(k, s, to - 0.3, 0, profile, 'right')
  // Back slope with a gable for each home.
  const z = -deep,
    foot = z - 0.1,
    [r, top] = [-ridge[0], ridge[1]]
  // The gable meets the slope behind the ridge.
  const m = r - ((top - peak) / (top - valley)) * (deep - ridge[0])
  for (let i = 0; i < count; i++) {
    const [a, b] = [from + i * step, from + (i + 1) * step],
      c = (a + b) / 2
    plane(k, s, slates, valley, [a, top, r], [c, peak, m], [a, valley, z])
    plane(k, s, slates, valley, [a, top, r], [b, top, r], [c, peak, m])
    plane(k, s, slates, valley, [b, top, r], [b, valley, z], [c, peak, m])
    for (const x of [a, b])
      plane(k, s, slates, valley, [x, valley, z], [c, peak, m], [c, peak, foot], [x, valley, foot])
    k.rod(c, peak + 0.02, m, c, peak + 0.02, foot, 0.07, '#55585c', 6)
  }
  side(
    k,
    s,
    [to, z],
    [from, z],
    {
      tops: valley,
      bands: rearBands,
      items: Array.from({ length: count }, (_, i) => [
        casement((i + 0.3) * step, 1.05, 1.05, 1.15),
        casement((i + 0.74) * step, 1.35, 0.6, 0.85),
        casement((i + 0.3) * step, 3.95, 1.05),
        casement((i + 0.74) * step, 4.15, 0.6, 0.85),
        casement((i + 0.5) * step, 6.35, 0.95),
      ]).flat(),
      phase: from,
    },
    (w) => {
      for (let i = 0; i <= count; i++) {
        const x = Math.min(w - 0.08, Math.max(0.08, i * step))
        k.cyl(x, (valley + s.grade(to - x, z - 0.1)) / 2, 0.06, 0.04, 0.04, valley, '#25272a', 6)
        k.box(x, valley + 0.02, 0.07, 0.2, 0.18, 0.16, '#25272a')
      }
    }
  )
  for (let i = 0; i < count; i++)
    side(
      k,
      s,
      [to - i * step, z],
      [to - (i + 1) * step, z],
      {
        tops: [
          [0, valley],
          [step / 2, peak],
          [step, valley],
        ],
        base: valley - 0.01,
        bands: rearBands,
        phase: from + i * step,
      },
      (w) => {
        for (const t of [-1, 1])
          k.box(
            w / 2 + (t * w) / 4,
            (valley + peak) / 2 + 0.02,
            0.05,
            Math.hypot(w / 2, peak - valley),
            0.07,
            0.12,
            '#43464b',
            0,
            0,
            -t * Math.atan((peak - valley) / (w / 2))
          )
      }
    )
  lower(k, s, from, -1, from, doors[0])
  lower(k, s, to, 1, end - to, doors[8])

  /** Two-storey home at one end, from X outwards. */
  function lower(k: Kit, s: Site, x: number, turn: 1 | -1, wide: number, door: string) {
    const f = -set,
      out = x + turn * wide
    swept(k, s, {
      x,
      f,
      wide,
      turn,
      low,
      high: parapet,
      ledge: 0.9,
      items: [
        pane(wide - 1.3, 0.72, 2.2),
        entry(wide - 3.1, door, turn),
        pane(1.15, 3.6, 5.05),
        pane(wide - 1.3, 3.6, 5.05),
      ],
    })
    // Outer wall with a gable under a stone coping, and the back.
    const line: Vec2[] = [
      [0, low + 0.05],
      [0.35, low + 0.05],
      [2.9, 7.15],
      [deep - set, 6.15],
    ]
    handed(k, s, turn, [out, f], [out, z], {
      tops: line,
      bands: [[99, yellow]],
      items: [casement(2.7, 4, 0.6, 0.9)],
    })
    for (let i = 1; i < line.length; i++) {
      const [[a, y], [b, t]] = [line[i - 1], line[i]]
      k.box(
        out - turn * 0.1,
        (y + t) / 2 + 0.035,
        f - (a + b) / 2,
        0.3,
        0.08,
        Math.hypot(b - a, t - y) + 0.04,
        weathered,
        Math.atan2(t - y, b - a)
      )
    }
    const rear = 5.95
    handed(k, s, turn, [out, z], [x, z], {
      tops: rear,
      bands: rearBands,
      items: [
        casement(1.4, 1.05, 1.05, 1.15),
        casement(3.4, 1.35, 0.6, 0.85),
        casement(1.4, 3.95, 1.05),
        casement(3.4, 4.15, 0.6, 0.85),
      ],
    })
    onEdge(k, turn > 0 ? [out, z] : [x, z], turn > 0 ? [x, z] : [out, z], (w) =>
      k.box(w / 2, rear - 0.05, 0.09, w, 0.1, 0.12, '#25272a')
    )
    const e = out - turn * 0.06
    const crest = f - 2.9,
      eaves = low - 0.25
    plane(k, s, slates, eaves, [x, eaves, f - 0.2], [e, eaves, f - 0.2], [e, 6.95, crest], [x, 6.95, crest])
    plane(k, s, slates, rear, [x, rear, z - 0.12], [e, rear, z - 0.12], [e, 6.95, crest], [x, 6.95, crest])
    k.rod(x, 6.97, crest, e, 6.97, crest, 0.08, '#55585c', 6)
  }
}
