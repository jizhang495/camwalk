import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  black,
  coat,
  course,
  creeper,
  dentilCourse,
  dim,
  flat,
  lid,
  mullioned,
  panel,
  quoins,
  rooflight,
  roof,
  sheet,
  sides,
  stack,
  stoneBay,
  wall,
  white,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { grounds, onSite, pave, ridgeCrest } from '../regional/hamiltonParts'
import { maneaBays } from '../regional/hamiltonPlan'
import { downpipe, leaves, rake } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 49 and 51 Hamilton Road, grey gault brick with toothed red corners, stone bays
// below small gables with moulded red brick, and pierced red ridge tiles. The panel
// on the bay of 49 reads MANEA VILLA.
// https://www.rightmove.co.uk/properties/38776390 (agent's photographs of 49, front and garden)
// The west side: https://www.geograph.org.uk/photo/8438862 (19 October 2026)
// Roofs and rear wings follow the height survey of 2022. Shrubs hide the front of 51:
// its door between the bays, the lower windows and its garden side are estimates.
const brick = coat('gault:#a89e88'),
  red = coat('brick:#94604d'),
  slate = coat('slate:#66676a')
const stone = '#cbb58d'
const look: Look = { brick, red, stone }
const end = 18.29,
  rear = 9.4,
  far = 15.9
const eaves = 6,
  crown = 6,
  ridge = 8.4
const { at: bays, ...bayPlan } = maneaBays

const sash = (x: number, w: number, low: number, top: number): Light => ({ x, w, low, top, head: 'none' })

/** Doorway in a stone surround on carved corbels. */
function entrance(k: Kit, x: number, door: string) {
  const w = 1.02
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.2), 2.16, 0.06, 0.36, 0.14, 0.2, stone)
    k.box(x + s * (w / 2 + 0.2), 2.06, 0.05, 0.28, 0.1, 0.16, dim(stone, 0.72))
  }
  k.box(x, 2.52, 0.03, 1.86, 0.58, 0.12, stone)
  k.box(x, 2.84, 0.06, 2, 0.09, 0.2, stone)
  k.box(x, 2.48, 0.05, 1.5, 0.34, 0.12, dim(stone, 1.05))
  sheet(k, x - w / 2, x + w / 2, 0.08, 2.24, -0.34, '#d8d6cc')
  k.box(x, 2.02, -0.3, 0.84, 0.26, 0.03, 'glass:#2e3a44')
  leaves(k, x, 0.1, 0.86, 1.76, -0.3, 1, door, [
    [0.86, 1.66, true],
    [0.12, 0.74, false],
  ])
  k.box(x, 0.88, -0.25, 0.26, 0.06, 0.02, '#c9cac6')
  k.box(x, 0.035, 0.2, 1.3, 0.12, 0.9, '#c5bda9')
}

/** Stone bay of two storeys with a small gable on top of it. */
function bayGable(k: Kit, x: number, name?: string) {
  const line = stoneBay(k, {
    x,
    ...bayPlan,
    look,
    low: [
      [0.8, 2.72],
      [4, 5.62],
    ],
    top: 5.86,
    panels: false,
  })
  sides(k, line, (l, i) => {
    // Shafts with caps in front of the piers, and stone panels between the floors.
    if (i !== 1) return
    for (const u of [0.11, l / 2, l - 0.11])
      for (const [low, top] of [
        [0.8, 2.72],
        [4, 5.62],
      ]) {
        k.box(u, (low + top) / 2, 0.03, 0.17, top - low, 0.07, dim(stone, 1.03))
        k.box(u, top - 0.12, 0.04, 0.24, 0.12, 0.13, stone)
      }
    k.box(l / 2, 3.42, 0.02, l - 0.24, 0.5, 0.06, stone)
    for (const s of [-1, 1]) {
      k.box(l / 2 + s * l * 0.21, 3.42, 0.03, l * 0.35, 0.36, 0.06, dim(stone, 1.08))
      if (name)
        k.sign(
          l / 2 + s * l * 0.21,
          3.42,
          0.063,
          l * 0.34,
          0.3,
          name.split(' ')[s < 0 ? 0 : 1],
          '#d3bf98',
          '#7d6a49',
          0,
          {
            font: 'Georgia, serif',
            weight: 500,
            height: 0.48,
            border: false,
            tracking: 0.12,
            pixelsPerMetre: 520,
          }
        )
    }
  })
  // The gable stands over the front of the bay and roofs its corners.
  const half = 1.78,
    base = 5.95,
    apex = 7.62,
    out = 0.84
  k.at(x, 0, out, 0, () => {
    k.tri([-half + 0.1, base, 0], [half - 0.1, base, 0], [0, apex - 0.1, 0], brick.tint, undefined, [
      brick.gain,
      brick.gain,
      brick.gain,
    ])
    // Toothed red brick across the foot and up both sides.
    for (const s of [-1, 1]) k.box(s * (half - 0.34), base - 0.02, 0.03, 0.66, 0.26, 0.16, red.tint)
    k.box(0, base - 0.05, 0.02, 2 * half, 0.1, 0.12, red.tint)
    const pitch = Math.atan2(apex - base, half)
    for (const s of [-1, 1]) {
      rake(k, [s * half, base + 0.02], [0, apex], 0.05, 0.12, 0.16, red.tint, s * 0.02, 0.05)
      rake(k, [s * half, base + 0.02], [0, apex], 0.03, 0.06, 0.1, dim('#a0604a', 0.85), s * -0.2 * -1, 0)
      for (let i = 0; i < 9; i++) {
        const t = (i + 0.5) / 9
        k.box(
          s * half * (1 - t),
          base + (apex - base) * t - 0.16,
          0.03,
          0.1,
          0.11,
          0.08,
          red.tint,
          0,
          0,
          s * -pitch
        )
      }
    }
  })
  lid(
    k,
    [
      [x - half, 0],
      [x - half, out],
      [x + half, out],
      [x + half, 0],
    ],
    base - 0.1,
    '#6a5a4c',
    true
  )
  for (const s of [-1, 1])
    k.at(x + s * half, 0, s < 0 ? 0 : out, (s * Math.PI) / 2, () =>
      panel(k, 0, out, base - 0.1, base + 0.1, 0, red)
    )
  roof(k, {
    u: [x - half, x + half],
    v: [-out, 4.2],
    along: 'v',
    eaves: base + 0.04,
    ridge: apex + 0.06,
    ends: ['gable', 'plain'],
    over: 0.12,
    verge: 0.1,
    cover: slate,
    board: dim('#a0604a', 0.8),
    gutter: black,
  })
  ridgeCrest(k, [x, apex + 0.09, out + 0.08], [x, apex + 0.09, -3.2], '#a4543f')
  k.cyl(x, apex + 0.3, out + 0.06, 0.03, 0.06, 0.36, '#a4543f', 8)
  k.ball(x, apex + 0.52, out + 0.06, 0.075, 0.075, 0.075, '#a4543f')
}

function front(k: Kit) {
  const doors: Light[] = [1.24, 12.35].map((x) => ({
    x,
    w: 1.02,
    low: 0.08,
    top: 2.24,
    panes: 'open',
    head: 'none',
    deep: 0.34,
  }))
  const upper = [sash(1.38, 1.08, 4.08, 5.62), sash(12.35, 1.08, 4.08, 5.62)]
  wall(k, [0, 0], [end, 0], eaves, look, {
    lights: [...doors, ...upper],
    more: (w) => {
      entrance(k, 1.24, '#4a86b8')
      entrance(k, 12.35, '#6d3a35')
      for (const { x } of upper) k.box(x, 5.72, 0.03, 1.4, 0.2, 0.08, stone)
      // Red courses at the sills and above the ground floor, and toothed brick at the eaves.
      const gaps = bays.map((x): Vec2 => [x - 1.6, x + 1.6])
      for (const [y, h] of [
        [3.05, 0.09],
        [3.92, 0.16],
      ])
        course(k, w, y, h, red, [...gaps, ...upper.map(({ x }): Vec2 => [x - 0.66, x + 0.66])])
      dentilCourse(k, w, eaves - 0.36, red, gaps)
      quoins(k, 0.02, 1, 0, eaves - 0.4, red)
      quoins(k, w - 0.02, -1, 0, eaves - 0.4, red)
      // Blank stone panel between the two houses.
      k.box(6.7, 4.72, 0.02, 0.86, 0.78, 0.07, stone)
      k.box(6.7, 4.72, 0.035, 0.66, 0.58, 0.07, dim(stone, 1.07))
      k.box(6.7, 5.15, 0.04, 0.98, 0.09, 0.12, stone)
      bays.forEach((x, i) => bayGable(k, x, i ? undefined : 'MANEA VILLA'))
      downpipe(k, 2.42, eaves - 0.1, 0)
      downpipe(k, 11.3, eaves - 0.1, 0)
    },
  })
}

function ends(k: Kit) {
  const line: Vec2[] = [
    [0, eaves],
    [crown, ridge],
    [rear, 6.7],
  ]
  wall(k, [end, 0], [end, rear], line, look, {
    lights: [sash(3, 0.8, 4.1, 5.5)],
    more: (w) => {
      quoins(k, 0.02, 1, 0, eaves - 0.3, red)
      course(k, w, 3.92, 0.16, red)
    },
  })
  wall(k, [0, rear], [0, 0], line.map(([x, y]): Vec2 => [rear - x, y]).reverse(), look, {
    lights: [
      { ...sash(5.6, 0.34, 4.3, 5.3), panes: [1, 1] },
      { ...sash(4.1, 0.34, 1.5, 2.5), panes: [1, 1] },
    ],
    more: (w) => {
      quoins(k, w - 0.02, -1, 0, eaves - 0.3, red)
      for (const [y, h] of [
        [3.92, 0.12],
        [5.95, 0.1],
      ])
        course(k, w, y, h, red, [[5.4, 5.8]])
      // Red brick under the slates on both sides of the gable.
      rake(k, [0.02, 6.66], [rear - crown, ridge - 0.06], 0.03, 0.14, 0.1, red.tint, -0.1)
      rake(k, [rear - crown, ridge - 0.06], [w, eaves - 0.04], 0.03, 0.14, 0.1, red.tint, -0.1)
      if (k.scope === 'district')
        creeper(
          k,
          [
            [7.6, 0.1],
            [7.3, 1.8],
            [7.5, 3.4],
            [6.9, 4.7],
          ],
          1,
          150,
          ['#b0563c', '#c0704a', '#8f9a52', '#a8493a'],
          0.3
        )
    },
  })
}

function wings(k: Kit) {
  // Back wall of the main range and three wings. It also shows over the wings and the flat.
  const plain: Look = { ...look, stone: '#d8d4c8' }
  const rail = (w: number) => {
    course(k, w, 2.9, 0.1, red)
    course(k, w, 4.75, 0.1, red)
  }
  wall(k, [8, rear], [3.6, rear], 6.7, plain, {
    lights: [
      { x: 1.1, w: 1.05, low: 4, top: 5.5, head: 'brick', panes: [2, 1] },
      { x: 3.4, w: 0.9, low: 4, top: 5.4, head: 'brick', panes: [2, 1] },
      { x: 3.5, w: 1.1, low: 0.1, top: 2.5, head: 'brick', panes: 'open' },
      { x: 1.4, w: 1.2, low: 0.9, top: 2.5, head: 'brick', panes: [2, 1] },
    ],
    more: (w) => {
      rail(w)
      k.at(2.95, 0, -0.04, 0, () => mullioned(k, 1.1, 0.1, 2.5, 2, { transom: 0.78, frame: white }))
      downpipe(k, 2.35, 6.5, 0)
    },
  })
  wall(k, [3.6, rear], [0, rear], 6.7, plain, { base: 5.1 })
  wall(k, [end, rear], [8, rear], 6.7, plain, { base: 4.5 })
  const wing = (a: number, b: number, low: number, top: number, windows: Light[], out = far) => {
    const w = b - a
    wall(k, [b, rear], [b, out], low, plain, {
      lights: [sash(2, 0.75, 3.7, 4.9), sash(4.6, 0.75, 3.7, 4.9)].map((l) => ({ ...l, head: 'brick' })),
      more: rail,
    })
    wall(
      k,
      [b, out],
      [a, out],
      [
        [0, low],
        [w / 2, top],
        [w, low],
      ],
      plain,
      {
        lights: windows,
        more: (l) => {
          rail(l)
          quoins(k, 0.02, 1, 0, low, red)
          quoins(k, l - 0.02, -1, 0, low, red)
          rake(k, [0, low], [l / 2, top], 0.03, 0.12, 0.1, red.tint, -0.12)
          rake(k, [l / 2, top], [l, low], 0.03, 0.12, 0.1, red.tint, -0.12)
        },
      }
    )
    wall(k, [a, out], [a, rear], low, plain, {
      lights: [{ ...sash(2.2, 0.75, 3.7, 4.9), head: 'brick' }],
      more: rail,
    })
    roof(k, {
      u: [a, b],
      v: [crown + 1, out],
      along: 'v',
      eaves: low,
      ridge: top,
      ends: ['plain', 'gable'],
      over: 0.16,
      verge: 0.1,
      cover: slate,
      board: dim('#a0604a', 0.75),
    })
  }
  wing(0, 3.6, 5.25, 6.35, [
    { x: 1.8, w: 0.9, low: 3.5, top: 4.95, head: 'brick', panes: [2, 1] },
    { x: 1.7, w: 1.85, low: 0.95, top: 2.15, head: 'none', panes: [3, 1] },
  ])
  wing(7.65, 15.9, 5.3, 7.2, [
    { x: 2.2, w: 0.95, low: 3.5, top: 4.95, head: 'brick', panes: [2, 1] },
    { x: 6, w: 0.95, low: 3.5, top: 4.95, head: 'brick', panes: [2, 1] },
    { x: 2.2, w: 1.7, low: 0.9, top: 2.4, head: 'brick', panes: [3, 1] },
    { x: 6, w: 1.7, low: 0.9, top: 2.4, head: 'brick', panes: [3, 1] },
  ])
  wall(k, [end, rear], [end, far], 4.6, plain, {
    lights: [{ ...sash(3, 0.8, 1.2, 2.5), head: 'brick' }],
    more: (w) => course(k, w, 2.9, 0.1, red),
  })
  wall(k, [end, far], [15.9, far], 4.6, plain, { lights: [{ ...sash(1.2, 1, 1, 2.5), head: 'brick' }] })
  k.box((15.9 + end) / 2, 4.64, -(rear + far) / 2, end - 15.9 + 0.1, 0.12, far - rear + 0.1, '#77787a')
  // Two glazed dormers with dark cheeks look over the garden of 49.
  for (const [u, w] of [
    [4.75, 1.75],
    [6.85, 2],
  ]) {
    const v = rear - 0.35
    const h = w / 2
    k.at(u, 0, -v, Math.PI, () => {
      panel(k, -h, h, 6.5, 8, 0, flat('#33363a'))
      k.tri([-h, 8, 0], [h, 8, 0], [0, 8.6, 0], '#33363a')
      k.at(-h + 0.14, 0, 0.08, 0, () => mullioned(k, w - 0.28, 6.62, 8.05, 4, { transom: 0, frame: '#eef0ef' }))
      k.at(0, 0, 0.3, 0, () => {
        for (const y of [6.75, 6.95, 7.15, 7.35]) k.box(0, y, 0, w * 0.62, 0.025, 0.025, '#2a2c2e')
      })
      for (const s of [-1, 1])
        k.at(s * h, 0, s < 0 ? -2.6 : 0, (s * Math.PI) / 2, () => panel(k, 0, 2.6, 6.4, 8, 0, flat('#33363a')))
      roof(k, {
        u: [-h, h],
        v: [0, 2.9],
        along: 'v',
        eaves: 8,
        ridge: 8.62,
        ends: ['gable', 'plain'],
        over: 0.14,
        verge: 0.16,
        cover: flat('#3d4145'),
        board: '#2c2f32',
        gutter: false,
      })
    })
  }
}

function roofs(k: Kit) {
  roof(k, {
    u: [0, end],
    v: [0, rear],
    along: 'u',
    at: crown,
    eaves: [eaves, 6.7],
    ridge,
    ends: ['gable', 'gable'],
    verge: 0.12,
    over: 0.24,
    cover: slate,
    board: dim('#a0604a', 0.8),
  })
  ridgeCrest(k, [0, ridge + 0.03, -crown], [end, ridge + 0.03, -crown], '#a4543f')
  const about = { brick, red, bands: [9.4], flare: 0.14, tint: '#b05a43', high: 0.5 }
  stack(k, { ...about, u: [4.6, 5.8], v: [5, 5.7], foot: 7.6, top: 9.9, pots: 4 })
  stack(k, { ...about, u: [11, 12.2], v: [6.3, 7], foot: 7.6, top: 10.2, pots: 4 })
  for (const u of [2.1, 12.6]) rooflight(k, u, eaves + 0.4 * 3.2 + 0.04, 3.2, 0, Math.atan(0.4), 0.7, 0.9)
}

const model: BuildingDetail = {
  id: 'w179632968',
  name: '49 & 51 Hamilton Road',
  aliases: ['Manea Villa'],
  view: [917.6, -1171.2, 918.6, -1178.8, 4],
  wall: 'stock:#b3a88f',
  roof: 'slate:#a09798',
  eaves,
  mass(k) {
    onSite(k, 'manea', () => {
      front(k)
      ends(k)
      wings(k)
      roofs(k)
      pave(
        k,
        [
          [-0.4, -6.5],
          [9.2, -6.5],
          [9.2, 0],
          [-0.4, 0],
        ],
        'flags:#b5ada0'
      )
      pave(
        k,
        [
          [9.2, -6.5],
          [18.4, -6.5],
          [18.4, -5],
          [9.2, -5],
        ],
        'asphalt:#aeaaa2'
      )
      pave(
        k,
        [
          [11.7, -4.8],
          [13, -4.8],
          [13, 0],
          [11.7, 0],
        ],
        'flags:#b0a796'
      )
    })
    grounds(k, 'manea', {
      brick: coat('gault:#a09478'),
      coping: '#8f8468',
      shrubs: [
        { at: [4.7, -3.1], wide: 2.2, high: 2.5, tint: '#5b3a42' },
        { at: [7.6, -3.4], wide: 1.6, high: 2, tint: '#a9a24a' },
        { at: [10.6, -3.2], wide: 2.4, high: 2.2, tint: '#4d6636' },
        { at: [15.4, -3.4], wide: 2.6, high: 1.7, tint: '#5f7a40' },
      ],
    })
    return true
  },
}
export default model
