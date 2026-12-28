import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cheek, pane as brickFace, sash as glazedSash, shelf } from '../regional/groveParts'
import { level, meetingForecourt, meetingFurniture } from '../regional/parkStreetGround'
import {
  between,
  casements,
  cut,
  downpipe,
  onWall,
  plane,
  rake,
  reveal,
  ring,
  smallSash,
  type Hole,
} from '../regional/tenisonMasonry'
import { laneApron } from '../regional/wesleyCourt'
import { yawOf } from '../streetPlan'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// Jesus Lane Friends Meeting House, 11 and 12 Jesus Lane. Three buildings share
// this outline: the pink No. 11 of the early nineteenth century, raised about
// 1888; the painted brick corner of 1969 by William E. Barnes, with its stair
// tower; and the meeting room of 1777 along Park Street.
// https://heritage.quaker.org.uk/files/Cambridge%20Jesus%20Lane%20LM.pdf (visit 10 July 2014)
// https://www.geograph.org.uk/photo/8357149 (7 July 2026, the whole Park Street side)
// https://www.geograph.org.uk/photo/6706925 (17 December 2020)
// https://www.geograph.org.uk/photo/1811166 (12 April 2010, frontal)
// https://www.geograph.org.uk/photo/5903018 (22 April 2018, the Jesus Lane side)
// https://www.geograph.org.uk/photo/4237477 (5 October 2014, both sides of the corner)
// Heights follow the 2019 surface survey. Yard walls and their windows are
// estimates. The shop in No. 11 is left unnamed and the notices are blank.
const both = [-1, 1]
const white = 'paintedStock:#efece2',
  joinery = '#eeebe2',
  foot = 'matte:#4b4e52',
  edge = 'enamel:#26282a',
  felt = 'matte:#74726d',
  pink = 'matte:#dfa6a2',
  trim = '#eee9df',
  shop = 'enamel:#5d666f',
  tile = 'slate:#a08a76',
  brick = 'stock:#a5957b',
  blue = '#2a62a8',
  pipe = 'enamel:#e9e6dc'

// Eaves, ridge and the parapets, above the ground floor.
const eaves = 9.3,
  ridge = { q: 3.6, y: 12.8 },
  flat = 8.95,
  tower = 9.25,
  room = 7.4
const fall = (ridge.y - eaves) / ridge.q
const roofAt = (q: number) => ridge.y - Math.abs(q - ridge.q) * fall

/** Where the stair tower ends and the meeting room begins on the Park Street side. */
const seam: Vec2 = [182.78, -488.39]
/** The room runs on to the blue wall of the theatre, past the mapped corner. */
const far: Vec2 = [178.467, -498.48]
const back: Vec2 = [165.79, -490.65]

function sash(k: Kit, hole: Hole, tint: string, cols = 1, rows = 1, z = -0.11, paint = joinery) {
  reveal(k, ring(hole), 0, z, tint)
  smallSash(k, hole, z, cols, rows, paint)
}
function ledge(k: Kit, { x, w, sill }: Hole, over = 0.1, tint = '#e4e0d4') {
  k.box(x, sill - 0.035, 0.045, w + 2 * over, 0.07, 0.13, tint)
}

// Planted boxes on the first-floor sills, red in 2014 and white in 2026.
function flowers(k: Kit, { x, w, sill }: Hole, seed: number) {
  k.box(x, sill + 0.09, 0.13, w - 0.04, 0.18, 0.2, '#57534c')
  const n = 9
  for (let i = 0; i < n; i++) {
    const u = x + ((i + 0.5) / n - 0.5) * (w - 0.1),
      a = Math.sin(31.7 * (i + seed * 7)),
      b = Math.sin(17.3 * (i + seed * 5))
    k.ball(
      u,
      sill + 0.23 + 0.03 * a,
      0.14 + 0.04 * b,
      0.085,
      0.075,
      0.085,
      ['#5c7a3c', '#6c8a46', '#4e6b36'][i % 3]
    )
    k.ball(
      u + 0.03 * b,
      sill + 0.29 + 0.05 * a,
      0.17 + 0.04 * a,
      0.032,
      0.032,
      0.032,
      i % 3 ? '#cf3d38' : '#f0ece4'
    )
    if (i % 2)
      k.ball(u - 0.04, sill + 0.16 + 0.03 * b, 0.23, 0.036, 0.04, 0.036, i % 4 === 1 ? '#c23a3c' : '#6c8a46')
  }
}

// Plain painted wall with square openings, a dark foot and a thin roof edge.
function wall(k: Kit, l: number, r: number, base: number, top: number, holes: Hole[], tint = white) {
  cut(
    k,
    [
      [l, base],
      [r, base],
      [r, top],
      [l, top],
    ],
    holes.map((h) => ring(h)),
    tint
  )
}
const cap = (k: Kit, l: number, r: number, y: number) =>
  k.box((l + r) / 2, y + 0.03, 0.02, r - l + 0.06, 0.1, 0.16, edge)

/** Jesus Lane side of the corner block, in two bays. */
function lane(k: Kit, site: Feature) {
  const bay = (w: number, base: number, ground: number, at: number, wide: number, upper: number) => {
    const o = -w / 2
    const low: Hole = { x: o + at, w: wide, sill: 0.95, head: 2.35 }
    const high = [
      { x: o + upper, w: 1.15, sill: 4.1, head: 5.75 },
      { x: o + upper, w: 1.15, sill: 7.05, head: 8.3 },
    ]
    wall(k, o, -o, base, flat, [low, ...high])
    reveal(k, ring(low), 0, -0.1, white)
    // Three sashes side by side between flat mullions.
    const third = wide / 3
    for (const i of [-1, 0, 1]) smallSash(k, { ...low, x: low.x + i * third, w: third }, -0.1, 1, 1, joinery)
    for (const s of both) k.box(low.x + (s * third) / 2, 1.65, -0.02, 0.1, 1.4, 0.09, joinery)
    ledge(k, low)
    k.box(low.x, low.head + 0.05, 0.03, wide + 0.2, 0.09, 0.08, '#b9b4a6')
    for (const h of high) {
      sash(k, h, white)
      ledge(k, h)
    }
    flowers(k, high[0], upper)
    k.box(0, (ground + 0.24) / 2, 0.012, w, 0.24 - ground + 0.12, 0.03, foot)
    cap(k, o, -o, flat)
  }
  onWall(k, site, 10, (w, base, ground) => {
    bay(w, base, ground(0), 1.4, 2.5, 1.5)
    k.box(-w / 2 + 0.5, 7.9, 0.03, 0.12, 0.12, 0.06, '#8d8b84')
  })
  onWall(k, site, 11, (w, base, ground) => {
    wall(k, -w / 2, w / 2, base, flat, [])
    k.box(0, (ground(0) + 0.24) / 2, 0.012, w, 0.24 - ground(0) + 0.12, 0.03, foot)
    cap(k, -w / 2, w / 2, flat)
    downpipe(k, 0.02, flat - 0.15, ground(0) + 0.05, pipe, 0.08)
  })
  onWall(k, site, 12, (w, base, ground) => {
    bay(w, base, ground(0), 1.65, 2.75, 1.75)
    k.box(-w / 2 + 1.68, 2.98, 0.04, 2.86, 0.46, 0.06, '#e9e6dd')
    k.box(-w / 2 + 1.68, 3.23, 0.06, 2.92, 0.05, 0.11, '#d8d4c8')
    const name = { font: 'Georgia,"Times New Roman",serif', weight: 700, border: false, pixelsPerMetre: 420 }
    k.sign(-w / 2 + 1.68, 2.98, 0.073, 2.2, 0.36, 'FRIENDS MEETING HOUSE', '#e9e6dd', '#141516', 0, {
      ...name,
      height: 0.62,
      tracking: 0.03,
    })
    for (const s of both)
      k.sign(-w / 2 + 1.68 + s * 1.27, 2.98, 0.073, 0.22, 0.2, '12', '#e9e6dd', '#141516', 0, {
        ...name,
        height: 0.62,
      })
    // Cameras on a bracket near the corner.
    k.rod(w / 2 - 0.42, 7.2, 0, w / 2 - 0.42, 7.25, 0.42, 0.02, '#a9a9a4', 6)
    k.cyl(w / 2 - 0.42, 7.05, 0.42, 0.055, 0.055, 0.4, '#b5b5b0', 8)
    k.box(w / 2 - 0.56, 7.22, 0.5, 0.13, 0.12, 0.3, '#c5c5c0', 0.15, 0.5)
  })
}

/** Park Street side: lettering, notice board and the entrance beneath its canopy. */
function entrance(k: Kit, site: Feature) {
  onWall(k, site, 13, (w, base, ground) => {
    const o = -w / 2,
      [l, r, head] = [o + 4.2, o + 6.4, 2.55]
    const low: Hole = { x: o + 3.24, w: 1.05, sill: 0.95, head: 2.4 }
    const high = [3.24, 5.43].flatMap((x) => [
      { x: o + x, w: 1.05, sill: 4.1, head: 5.75 },
      { x: o + x, w: 1.05, sill: 7.05, head: 8.3 },
    ])
    cut(
      k,
      [
        [o, base],
        [l, base],
        [l, head],
        [r, head],
        [r, base],
        [-o, base],
        [-o, flat],
        [o, flat],
      ],
      [low, ...high].map((h) => ring(h)),
      white
    )
    for (const h of [low, ...high]) {
      sash(k, h, white)
      ledge(k, h)
    }
    flowers(k, high[0], 1)
    flowers(k, high[2], 2)
    k.box((o + l) / 2, ground(-1.2) + 0.06, 0.008, l - o, 0.16, 0.02, foot)
    cap(k, o, -o, flat)

    // Lobby: a side light, then two part-glazed leaves in dark timber.
    const z = -0.5,
      g = ground(o + 5.3, 0.1),
      wood = '#4c352a'
    reveal(k, ring({ x: (l + r) / 2, w: r - l, sill: g - 0.02, head }), 0, z, '#5a4335', 'pavement:#b8b1a5')
    k.box((l + r) / 2, (g + head) / 2, z - 0.55, r - l, head - g, 0.03, '#3b332d')
    k.box((l + r) / 2, head - 0.2, z - 0.4, 0.7, 0.05, 0.2, '#ffe9bd')
    k.box(l + 0.55, g + 1.2, z - 0.5, 0.5, 0.75, 0.02, '#b7ab95')
    const pane = 'plateGlass:#8b989c'
    k.box(l + 0.29, (g + head) / 2, z, 0.5, head - g, 0.012, pane)
    k.box((l + r) / 2, head - 0.06, z + 0.01, r - l, 0.12, 0.09, wood)
    for (const x of [l + 0.03, l + 0.58, r - 0.03])
      k.box(x, (g + head) / 2, z + 0.01, 0.07, head - g, 0.09, wood)
    const leaf = (r - l - 0.66) / 2
    for (const i of [0, 1]) {
      const x = l + 0.62 + leaf * (i + 0.5),
        h = head - 0.14 - g
      k.box(x, g + h / 2, z, leaf - 0.16, h - 0.1, 0.012, pane)
      for (const s of both) k.box(x + s * (leaf / 2 - 0.055), g + h / 2, z + 0.01, 0.1, h, 0.05, wood)
      for (const [y, t] of [
        [0.12, 0.22],
        [0.98, 0.14],
        [h - 0.06, 0.12],
      ])
        k.box(x, g + y, z + 0.01, leaf, t, 0.05, wood)
      const u = x + (i ? -1 : 1) * (leaf / 2 - 0.06)
      k.rod(u, g + 0.92, z + 0.08, u, g + 1.32, z + 0.08, 0.013, 'metal:#c0a865', 6)
    }
    k.box(l + 0.29, g + 1.35, z + 0.014, 0.2, 0.28, 0.006, '#e8e9e6')
    k.box((l + r) / 2, g + 0.012, 0.05, r - l - 0.1, 0.02, 0.9, 'matte:#3c3b39')

    // Flat canopy, blue in 2026, lettered on the edge.
    k.box((l + r) / 2 - 0.08, head + 0.16, 0.36, r - l + 0.5, 0.26, 0.76, '#e8e4da')
    k.box((l + r) / 2 - 0.08, head + 0.31, 0.38, r - l + 0.58, 0.05, 0.86, edge)
    k.box((l + r) / 2 - 0.08, head + 0.16, 0.75, r - l + 0.5, 0.26, 0.02, 'enamel:#2f7fb4')
    k.sign(
      (l + r) / 2 - 0.08,
      head + 0.16,
      0.765,
      r - l + 0.4,
      0.22,
      'Jesus Lane Friends Meeting House',
      '#2c79ab',
      '#f2f1ec',
      0,
      {
        pixelsPerMetre: 420,
        font: 'Georgia,"Times New Roman",serif',
        weight: 600,
        height: 0.66,
        border: false,
      }
    )

    // Raised letters on the brick.
    const letters = {
      font: 'Rockwell,Georgia,serif',
      weight: 700,
      border: false,
      raised: true,
      pixelsPerMetre: 520,
    }
    k.sign(o + 1.13, 3.62, 0.02, 1.5, 0.24, 'QUAKERS', 'transparent', blue, 0, { ...letters, height: 0.92 })
    for (const [i, t] of ['FRIENDS', 'MEETING', 'HOUSE'].entries())
      k.sign(o + 1.17, 3.37 - i * 0.2, 0.02, 1.12, 0.185, t, 'transparent', '#1f2123', 0, {
        ...letters,
        height: 0.88,
      })
    k.box(o + 0.72, 2.34, 0.012, 0.86, 0.15, 0.018, '#f0efe9')
    k.sign(o + 0.72, 2.34, 0.024, 0.82, 0.13, 'PARK STREET', '#f0efe9', '#25282b', 0, {
      pixelsPerMetre: 520,
      font: 'Arial,sans-serif',
      weight: 700,
      height: 0.62,
      border: false,
    })
    // Notice board in three parts. Its papers change, so they are blank.
    const x = o + 1.24,
      y = 1.57
    k.box(x, y, 0.045, 1.78, 0.98, 0.09, 'enamel:#3a72b4')
    k.box(x, y, 0.093, 1.64, 0.84, 0.008, '#cfd3cf')
    for (const [i, tint] of ['#e8e6de', '#dfe6ea', '#e6e1d2'].entries()) {
      const u = x + (i - 1) * 0.54
      k.box(u, y + 0.04, 0.1, 0.42, 0.6, 0.006, tint)
      k.box(u, y + 0.2, 0.104, 0.32, 0.14, 0.004, ['#4c78b0', '#5f9a72', '#b58a4b'][i])
      for (const v of [0.02, -0.05, -0.12]) k.box(u - 0.03, y + v, 0.104, 0.26, 0.018, 0.004, '#8a8d8c')
      if (i) k.box(u - 0.27, y, 0.1, 0.04, 0.86, 0.03, 'enamel:#3a72b4')
    }
    k.box(x, y + 0.53, 0.08, 1.88, 0.06, 0.2, 'enamel:#31619a')
    for (const u of [0.24, 3.95]) {
      const g = ground(o + u)
      downpipe(k, o + u, flat - 0.1, 3, pipe)
      downpipe(k, o + u, 3, g + 0.06, 'enamel:#2a2c2e')
      k.box(o + u, flat - 0.18, 0.1, 0.2, 0.2, 0.17, pipe)
    }
  })
  // Splayed side of the stair tower, with the city's blue plaque.
  onWall(k, site, 14, (w, base, ground) => {
    wall(k, -w / 2, w / 2, base, tower, [])
    cap(k, -w / 2, w / 2, tower)
    k.box(0, ground(0) + 0.06, 0.008, w, 0.16, 0.02, foot)
    k.cyl(-0.12, 1.92, 0.02, 0.24, 0.24, 0.03, 'enamel:#2560a6', 28, Math.PI / 2)
    k.cyl(-0.12, 1.92, 0.024, 0.215, 0.215, 0.028, '#e7ebee', 28, Math.PI / 2)
    k.cyl(-0.12, 1.92, 0.027, 0.205, 0.205, 0.028, 'enamel:#2560a6', 28, Math.PI / 2)
    for (const [y, l] of [
      [2.02, 0.16],
      [1.96, 0.28],
      [1.9, 0.3],
      [1.84, 0.24],
    ])
      k.box(-0.12, y, 0.043, l, 0.022, 0.003, '#e7ebee')
  })
  between(k, site, site.points[15], seam, (w, base, ground) => {
    const stairs = [
      { x: -w / 2 + 1.2, w: 1.1, sill: 1.5, head: 3.3 },
      { x: -w / 2 + 1.2, w: 1.1, sill: 4.2, head: 5.9 },
      { x: -w / 2 + 1.2, w: 1.1, sill: 7.4, head: 8.6 },
    ]
    wall(k, -w / 2, w / 2, base, tower, stairs)
    for (const h of stairs) {
      sash(k, h, white)
      ledge(k, h)
    }
    flowers(k, stairs[1], 3)
    cap(k, -w / 2, w / 2, tower)
    k.box(0, ground(0) + 0.06, 0.008, w, 0.16, 0.02, foot)
    downpipe(k, w / 2 - 0.22, tower - 0.5, 3.05, pipe)
    downpipe(k, w / 2 - 0.22, 3.05, ground(w / 2 - 0.2) + 0.06, 'enamel:#2a2c2e')
    k.box(w / 2 - 0.22, tower - 0.6, 0.1, 0.2, 0.2, 0.17, pipe)
  })
}

// Paint bridges the joints of the shallow flat arches on Park Street.
// Share the splayed edges so the heads stay closed from an oblique view.
function paintedArch(k: Kit, { x, w, head }: Hole) {
  const top = head + 0.253,
    out = 0.011,
    n = 13
  const edge = (i: number, extra = 0) => x + (i / n - 0.5) * (w + extra)
  for (let i = 0; i < n; i++) {
    plane(
      k,
      [
        [edge(i), head, out],
        [edge(i + 1), head, out],
        [edge(i + 1, 0.104), top, out],
        [edge(i, 0.104), top, out],
      ],
      i % 2 ? 'matte:#f1dfbf' : 'matte:#eddcba'
    )
  }
  const trim = 'matte:#e5d4b2'
  shelf(k, edge(0), edge(n), head, 0, out, trim, -1)
  shelf(k, edge(0, 0.104), edge(n, 0.104), top, 0, out, trim)
  for (const i of [0, n]) {
    const l = edge(i),
      r = edge(i, 0.104),
      a = i ? out : 0,
      b = out - a
    plane(
      k,
      [
        [l, head, a],
        [l, head, b],
        [r, top, b],
        [r, top, a],
      ],
      trim
    )
  }
}

/** Meeting room of 1777: rough painted brick, thick bars and flat arches. */
function meetingRoom(k: Kit, site: Feature) {
  between(k, site, seam, far, (w, base, ground) => {
    // The Park Street room reads cream against the ADC's white render.
    // https://www.geograph.org.uk/photo/4904461 (N Chadwick, 18 October 2015)
    const cream = 'paintedStock:#f5e2bd'
    const o = -w / 2 - 2.6
    const upper = [4.55, 6.75, 8.95, 11.1].map((x): Hole => ({ x: o + x, w: 1.05, sill: 4.7, head: 6.2 }))
    const lower = [
      [4.55, 1.12],
      [6.8, 1.12],
      [9.3, 1.2],
      [11.45, 1.2],
    ].map(([x, wide]): Hole => ({ x: o + x, w: wide, sill: 1.12, head: 2.6 }))
    const slot: Hole = { x: o + 8.02, w: 0.3, sill: 1.45, head: 2.55 }
    wall(k, -w / 2, w / 2, base, room, [...upper, ...lower, slot], cream)
    for (const [i, h] of [...upper, ...lower].entries()) {
      reveal(k, ring(h), 0, -0.125, cream, cream, 0.88)
      const glass = h.sill > 4 ? 'glass:#79858c' : i % 2 ? 'glass:#697178' : 'glass:#565a60'
      glazedSash(k, h.x, h.sill, h.w, h.head - h.sill, -0.125, {
        cols: 4,
        fine: true,
        paint: joinery,
        frame: 0.051,
        glass,
      })
      ledge(k, h, 0.07, '#eee1c4')
      paintedArch(k, h)
    }
    reveal(k, ring(slot), 0, -0.1, cream)
    k.box(slot.x, 2, -0.1, 0.3, 1.1, 0.03, 'glass:#354153')
    k.box(slot.x, 2, -0.06, 0.03, 1.1, 0.03, joinery)
    ledge(k, slot, 0.05)
    // Keep brick courses aligned through the shallow steps between the
    // windows. The last pier has a narrower projecting rib beside the ADC.
    const stops = [
      -w / 2,
      ...[...lower, slot].flatMap((h) => [h.x - h.w / 2 - 0.12, h.x + h.w / 2 + 0.12]),
      w / 2,
    ].sort((a, b) => a - b)
    for (let i = 0; i < stops.length; i += 2) {
      const [a, b] = [stops[i], stops[i + 1]],
        top = 2.98 - 0.09 * (i % 3)
      if (b - a <= 0.12) continue
      brickFace(k, a, b, base, top, 0.035, cream)
      cheek(k, a, base, top, 0.035, 0, cream, -1)
      cheek(k, b, base, top, 0.035, 0, cream)
      shelf(k, a, b, top, 0, 0.035, cream)
    }
    const rib = w / 2 - 0.64
    brickFace(k, rib, rib + 0.218, base, 2.73, 0.109, cream)
    cheek(k, rib, base, 2.73, 0.109, 0.035, cream, -1)
    cheek(k, rib + 0.218, base, 2.73, 0.109, 0.035, cream)
    shelf(k, rib, rib + 0.218, 2.73, 0.035, 0.109, cream)
    // The small rectangular fitting projects on a dark mounting plate.
    k.box(o + 10.42, 2.32, 0.048, 0.306, 0.323, 0.036, 'enamel:#464548')
    k.box(o + 10.42, 2.32, 0.114, 0.267, 0.291, 0.112, 'enamel:#99999d')
    downpipe(k, o + 7.78, room - 0.1, 2.95, pipe)
    downpipe(k, o + 7.62, 2.95, ground(o + 7.7) + 0.05, pipe, 0.1)
    k.rod(o + 7.78, 3, 0.085, o + 7.62, 2.9, 0.1, 0.038, pipe, 8)
    k.box(o + 7.78, room + 0.05, 0.1, 0.24, 0.24, 0.2, '#4b4d4e')
    k.box(o + 3.35, 3.05, 0.05, 0.34, 0.05, 0.06, '#c5c1b5')
    // Lamp over the room windows and a black sensor by the tower.
    k.box(o + 3.2, 3.28, 0.08, 0.17, 0.1, 0.13, '#34373a')
    cap(k, -w / 2, w / 2, room)
  })
  // The side above the lean-to of the theatre, then the walls towards the yard.
  const plain = (a: Vec2, b: Vec2, top: number, paint = white) =>
    between(k, site, a, b, (w, base) => {
      wall(k, -w / 2, w / 2, base, top, [], paint)
      cap(k, -w / 2, w / 2, top)
    })
  const p = site.points
  plain(far, back, room)
  plain(back, p[19], room)
  plain(p[0], p[1], room)
  between(k, site, p[19], p[0], (w, base) => {
    const lights = [-2.9, 0, 2.9].map((x): Hole => ({ x, w: 1.1, sill: 4.4, head: 6.6, rise: 0.55 }))
    wall(k, -w / 2, w / 2, base, room, lights)
    for (const h of lights) {
      reveal(k, ring(h), 0, -0.12, white)
      casements(k, h, -0.12, 1, 3, 4, joinery)
      ledge(k, h)
    }
    for (const x of [-2.9, 2.9]) plainSash(k, x, 1.9, 0, 1, 1.5)
    k.box(0.1, base + 1.55, 0.01, 1, 2.15, 0.06, 'matte:#3a4a58')
    downpipe(k, 1.5, room - 0.1, base + 0.2, pipe)
    cap(k, -w / 2, w / 2, room)
  })
}

// Ground floor of No. 11, set back below the upper floors. From the west: a
// pink pier and the black house door, the barber's pole, then the shop door
// and one wide window. The board over the shop is left blank.
// https://capturingcambridge.org/centre/jesus-lane/10-jesus-lane/ (2026, the west end)
// https://www.geograph.org.uk/photo/5226678 (18 June 2016, from the west)
function shopfront(k: Kit, w: number, base: number, g: number) {
  const door: Hole = { x: 0.82, w: 0.78, sill: g, head: 2.78 },
    entry: Hole = { x: 3.02, w: 0.92, sill: g, head: 2.72 },
    light: Hole = { x: 2.24, w: 0.46, sill: 0.78, head: 2.72 },
    window: Hole = { x: 5.02, w: 2.6, sill: 0.78, head: 2.72 }
  wall(k, 0, 1.28, base, 3.5, [door], pink)
  wall(k, 1.28, w, base, 3.5, [light, entry, window], shop)
  // Pink pier with a moulded head, and a plain fascia over the house door.
  k.box(0.3, 1.5, 0.05, 0.2, 3, 0.1, pink)
  for (const [y, t, d] of [
    [3.02, 0.26, 0.13],
    [3.18, 0.32, 0.17],
    [3.3, 0.4, 0.22],
  ])
    k.box(0.31, y, d / 2, t, 0.13, d, pink)
  k.box(0.9, 3.15, 0.05, 0.82, 0.34, 0.1, 'enamel:#8b9391')
  k.box(w / 2 + 0.1, 3.42, 0.12, w - 0.2, 0.11, 0.24, 'enamel:#33383d')
  downpipe(k, 0.12, 3.5, g + 0.05, 'enamel:#22252a')
  reveal(k, ring(door), 0, -0.13, pink, 'stone:#aaa294')
  const [c, d] = [door.x, -0.13]
  k.box(c, g + 1.02, d - 0.02, 0.7, 2.04, 0.05, 'enamel:#1a1c1e')
  for (let i = 1; i < 6; i++) k.box(c, g + i * 0.34, d + 0.007, 0.68, 0.012, 0.004, '#0e0f10')
  k.box(c, 2.42, d - 0.02, 0.7, 0.56, 0.02, 'glass:#354153')
  for (const s of both) k.box(c + s * 0.365, (g + 2.76) / 2, d + 0.02, 0.05, 2.76 - g, 0.07, '#dcdcd6')
  for (const y of [g + 2.07, 2.75]) k.box(c, y, d + 0.02, 0.78, 0.05, 0.07, '#dcdcd6')
  k.box(c, g + 1.34, d + 0.012, 0.26, 0.06, 0.012, 'metal:#a37a48')
  k.box(c, g + 1.02, d + 0.012, 0.25, 0.08, 0.012, 'metal:#b9bcbc')
  k.box(c + 0.28, g + 1.02, d + 0.03, 0.04, 0.13, 0.05, 'metal:#b9bcbc')

  // Pilasters, a blank board and the thin cornice of the shop.
  for (const [x, t] of [
    [1.6, 0.6],
    [3.6, 0.14],
    [w - 0.24, 0.42],
  ]) {
    k.box(x, (g + 2.9) / 2, 0.03, t, 2.9 - g, 0.06, shop)
    k.box(x, g + 0.14, 0.045, t + 0.03, 0.28, 0.09, shop)
    k.box(x, 2.92, 0.05, t + 0.05, 0.09, 0.1, shop)
  }
  k.box(w / 2 + 0.66, 3.13, 0.09, w - 1.42, 0.44, 0.06, shop, 0.16)
  k.box(w / 2 + 0.66, 3.13, 0.124, w - 1.6, 0.31, 0.014, '#c4c7c4', 0.16)
  k.box(w / 2 + 0.62, 2.86, 0.06, w - 1.3, 0.06, 0.12, shop)

  // A plain room behind the glass.
  const [near, deep, top] = [-0.2, -2.5, 2.86],
    left = 1.86,
    mid = (left + w - 0.2) / 2,
    wide = w - 0.2 - left
  k.box(mid, (g + top) / 2, deep, wide, top - g, 0.05, '#bdb4a5')
  for (const x of [left, w - 0.2])
    k.box(x, (g + top) / 2, (near + deep) / 2, 0.05, top - g, near - deep, '#a79e90')
  k.box(mid, top, (near + deep) / 2, wide, 0.05, near - deep, '#cbc4b7')
  k.box(mid, g - 0.02, (near + deep) / 2, wide, 0.05, near - deep, '#6d5b4a')
  for (const x of [2.9, 5]) k.box(x, top - 0.04, -1.3, 1.3, 0.03, 0.16, '#fff1d2')
  for (const x of [2.7, 4.2, 5.7]) {
    // Chairs in front of framed mirrors on the rear wall.
    k.box(x, 1.6, deep + 0.05, 0.66, 1, 0.03, '#4a3a30')
    k.box(x, 1.6, deep + 0.07, 0.56, 0.9, 0.012, 'metal:#c3cdd0')
    k.box(x, 0.62, -1.4, 0.5, 0.14, 0.5, '#3a2a26')
    k.box(x, 1, -1.18, 0.48, 0.7, 0.12, '#3a2a26')
    k.cyl(x, 0.28, -1.4, 0.05, 0.2, 0.55, 'metal:#a9adad', 10)
  }
  for (const h of [light, window]) {
    reveal(k, ring(h), 0, -0.1, shop)
    k.box(h.x, (h.sill + h.head) / 2, -0.1, h.w, h.head - h.sill, 0.02, 'plateGlass:#7f9298')
    k.box(h.x, 2.24, -0.07, h.w, 0.05, 0.05, shop)
    k.box(h.x, h.sill - 0.03, 0.05, h.w + 0.1, 0.06, 0.13, shop)
    k.box(h.x, 0.42, 0.02, h.w - 0.12, 0.44, 0.03, shop)
  }
  k.box(window.x, 1.75, -0.07, 0.055, 1.94, 0.05, shop)
  k.box(window.x, window.sill, -0.26, window.w, 0.05, 0.3, '#d2cabb')
  reveal(k, ring(entry), 0, -0.14, shop, 'stone:#aaa294')
  const x = entry.x,
    t = 'enamel:#24272a'
  for (const s of both) k.box(x + s * 0.4, g + 1.05, -0.15, 0.11, 2.1, 0.05, t)
  for (const [y, h] of [
    [0.22, 0.44],
    [1.02, 0.1],
    [2.05, 0.12],
  ])
    k.box(x, g + y, -0.15, 0.9, h, 0.05, t)
  k.box(x, g + 1.2, -0.155, 0.72, 1.7, 0.012, 'plateGlass:#7f9298')
  k.box(x, (g + 2.1 + 2.72) / 2, -0.15, 0.9, 2.72 - g - 2.1, 0.02, '#c9d0cc')
  k.box(x - 0.36, g + 1.06, -0.1, 0.035, 0.18, 0.05, 'metal:#b9bcbc')

  // Striped barber's pole with a domed cap, as in 2016, 2020 and 2026.
  k.at(1.66, 2.42, 0.26, 0, () => {
    for (const y of [-0.42, 0.42]) {
      k.rod(0, y, -0.2, 0, y, 0, 0.014, '#c9c9c4', 6)
      k.cyl(0, y, 0, 0.09, 0.09, 0.09, 'metal:#c8ccca', 14)
    }
    k.ball(0, 0.47, 0, 0.085, 0.08, 0.085, 'metal:#d4d8d6')
    k.cyl(0, 0, 0, 0.07, 0.07, 0.8, '#f0eee9', 14)
    for (let i = 0; i < 6; i++) k.cyl(0, -0.3 + i * 0.125, 0, 0.074, 0.074, 0.05, '#b3282d', 14, 0, 0, 0.42)
  })
}

/** Pink No. 11. X runs along Jesus Lane and Z out to it, so depth is negative. */
function taylor(k: Kit, site: Feature) {
  const [a, b] = [site.points[8], site.points[9]]
  between(k, site, a, b, (w, base, ground) => {
    k.at(-w / 2, 0, 0, 0, () => {
      const out = 0.13,
        set = 0.24,
        w = 6.86
      const windows = [1.3, 3.45, 5.6].flatMap((x): Hole[] => [
        { x, w: 0.95, sill: 3.95, head: 5.7 },
        { x, w: 0.95, sill: 6.6, head: 8.2 },
      ])
      const g = ground(3.4 - 3.43)
      // Upper floors stand forward of the shop.
      k.at(0, 0, out, 0, () => {
        wall(k, 0, w, 3.5, eaves - 0.02, windows, pink)
        for (const h of windows) {
          sash(k, h, pink, 1, 1, -0.1, trim)
          for (const s of both)
            k.box(
              h.x + s * (h.w / 2 + 0.07),
              (h.sill + h.head) / 2,
              0.015,
              0.14,
              h.head - h.sill + 0.02,
              0.05,
              trim
            )
          k.box(h.x, h.head + 0.075, 0.02, h.w + 0.3, 0.15, 0.06, trim)
          k.box(h.x, h.head + 0.17, 0.05, h.w + 0.38, 0.05, 0.12, trim)
          k.box(h.x, h.sill - 0.05, 0.05, h.w + 0.34, 0.09, 0.14, trim)
        }
        k.box(w / 2, eaves + 0.02, 0.1, w, 0.12, 0.15, edge)
        k.box(w / 2, eaves - 0.1, 0.05, w, 0.12, 0.1, trim)
        downpipe(k, 0.16, eaves, 3.55, 'enamel:#cf9b98')
      })
      plane(k, [[0, 3.5, -set], [w, 3.5, -set], [w, 3.5, out], [0, 3.5, out]], shop) // prettier-ignore
      // Flags run on below the overhang.
      k.box(w / 2, g - 0.06, -set / 2, w, 0.12, set + 0.02, 'pavement:#b8b1a5')
      k.at(0, 0, -set, 0, () => shopfront(k, w, base, g))
    })
  })

  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    const w = 6.86,
      step = 3.14,
      [near, deep] = [5.97, 7.6]
    const gable = (q: number, top: number): Vec2[] => [
      [-0.13, -0.5],
      [q, -0.5],
      [q, roofAt(q)],
      [ridge.q, top],
      [-0.13, eaves - 0.13],
    ]
    // East gable: local X runs back from the street, seen from the right.
    k.at(w, 0, 0, Math.PI / 2, () => cut(k, gable(deep, ridge.y), [], pink))
    k.at(0, 0, 0, -Math.PI / 2, () =>
      cut(
        k,
        gable(near, ridge.y)
          .map(([q, y]): Vec2 => [-q, y])
          .reverse(),
        [],
        brick
      )
    )
    const rear = (x: number, X: number, q: number) =>
      k.at((x + X) / 2, 0, -q, Math.PI, () => wall(k, (x - X) / 2, (X - x) / 2, -0.6, roofAt(q), [], pink))
    rear(0, step, near)
    rear(step, w, deep)
    k.at(
      step,
      0,
      -(near + deep) / 2,
      -Math.PI / 2,
      () =>
      cut(k, [[(near - deep) / 2, -0.6], [(deep - near) / 2, -0.6], [(deep - near) / 2, roofAt(near)], [(near - deep) / 2, roofAt(deep)]], [], pink) // prettier-ignore
    )
    k.at(1.5, 0, -near, Math.PI, () => {
      for (const y of [4.9, 7.6]) plainSash(k, 0, y, 0, 0.9, 1.4)
    })
    k.at(4.3, 0, -deep, Math.PI, () => {
      for (const y of [4.9, 7.4]) plainSash(k, 0, y, 0, 0.9, 1.4)
    })

    // Tiled roof with a small oversail to the street.
    const lip = 0.32,
      t = 0.07
    const at = (q: number) => roofAt(q) + t
    plane(k, [[-0.03, at(-lip), lip], [w + 0.05, at(-lip), lip], [w + 0.05, at(ridge.q), -ridge.q], [-0.03, at(ridge.q), -ridge.q]], tile) // prettier-ignore
    plane(k, [[w + 0.05, at(deep + 0.15), -deep - 0.15], [step, at(deep + 0.15), -deep - 0.15], [step, at(ridge.q), -ridge.q], [w + 0.05, at(ridge.q), -ridge.q]], tile) // prettier-ignore
    plane(k, [[step, at(near + 0.12), -near - 0.12], [-0.03, at(near + 0.12), -near - 0.12], [-0.03, at(ridge.q), -ridge.q], [step, at(ridge.q), -ridge.q]], tile) // prettier-ignore
    k.box(w / 2, ridge.y + t + 0.02, -ridge.q, w + 0.1, 0.1, 0.24, 'brick:#8d5f4c')
    // The verge of the pink gable is a thin cement edge.
    k.at(w + 0.03, 0, 0, Math.PI / 2, () => {
      rake(k, [-0.25, at(-0.25)], [ridge.q, at(ridge.q)], 0, 0.1, 0.09, 'matte:#8a7f78')
      rake(k, [ridge.q, at(ridge.q)], [deep + 0.1, at(deep + 0.1)], 0, 0.1, 0.09, 'matte:#8a7f78')
    })

    // The broad stack rises flush with the gable.
    k.box(w - 0.49, 12.7, -3.65, 1, 3.7, 1.5, pink)
    k.box(w - 0.49, 14.44, -3.65, 1.08, 0.1, 1.58, pink)
    k.box(w - 0.49, 14.58, -3.65, 1.14, 0.17, 1.64, '#3b3d3f')

    // Two dormers in line with the gaps between the windows below.
    for (const x of [2.2, 4.7]) {
      const face = 0.55,
        [low, high, peak] = [9.78, 11.02, 11.68]
      const reach = (y: number) => ridge.q - (ridge.y - y) / fall
      k.at(x, 0, -face, 0, () => {
        const h: Hole = { x: 0, w: 0.84, sill: 9.92, head: 10.97 }
        cut(k, [[-0.56, low], [0.56, low], [0.56, high], [0, peak], [-0.56, high]], [ring(h)], trim) // prettier-ignore
        reveal(k, ring(h), 0, -0.05, trim)
        smallSash(k, h, -0.05, 1, 1, trim)
        k.box(0, 9.87, 0.05, 1.16, 0.08, 0.12, trim)
        for (const s of both) {
          rake(k, [s * 0.74, high - 0.12], [0, peak + 0.08], 0.07, 0.15, 0.05, trim)
          const [c, d] = [face - reach(high) - 0.2, face - reach(peak) - 0.2]
          // Cheek, then roof back to the main slope.
          plane(k, s > 0 ? [[0.56, low, 0], [0.56, high, c], [0.56, high, 0]] : [[-0.56, low, 0], [-0.56, high, 0], [-0.56, high, c]], 'slate:#75686a') // prettier-ignore
          const e = high - 0.1,
            p: [number, number, number] = [s * 0.72, e, 0.12],
            q: [number, number, number] = [s * 0.72, e, c],
            r: [number, number, number] = [0, peak + 0.12, d],
            u: [number, number, number] = [0, peak + 0.12, 0.12]
          plane(k, s > 0 ? [p, q, r, u] : [q, p, u, r], tile)
        }
      })
    }
  })
}

/** Flat roofs and the walls that nobody passes. */
function roofs(k: Kit, site: Feature) {
  const p = site.points
  // Where the back of No. 11 meets the corner block.
  const join: Vec2 = [177.23, -479.72]
  const block: Vec2[] = [p[10], p[11], p[12], p[13], p[14], p[15], seam, p[1], p[2], p[3], p[4], join]
  level(k, block, flat + 0.05, felt)
  level(k, [seam, far, back, p[19], p[0], p[1]], room + 0.05, felt)
  // The stair tower stands 30 cm above the rest.
  const inner: Vec2 = [180.6, -487.06],
    head: Vec2 = [181.55, -483.3]
  const stair: Vec2[] = [p[14], p[15], seam, inner, head]
  level(k, stair, tower + 0.05, felt)
  for (const [a, b] of [
    [seam, inner],
    [inner, head],
    [head, p[14]],
  ])
    between(k, site, a, b, (w) => {
      wall(k, -w / 2, w / 2, a === seam ? room - 0.1 : flat, tower, [])
      cap(k, -w / 2, w / 2, tower)
    })
  between(k, site, inner, p[1], (w) => {
    wall(k, -w / 2, w / 2, room - 0.1, flat, [])
    cap(k, -w / 2, w / 2, flat)
  })
  for (const i of [1, 2, 3, 4])
    onWall(k, site, i, (w, base) => {
      wall(k, -w / 2, w / 2, base, flat, [])
      cap(k, -w / 2, w / 2, flat)
    })
  // Tank and a pair of grey cowls seen from above.
  k.at(180, flat, -480.3, yawOf(p[13], p[14]), () => {
    k.box(0, 0.35, 0, 1.6, 0.7, 1.1, 'metal:#8d9192')
    for (const x of [1.6, 2.1]) k.cyl(x, 0.3, 0.3, 0.09, 0.09, 0.6, 'metal:#777b7c', 10)
  })
}

const model: BuildingDetail = {
  id: 'w965378222',
  name: 'Jesus Lane Friends Meeting House',
  aliases: ['Quaker Meeting House, Cambridge', '11 Jesus Lane', '12 Jesus Lane'],
  view: [194.5, -487.9, 184.5, -482.9, 3.4],
  wall: white,
  roof: felt,
  eaves: flat,
  mass(k, site) {
    taylor(k, site)
    lane(k, site)
    entrance(k, site)
    meetingRoom(k, site)
    roofs(k, site)
    if (k.scope === 'district') {
      laneApron(k, site.points[8], site.points[9])
      meetingForecourt(k)
      meetingFurniture(k)
    }
    return true
  },
}
export default model
