import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { basket } from '../regional/gwydirParts'
import { coat, face } from '../regional/homeFinish'
import { sheetSign } from '../regional/kingStreetEast'
import { door, gauge, iron, sash, wall, type Part } from '../regional/mawsonJoinery'
import { gutter, pipe, plot, stack } from '../regional/mawsonTerraces'
import { inside } from '../regional/stationOffices'
import { at, elevation, mix, opening, panel, type Point } from './botolphMasonry'
import { bar, cornerRoom, glass, hearth, pendant, roundTable, settle } from './petersfieldBars'
import type { BuildingDetail } from './types'

// 40 Mawson Road from Felton Street, N Chadwick, 28 July 2023.
// https://www.geograph.org.uk/photo/7873409
// Only the corner and the receding Cross Street wall are visible.
// Keep the two estimated red-arched houses south of the bend in the front.
const painted = 'paintedStock:#b5cade',
  dark = 'enamel:#1c1d21',
  stock = coat('gault:#ab9a76').tint,
  entryWidth = 0.74,
  eave = 5.72,
  ridge = 7.6,
  hip = 6.58

// The stays are on the Mawson wall. The board projects past the corner
// over the Cross Street pavement, with one print shared by the two faces.
function hangingBoard(k: Kit, end: number) {
  k.at(end - 0.16, 0, 0.1, 0, () => {
    k.box(0, 5.12, -0.036, 0.056, 0.79, 0.16, iron)
    for (const y of [4.86, 5.41]) k.box(-0.2, y, -0.072, 0.43, 0.044, 0.072, iron)
    k.box(0.45, 4.86, 0, 1.13, 0.056, 0.073, iron)
    k.rod(0, 5.4, 0, 0.93, 4.86, 0, 0.014, iron, 6)
    for (const x of [0.19, 0.82]) k.box(x, 4.78, 0, 0.034, 0.14, 0.034, iron)
    // Shallow scrolls in the triangular spandrel.
    for (const x of [0.14, 0.38]) {
      const r = x < 0.2 ? 0.12 : 0.085
      const curl = (i: number): Point => {
        const a = (i / 11) * 2.55 * Math.PI,
          s = r * (1 - i / 16)
        return [x + Math.sin(a) * s, 4.89 + r - Math.cos(a) * s, 0]
      }
      for (let i = 1; i <= 11; i++) k.rod(...curl(i - 1), ...curl(i), 0.011, iron, 5)
    }
    k.at(0.505, 4.07, 0, 0, () => {
      k.box(0, 0, 0, 0.8, 1.32, 0.106, dark)
      sheetSign(
        k,
        [0, 0, 0.058],
        0.75,
        1.27,
        360,
        (ctx, w, h) => {
          ctx.fillStyle = '#18181d'
          ctx.fillRect(0, 0, w, h)
          ctx.strokeStyle = '#75603b'
          ctx.lineWidth = 2.4
          ctx.strokeRect(12, 12, w - 24, h - 24)
          ctx.fillStyle = ctx.strokeStyle = '#c7a557'
          ctx.lineWidth = 1.45
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          const line = (text: string, y: number, size: number, width: number) => {
            ctx.font = (text === '&' ? 'italic ' : '') + size * h + 'px Georgia,serif'
            ctx.strokeText(text, w / 2, h * y, w * width)
            ctx.fillText(text, w / 2, h * y, w * width)
          }
          line('THE', 0.13, 0.084, 0.32)
          line('LIVE', 0.31, 0.27, 0.8)
          line('&', 0.53, 0.19, 0.25)
          line('LET', 0.71, 0.155, 0.43)
          line('LIVE', 0.87, 0.151, 0.52)
        },
        { yaws: [0, Math.PI] }
      )
    })
  })
}

function dado(k: Kit, w: number, base: number, entry?: number) {
  const plinth = (l: number, r: number) =>
    k.box((l + r) / 2, (base + 0.265) / 2, 0, r - l, 0.265 - base, 0.035, 'paintedStock:#343336')
  if (entry === undefined) plinth(-w / 2, w / 2)
  else {
    plinth(-w / 2, entry - entryWidth / 2)
    plinth(entry + entryWidth / 2, w / 2)
  }
  k.box(0, 2.945, 0.008, w, 0.36, 0.04, '#b1c6d9')
  k.box(0, 3.127, 0.031, w, 0.023, 0.029, '#454449')
}

// The black entrance has a much darker transom than the two houses.
// The low rail and small metal pull are just visible from Felton Street.
function pubDoor(x: number, floor: number, base: number): Part {
  const hole = opening(x, entryWidth, base, 2.765, 0.22)
  return {
    hole,
    draw(k) {
      const step = floor + 0.055,
        z = -hole.depth,
        transom = 2.315
      const h = transom - step
      k.box(x, (step + base) / 2, z / 2, entryWidth + 0.05, step - base, hole.depth + 0.14, 'stone:#918b84')
      k.box(x, step + h / 2, z + 0.02, entryWidth, h, 0.04, dark)
      panel(
        k,
        x,
        (hole.head + transom) / 2,
        z + 0.012,
        entryWidth,
        hole.head - transom,
        'glass:#26292f',
        0.78,
        0.38
      )
      for (const y of [transom, hole.head - 0.03]) k.box(x, y, z + 0.057, entryWidth, 0.06, 0.106, dark)
      for (const s of [-1, 1]) {
        k.box(
          x + s * (entryWidth / 2 - 0.031),
          (step + hole.head) / 2,
          z + 0.06,
          0.062,
          hole.head - step,
          0.12,
          dark
        )
        for (const [at, size] of [
          [0.215, 0.264],
          [0.685, 0.468],
        ]) {
          const u = x + s * 0.144,
            y = step + h * at
          k.box(u, y, z + 0.049, 0.207, h * size, 0.02, '#212428')
          panel(k, u, y, z + 0.066, 0.171, h * size - 0.035, dark)
        }
      }
      k.box(x - 0.1, step + h * 0.405, z + 0.069, 0.177, 0.034, 0.058, 'metal:#756e61')
    },
  }
}

// The doorway interrupts the black plinth, but the pale beam carries
// straight across its top. The wall above the door is blind.
function corner(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const end = w / 2,
    x = end - 0.62
  wall(
    k,
    w,
    base,
    eave,
    painted,
    [
      sash(-0.61, 0.81, 1.46, 1.77, { paint: dark, sill: dark, bars: 2, glass }),
      sash(-0.61, 3.63, 1.02, 1.47, { bars: 2 }),
      pubDoor(x, grade(x), base),
    ],
    '#8c9195'
  )
  dado(k, w, base, x)
  hangingBoard(k, end)
  // The next cottage became part of the pub. Follow the kink in the
  // Mawson wall and stop at the party line before the first house.
  k.at(-end, 0.08, 0, 0, () => {
    cornerRoom(
      k,
      [
        [-4.68, -0.35],
        [0, -0.035],
        [4.44, -0.035],
        [5.79, -7.95],
        [0.02, -8.75],
        [0.02, -5.68],
        [-4.68, -5.68],
      ],
      3,
      2.69,
      '#d8b27a',
      '#69472d'
    )
    k.at(-2.21, 0, -5.53, 0, () => bar(k, 3.65, '#55372e', 6, 'CASK'))
    k.at(0.19, 0, -2.96, Math.PI / 2, () => hearth(k, 2.69, '#874c38'))
    k.at(2.48, 0, -7.89, 0, () => settle(k, 3.9, '#5b4634'))
    k.at(-4.54, 0, -1.62, Math.PI / 2, () => settle(k, 1.96, '#733630'))
    for (const [x, z] of [
      [-2.02, -1.36],
      [1.64, -1.35],
      [3.57, -3.56],
      [3.49, -6.62],
    ]) {
      k.at(x, 0, z, 0.1, () => roundTable(k, '#69402a'))
      pendant(k, x, z, 2.69, '#315247')
    }
  })
}

function crossStreet(k: Kit, w: number, base: number) {
  wall(k, w, base, eave, painted, [
    sash(-0.48, 0.9, 1.22, 1.58, { paint: dark, sill: dark, bars: 2, glass }),
    sash(2.38, 0.9, 1.1, 1.58, { paint: dark, sill: dark, bars: 2, glass }),
    sash(0.2, 3.56, 0.95, 1.51),
    sash(2.38, 3.56, 0.92, 1.51),
  ])
  dado(k, w, base)
  // Red hanging flowers below the sign and farther along Cross Street.
  basket(k, -3.11, 2.632, 0.473, ['#9b153b', '#ba2252', '#dc4948', '#6f224c'])
  basket(k, 1.1, 2.761, 0.42, ['#a22b2c', '#d15937', '#c5473e', '#e05838'])
  // The framed notice case just round the corner.
  k.box(-3.09, 1.83, 0.03, 0.6, 1.15, 0.095, iron)
  panel(k, -3.09, 1.83, 0.081, 0.51, 1.05, 'glass:#5d6060', 0.87, 0.58)
  for (const x of [-1.82, w / 2 - 0.15]) pipe(k, x, base, eave)
}

function pair(k: Kit, w: number, base: number, grade: (x: number) => number) {
  // Keep the door axes of the original thirds of the 14.62 m frontage.
  const party = 4.87 - w / 2,
    head = gauge(['#935c4a', '#a16b52'], 0.087)
  wall(
    k,
    w,
    base,
    eave,
    stock,
    [-1, 1].flatMap((s) => {
      const x = party + s * 0.95,
        bay = party + s * 3.31
      return [
        door(x, 0.94, 2.4, grade(x), base, s < 0 ? '#33493d' : '#7b2d28', { head }),
        sash(x, 3.5, 0.78, 1.5, { head }),
        sash(bay, 0.75, 1.02, 1.65, { head, glass: s > 0 ? glass : undefined }),
        sash(bay, 3.5, 0.98, 1.5, { head }),
      ]
    })
  )
  panel(k, 0, 2.86, 0.012, w, 0.15, coat('brick:#94604c').tint)
  for (const x of [0.1 - w / 2, w / 2 - 0.1]) pipe(k, x, base, eave)
  stack(k, w / 2 - 1.04, -2.76, 6.1, 7.79, stock, 2, { pot: '#ac6950' })
  stack(k, 0.34 - w / 2, -3.28, 6.33, 7.96, stock, 3)
}

// One shell follows all seven mapped sides. The 1 m EA returns split
// the high Mawson ridge from the lower roof running along Cross Street.
// The hip and the short slope between the two ridges are estimates.
function roof(k: Kit, p: Vec2[]) {
  const edge = inside(p, [-0.12, -0.12, -0.12, 0, -0.12, -0.12, 0])
  const [a, b, c, d, e, f, g] = edge.map((q) => at(q, eave))
  const south = at(mix(p[6], p[0], 0.5), ridge),
    north = at(mix(p[1], p[5], 0.5), ridge),
    end = at(mix(p[3], p[4], 0.5), hip),
    turn = at(plot(p[2], p[3])(1.58, 1.1), hip)
  // Follow the eave on each slope so the slate courses stay horizontal.
  const slope = (points: Point[], tint: string) => {
    const [[x, , z], [u, , v]] = points
    const w = Math.hypot(u - x, v - z),
      dx = (u - x) / w,
      dz = (v - z) / w
    face(
      k,
      points,
      coat(tint),
      points.map(
        ([i, y, j]): Vec2 => [(i - x) * dx + (j - z) * dz, Math.hypot((i - x) * dz - (j - z) * dx, y - eave)]
      )
    )
  }
  const tiles = 'slate:#3e3b36',
    homes = 'slate:#66686c'
  slope([a, b, north, south], homes)
  slope([f, g, south, north], homes)
  slope([b, c, turn, north], tiles)
  slope([c, d, end, turn], tiles)
  slope([e, f, turn, end], tiles)
  slope([f, north, turn], tiles)
  // Close each gable all the way to the overhanging slate edges.
  for (const [l, r, top] of [
    [d, e, end],
    [g, a, south],
  ]) {
    const along = (p: Point) => Math.hypot(p[0] - l[0], p[2] - l[2])
    k.tri(l, r, top, stock, [
      [0, eave],
      [along(r), eave],
      [along(top), top[1]],
    ])
  }
  for (const [l, r] of [
    [south, north],
    [north, turn],
    [turn, end],
  ])
    k.rod(...l, ...r, 0.063, '#484444', 6)
  // Short overlapping caps on the steeper arris above the hanging board.
  const capAt = (t: number): Point => [
    c[0] + (turn[0] - c[0]) * t,
    c[1] + (turn[1] - c[1]) * t,
    c[2] + (turn[2] - c[2]) * t,
  ]
  k.rod(...c, ...turn, 0.079, '#48464c', 7)
  for (let i = 0; i < 5; i++) k.rod(...capAt((i - 0.02) / 5), ...capAt((i + 0.105) / 5), 0.093, '#59565b', 7)
}

export default {
  id: 'w134819184',
  name: 'Live & Let Live',
  aliases: ['The Live and Let Live'],
  view: [1218.2, 509.7, 1211.6, 508.85, 2.92],
  mass(k, site) {
    const p = site.points
    p.forEach((a, i) => {
      elevation(k, site, a, p[(i + 1) % p.length], (w, base, grade) => {
        if (i === 0) pair(k, w, base, grade)
        else if (i === 1) corner(k, w, base, grade)
        else if (i === 2) crossStreet(k, w, base)
        else if (i === 5) {
          const parts = [-2.14, 2.14].flatMap((x) => [sash(x, 0.87, 1, 1.47), sash(x, 3.54, 0.87, 1.38)])
          wall(k, w, base, eave, stock, parts)
        } else wall(k, w, base, eave, stock)
        if (i !== 3 && i !== 6) gutter(k, w, eave + 0.04, 0.12)
      })
    })
    roof(k, p)
    return true
  },
} satisfies BuildingDetail
