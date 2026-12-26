import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { soldiers } from './catharineParts'
import { board, door, onFront, pipe, sash, slope, stack, wall } from './gwydirParts'
import { coat, dim, sheet, type Coat } from './homeFinish'
import { band, blueSlate, levels, side, white, yellow, type Bands, type Item, type Point, type Site } from './magdaleneCrippsParts' // prettier-ignore
import { cap, farTiles, tiled } from './universityLibraryParts'
import type { P3 } from './placeParts'
import { wentworthStack } from './wentworthPlan'

// Older houses of Magdalene College on Chesterton Road: Wentworth House at No. 2, and Nos. 5
// to 11 beside Cripps Court.

// ---------------------------------------------------------------- Wentworth House
//
// Late eighteenth century, timber-framed and plastered, listed Grade II.
// Seen: the front on 18 February 2022, https://www.geograph.org.uk/photo/7103488 , and in July
// 2007, https://www.geograph.org.uk/photo/492136 , when the blue joinery was nearly black.
// The white house in photograph 7103485 is No. 12, Audley Cottage, and not this one.
// Measured: ridges and stacks in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the three gabled wings behind, their windows and the west end.
const plaster = coat('render:#cbb78e'),
  blue = '#47708f',
  blueDark = '#36566f',
  mossy = coat('plain:#645a48'),
  clays = ['pantile:#b98374', 'pantile:#a87568', 'pantile:#c69484'],
  gault = coat('gault:#a3936f'),
  leadDark = '#565c61'

/** Sash in a flat blue casing. Broad windows have narrow lights beside the sash. */
const blueSash = (at: number, w: number, low: number, top: number, wide = false): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.09,
  paint: (k, o) => {
    const f = 0.1,
      inner = { ...o, w: w - 2 * f, low: low + 0.06, top: top - f }
    if (wide) {
      const mid = inner.w * 0.58,
        edge = (inner.w - mid) / 2 - 0.06
      sash(k, { ...inner, w: mid }, { frame: white, lights: 3, rows: 2 })
      for (const t of [-1, 1]) {
        sash(
          k,
          { ...inner, x: at + t * (mid / 2 + 0.06 + edge / 2), w: edge },
          { frame: white, lights: 1, rows: 1 }
        )
        k.box(at + t * (mid / 2 + 0.03), (low + top) / 2, -0.02, 0.07, top - low, 0.1, blue)
      }
    } else sash(k, inner, { frame: white, lights: 3, rows: 2 })
    for (const t of [-1, 1]) k.box(at + t * (w / 2 - f / 2 + 0.01), (low + top) / 2, -0.01, f + 0.02, top - low, 0.1, blue) // prettier-ignore
    k.box(at, top - f / 2 + 0.01, -0.008, w + 0.06, f + 0.03, 0.12, blue)
    k.box(at, low + 0.01, 0.03, w + 0.12, 0.08, 0.17, blue)
  },
})

export function wentworth(k: Kit, b: Feature) {
  onFront(k, b, 6, (s) => {
    const at = levels(b),
      w = s.width,
      y = s.grade(w / 2, 1) + 0.03,
      top = at(16.05),
      bands: Bands = [
        [y + 0.35, coat('render:#8d8068')],
        [99, plaster],
      ],
      rear = -5.7,
      knee = at(18.15),
      ridge = at(19.45),
      kneeZ = -1.05,
      mid = -2.95,
      [c0, c1] = [4.35, 8.85]
    const windows = [2.65, w / 2, w - 2.65]
    side(k, s, [0, 0], [w, 0], {
      tops: top,
      bands,
      items: [
        blueSash(windows[0], 1.95, y + 0.78, y + 2.62, true),
        blueSash(windows[2], 1.95, y + 0.78, y + 2.62, true),
        blueSash(windows[0], 1.2, y + 3.65, y + 5.62),
        blueSash(windows[2], 1.2, y + 3.65, y + 5.62),
      ],
    })
    // The middle stands a little forward, with the door in a round-headed recess.
    const m = w / 2 - c0,
      n = c1 - c0
    side(k, s, [c0, 0.12], [c1, 0.12], {
      tops: top,
      bands,
      items: [
        {
          from: m - 0.92,
          to: m + 0.92,
          top: y + 3.42,
          deep: 0.13,
          paint: (k, o) => {
            // Plaster back of the recess, closed to a half circle above.
            const z = -o.deep + 0.002,
              r = o.w / 2,
              v = o.top - r
            sheet(k, o.x - r, o.x + r, o.low, o.top, z - 0.008, dim('#cbb78e', 0.93))
            const N = 12
            for (let i = 0; i < N; i++) {
              const [a, c] = [i, i + 1].map((j) => Math.PI * (1 - j / N)),
                p = (t: number, q = r, z0 = 0.001): Point => [o.x + q * Math.cos(t), v + q * Math.sin(t), z0]
              const corner = (t: number): Point => [o.x + r * Math.cos(t), o.top, 0.001]
              k.tri(p(a), p(c), corner(c), '#cbb78e')
              k.tri(p(a), corner(c), corner(a), '#cbb78e')
              k.tri(p(a, r, 0.02), p(c, r, 0.02), p(c, r + 0.07, 0.02), white)
              k.tri(p(a, r, 0.02), p(c, r + 0.07, 0.02), p(a, r + 0.07, 0.02), white)
              k.tri(p(c, r, 0.02), p(a, r, 0.02), p(a, r, z), dim(white, 0.8))
              k.tri(p(c, r, 0.02), p(a, r, z), p(c, r, z), dim(white, 0.8))
            }
            for (const t of [-1, 1]) k.box(o.x + t * (r + 0.035), (o.low + v) / 2, 0.01, 0.07, v - o.low, 0.03, white) // prettier-ignore
            // Blue door between pilasters under a flat lintel that bears the name.
            k.at(o.x, o.low, z, 0, () => {
              for (const t of [-1, 1]) {
                k.box(t * 0.66, 1.06, 0.06, 0.24, 2.12, 0.12, blue)
                k.box(t * 0.66, 0.14, 0.07, 0.28, 0.28, 0.15, blue)
                k.box(t * 0.66, 2.06, 0.07, 0.28, 0.1, 0.15, blue)
                k.box(t * 0.66, 1.1, 0.125, 0.05, 1.6, 0.012, blueDark)
              }
              k.box(0, 2.27, 0.07, 1.56, 0.32, 0.14, blue)
              k.box(0, 2.47, 0.11, 1.76, 0.09, 0.26, blue)
              k.box(0, 2.525, 0.11, 1.8, 0.025, 0.28, '#4b5157')
              k.box(0, 1.06, 0.03, 1.09, 2.12, 0.06, blue)
              for (const u of [-0.26, 0.26])
                for (const [a, h] of [[0.4, 0.55], [1.12, 0.62], [1.75, 0.38]]) {
                  sheet(k, u - 0.2, u + 0.2, a - h / 2, a + h / 2, 0.063, blueDark)
                  sheet(k, u - 0.17, u + 0.17, a - h / 2 + 0.03, a + h / 2 - 0.03, 0.066, blue)
                }
              k.ball(0, 1.42, 0.09, 0.05, 0.05, 0.04, '#1f2224')
              k.box(0, -0.06, 0.2, 1.5, 0.16, 0.5, '#a8a091')
              board(k, 0, 2.28, 0.146, 1.46, 0.13, (c, W, H) => {
                c.clearRect(0, 0, W, H)
                c.fillStyle = '#e4e7e6'
                c.font = `${Math.round(H * 0.82)}px "Times New Roman", serif`
                c.fillText('WENTWORTH  HOUSE', W / 2, H * 0.54, W * 0.94)
              }, { clear: true, scale: 700 }) // prettier-ignore
              // Lamp on a swan neck in the head of the arch.
              k.rod(0, 2.72, 0.01, 0, 2.98, 0.14, 0.012, '#1f2224', 5)
              k.rod(0, 2.98, 0.14, 0, 2.86, 0.26, 0.012, '#1f2224', 5)
              k.cyl(0, 2.78, 0.26, 0.04, 0.12, 0.14, '#1f2224', 10)
            })
          },
        },
        blueSash(m, 1.15, y + 3.65, y + 5.62),
      ],
    }) // prettier-ignore
    for (const [a, c] of [[[c0, 0], [c0, 0.12]], [[c1, 0.12], [c1, 0]]] as [Vec2, Vec2][]) wall(k, s, a, c, { tops: top, bands }) // prettier-ignore
    // Moulded cornice that breaks forward with the middle.
    for (const [l, r, z] of [
      [-0.12, c0 - 0.05, 0],
      [c0 - 0.05, c1 + 0.05, 0.12],
      [c1 + 0.05, w + 0.12, 0],
    ]) {
      for (const [v, h, out] of [
        [5.76, 0.12, 0.08],
        [6.0, 0.36, 0.14],
        [6.22, 0.1, 0.26],
        [6.31, 0.09, 0.36],
      ])
        k.box((l + r) / 2, y + v, (z + out) / 2 - 0.02, r - l, h, z + out + 0.04, white)
      k.box((l + r) / 2, y + 6.38, (z + 0.3) / 2, r - l, 0.05, z + 0.42, leadDark)
    }
    const eaves = y + 6.38

    // Mansard: old plain tiles below, pantiles above, the same at the back.
    const gable = (flip: boolean): Vec2[] => {
      const line: Vec2[] = [[0, eaves - 0.3], [0.12, eaves], [-kneeZ, knee], [-mid, ridge], [-rear + kneeZ, knee], [-rear - 0.12, eaves], [-rear, eaves - 0.3]] // prettier-ignore
      return flip ? line.map(([x, v]): Vec2 => [-rear - x, v]).reverse() : line
    }
    wall(k, s, [0, rear], [0, 0], { tops: gable(true), bands })
    side(k, s, [w, 0], [w, rear], { tops: gable(false), bands })
    const lower = (sign: number, z0: number, z1: number) => {
      const c: Point[] = [[0, eaves, z0], [w, eaves, z0], [w, knee, z1], [0, knee, z1]] // prettier-ignore
      slope(k, s, sign > 0 ? c : [c[1], c[0], c[3], c[2]], mossy, eaves)
    }
    lower(1, 0.02, kneeZ)
    lower(-1, rear - 0.02, rear - kneeZ)
    const upper = (z0: number, z1: number, y0: number, flip: boolean, near = true) => {
      const c: P3[] = [[-0.02, y0, z0], [w + 0.02, y0, z0], [w + 0.02, ridge, z1], [-0.02, ridge, z1]] // prettier-ignore
      const ring = flip ? [c[1], c[0], c[3], c[2]] : c
      if (near) tiled(k, ring, clays, 0.27, 0.045)
      else farTiles(k, ring, clays[0])
    }
    upper(kneeZ + 0.1, mid, knee - 0.02, false)
    upper(rear - kneeZ - 0.1, mid, knee - 0.02, true, false)
    cap(k, [0, ridge, mid], [w, ridge, mid], 'pantile:#b98374')
    for (const x of windows) {
      // Flat-topped dormer with a pair of casements.
      const [l, r, a, c] = [x - 0.63, x + 0.63, eaves + 0.42, knee - 0.12]
      const zAt = (v: number) => ((v - eaves) / (knee - eaves)) * kneeZ
      const face = zAt(a) + 0.08
      k.box(x, (a + c) / 2, face - 0.03, r - l, c - a, 0.05, white)
      k.at(0, 0, face, 0, () => {
        for (const t of [-1, 1]) sheet(k, x + t * 0.3 - 0.24, x + t * 0.3 + 0.24, a + 0.08, c - 0.07, 0.003, 'glass:#4b5862') // prettier-ignore
        for (const u of [-0.6, 0, 0.6]) k.box(x + u, (a + c) / 2, 0.01, u ? 0.09 : 0.12, c - a, 0.05, white)
        for (const v of [a + 0.03, c - 0.03, (a + c) / 2 + 0.02]) k.box(x, v, 0.008, 1.2, v > a + 0.1 && v < c - 0.1 ? 0.03 : 0.09, 0.04, white) // prettier-ignore
        k.box(x, a - 0.04, 0.04, 1.36, 0.06, 0.18, blue)
      })
      for (const [u, t] of [
        [l, -1],
        [r, 1],
      ]) {
        const tri: Point[] = [
          [u, a, face],
          [u, c, face],
          [u, c, zAt(c)],
        ]
        k.tri(tri[0], tri[1], tri[2], t > 0 ? '#d9d8cf' : '#dedcd3')
      }
      k.box(x, c + 0.03, face / 2 + zAt(c) / 2 + 0.05, 1.5, 0.07, face - zAt(c) + 0.42, blueDark)
    }
    for (const [x, h] of [[5.35, 0.6], [5.55, 0.6], [8.75, 0.75]]) k.cyl(x, eaves + h / 2 + 0.1, -0.02, 0.06, 0.06, h, '#54585b', 8) // prettier-ignore

    // Three gabled wings behind, over the stepped outline.
    side(k, s, [w, rear], [0, rear], { tops: eaves - 0.05, bands })
    const p = s.ring,
      wings: [number, number, number, number, number][] = [
        [0, 4.1, p[5][1], at(18), at(15.75)],
        [3.9, 7.7, p[4][1], at(17.9), at(15.9)],
        [p[3][0], p[2][0], p[2][1], at(17.45), at(15.3)],
      ]
    wings.forEach(([l, r, z, crest, foot], i) => {
      const c = (l + r) / 2,
        peak: Vec2[] = [
          [0, foot],
          [c - l, crest],
          [r - l, foot],
        ]
      const windowsAt = (x: number): Item[] => [
        { ...blueSash(x, 0.95, y - 0.1, y + 1.55) },
        { ...blueSash(x, 0.95, y + 2.75, y + 4.35) },
      ]
      side(k, s, [r, z], [l, z], { tops: peak, bands, items: i === 1 ? [] : windowsAt((r - l) / 2) })
      if (i === 0) {
        side(k, s, [l, z], [l, rear], { tops: foot, bands })
        wall(k, s, [r, rear], [r, z], { tops: foot, bands })
      } else {
        side(k, s, [l, z], [l, i === 2 ? p[4][1] : rear], { tops: foot, bands })
        side(k, s, [r, rear], [r, z], { tops: foot, bands, items: i === 2 ? windowsAt(2.4) : [] })
      }
      const head = mid - 0.3
      slope(k, s, [[r + 0.16, foot - 0.12, head], [r + 0.16, foot - 0.12, z - 0.12], [c, crest, z - 0.12], [c, crest, head]], mossy, foot) // prettier-ignore
      slope(k, s, [[l - 0.16, foot - 0.12, z - 0.12], [l - 0.16, foot - 0.12, head], [c, crest, head], [c, crest, z - 0.12]], mossy, foot) // prettier-ignore
      k.rod(c, crest + 0.02, head, c, crest + 0.02, z - 0.12, 0.08, '#8a5a48', 6)
    })
    // Gault stacks: one up the whole of the east wall, one on the west gable.
    const { x, z, w: wide, d } = wentworthStack
    stack(k, { x, z, wide, long: d, low: -0.6, top: at(20.1), pots: 1, tall: 0.5, brick: gault })
    stack(k, { x: w - 0.5, z: mid - 0.3, wide: 0.85, long: 1, low: knee - 0.4, top: at(20.35), pots: 3, tall: 0.5, brick: gault }) // prettier-ignore
    pipe(k, 0.1, y, eaves - 0.4, 0.1, '#33383b')
  })
}

// ---------------------------------------------------------------- Nos. 5 to 11
//
// Walls, storeys and slate roofs come from the table in the Cambridge Historic Core Appraisal
// of Chesterton Road, 2016, page 5,
// https://www.greatercambridgeplanning.org/media/udehpked/chesterton-road.pdf : No. 5 is rendered,
// No. 7 is brick, No. 9 painted brick, and No. 11 painted brick with an attic and a basement.
// The white side wall and the slate roof of No. 5 show at the edge of the photograph of
// No. 3 on 31 March 2000. Ridges are from the survey of 11 December 2019.
// Estimates: doors and windows, whose places no photograph shows, and the wings behind.
type House = {
  wall: Coat
  eaves: number
  ridge: number
  mid: number
  deep: number
  door: { at: number; paint: string }
  ground: number[]
  upper: number[]
  attic?: number[]
  heads?: string
  stacks: [x: number, pots: number][]
  basement?: boolean
}
const houses: Record<string, House> = {
  w136605807: { wall: coat('render:#e2ded2'), eaves: 14.75, ridge: 17.1, mid: -3.8, deep: 8, door: { at: 0.8, paint: '#2f4a3c' }, ground: [2.75], upper: [1.05, 3.1], stacks: [[4.1, 4]] }, // prettier-ignore
  w137878671: { wall: yellow, eaves: 14.85, ridge: 17.1, mid: -3.8, deep: 8.2, door: { at: 4.35, paint: '#26344f' }, ground: [1.75], upper: [1.3, 3.75], heads: '#cdb78c', stacks: [] }, // prettier-ignore
  w136605789: { wall: coat('painted:#dcd6c6'), eaves: 14.85, ridge: 17.1, mid: -3.8, deep: 8.4, door: { at: 0.8, paint: '#4a2a28' }, ground: [3.2], upper: [1.3, 3.75], stacks: [[0.05, 4]] }, // prettier-ignore
  w136605809: { wall: coat('painted:#e5e0d3'), eaves: 16.85, ridge: 19.7, mid: -4.5, deep: 9, door: { at: 4.45, paint: '#23303f' }, ground: [1.85, 7.05], upper: [1.85, 4.45, 7.05], attic: [2.6, 6.3], stacks: [[0.35, 4], [8.55, 4]], basement: true }, // prettier-ignore
}
const plain = (at: number, w: number, low: number, top: number, look: House): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.11,
  paint: (k, o, own) => {
    sash(k, o, { frame: white, lights: 2 })
    if (look.heads) soldiers(k, at - w / 2 - 0.1, at + w / 2 + 0.1, top, { ...own, gain: own.gain * 1.06 }, { high: 0.24, joint: '#c3b48e' }) // prettier-ignore
    k.box(at, low - 0.05, 0.02, w + 0.18, 0.1, 0.2, look.heads ? '#cfc4aa' : '#dedacd')
  },
})
export function roadHouse(k: Kit, b: Feature) {
  const look = houses[b.id]
  onFront(k, b, 0, (s: Site) => {
    const at = levels(b),
      w = s.width,
      y = s.grade(look.door.at, 1),
      floor = y + (look.basement ? 1.35 : 0.16),
      eaves = at(look.eaves),
      ridge = at(look.ridge),
      { mid, deep } = look,
      bands: Bands = [[99, look.wall]],
      storey = look.basement ? 3.2 : 2.55,
      high = look.basement ? 1.95 : 1.6
    const p = s.ring,
      // The outline narrows towards the back between party walls.
      edge = (from: Vec2, to: Vec2, z: number) =>
        from[0] + ((to[0] - from[0]) * (z - from[1])) / (to[1] - from[1])
    const last = p.length - 1,
      rightEnd = p[2],
      leftEnd = p[last],
      l = (z: number) => edge(p[0], leftEnd, z),
      r = (z: number) => edge(p[1], rightEnd, z)
    const walls: Item[] = [
      ...look.ground.map((x) => plain(x, look.basement ? 1.3 : 1.2, floor + 0.75, floor + 0.75 + high, look)),
      ...look.upper.map((x) =>
        plain(x, 0.98, floor + storey + 0.45, floor + storey + 0.35 + high * 0.95, look)
      ),
      ...(look.basement ? look.ground.map((x) => plain(x, 1.2, y + 0.2, y + 0.95, look)) : []),
      {
        from: look.door.at - 0.5,
        to: look.door.at + 0.5,
        low: floor,
        top: floor + 2.55,
        deep: 0.16,
        paint: (k, o) => {
          door(k, o, {
            paint: look.door.paint,
            frame: white,
            over: 0.42,
            step: false,
          })
          if (!look.basement) k.box(o.x, floor - 0.12, 0.17, 1.2, 0.2, 0.32, '#b5ac9b')
          for (const t of [-1, 1]) k.box(o.x + t * 0.6, floor + 1.3, 0.03, 0.2, 2.6, 0.08, white)
          k.box(o.x, floor + 2.68, 0.08, 1.5, 0.16, 0.2, white)
        },
      },
    ]
    side(k, s, [0, 0], [w, 0], { tops: eaves, bands, items: walls }, () => {
      if (look.basement) band(k, 0, w, floor - 0.12, floor + 0.02, 0.05, '#d3cbb8')
      k.box(w / 2, eaves - 0.12, 0.1, w, 0.22, 0.2, white)
      k.box(w / 2, eaves - 0.02, 0.3, w, 0.1, 0.11, '#2b2f33')
      pipe(k, look.door.at < w / 2 ? w - 0.12 : 0.12, y, eaves, 0.07, '#2b2f33')
    }) // prettier-ignore
    const back = -deep,
      low = eaves - (look.basement ? 0.1 : 0.3)
    const rear = [w * 0.28, w * 0.74]
    side(k, s, [r(back), back], [l(back), back], {
      tops: low,
      bands,
      items: rear.flatMap((x) => [plain(x, 0.9, floor + storey + 0.35, floor + storey + 1.65, look), plain(x, 0.9, floor + 0.8, floor + 2.2, look)]), // prettier-ignore
    }) // prettier-ignore
    const line = (flip: boolean): Vec2[] => {
      const g: Vec2[] = [
        [0, eaves],
        [-mid, ridge],
        [deep, low],
      ]
      return flip ? g.map(([x, v]): Vec2 => [deep - x, v]).reverse() : g
    }
    const end = (a: Vec2, c: Vec2, flip: boolean) => {
      const n = Math.hypot(c[0] - a[0], c[1] - a[1]) / deep
      wall(k, s, a, c, { tops: line(flip).map(([x, v]): Vec2 => [x * n, v]), bands })
    }
    end([l(back), back], [0, 0], true)
    end([w, 0], [r(back), back], false)
    const roof = (z: number, v: number) =>
      slope(k, s, [[l(z) - 0.06, v, z], [r(z) + 0.06, v, z], [r(mid) + 0.06, ridge, mid], [l(mid) - 0.06, ridge, mid]], blueSlate, v) // prettier-ignore
    roof(0.28, eaves - (0.28 * (ridge - eaves)) / -mid + 0.06)
    roof(back - 0.2, low - (0.2 * (ridge - low)) / (deep + mid) + 0.06)
    k.box((l(back) + r(back)) / 2, low - 0.08, back - 0.12, r(back) - l(back), 0.16, 0.24, white)
    k.rod(l(mid), ridge + 0.03, mid, r(mid), ridge + 0.03, mid, 0.08, '#4d5159', 6)
    for (const [x, pots] of look.stacks) stack(k, { x: x + l(mid) * 0.6, z: mid, wide: 0.62, long: 1.35, low: ridge - 1.1, top: ridge + 1.25, pots, brick: gault }) // prettier-ignore
    for (const x of look.attic ?? []) {
      // Slate-hung dormer with a small gable.
      const z = -1.5,
        a = eaves + 0.75,
        c = a + 1.25
      k.box(x, (a + c) / 2 - 0.1, z - 0.75, 1.2, c - a + 0.3, 1.5, '#e5e0d3')
      k.at(x, 0, z, 0, () => sash(k, { x: 0, w: 0.86, low: a + 0.1, top: c - 0.05, deep: -0.02 }, { frame: white, lights: 2 })) // prettier-ignore
      for (const t of [-1, 1]) slope(k, s, [[x + t * 0.75, c - 0.06, z + 0.15], [x, c + 0.55, z + 0.15], [x, c + 0.55, mid], [x + t * 0.75, c - 0.06, mid + 0.3]], blueSlate, c) // prettier-ignore
      k.tri([x - 0.6, c, z + 0.01], [x + 0.6, c, z + 0.01], [x, c + 0.48, z + 0.01], white)
    }
    // Lower wing over the rest of the outline.
    const wing = p.slice(2, last + 1).some(([, z]) => z < back - 0.6)
    if (wing) {
      const tail = Math.min(rightEnd[1], leftEnd[1]),
        top = at(look.basement ? 15 : 13.9)
      const ring: Vec2[] = [[r(back), back], p[2], ...p.slice(3, last + 1), [l(back), back]]
      for (let i = 1; i < ring.length; i++) if (Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]) > 0.05) wall(k, s, ring[i - 1], ring[i], { tops: top, bands }) // prettier-ignore
      const z1 = (tail + back) / 2
      for (const q of [ring]) {
        const c = [q.reduce((sum, u) => sum + u[0], 0) / q.length, z1]
        for (let i = 0; i < q.length; i++) {
          const [u, v] = [q[i], q[(i + 1) % q.length]]
          k.tri([u[0], top, u[1]], [v[0], top, v[1]], [c[0], top + 0.35, c[1]], 'metal:#80868b')
        }
      }
    }
    if (look.basement) {
      const n = 8
      for (let i = 0; i < n; i++) {
        const v = floor - ((i + 1) * (floor - y)) / (n + 1)
        k.box(look.door.at, (v + y - 0.5) / 2, 0.15 + (i + 0.5) * 0.28, 1.5, v - y + 0.5, 0.285, '#b9b0a0')
      }
      k.box(look.door.at, (floor + y - 0.5) / 2 - 0.01, 0.08, 1.5, floor - y + 0.5, 0.16, '#b9b0a0')
      for (const t of [-1, 1]) {
        const x = look.door.at + t * 0.82
        k.rod(x, floor + 0.9, 0.05, x, y + 1.0, 2.35, 0.022, '#23282b', 6)
        for (let i = 0; i < 9; i++) k.box(x, floor + 0.4 - (i * (floor - y - 0.1)) / 8, 0.1 + i * 0.28, 0.02, 1, 0.02, '#23282b') // prettier-ignore
      }
    }
  })
}
