import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { rng } from '../../art/pixel'
import { spray } from '../XuGarden'
import { strip } from './barnabasChurch'
import { coat, shaded } from './homeFinish'
import {
  arch,
  banded,
  block,
  chimney,
  cope,
  course,
  doors,
  headLine,
  inFront,
  panes,
  wall,
  type Gap,
} from './romseyLandmarkParts'
import { growth, hallSteps, labour, labourBay, labourFront } from './romseyLandmarksPlan'
import { lid, pipe } from './romseyShopParts'

// Romsey Town Labour Club at the corner of Mill Road and Coleridge Road: the club of 1928 with its
// carved doorway and the hall of 1932 beside it. Sources are in blocks/w132703006.ts.
const brick = coat('brick:#8d5a4a'),
  dark = coat('brick:#76493c'),
  rubbed = coat('brick:#ab5a40'),
  gault = coat('gault:#a2946e'),
  stone = coat('render:#aa9e87'),
  pale = '#b3a78f',
  white = '#ebe8df',
  oak = '#3a2620',
  iron = '#232427',
  felt = 'matte:#6c6b68'
const foot = -0.9,
  top = 4.25,
  { depth } = labourFront

/** White casements in small panes. */
const small = (x: number, y: number, w: number, h: number, cols: number, rise?: number): Gap => ({
  x,
  y,
  w,
  h,
  rise,
  deep: 0.11,
  fit: panes({ cols, bars: [0.33, 0.66], frame: white, wide: 0.055 }),
})
/** Wide window in a row of narrow and broad lights under one stone lintel. */
function lights(x: number, y: number, h: number, widths: number[]): Gap[] {
  const gap = 0.2,
    all = widths.reduce((n, w) => n + w, 0) + gap * (widths.length - 1)
  let at = x - all / 2
  return widths.map((w) => {
    const o: Gap = {
      x: at + w / 2,
      y,
      w,
      h,
      deep: 0.11,
      fit: panes({ cols: w > 0.8 ? 3 : 2, rails: [0.68], bars: [0.34], frame: white, wide: 0.055 }),
    }
    at += w + gap
    return o
  })
}
const lintel = (k: Kit, list: Gap[], more = 0.14) => {
  const [a, b] = [list[0], list[list.length - 1]],
    [l, r] = [a.x - a.w / 2 - more, b.x + b.w / 2 + more]
  block(k, [l, r], [a.y + a.h, a.y + a.h + 0.24], [0, 0.03], stone)
  block(k, [l + 0.06, r - 0.06], [a.y - 0.1, a.y], [-0.06, 0.07], stone)
}

/** Shields, helmets and leaves of the stone round the date, in rough. */
function trophies(k: Kit, x: number) {
  const bud = (u: number, y: number, r: number, tall = 1, tint = pale) =>
    k.ball(x + u, y, 0.13, r, r * tall, 0.07, tint)
  for (const s of [-1, 1]) {
    // Two swags hang beside the shield.
    for (let i = 0; i < 9; i++) {
      const y = 3.78 - i * 0.075
      bud(
        s * (0.62 + 0.025 * Math.sin(i * 2.1)),
        y,
        0.055 + 0.028 * Math.sin((i / 8) * Math.PI),
        1,
        i % 2 ? pale : '#a2967e'
      )
    }
    k.cyl(x + s * 0.63, 3.1, 0.14, 0.02, 0.09, 0.17, pale, 8)
    for (const [u, y, r] of [
      [0.36, 3.76, 0.04],
      [0.38, 3.66, 0.08],
      [0.3, 3.6, 0.06],
      [0.44, 3.56, 0.07],
      [0.36, 3.47, 0.065],
      [0.32, 3.38, 0.05],
      [0.36, 3.3, 0.035],
    ])
      bud(s * u, y, r)
    // Scrolls of the frame of the shield.
    k.cyl(x + s * 0.17, 3.5, 0.17, 0.055, 0.055, 0.07, pale, 10, Math.PI / 2)
    k.cyl(x + s * 0.2, 3.06, 0.17, 0.05, 0.05, 0.07, pale, 10, Math.PI / 2)
    k.rod(x + s * 0.18, 3.5, 0.17, x + s * 0.23, 3.28, 0.17, 0.035, pale, 6)
    k.rod(x + s * 0.23, 3.28, 0.17, x + s * 0.18, 3.05, 0.17, 0.035, pale, 6)
    // Scrolls at the shoulders of the arch.
    k.cyl(x + s * 1.02, 2.84, 0.1, 0.1, 0.1, 0.1, pale, 12, Math.PI / 2)
    k.cyl(x + s * 0.93, 3.06, 0.1, 0.06, 0.06, 0.09, pale, 10, Math.PI / 2)
    k.rod(x + s * 0.9, 3.12, 0.1, x + s * 1.08, 2.9, 0.1, 0.03, pale, 6)
  }
  k.ball(x, 3.28, 0.13, 0.17, 0.23, 0.09, '#bdb29b')
  for (let i = 0; i < 5; i++)
    k.box(x + (i - 2) * 0.055, 3.73 + 0.03 * Math.abs(i - 2), 0.15, 0.03, 0.13, 0.05, pale)
  k.box(x, 3.62, 0.15, 0.24, 0.06, 0.08, pale)
  k.sign(x, 3.28, 0.224, 0.22, 0.14, '1928', '#f3ead8', '#5d5342', 0, {
    height: 0.9,
    border: false,
    pixelsPerMetre: 700,
  })
}

/** Middle of the front with the doorway, two Venetian windows and the lettered parapet. */
function centre(k: Kit, floor: number) {
  const [l, r] = labourFront.centre,
    w = r - l,
    mid = w / 2
  const venetian = (x: number): Gap[] => [
    small(x - 0.74, 1.22, 0.56, 1.22, 2),
    small(x, 1.22, 0.66, 1.3, 2, 0.33),
    small(x + 0.74, 1.22, 0.56, 1.22, 2),
  ]
  const [a, b] = [venetian(mid - 2.42), venetian(mid + 2.42)]
  const door: Gap = {
    x: mid,
    y: floor,
    w: 1.52,
    h: 2.13 - floor,
    rise: 0.74,
    deep: 0.32,
    lining: brick,
    fit: doors({ paint: oak, frame: oak, leaves: 2, high: 2.1 - floor, light: 'glass:#2d2a2b', rays: 6 }),
  }
  wall(
    k,
    [l, depth.main],
    [r, depth.main],
    { foot, top: top + 0.45, coat: brick, gaps: [...a, ...b, door] },
    () => {
      for (const x of [0.36, w - 0.36]) {
        banded(k, [x - 0.36, x + 0.36], [0.5, 3.86], 0.07, brick)
        block(k, [x - 0.38, x + 0.38], [foot, 0.45], [0, 0.09], dark)
      }
      block(k, [0.72, mid - 1.1], [foot, 0.42], [0, 0.05], dark)
      block(k, [mid + 1.1, w - 0.72], [foot, 0.42], [0, 0.05], dark)
      // Stone parapet with its mouldings and raised letters.
      block(k, [0, w], [3.9, 4.02], [0, 0.14], stone)
      block(k, [0, w], [4.02, 4.58], [0, 0.06], stone)
      block(k, [0, w], [4.58, 4.7], [-0.2, 0.17], stone)
      for (const x of [0.36, w - 0.36]) {
        block(k, [x - 0.34, x + 0.34], [4.02, 4.58], [0, 0.11], stone)
        k.box(x, 4.3, 0.115, 0.3, 0.38, 0.03, '#9c907a')
        k.box(x, 4.3, 0.13, 0.16, 0.2, 0.03, pale)
      }
      k.box(mid, 4.3, 0.055, 6.05, 0.44, 0.03, '#a89c85')
      k.sign(mid, 4.3, 0.073, 5.9, 0.4, 'ROMSEY TOWN LABOUR CLUB', '#a89c85', '#655b4a', 0, {
        font: 'Georgia,Times New Roman,serif',
        weight: 700,
        height: 0.72,
        tracking: 0.05,
        border: false,
        pixelsPerMetre: 330,
      })
      for (const s of [-1, 1]) {
        const x = mid + s * 3.22
        strip(
          k,
          [
            [x - 0.14, 4.16],
            [x + 0.14, 4.16],
            [x + 0.14, 4.44],
            [x - 0.14, 4.44],
            [x - 0.14, 4.16],
          ],
          0.03,
          0.05,
          0.05,
          pale
        )
        k.box(x, 4.3, 0.07, 0.1, 0.1, 0.05, pale)
      }
      // Doorway: brick piers, a stone arch with a chain of leaves and the carved panel over it.
      for (const s of [-1, 1]) {
        block(k, [mid + s * 0.93 - 0.17, mid + s * 0.93 + 0.17], [foot, 2.13], [0, 0.1], brick)
        block(k, [mid + s * 0.93 - 0.2, mid + s * 0.93 + 0.2], [2.13, 2.23], [0, 0.14], stone)
        // Lanterns
        k.box(mid + s * 1.24, 2.42, 0.1, 0.03, 0.03, 0.2, iron)
        k.cyl(mid + s * 1.24, 2.28, 0.18, 0.075, 0.05, 0.22, 'glass:#8b8f86', 6)
        k.cyl(mid + s * 1.24, 2.42, 0.18, 0.015, 0.1, 0.08, iron, 6)
      }
      block(k, [mid - 0.92, mid + 0.92], [2.98, 3.9], [0, 0.06], stone)
      block(k, [mid - 0.98, mid + 0.98], [3.82, 3.9], [0, 0.18], stone)
      const o: Gap = { x: mid, y: floor, w: 1.52, h: 2.23 - floor, rise: 0.74 }
      arch(k, o, 0, 0.34, stone, 0.1, 0.1)
      arch(k, o, 0.3, 0.36, shaded(stone, 0.9), 0.125, 0.03)
      arch(k, o, 0, 0.05, shaded(stone, 0.9), 0.125, 0.03)
      for (const [i, [x, y]] of headLine(o, 0.18, 14).entries())
        if (i && i < 14 && i !== 7) k.ball(x, y, 0.11, 0.055, 0.055, 0.03, i % 2 ? pale : '#998d76')
      k.box(mid, 2.23 + 0.74 + 0.16, 0.12, 0.17, 0.36, 0.14, pale)
      trophies(k, mid)
      // Red arches which step down over the side lights.
      for (const group of [a, b]) {
        const [p, q, s] = group
        arch(k, q, 0, 0.42, rubbed, 0.016, 0.02)
        for (const [o, from, to] of [
          [p, p.x - 0.46, q.x - 0.36],
          [s, q.x + 0.36, s.x + 0.46],
        ] as [Gap, number, number][])
          course(k, [from, to], o.y + o.h, 0.44, rubbed, [{ ...q, w: q.w + 0.72, rise: 0.6 }], 0.012)
        for (const x of [q.x - 0.37, q.x + 0.37]) k.box(x, 2.5, 0.02, 0.15, 0.1, 0.06, 'brick:#8c4230')
        block(k, [p.x - 0.4, s.x + 0.4], [1.08, 1.22], [-0.04, 0.09], dark)
        block(k, [p.x - 0.36, s.x + 0.36], [0.98, 1.08], [0, 0.05], brick)
      }
      k.box(mid - 1.95, 3.28, 0.05, 0.16, 0.26, 0.08, '#e9e8e4')
      k.box(mid + 1.55, 3.42, 0.006, 0.26, 0.17, 0.01, 'brick:#a9503a')
      k.box(mid, floor - 0.072, 0.16, 1.9, 0.16, 0.5, 'stone:#8d857a')
    }
  )
}

/** Hall of 1932 with its curved gable. */
function sportsHall(k: Kit, floor: number, ground: number) {
  const [l, r] = labourFront.hall,
    w = r - l,
    mid = hallSteps.u
  const side = (x: number): Gap => ({
    x,
    y: floor + 1.28,
    w: 0.5,
    h: 1.12,
    deep: 0.1,
    fit: panes({ cols: 1, rails: [0.68], frame: '#2f5f9a', glass: 'glass:#5b656c' }),
  })
  const door: Gap = {
    x: mid,
    y: floor,
    w: 1.42,
    h: 2.08,
    rise: 0.71,
    deep: 0.3,
    fit: (kit, o) => {
      doors({
        paint: '#3f2a22',
        frame: '#3f2a22',
        leaves: 3,
        high: 2.06,
        rows: [[0.1, 0.95]],
        glazed: 'glass:#5b5a55',
        light: 'glass:#232529',
      })(kit, o)
    },
  }
  const gaps = [side(mid - 1.72), side(mid + 1.72), door]
  const shoulder = 4.12,
    crownY = 5.02
  const line = (n: number): Vec2[] => {
    const half = 1.72
    const curve = Array.from({ length: 13 }, (_, i): Vec2 => {
      const t = 1 - i / 6
      return [mid + half * t, shoulder + 0.3 + (crownY - shoulder - 0.3) * Math.sqrt(1 - (t * 0.94) ** 2) * 1.0]
    })
    return [[n, shoulder], [mid + half, shoulder], ...curve, [mid - half, shoulder], [0, shoulder]]
  }
  wall(k, [l, depth.hall], [r, depth.hall], { foot, top: line, coat: brick, gaps }, (n) => {
    const top = line(n)
    strip(k, top, 0.05, -0.2, 0.3, '#8f8474')
    banded(k, [0, 0.66], [floor - 0.1, 4.3], 0.12, brick)
    block(k, [-0.03, 0.7], [foot, floor - 0.12], [0, 0.16], dark)
    k.box(0.33, 4.44, -0.05, 0.86, 0.12, 0.5, '#8f8474')
    k.box(0.33, 4.35, -0.05, 0.76, 0.08, 0.42, 'brick:#743a2f')
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [0.7, mid - 0.96] : [mid + 0.96, n]
      block(k, [a, b], [foot, floor + 0.32], [0, 0.05], dark)
    }
    for (const o of gaps.slice(0, 2)) lintel(k, [o], 0.12)
    // Three rows of brick round the door.
    const bare = { ...door, y: floor }
    for (const [from, to, z] of [
      [0, 0.16, 0.012],
      [0.17, 0.34, 0.05],
      [0.35, 0.5, 0.09],
    ]) {
      arch(k, bare, from, to, from ? dark : rubbed, z, z)
      for (const s of [-1, 1]) {
        const [p, q] = [mid + s * (0.71 + from), mid + s * (0.71 + to)]
        block(k, [Math.min(p, q), Math.max(p, q)], [floor, floor + 2.08], [0, z], from ? dark : rubbed)
      }
    }
    k.box(mid, 4.28, 0.02, 0.52, 0.34, 0.05, '#ab987d')
    k.box(mid - 1.7, 3.72, 0.006, 0.27, 0.17, 0.01, 'brick:#a9503a')
    k.box(mid + 1.7, 3.72, 0.006, 0.27, 0.17, 0.01, 'brick:#a9503a')
    k.rod(n - 0.16, foot, 0.1, n - 0.16, 3.7, 0.1, 0.055, iron, 8)
    k.box(n - 0.16, 3.78, 0.12, 0.3, 0.26, 0.22, iron)
    // Concrete steps, the lowest one the widest.
    const n2 = Math.max(1, Math.round((floor - ground) / 0.16)),
      rise = (floor - ground) / n2
    for (let i = 0; i < n2; i++)
      k.box(
        mid,
        ground + (i + 0.5) * rise - 0.15,
        0.16 + (0.28 * (n2 - i)) / 2,
        2.1 + 0.22 * (n2 - i),
        rise + 0.3,
        0.32 + 0.28 * (n2 - i),
        'stone:#8b867b'
      )
  })
  // Flank of yellow brick on the yard.
  const flank: Gap[] = [
    {
      x: 14.6,
      y: 1.5,
      w: 1.15,
      h: 1.35,
      deep: 0.1,
      fit: panes({ cols: 3, bars: [0.25, 0.5, 0.75], frame: '#55606a' }),
    },
    {
      x: 10.4,
      y: 1.5,
      w: 1.15,
      h: 1.35,
      deep: 0.1,
      fit: panes({ cols: 3, bars: [0.25, 0.5, 0.75], frame: '#55606a' }),
    },
    {
      x: 6.2,
      y: 1.5,
      w: 1.15,
      h: 1.35,
      deep: 0.1,
      fit: panes({ cols: 3, bars: [0.25, 0.5, 0.75], frame: '#55606a' }),
    },
  ]
  wall(k, [-0.2, 17.4], [0, depth.hall], { foot, top: 4.05, coat: gault, gaps: flank }, (n) => {
    for (const o of flank) lintel(k, [o], 0.12)
    cope(k, n, 4.05, '#8f8474', 0.3, 0.07)
  })
}

function shrubs(k: Kit, level: number) {
  for (const [i, [u, d, high, r]] of growth.entries())
    k.at(u, k.ground(u, -d) - level, -d, 0, () => {
      const random = rng(31 + i),
        n = Math.round(24 + 26 * r * high)
      k.ball(0, high * 0.45, 0, r * 0.72, high * 0.45, r * 0.72, '#2f3f26')
      for (let j = 0; j < n; j++) {
        const v = (j + 0.5) / n,
          a = j * 2.39996,
          w = Math.sqrt(1 - (1.7 * v - 0.7) ** 2) * r * 0.76
        spray(
          k,
          random,
          [w * Math.cos(a), 0.05 + v * high * 0.88, w * Math.sin(a)],
          0.24 + random(0.14),
          leaves[i % 2],
          5
        )
      }
    })
}
const leaves = [
  ['#4a6636', '#5d7a44', '#3d5730'],
  ['#6b8a4c', '#7f9b5e', '#58773f'],
]

export function paintLabourClub(k: Kit, site: Feature) {
  inFront(k, labour, () => {
    const flat = k.scope === 'building',
      level = foundationLevel(site),
      ground = (u: number, out: number, or: number) => (flat ? or : k.ground(u, out) - level)
    const [bl, br] = labourFront.bay,
      [wl, wr] = labourFront.wing,
      [cl, cr] = labourFront.corner,
      main = depth.main
    if (!flat) shrubs(k, level)
    sportsHall(k, 0.24, ground(hallSteps.u, 1.2, -0.3))
    centre(k, Math.max(0.06, ground(19.2, 0, 0) + 0.1))
    // Bay between the hall and the club, under a stepped parapet.
    {
      const w = br - bl,
        row = lights(w / 2, 1.05, 1.75, [0.62, 1.05, 1.05, 0.62])
      wall(
        k,
        [bl, 0],
        [br, 0],
        {
          foot,
          top: (n) => [
            [n, 4.35],
            [n - 0.9, 4.35],
            [n - 0.9, 4.62],
            [0.9, 4.62],
            [0.9, 4.35],
            [0, 4.35],
          ],
          coat: dark,
          gaps: row,
        },
        (n) => {
          for (const [a, b] of [
            [0, 0.62],
            [n - 0.62, n],
          ])
            banded(k, [a, b], [0.5, 4.0], 0.09, dark)
          block(k, [0, n], [foot, 0.44], [0, 0.12], dark)
          block(k, [-0.02, n + 0.02], [4.06, 4.18], [0, 0.1], stone)
          k.box(n / 2, 4.66, -0.1, n - 1.7, 0.08, 0.36, '#8f8474')
          for (const x of [0.43, n - 0.43]) k.box(x, 4.39, -0.1, 0.92, 0.08, 0.36, '#8f8474')
          lintel(k, row)
        }
      )
      wall(k, [bl, depth.hall], [bl, 0], { foot, top: 4.35, coat: dark })
      wall(k, [br, 0], [br, main], { foot, top: 4.35, coat: dark })
      wall(k, [bl, 17.5], [bl, depth.hall], { foot: 3.9, top: 4.35, coat: dark })
    }
    const plain = (a: Vec2, b: Vec2, gaps: Gap[], heads: Gap[][], more?: (w: number) => void) =>
      wall(k, a, b, { foot, top, coat: brick, gaps }, (w) => {
        for (const row of heads) lintel(k, row)
        block(k, [0, w], [foot, 0.42], [0, 0.05], dark, 't')
        course(k, [0, w], 3.62, 0.07, dark)
        cope(k, w, top, '#8f8474')
        more?.(w)
      })
    {
      const row = lights((wr - wl) / 2, 1.05, 1.75, [1.1])
      plain([wl, main], [wr, main], row, [row])
    }
    {
      const w = cr - cl,
        row = lights(w / 2 - 0.05, 0.98, 1.85, [0.52, 1.12, 0.52])
      plain([cl, main], [cr, main], row, [row], (n) => {
        banded(k, [n - 0.55, n], [0.5, 3.5], 0.06, brick)
        pipe(k, 0.12, foot, 3.6, iron)
      })
    }
    // Coleridge Road: a notice board, windows, the side door with its pediment and a canted bay.
    const north = main + labourBay.x - labourBay.half,
      south = main + labourBay.x + labourBay.half
    {
      const one = lights(4.35, 0.98, 1.85, [0.62]),
        two = lights(8.35, 0.98, 1.85, [0.62])
      const door: Gap = {
        x: 6.35,
        y: ground(28.9, -7.2, 0.1) + 0.12,
        w: 1.05,
        h: 2.1,
        deep: 0.24,
        fit: doors({ paint: oak, frame: oak, leaves: 1, high: 2.08 }),
      }
      plain([cr, main], [cr, north], [...one, door, ...two], [one, two], () => {
        banded(k, [0, 0.55], [0.5, 3.5], 0.06, brick)
        k.box(2.05, 1.75, 0.05, 1.5, 1.3, 0.06, '#5a4436')
        k.box(2.05, 1.75, 0.085, 1.34, 1.14, 0.02, '#2c3330')
        // Stone frame, brackets and pediment.
        const x = door.x,
          high = door.y + door.h
        for (const s of [-1, 1])
          block(k, [x + s * 0.66 - 0.12, x + s * 0.66 + 0.12], [door.y - 0.1, high], [0, 0.09], stone)
        block(k, [x - 0.8, x + 0.8], [high, high + 0.26], [0, 0.1], stone)
        block(k, [x - 0.98, x + 0.98], [high + 0.26, high + 0.36], [0, 0.26], stone)
        strip(
          k,
          [
            [x + 0.98, high + 0.4],
            [x, high + 0.86],
            [x - 0.98, high + 0.4],
          ],
          0.05,
          0,
          0.26,
          pale
        )
        for (const [p, q, r] of [
          [
            [x - 0.95, high + 0.36],
            [x + 0.95, high + 0.36],
            [x, high + 0.84],
          ],
        ] as Vec2[][])
          k.tri([...p, 0.1], [...q, 0.1], [...r, 0.1], pale)
      })
      plain(
        [cr, south],
        [cr, 26.1],
        lights(3.6, 1.0, 1.7, [0.62, 1.05, 0.62]),
        [lights(3.6, 1.0, 1.7, [0.62, 1.05, 0.62])],
        () => banded(k, [1.1, 1.7], [0.5, 3.5], 0.06, brick)
      )
      const { front, out } = labourBay,
        centre = main + labourBay.x,
        ring: Vec2[] = [
          [cr, north],
          [cr + out, centre - front],
          [cr + out, centre + front],
          [cr, south],
        ]
      for (let i = 0; i < 3; i++) {
        const w = Math.hypot(ring[i + 1][0] - ring[i][0], ring[i + 1][1] - ring[i][1]),
          row = i === 1 ? lights(w / 2, 0.98, 1.85, [1, 1]) : lights(w / 2, 0.98, 1.85, [0.72])
        wall(k, ring[i], ring[i + 1], { foot, top: i === 1 ? 4.5 : 4.3, coat: brick, gaps: row }, (n) => {
          lintel(k, row, i === 1 ? 0.2 : 0.16)
          block(k, [0, n], [foot, 0.42], [0, 0.05], dark, 't')
          block(k, [0, n], [3.1, 3.22], [0, 0.06], stone)
          for (const x of [0.06, n - 0.06]) block(k, [x - 0.06, x + 0.06], [0.42, 3.1], [0, 0.03], stone)
          cope(k, n, i === 1 ? 4.5 : 4.3, '#a89c86')
        })
      }
      lid(k, [...ring, [cr - 0.2, south], [cr - 0.2, north]] as Vec2[], 4.22, felt)
    }
    // Yard side, plain.
    const back = (x: number): Gap => ({
      x,
      y: 1.4,
      w: 1.1,
      h: 1.2,
      deep: 0.1,
      fit: panes({ cols: -2, rails: [0.7], frame: white }),
    })
    wall(k, [cr, 26.1], [19.4, 26.1], { foot, top: 3.05, coat: gault, gaps: [back(2.4), back(5.4)] }, (w) =>
      cope(k, w, 3.05, '#8f8474', 0.3, 0.07)
    )
    wall(k, [19.4, 26.1], [19.4, 17.7], { foot, top: 3.05, coat: gault, gaps: [back(2.2)] }, (w) =>
      cope(k, w, 3.05, '#8f8474', 0.3, 0.07)
    )
    wall(
      k,
      [19.4, 17.7],
      [-0.2, 17.4],
      { foot, top: 4.05, coat: gault, gaps: [back(3), back(7), back(11), back(16)] },
      (w) => cope(k, w, 4.05, '#8f8474', 0.3, 0.07)
    )
    wall(k, [cr, 21], [19.4, 21], { foot: 2.8, top: 4, coat: gault })
    wall(k, [19.4, 21], [19.4, 17.7], { foot: 2.8, top: 4, coat: gault })
    lid(
      k,
      [
        [0, depth.hall + 0.1],
        [bl, depth.hall + 0.1],
        [bl, 17.5],
        [-0.2, 17.4],
      ],
      3.98,
      felt
    )
    lid(
      k,
      [
        [bl, 0.1],
        [br, 0.1],
        [br, 17.6],
        [bl, 17.5],
      ],
      4.18,
      felt
    )
    lid(
      k,
      [
        [br, main + 0.1],
        [cr, main + 0.1],
        [cr, 21],
        [19.4, 21],
        [19.4, 17.7],
        [br, 17.6],
      ],
      3.96,
      felt
    )
    lid(
      k,
      [
        [cr, 21],
        [cr, 26.1],
        [19.4, 26.1],
        [19.4, 21],
      ],
      2.98,
      felt
    )
    // Three lanterns light the rooms behind the front.
    for (const [u, d, w, h] of [
      [9, 9, 2.2, 1.4],
      [17.5, 8, 2.4, 1.6],
      [22, 13, 2.4, 1.6],
    ]) {
      k.box(u, 4.3, -d, w, 0.5, h, '#c5c4be')
      k.box(u, 4.57, -d, w - 0.2, 0.06, h - 0.2, 'glass:#7d8d98')
    }
    chimney(k, [27, 10.2], [3.9, 5.3], [0.7, 1.1], { shaft: brick, pots: 2 })
  })
  return true
}
