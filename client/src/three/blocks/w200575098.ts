import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { gabled } from '../regional/tramYardParts'
import { along } from '../regional/wallFrame'
import {
  annexe,
  canopyBack,
  canopyEdge,
  corner,
  hall,
  known,
  low,
  north,
  posts,
  tall,
} from '../regional/matthewSchoolPlan'
import {
  blue,
  canopyWhite,
  cells,
  course,
  cream,
  deck,
  drain,
  frameGrey,
  glassDark,
  glassDoor,
  greyBrick,
  lamp,
  magenta,
  onWall,
  oversail,
  parapet,
  plain,
  roofGrey,
  slit,
} from '../regional/matthewSchoolParts'
import type { BuildingDetail } from './types'

// St Matthew's Primary School, 19 Norfolk Street: the building of 2011 to 2013
// by Mouchel. Magenta, blue and buff boards alternate with dark glass on the
// two fronts to the court, over a white canopy on blue and white posts. Buff
// brick with narrow windows in pairs faces East Road.
// The court fronts follow the Cambridge 2000 view from Broad Street of 13 April 2014,
// https://www.cambridge2000.com/cambridge2000/html/2014/P41364249e.html
// The front to East Road is in N Chadwick's photograph of 16 February 2015, which
// shows its north-eastern half: https://www.geograph.org.uk/photo/4372803
// Heights and depths come from the Environment Agency survey of 2019. No photograph
// shows the side to Caroline Place, the ground floor behind the canopy, the
// south-western half towards East Road and the end to Broad Street in detail.
// Their windows, doors and boards are estimates.
const storey = 3.45,
  first = 6.95,
  second = 7.25,
  eaves = 10.8,
  crown = 11.16,
  two = 7.5,
  one = 3.9

const upper = (x: number, w = 0.95) => slit(x, 7.2, w, 3.45)
const under = (x: number, sill = 3.5, w = 0.95) => slit(x, sill, w, 6.62 - sill)

/** Benches and a low table under the canopy. */
function bench(k: Kit, x: number, y: number, tint: string) {
  k.box(x, y + 0.42, 0.45, 1.5, 0.06, 0.36, tint)
  for (const s of [-1, 1]) k.box(x + s * 0.62, y + 0.2, 0.45, 0.06, 0.42, 0.3, frameGrey)
}

const model: BuildingDetail = {
  id: 'w200575098',
  name: 'St Matthew’s Primary School',
  aliases: ['St Matthew’s School'],
  view: [1134.2, -22.6, 1130, -71.4, 6.2],
  wall: 'stock:#cbb48f',
  roof: 'matte:#6e7174',
  eaves: crown,
  roofRise: 0,
  mass(k, site) {
    if (!known) return false
    const wall = (ring: Vec2[], i: number, paint: Parameters<typeof onWall>[4]) =>
      onWall(k, site, ring[i], ring[(i + 1) % ring.length], paint)

    // The long front to the court, left to right from the end by Broad Street.
    wall(tall, 0, (w, base, ground) => {
      const pier = 0.55
      plain(k, 0, w, base, storey, greyBrick, [
        ...Array.from({ length: 10 }, (_, i) => {
          const x = 2 + i * 3.42
          return i % 3 === 1
            ? slit(x, ground(x) + 0.9, 2.3, 1.75, { leaves: 2, rails: [0.7] })
            : glassDoor(x, ground(x) + 0.03, i % 3 ? 1.9 : 2.3, 2.6)
        }),
      ])
      for (const [i, x] of [5.4, 15.6, 25.9].entries())
        bench(k, x - 1.7, ground(x, 0.6), i % 2 ? magenta : 'enamel:#b23b2f')
      plain(k, 0, pier, storey, eaves)
      plain(k, w - 0.95, w, storey, eaves)
      cells(k, pier, w - 0.95, [
        {
          low: storey,
          high: first,
          kinds: ['blue', 'glass', 'cream', 'glass', 'magenta', 'glass', 'blue', 'glass', 'cream', 'strip'],
          stops: cut(pier, w - 0.95),
        },
        {
          low: second,
          high: eaves,
          kinds: ['glass', 'magenta', 'glass', 'blue', 'glass', 'cream', 'glass', 'magenta', 'glass', 'blue'],
          stops: cut(pier, w - 0.95),
        },
      ])
      k.box(w - 0.99, (storey + eaves) / 2, 0.06, 0.09, eaves - storey, 0.09, '#dfe0df')
    })
    // The wing across the end of the court.
    wall(tall, 1, (w, base, ground) => {
      const [l, r] = [0.75, w - 0.95]
      plain(k, 0, w, base, storey, greyBrick, [
        glassDoor(2.6, ground(2.6) + 0.03, 2.3, 2.6),
        slit(5.8, ground(5.8) + 0.9, 2.3, 1.75, { leaves: 2, rails: [0.7] }),
        glassDoor(9, ground(9) + 0.03, 2.3, 2.6),
      ])
      plain(k, 0, l, storey, eaves)
      plain(k, r, w, storey, eaves)
      course(k, r, w, 6.72, 7.05)
      cells(k, l, r, [
        { low: storey, high: first, kinds: ['glass', 'magenta', 'glass'] },
        { low: second, high: eaves, kinds: ['glass', 'cream', 'glass'] },
      ])
      drain(k, w - 0.12, storey, eaves - 0.05)
    })
    wall(tall, 2, (w, base) => {
      plain(k, 0, w, base, storey, greyBrick)
      plain(k, 0, w, storey, eaves)
      course(k, 0, w, 6.72, 7.05)
    })
    wall(tall, 3, (w, base, ground) => {
      plain(k, 0, w, base, storey, greyBrick, [glassDoor(3.5, ground(3.5) + 0.03, 2, 2.6)])
      plain(k, 0, w, storey, eaves, cream, [slit(3.15, 3.6, 0.95, 3.05), slit(3.15, 7.15, 0.95, 3.45)])
      course(k, 0, 2.6, 6.72, 7.05)
      course(k, 3.7, w, 6.72, 7.05)
      drain(k, w - 0.14, storey, eaves - 0.05)
    })
    // Above the hall, then the rear towards Caroline Place.
    wall(tall, 4, (w) =>
      plain(
        k,
        0,
        w,
        one - 0.4,
        eaves,
        cream,
        [4.2, 8].map((x) => slit(x, 7.95, 0.95, 2.5))
      )
    )
    wall(tall, 5, (w, base) => {
      const lights = [2, 5, 9.2, 12.2]
      plain(k, 0, w, base, eaves, cream, [
        ...lights.map((x) => upper(x)),
        ...lights.map((x) => slit(x, 4.4, 0.95, 2.2)),
        ...lights.slice(2).map((x) => slit(x, 1.5, 0.95, 1.9)),
      ])
      course(k, 0, w, 6.68, 7.12)
    })
    wall(tall, 6, (w, base) => {
      plain(k, 0, w, base, eaves)
      course(k, 0, w, 6.68, 7.12)
    })
    wall(tall, 7, (w, base, ground) => {
      const g = ground(1.8)
      plain(k, 0, w, base, eaves, cream, [
        glassDoor(1.8, g + 0.03, 1.8, 2.6),
        ...[1.8, 11.6].map((x) => upper(x)),
        ...[1.8, 11.6].map((x) => slit(x, 4.1, 0.95, 2.5)),
        upper(5.2),
        upper(8.6),
      ])
      course(k, 0, w, 6.68, 7.12)
    })
    // Above the lower corner block.
    for (const i of [8, 9])
      wall(tall, i, (w) =>
        plain(
          k,
          0,
          w,
          two - 0.4,
          eaves,
          cream,
          i === 8 ? [slit(4, 8.1, 0.95, 2.2), slit(6.4, 8.1, 0.95, 2.2)] : []
        )
      )
    // East Road, left to right from the north-east.
    wall(tall, 10, (w, base, ground) => {
      const [l, r] = [12.5, 17.4],
        rows = [0.85, 4.9, 8.85, 21.3, 25.2, 29.1, 33]
      for (const [a, b] of [
        [0, l],
        [r, w],
      ]) {
        const lights = rows
          .filter((x) => x > a && x < b)
          .flatMap((x) => [upper(x), under(x, Math.max(3.45, ground(x) + 1.9))])
        // Openings are given from the left end of the whole wall.
        plain(k, a, b, base, eaves, cream, lights)
        course(k, a, b, 6.68, 7.12)
      }
      // Glazed stairs from the ground to the roof with a few coloured panes.
      const foot = ground((l + r) / 2) + 0.12,
        n = 4,
        each = (r - l) / n,
        levels = [foot, 3.1, 4.9, 6.6, 7.35, 9.1, eaves]
      plain(k, l, r, base, foot, greyBrick)
      k.box((l + r) / 2, (foot + eaves) / 2, -0.17, r - l, eaves - foot, 0.04, glassDark)
      for (const y of levels) k.box((l + r) / 2, y, -0.1, r - l, 0.09, 0.11, frameGrey)
      for (let i = 0; i <= n; i++)
        k.box(l + i * each, (foot + eaves) / 2, -0.09, 0.075, eaves - foot, 0.13, frameGrey)
      for (const [i, j, tint] of [
        [0, 3, magenta],
        [1, 2, blue],
        [2, 3, magenta],
        [3, 4, blue],
        [2, 1, magenta],
      ] as const) {
        const [a, b] = [levels[j], levels[j + 1]]
        k.box(l + (i + 0.5) * each, (a + b) / 2, -0.13, each - 0.08, b - a - 0.09, 0.035, tint)
      }
      for (const x of [3, 10.7, 23.2]) lamp(k, x, 6.3)
      drain(k, 0.14, ground(0.2), eaves - 0.05)
      drain(k, w - 0.2, ground(w - 0.2), eaves - 0.05)
    })
    // The end towards Broad Street.
    wall(tall, 11, (w, base) => {
      plain(k, 0, w, base, eaves, cream, [
        ...[3.1, 6.2].flatMap((x) => [upper(x), under(x)]),
        slit(12.6, 7.2, 0.95, 3.45),
        under(12.6),
      ])
      course(k, 0, w, 6.68, 7.12)
    })
    oversail(k, tall, eaves, crown, 0.55)
    // Low roof lights along the middle of the long roof.
    along(k, tall[11], tall[10], () => {
      for (const s of [4, 10, 16, 22, 28]) k.box(s, crown + 0.12, 8.6, 1.2, 0.26, 1.2, 'glass:#9aa7ad')
    })

    // Two storeys at the corner of East Road and Caroline Place.
    wall(corner, 2, (w, base) => {
      plain(k, 0, w, base, two)
      course(k, 0, w, 6.68, 7.0)
    })
    wall(corner, 3, (w, base, ground) => {
      const lights = [2.7, 5.2].map((x) => slit(x, Math.max(3.55, ground(x) + 2), 0.95, 2.75))
      plain(k, 0, w, base, two, cream, lights)
      course(k, 0, w, 3.28, 3.45)
      drain(k, 1.05, ground(1), two - 0.1)
    })
    parapet(k, corner, two, [2, 3])

    // The hall: grey brick, a band and a ribbon of glass between magenta boards.
    wall(hall, 0, (w) => {
      // Only the front of this side stands clear of the taller wing.
      plain(k, w - 8.1, w, -0.3, storey, greyBrick)
      plain(k, w - 8.1, w, storey, two)
      course(k, w - 8.1, w, 6.35, 6.6)
    })
    wall(hall, 1, (w, base, ground) => {
      plain(k, 0, w, base, storey, greyBrick, [glassDoor(8.6, ground(8.6) + 0.03, 1.9, 2.6)])
      const [l, r] = [1.35, 9.35],
        [a, b] = [5.05, 5.62]
      plain(k, 0, w, storey, two, cream, [
        {
          x: (l + r) / 2,
          sill: a,
          w: r - l,
          h: b - a,
          deep: 0.12,
          ledge: false,
          fill(kit) {
            kit.box((l + r) / 2, (a + b) / 2, -0.11, r - l, b - a, 0.02, glassDark)
            for (const y of [a + 0.03, b - 0.03]) kit.box((l + r) / 2, y, -0.07, r - l, 0.06, 0.09, frameGrey)
            for (let i = 0; i <= 6; i++)
              kit.box(l + ((r - l) * i) / 6, (a + b) / 2, -0.07, 0.06, b - a, 0.09, frameGrey)
          },
        },
      ])
      for (const x of [l + 0.72, r - 0.72])
        for (const [y0, y1] of [
          [3.74, a],
          [b, 6.33],
        ])
          k.box(x, (y0 + y1) / 2, 0.012, 1.42, y1 - y0, 0.05, magenta)
      course(k, 0, w, 3.4, 3.62)
      course(k, 0, w, 6.35, 6.6)
      lamp(k, 0.6, 2.9)
    })
    wall(hall, 2, (w, base) => {
      plain(
        k,
        0,
        w,
        one - 0.4,
        two,
        cream,
        [4, 8, 12].map((x) => slit(x, 4.9, 1.8, 1.5, { leaves: 2, rails: [] }))
      )
      // It stands 0.7 m before the lower part on this side.
      plain(k, 0, 0.72, base, one - 0.4, greyBrick)
    })
    wall(hall, 3, (w) => plain(k, 0, w, one - 0.4, two, cream, []))
    parapet(k, hall, two, [0, 1, 2, 3])

    // One storey towards Caroline Place with the way in.
    low.slice(0, 9).forEach((_, i) => {
      if (i === 0 || i === 9) return
      wall(low, i, (w, base, ground) => {
        const lights =
          {
            2: [3, 6.2, 9.4, 12.4].map((x) => slit(x, 0.95, 1.8, 1.9, { leaves: 2, rails: [0.72] })),
            1: [slit(2.8, 0.9, 2, 1.9, { leaves: 2, rails: [0.72] })],
            3: [slit(3.2, 0.95, 1.8, 1.9, { leaves: 2, rails: [0.72] })],
            7: [
              glassDoor(3, ground(3) + 0.03, 3, 2.6, 2),
              ...[6.6, 9.8, 13, 16.2, 19.2].map((x) => slit(x, 0.75, 0.95, 2.35)),
            ],
          }[i] ?? []
        plain(k, 0, w, base, one, cream, lights)
        if (i === 7) {
          // Flat hood over the doors.
          k.box(3, 2.95, 0.7, 4, 0.16, 1.4, roofGrey)
          for (const s of [-1, 1]) k.box(3 + s * 1.92, 1.6, 0.05, 0.12, 2.8, 0.1, blue)
        }
      })
    })
    parapet(k, low, one, [1, 2, 3, 4, 5, 6, 7, 8])

    // Gabled annexe.
    const { l, r, near, far, eaves: gutter, ridge } = annexe
    gabled(k, north, [l, near - 0.12, r, far], 'd', gutter, ridge, {
      roof: 'slates:#6e7278',
      brick: cream,
      over: 0.25,
      verge: '#d9d6cc',
    })
    for (const [a, b] of [
      [
        [r, near],
        [r, far],
      ],
      [
        [r, far],
        [l, far],
      ],
      [
        [l, far],
        [l, near],
      ],
    ] as [Vec2, Vec2][])
      onWall(k, site, north.map(a), north.map(b), (w, base) =>
        plain(
          k,
          0,
          w,
          base,
          gutter,
          cream,
          (w > 7 ? [2.2, 5, 7.6] : [1.8, 4.6]).map((x) =>
            slit(x, 1.5, 1, 1.9, { cols: 2, rails: [0.5], paint: '#e4e3dd', ledge: 'stone:#cfc6b4' })
          )
        )
      )

    // White canopy with a folded edge.
    canopyEdge.slice(1).forEach((b, i) => {
      const a = canopyEdge[i],
        ring: Vec2[] = [a, b, canopyBack[i + 1], canopyBack[i]]
      deck(k, ring, 3.4, 'glass:#d5dadc')
      deck(k, ring, 3.3, 'matte:#c9ccce')
      along(k, a, b, (w) => {
        k.box(w / 2, 3.25, -0.05, w + 0.04, 0.4, 0.09, canopyWhite)
        k.box(w / 2, 3.03, -0.09, w + 0.02, 0.05, 0.16, '#d6d7da')
      })
    })
    const [end, inner] = [canopyEdge[0], canopyBack[0]]
    along(k, inner, end, (w) => k.box(w / 2, 3.25, -0.05, w, 0.4, 0.09, canopyWhite))
    const turn = [yawOf(canopyEdge[0], canopyEdge[1]), yawOf(canopyEdge[5], canopyEdge[6])]
    posts.forEach(([x, z], i) => {
      const foot = k.scope === 'building' ? 0 : walkHeight(x, z) - foundationLevel(site)
      k.at(x, foot, z, turn[i < 9 ? 0 : 1], () => {
        k.box(0, (3.1 - foot) / 2, 0, 0.12, 3.1 - foot, 0.12, canopyWhite)
        k.box(0, 0.5, 0, 0.15, 1.1, 0.15, blue)
      })
    })
    return true
  },
}
/** Ten cells of equal width, the last one narrower as it meets the corner. */
function cut(l: number, r: number) {
  const each = (r - l) / 9.45
  return [...Array.from({ length: 10 }, (_, i) => l + i * each), r]
}
export default model
