import type { Feature, Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { westminsterEast } from '../regional/westminsterEast'
import { westminsterRear } from '../regional/westminsterRear'
import { westminsterSetting } from '../regional/westminsterSetting'
import {
  ashlar,
  black,
  brick,
  chimney,
  inCollege,
  leaded,
  leadwork,
  light,
  gutterLead,
  louvre,
  oakDoor,
  oriel,
  pipe,
  pitched,
  taper,
  tile,
  tiles,
  wall,
  worn,
} from '../regional/westminsterParts'
import { both, doorHole, gableFace, mullioned } from '../regional/wesleyRanges'
import { sheet, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Westminster College, Madingley Road. Henry Thomas Hare, 1899, Grade II. The
// roofs were renewed in 1972. Heights follow the public laser survey of the
// Environment Agency, windows and carving are read off photographs.
// https://historicengland.org.uk/listing/the-list/list-entry/1126154
// https://www.geograph.org.uk/photo/751116 (5 April 2008, south front)
// https://www.geograph.org.uk/photo/2369331 (19 March 2011, through the gates)
// https://www.geograph.org.uk/photo/2210793 (26 December 2010, tower and west wing)
// https://www.geograph.org.uk/photo/784838 (14 April 2008, east wing)
const small = [1.55, 8, 14.5, 21.4, 28.2],
  oriels = [4.9, 11.2, 18, 24.8]
const parapet = 10,
  door = 14.5

function hall(k: Kit, site: Feature) {
  const low = (x: number) => light(x, 1.5, 3.6, 3, { wide: 0.56, bars: [2.75] })
  const windows = [
    ...small.map((x) => light(x, 5.25, 6.55, 2, { wide: 0.42, bars: [], ogee: true, cusped: true })),
    ...[1.95, 4.9, 8, 11.2, 18, 21.4, 24.8, 28.1].map(low),
  ]
  // The floor inside lies three steps above the gravel.
  const entry = { x: door, step: 0.45, half: 0.68, spring: 1.75 }
  wall(k, site, [0.1, 0], [29.4, 0], parapet, {
    windows,
    holes: [doorHole(entry)],
    paint: (w, base, step) => {
      const runs = [0, ...oriels.flatMap((x) => [x - 1.8, x + 1.8]), w]
      for (let i = 0; i < runs.length; i += 2) {
        const x = (runs[i] + runs[i + 1]) / 2,
          long = runs[i + 1] - runs[i]
        k.box(x, 8.56, 0.03, long, 0.14, 0.17, worn)
        k.box(x, 4.2, 0.02, long, 0.1, 0.1, worn)
      }
      for (const x of oriels) {
        oriel(k, x)
        pipe(k, x - 2.05, base, 8.2)
      }
      for (const x of small) k.box(x, 10.2, -0.12, 0.72, 0.2, 0.46, ashlar)
      oakDoor(k, entry)
      porch(k, step(door))
      // The back of the parapet above the gutter.
      sheet(k, [w, 9.4, -0.34], [0, 9.4, -0.34], [0, parapet, -0.34], [w, parapet, -0.34], brick, 0.8)
      stems(k)
    },
  })
  // Gable walls over the lower ranges on both ends.
  const gableTop: Point[] = [
    [0, 9.3, -0.4],
    [0, 14, -5.35],
    [0, 9.3, -10.7],
  ]
  inCollege(k, site, () => {
    tiles(k, [0, 9.62, -0.34], [29.4, 9.62, -0.34], [29.4, 14, -5.35], [0, 14, -5.35])
    tiles(k, [29.4, 9.3, -10.98], [0, 9.3, -10.98], [0, 14, -5.35], [29.4, 14, -5.35])
    k.box(14.7, 14.03, -5.35, 29.4, 0.14, 0.28, tile)
    for (const [u, flip] of [
      [0.1, true],
      [29.42, false],
    ] as const) {
      const p = gableTop.map(([, y, v]): Point => [u, y, v])
      if (flip) p.reverse()
      k.tri(p[0], p[2], p[1], brick)
      for (const [v, y] of [
        [-0.4, 9.45],
        [-10.7, 9.3],
      ])
        k.rod(u, y + 0.12, v, u, 14.14, -5.35, 0.14, ashlar, 6)
    }
    for (const x of small) louvre(k, x + 0.1, 10.42, -1.24)
    chimney(k, 28.8, -5.35, 1.15, 0.9, 12.6, 16.5)
  })
  // North wall. The flat link and the chapel hide its foot.
  wall(k, site, [29.4, -10.7], [0.1, -10.7], 9.3, {
    finish: 'eaves',
    windows: [2.4, 6.1, 9.8, 13.5, 17.2, 20.9, 24.6, 27.6].map((x, i) =>
      light(x, 7.2, 8.35, i % 2 ? 3 : 2, { bars: [], tooth: false })
    ),
    strings: [6.4],
  })
  inCollege(k, site, () => {
    for (const u of [3.5, 9.2, 14.9, 20.6, 26.3]) louvre(k, u, 9.9, -10.25, Math.PI)
  })
  // The lower bay beside the east wing shows a gable to the forecourt.
  wall(k, site, [29.4, 0], [35.4, 0], 9, {
    windows: [light(3.2, 1.4, 3.3, 3, { wide: 0.56 }), light(3.2, 4.6, 6.2, 2), light(3.2, 7.1, 8.4, 2)],
    strings: [6.7],
    gables: [
      {
        x: 3.2,
        half: 2.7,
        shoulder: 9.05,
        shelf: 0.3,
        apex: 12.1,
        attic: light(3.2, 9.9, 10.75, 2, { wide: 0.42 }),
      },
    ],
  })
  wall(k, site, [35.4, -10.7], [29.4, -10.7], 9, {
    windows: [light(2.9, 7, 8.2, 2), light(2.9, 4.2, 5.4, 2)],
    gables: [{ x: 2.8, half: 2.7, shoulder: 9.05, shelf: 0.3, apex: 12.1 }],
  })
  inCollege(k, site, () => pitched(k, 'v', 32.6, [3.2, 4], [8.9, 8.2], 12, -0.3, -10.4))
}

/** Carved stone doorcase: squat columns, broken pediment and stone steps. */
function porch(k: Kit, ground: number) {
  k.at(door, 0, 0, 0, () => {
    for (const s of both) {
      k.box(s * 1.2, 0.72, 0.18, 0.42, 1.1, 0.42, ashlar)
      k.cyl(s * 1.2, 1.95, 0.2, 0.15, 0.19, 1.4, ashlar, 12)
      k.box(s * 1.2, 2.72, 0.2, 0.44, 0.16, 0.44, ashlar)
      // The pediment leaves its middle open for a carved shield.
      k.box(s * 0.94, 3.42, 0.18, 1.08, 0.15, 0.5, ashlar, 0, 0, -s * 0.46)
      k.ball(s * 0.46, 3.6, 0.3, 0.15, 0.15, 0.16, ashlar)
    }
    k.box(0, 2.95, 0.12, 2.9, 0.3, 0.34, ashlar)
    k.box(0, 3.13, 0.17, 3.02, 0.1, 0.5, worn)
    k.ball(0, 3.6, 0.2, 0.3, 0.42, 0.14, ashlar)
    k.ball(0, 3.62, 0.31, 0.17, 0.25, 0.07, worn)
    // Broad steps, down to the path.
    const rise = 0.45 - Math.min(ground, 0.2)
    for (let i = 0; i < 3; i++)
      k.box(
        0,
        0.45 - (rise * i) / 3 - 0.2,
        0.42 + i * 0.17,
        2.1 + i * 0.44,
        0.4,
        0.84 + i * 0.34,
        i ? ashlar : worn
      )
  })
}

/** Bare stems of the creeper between the floors, as in the views of March and April. */
function stems(k: Kit) {
  const twig = '#5d4b3c'
  let seed = 7919
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (const x of [2.95, 6.4, 9.6, 19.7, 23.1, 26.4]) {
    let u = x,
      y = 0
    for (let i = 0; i < 5; i++) {
      const v = u + (next() - 0.5) * 0.4,
        t = y + 0.8
      k.rod(u, y, 0.08, v, t, 0.08, 0.045 - i * 0.004, twig, 5)
      ;[u, y] = [v, t]
    }
    for (let i = 0; i < 9; i++) {
      const s = i % 2 ? 1 : -1
      k.rod(u, y - next() * 0.5, 0.09, u + s * (0.5 + next()), 3.85 + next() * 0.35, 0.1, 0.016, twig, 4)
    }
  }
}

const tower = { l: -5.3, r: 0.1, front: 2.1, back: -4.9, high: 17.8 }
function bellTower(k: Kit, site: Feature) {
  const { l, r, front, back, high } = tower
  const tall = (x: number) => light(x, 3.65, 6.5, 2, { wide: 0.46, bars: [4.6, 5.55] })
  const entry = { x: 1.25, step: 0.12, half: 0.62, spring: 1.62 }
  // Two lights under the parapet on each side, between them a niche on the front.
  const top = (w: number) => [w * 0.3, w * 0.7].map((x) => light(x, 14.85, 16.05, 2, { wide: 0.42, bars: [] }))
  const crown = (w: number, niche: boolean) => {
    k.box(w / 2, 14.4, 0.03, w + 0.1, 0.42, 0.12, ashlar)
    k.box(w / 2, 14.64, 0.06, w + 0.2, 0.1, 0.2, worn)
    // The stone parapet has a shallow blind crenel in the middle.
    sheet(k, [0, 16.2, 0.03], [w, 16.2, 0.03], [w, high, 0.03], [0, high, 0.03], ashlar)
    k.box(w / 2, 16.25, 0.06, w + 0.14, 0.14, 0.2, worn)
    for (const s of both) k.box(w / 2 + s * w * 0.42, 17, 0.07, w * 0.2, 1.36, 0.14, ashlar)
    k.box(w / 2, 17.5, 0.05, w * 0.62, 0.09, 0.14, worn)
    k.box(w / 2, high + 0.06, -0.12, w + 0.18, 0.15, 0.6, ashlar)
    if (!niche) return
    k.box(w / 2, 15.55, 0.08, 0.62, 1.5, 0.12, ashlar)
    k.box(w / 2, 15.45, 0.145, 0.36, 1.05, 0.02, '#7d7462')
    k.cyl(w / 2, 14.6, 0.12, 0.42, 0.14, 0.55, ashlar, 10)
    k.box(w / 2, 16.36, 0.12, 0.94, 0.12, 0.3, ashlar)
    for (const s of both) k.box(w / 2 + s * 0.23, 16.6, 0.12, 0.6, 0.12, 0.26, ashlar, 0, 0, -s * 0.72)
    k.box(w / 2, 15.3, 0.19, 0.2, 0.62, 0.14, worn)
    k.ball(w / 2, 15.7, 0.2, 0.1, 0.13, 0.1, worn)
  }
  wall(k, site, [l, front], [r, front], 16.2, {
    windows: [tall(1.35), tall(3.9), light(3.4, 0.95, 1.55, 3, { wide: 0.42 }), ...top(r - l)],
    holes: [doorHole(entry)],
    finish: 'none',
    strings: [2.05],
    paint: (w) => {
      oakDoor(k, entry)
      // Rusticated hood over the arch.
      for (let i = -3; i <= 3; i++) {
        const a = i * 0.42
        k.box(
          entry.x + 0.92 * Math.sin(a),
          1.76 + 0.92 * Math.cos(a),
          0.06,
          0.3,
          0.3,
          0.2,
          i % 2 ? ashlar : worn,
          0,
          0,
          -a
        )
      }
      crown(w, true)
    },
  })
  wall(k, site, [r, front], [r, back], 16.2, {
    windows: top(front - back),
    finish: 'none',
    paint: (w) => crown(w, false),
  })
  wall(k, site, [r, back], [l, back], 16.2, {
    windows: top(r - l),
    finish: 'none',
    from: 6,
    paint: (w) => crown(w, false),
  })
  wall(k, site, [l, back], [l, front], 16.2, {
    windows: top(front - back),
    finish: 'none',
    from: 5,
    paint: (w) => crown(w, false),
  })
  inCollege(k, site, () => {
    const u = (l + r) / 2,
      v = (front + back) / 2
    sheet(k, [l, 17.6, front], [r, 17.6, front], [r, 17.6, back], [l, 17.6, back], gutterLead)
    // Buttress at the south-east corner, ending in a tall stone set-off.
    k.box(r + 0.36, 4.2, front - 0.62, 0.76, 9.2, 1.16, brick)
    k.box(r + 0.36, 1.98, front - 0.62, 0.84, 0.16, 1.24, worn)
    k.box(r + 0.36, 8.7, front - 0.62, 0.9, 0.24, 1.3, ashlar)
    taper(k, r + 0.3, front - 0.62, 8.8, 11.45, 0.36, 0.13, ashlar)
    k.box(r + 0.2, 11.52, front - 0.62, 0.34, 0.22, 0.42, ashlar)
    lantern(k, u, v)
    // White flagpole at the front, from the stage of the lantern.
    k.cyl(u - 0.1, 22, front - 0.7, 0.045, 0.07, 9.6, '#efeee8', 8)
    k.ball(u - 0.1, 26.86, front - 0.7, 0.09, 0.09, 0.09, '#d9c68a')
  })
}

/** Lead and dark oak: a square stage, an octagon and a ribbed dome. */
function lantern(k: Kit, u: number, v: number) {
  k.at(u, 17.6, v, 0, () => {
    const half = 1.95
    k.box(0, 0.4, 0, 2 * half + 0.24, 0.8, 2 * half + 0.24, leadwork)
    k.box(0, 1.35, 0, 2 * half - 0.3, 1.5, 2 * half - 0.3, '#22282b')
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        k.at(0, 0, half - 0.13, 0, () => leaded(k, 2 * half - 0.4, 0.95, 1.95, 8))
        k.box(0, 0.86, half, 2 * half + 0.1, 0.14, 0.24, leadwork)
        // Shallow eaves on small brackets.
        k.box(0, 2.08, half - 0.02, 2 * half + 0.3, 0.2, 0.42, leadwork)
        k.box(0, 2.22, half + 0.02, 2 * half + 0.5, 0.1, 0.5, black)
        for (let j = -4; j <= 4; j++) k.box(j * 0.43, 1.96, half + 0.08, 0.09, 0.16, 0.24, black)
        const e = half + 0.2,
          f = 1.5
        k.tri([-e, 2.26, e], [e, 2.26, e], [f, 2.46, f], leadwork)
        k.tri([-e, 2.26, e], [f, 2.46, f], [-f, 2.46, f], leadwork)
        // Corner posts with turned urns.
        const c = half + 0.24
        k.cyl(c, 1.3, c, 0.14, 0.2, 2.4, leadwork, 8)
        k.box(c, 2.52, c, 0.44, 0.14, 0.44, leadwork)
        k.cyl(c, 2.76, c, 0.18, 0.09, 0.36, leadwork, 8)
        k.ball(c, 3.04, c, 0.16, 0.18, 0.16, leadwork)
        k.cyl(c, 3.3, c, 0.02, 0.06, 0.28, leadwork, 6)
      })
    // Low octagonal stage with a band of lights.
    const r = 1.86
    k.cyl(0, 2.72, 0, r, r, 0.7, '#22282b', 8, 0, Math.PI / 8)
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, (i * Math.PI) / 4, () => {
        const face = r * Math.cos(Math.PI / 8)
        k.at(0, 0, face + 0.01, 0, () => leaded(k, 1.36, 2.46, 2.94, 4))
        k.box(0, 3.04, face + 0.03, 1.5, 0.14, 0.2, leadwork)
        k.ball(0.75, 3.2, face - 0.02, 0.07, 0.12, 0.07, leadwork)
      })
    // In the Queen’s Road view the weathered lead reads dark against
    // the sky, with narrow lighter ribs (Geograph 7513258, April 2023).
    const n = 16,
      rings = 5,
      wide = 1.8,
      high = 1.3,
      foot = 3.08
    const at = (i: number, j: number): Point => {
      const a = (i / n) * 2 * Math.PI,
        t = (j / rings) * (Math.PI / 2)
      return [wide * Math.cos(t) * Math.sin(a), foot + high * Math.sin(t), wide * Math.cos(t) * Math.cos(a)]
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < rings; j++) {
        const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]
        if (j < rings - 1) sheet(k, a, b, c, d, i % 2 ? '#42484b' : '#4a5155')
        else k.tri(a, b, d, '#4a5155')
        if (i % 2 === 0 && j < rings - 1) k.rod(...a, ...d, 0.035, '#83888b', 5)
      }
    }
    k.cyl(0, foot + high + 0.12, 0, 0.12, 0.28, 0.34, leadwork, 8)
    k.ball(0, foot + high + 0.4, 0, 0.13, 0.16, 0.13, leadwork)
    k.cyl(0, foot + high + 0.86, 0, 0.012, 0.06, 0.9, leadwork, 6)
  })
}

function westWing(k: Kit, site: Feature) {
  const eave = 5.8,
    ridge = 9.9,
    mid = 8.3
  const two = (x: number) => [light(x, 1.1, 2.8), light(x, 3.95, 5.3, 2, { bars: [] })]
  const three = (x: number) => [light(x, 1.1, 2.8, 3), light(x, 3.95, 5.3, 3, { bars: [] })]
  // The twin gables stand near the west end. A low end closes the range.
  wall(k, site, [-34.3, 13], [-6.2, 12.7], eave, {
    finish: 'eaves',
    windows: [...three(3), ...three(8), ...two(12.2), ...three(15.6), ...three(21.6), ...two(25.6)],
    holes: [doorHole({ x: 18.6, step: 0.1 })],
    gables: [3, 8].map((x) => ({
      x,
      half: 2.3,
      shoulder: 5.9,
      shelf: 0.3,
      apex: 9,
      attic: light(x, 6.75, 7.75, 2, { wide: 0.36, cusped: true, bars: [] }),
    })),
    paint: (_, base, step) => {
      oakDoor(k, { x: 18.6, step: 0.1 })
      // The gravel lies lower here, so a broad stone halves the rise to the door.
      const ground = Math.min(step(18.6), 0)
      k.box(18.6, (ground + 0.1) / 2 - 0.25, 0.41, 2, 0.5, 0.86, worn)
      pipe(k, 5.5, base, 5.3)
      pipe(k, 23.7, base, 5.2)
    },
  })
  wall(k, site, [-40.8, 13.1], [-34.3, 13], 3.2, { windows: [light(2, 1.1, 2.4), light(4.7, 1.1, 2.4)] })
  wall(k, site, [-40.7, 4.9], [-40.8, 13.1], 3.2, { windows: [light(2.4, 1.1, 2.4), light(5.8, 1.1, 2.4)] })
  wall(k, site, [-34.3, 4.9], [-40.7, 4.9], 3.2, { windows: [light(3.2, 1.1, 2.4, 3)] })
  wall(k, site, [-34.3, 4.9], [-34.3, 13], eave, {
    from: 3,
    windows: [light(4.6, 4.5, 5.5, 2, { bars: [] })],
    paint: () => {
      gableFace(
        k,
        [
          [0, eave],
          [8.1, eave],
          [3.4, ridge],
          [0, 6.9],
        ],
        0,
        brick
      )
      for (const [x, y] of [
        [-0.05, 6.9],
        [8.2, eave],
      ])
        k.rod(x, y + 0.1, -0.12, 3.4, ridge + 0.14, -0.12, 0.15, ashlar, 6)
    },
  })
  // North side, seen only from the garden. Its windows are an estimate.
  wall(k, site, [-23.4, 4.8], [-34.3, 4.9], 6.7, {
    finish: 'eaves',
    windows: [...two(2), ...two(5.4), ...two(8.8)],
  })
  wall(k, site, [-23.4, -0.2], [-23.4, 4.8], 4.8, {
    windows: [light(2.5, 1.1, 2.6)],
    finish: 'none',
    paint: () =>
      gableFace(
        k,
        [
          [0, 4.8],
          [5, 4.8],
          [5, 8.3],
          [4.6, 8.7],
        ],
        0,
        brick
      ),
  })
  wall(k, site, [-15.2, -0.2], [-23.4, -0.2], 4.8, {
    finish: 'eaves',
    windows: [...two(2), ...two(5.8)].filter((w) => w.sill < 3),
  })
  // The end towards the forecourt: a gable with a tall stack, then a smaller one beside the tower.
  wall(k, site, [-6.2, 12.7], [-6.2, 7.2], eave, {
    finish: 'none',
    windows: [light(1.5, 3.9, 5.2, 2, { bars: [] }), light(1.5, 1.1, 2.8)],
    paint: () => {
      gableFace(
        k,
        [
          [0, eave],
          [5.5, eave],
          [5.5, 8.9],
          [4.4, ridge],
        ],
        0,
        brick
      )
      k.rod(-0.1, eave + 0.1, -0.1, 4.4, ridge + 0.14, -0.1, 0.15, ashlar, 6)
      // The far slope runs on behind the smaller gable.
      const behind: Vec2[] = [
        [5.4, 5.4],
        [8.05, 5.4],
        [8.05, 6.75],
        [5.4, 9],
      ]
      gableFace(k, behind, -0.02, brick)
      k.rod(8.05, 6.85, -0.1, 4.4, ridge + 0.14, -0.1, 0.15, ashlar, 6)
      k.box(0.1, eave + 0.05, 0.02, 0.4, 0.26, 0.4, ashlar)
      // Stepped breast of the outside stack with a carved cartouche.
      k.box(4.1, 1.7, 0.3, 1.9, 4, 0.7, brick)
      k.box(4.1, 3.75, 0.28, 2, 0.16, 0.76, ashlar)
      k.box(4.1, 6.4, 0.2, 1.35, 5.4, 0.5, brick)
      k.box(4.1, 5.35, 0.47, 1.05, 1.1, 0.08, ashlar)
      k.ball(4.1, 5.4, 0.52, 0.36, 0.44, 0.1, worn)
      k.box(4.1, 5.98, 0.49, 1.24, 0.13, 0.16, worn)
    },
  })
  wall(k, site, [-6.2, 7.15], [-5.2, 7.15], eave, { finish: 'none' })
  wall(k, site, [-5.2, 7.1], [-5.2, 2.1], eave, {
    finish: 'none',
    windows: [light(2.6, 3.9, 5.2, 4, { bars: [] }), light(3.6, 1.1, 2.7, 3)],
    gables: [{ x: 2.5, half: 2.5, shoulder: 5.9, shelf: 0.25, apex: 8.6 }],
    paint: () => {
      // Round light with a stone rim.
      k.cyl(2.5, 7.25, 0.02, 0.44, 0.44, 0.14, ashlar, 16, Math.PI / 2)
      k.cyl(2.5, 7.25, 0.05, 0.31, 0.31, 0.12, 'glass:#39434c', 16, Math.PI / 2)
      // Low brick bay with small lights.
      k.cyl(1.15, 1.6, 0, 1.05, 1.05, 3.5, brick, 14)
      k.cyl(1.15, 3.4, 0, 1.12, 1.12, 0.16, ashlar, 14)
      for (const a of [-0.75, 0, 0.75])
        k.at(1.15, 0, 0, a, () =>
          k.at(0, 0, 1.2, 0, () =>
            mullioned(k, { x: 0, sill: 1.35, head: 2.45, lights: 1, wide: 0.44, tooth: false }, ashlar)
          )
        )
    },
  })
  inCollege(k, site, () => {
    // Main ridge, the range behind it and the roofs of the twin gables.
    pitched(k, 'u', mid, [3.6, 4.95], [6.7, 5.62], ridge, -34.2, -6.35)
    pitched(k, 'u', 4.6, [5.05, 2.65], [4.6, 5.9], 8.7, -23.4, -5.4)
    for (const u of [-31.3, -26.3]) pitched(k, 'v', u, 2.1, 6.1, 8.85, 12.7, 9.55, 12.7)
    // Lean-to over the low end.
    tiles(k, [-41, 3.15, 13.3], [-41, 3.15, 4.7], [-34.3, 4.9, 4.7], [-34.3, 4.9, 13.3])
    for (const [v, flip] of [
      [13.05, false],
      [4.9, true],
    ] as const) {
      const p: Point[] = [
        [-40.8, 3.2, v],
        [-34.3, 3.2, v],
        [-34.3, 4.85, v],
      ]
      if (flip) k.tri(p[1], p[0], p[2], brick)
      else k.tri(p[0], p[1], p[2], brick)
    }
    chimney(k, -6.35, 8.6, 1.05, 1.25, 9, 13.6, 'one')
    chimney(k, -26.3, 8.9, 1.5, 0.9, 8.6, 12.6)
    chimney(k, -33.6, 8.3, 0.9, 1.3, 9, 12.4)
  })
}

const model: BuildingDetail = {
  id: 'w147987669',
  name: 'Westminster College',
  aliases: ['Westminster and Cheshunt College'],
  view: [-385, -684.5, -377.6, -727.1, 6],
  wall: brick,
  mass(k, site) {
    hall(k, site)
    bellTower(k, site)
    westWing(k, site)
    westminsterEast(k, site)
    westminsterRear(k, site)
    if (k.scope === 'district') terrain(k, () => westminsterSetting(k))
    return true
  },
}
export default model
