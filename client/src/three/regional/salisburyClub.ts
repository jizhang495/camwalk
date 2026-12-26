import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { strip } from './barnabasChurch'
import { coat } from './homeFinish'
import {
  arch,
  block,
  chimney,
  course,
  cut,
  doors,
  headLine,
  hipped,
  inFront,
  panes,
  pave,
  saddle,
  sashes,
  slope,
  wall,
  type Gap,
} from './romseyLandmarkParts'
import { club, flagpole, hall } from './romseyLandmarksPlan'
import { gutter, lid, pipe } from './romseyShopParts'

// The Salisbury Club at 272 Mill Road: the Dutch gable of 1891, the plain gable of 1909 beside it,
// the flat bay of the 1920s and the hall in the yard. Sources are in blocks/w225925620.ts.
const brick = coat('brick:#8a5a48'),
  rubbed = coat('brick:#a06450'),
  moulded = coat('brick:#6c463a'),
  bright = coat('brick:#9c614b'),
  stock = coat('gault:#8f8370'),
  slates = coat('slate:#6a6d73'),
  cream = '#ded3b4',
  blue = '#3f68b4',
  white = '#edebe5',
  dark = '#4a332d',
  clay = '#7b4236',
  felt = 'matte:#6b6b6a'
const foot = -0.5

/** Outline of the Dutch gable from its right end to its left, about its middle. */
function dutch(w: number): Vec2[] {
  const half: Vec2[] = []
  const arc = (n: number, at: (t: number) => Vec2) => {
    for (let i = 0; i <= n; i++) half.push(at(i / n))
  }
  arc(6, (t) => [0.58 * Math.sin((t * Math.PI) / 2), 7.35 + 0.58 * Math.cos((t * Math.PI) / 2)])
  half.push([0.66, 7.3])
  arc(4, (t) => [
    0.68 + 0.36 * (1 - Math.cos((t * Math.PI) / 2)),
    6.85 + 0.42 * (1 - Math.sin((t * Math.PI) / 2)),
  ])
  half.push([1.06, 7], [1.3, 7])
  arc(7, (t) => [1.31 + 1.08 * t, 6.72 - 0.36 * Math.sin(t * Math.PI)])
  half.push([2.42, 6.92], [2.96, 6.92])
  arc(7, (t) => [
    2.98 + 1.03 * (1 - Math.cos((t * Math.PI) / 2)),
    5.42 + 1.2 * (1 - Math.sin((t * Math.PI) / 2)),
  ])
  half.push([4.03, 5.66], [w / 2, 5.66])
  return [
    ...half.reverse().map(([x, y]): Vec2 => [w / 2 + x, y]),
    ...half
      .reverse()
      .slice(1)
      .map(([x, y]): Vec2 => [w / 2 - x, y]),
  ]
}

function oldFront(k: Kit, rise: number) {
  const w = 9.35,
    mid = w / 2
  const slit = (x: number): Gap => ({
    x,
    y: 2.02,
    w: 0.55,
    h: 1.2,
    rise: 0.275,
    deep: 0.12,
    head: rubbed,
    high: 0.2,
    sill: 'stone:#8d8272',
    fit: panes({ cols: 2, bars: [0.2, 0.4, 0.6, 0.8, 1], frame: white }),
  })
  const wide = (x: number, wide: number): Gap => ({
    x,
    y: 1.42,
    w: wide,
    h: 1.55,
    deep: 0.12,
    sill: 'stone:#8d8272',
    fit: panes({ cols: -2, rails: [0.8], frame: white, glass: 'glass:#59636b' }),
  })
  const gaps: Gap[] = [
    slit(mid - 3.66),
    slit(mid - 2.02),
    {
      x: mid,
      y: rise,
      w: 1.72,
      h: 3.3 - rise,
      rise: 0.45,
      deep: 0.2,
      head: rubbed,
      high: 0.3,
      fit: doors({
        paint: blue,
        leaves: 2,
        high: 2.42,
        solid: 3.24 - rise,
        boards: 2,
        rays: 12,
        frame: white,
        light: 'glass:#54606c',
      }),
    },
    wide(mid + 1.92, 1.1),
    wide(mid + 3.44, 0.9),
  ]
  wall(k, [0, 0], [w, 0], { foot, top: () => dutch(w), coat: brick, gaps }, () => {
    const line = dutch(w)
    strip(k, line, 0.05, -0.32, 0.4, dark)
    for (const x of [-4.36, -2.69, -1.18, 1.18, 2.69, 4.36]) {
      const y = Math.abs(x) > 4 ? 5.66 : Math.abs(x) > 2 ? 6.92 : 7,
        big = Math.abs(x) > 2 ? 1 : 0.8
      k.box(mid + x, y + 0.08, -0.13, 0.34 * big, 0.14, 0.34, clay)
      k.box(mid + x, y + 0.2, -0.13, 0.16 * big, 0.12, 0.16, clay)
      k.ball(mid + x, y + 0.4 * (big * 0.2 + 0.8), -0.13, 0.155 * big, 0.155 * big, 0.155 * big, '#8a4a3a')
    }
    // Mouldings, pilasters and the base.
    for (const [y, high, out] of [
      [4.98, 0.16, 0.13],
      [4.86, 0.1, 0.08],
      [4.62, 0.07, 0.05],
    ])
      block(k, [-0.04, w + 0.04], [y, y + high], [0, out], moulded)
    const around = (y: number, high: number, out: number) => {
      block(k, [0, mid - 1.02], [y, y + high], [0, out], moulded)
      block(k, [mid + 1.02, w], [y, y + high], [0, out], moulded)
    }
    around(1.18, 0.1, 0.07)
    around(foot, 1.12 - foot, 0.045)
    for (const x of [-4.5, -2.7, -1.22, 1.22, 2.69, 4.5]) {
      block(k, [mid + x - 0.13, mid + x + 0.13], [1.28, 4.62], [0, 0.07], rubbed)
      block(k, [mid + x - 0.16, mid + x + 0.16], [4.42, 4.62], [0, 0.11], moulded)
      block(k, [mid + x - 0.15, mid + x + 0.15], [3.55, 3.63], [0, 0.1], moulded)
    }
    for (const x of [-2.7, 2.7]) block(k, [mid + x - 0.2, mid + x + 0.2], [5.14, 6.86], [0, 0.06], brick)
    // Names on three stones.
    for (const [text, x, wide, y, ground, ink] of [
      ['CLUB', -2.0, 1.28, 4.24, '#c6b58c', '#29231f'],
      ['SALISBURY', 0, 2.05, 4.2, '#a59a6f', '#5c4f36'],
      ['HOUSE', 1.96, 1.22, 4.18, '#c6b58c', '#29231f'],
    ] as const) {
      k.box(mid + x, y, 0.035, wide, 0.31, 0.07, 'stone:#cbbd97')
      k.sign(mid + x, y, 0.072, wide - 0.04, 0.28, text, ground, ink, 0, {
        font: text === 'SALISBURY' ? 'Georgia,serif' : 'Arial,Helvetica,sans-serif',
        weight: 700,
        height: 0.82,
        tracking: 0.04,
        border: false,
        pixelsPerMetre: 420,
      })
    }
    for (const [text, x] of [
      ['18', -2],
      ['91', 2],
    ] as const) {
      k.cyl(mid + x, 5.86, 0.03, 0.2, 0.2, 0.06, 'stone:#d8cdb2', 8, Math.PI / 2)
      k.sign(mid + x, 5.86, 0.062, 0.26, 0.24, text, '#d3c8ad', '#4a3b30', 0, {
        height: 0.95,
        border: false,
        pixelsPerMetre: 500,
      })
    }
    // Louvred panel under a small arch.
    k.box(mid, 6.2, 0.006, 0.62, 1.05, 0.03, 'brick:#5c3128')
    for (let i = 0; i < 13; i++) k.box(mid, 5.74 + i * 0.077, 0.03, 0.56, 0.03, 0.03, 'brick:#8a4636')
    for (const s of [-1, 1])
      block(k, [mid + s * 0.42 - 0.09, mid + s * 0.42 + 0.09], [5.14, 6.8], [0, 0.05], rubbed)
    arch(k, { x: mid, y: 5, w: 0.66, h: 1.75, rise: 0.3 }, 0, 0.18, rubbed, 0.05, 0.05)
    // Small arches over the wide windows, blocked lights, a tablet and the lamps.
    for (const x of [1.92, 3.44])
      arch(k, { x: mid + x, y: 2.9, w: 0.42, h: 0.2, rise: 0.2 }, 0, 0.16, moulded, 0.03, 0.03)
    for (const x of [1.55, 2.3]) k.box(mid + x, 3.78, 0.01, 0.34, 0.36, 0.03, '#dcd8ce')
    k.box(mid + 3.2, 3.75, 0.008, 0.3, 0.32, 0.02, '#2a2724')
    k.box(mid + 1.92, 0.88, 0.05, 0.66, 0.42, 0.03, '#b9ab88')
    k.box(mid - 2.42, 2.55, 0.01, 0.24, 0.32, 0.02, '#e6e6e3')
    k.cyl(mid - 3.3, 3.85, 0.05, 0.14, 0.14, 0.08, '#d9a63a', 6, Math.PI / 2)
    for (const x of [-0.45, 0, 0.45]) k.box(mid + x, 3.98, 0.14, 0.12, 0.12, 0.2, '#2b2b2c', 0.5)
    k.box(mid, rise - 0.052, 0.12, 2, 0.12, 0.42, 'stone:#8e8678')
    pipe(k, w + 0.02, foot, 4.8, '#2a2b2d')
  })
}

function newFront(k: Kit, rise: number) {
  const l = 9.5,
    w = 9.1,
    mid = w / 2,
    top = 7.5
  const broad = (x: number, wide: number): Gap => ({
    x,
    y: 1.45,
    w: wide,
    h: 1.2,
    rise: 0.55,
    deep: 0.12,
    head: bright,
    high: 0.23,
    sill: 'stone:#8d8272',
    fit: (kit, o) => {
      panes({ cols: -3, rails: [0.72], frame: white, wide: 0.07 })(kit, o)
      for (let i = 0; i < 3; i++) {
        const x = o.x + ((i + 0.5) / 3 - 0.5) * o.w
        kit.box(x, o.y + o.h * 0.72 + 0.4, -0.09, 0.022, 0.62, 0.03, white)
      }
      kit.box(o.x, o.y + o.h * 1.02, -0.089, o.w * 0.95, 0.022, 0.03, white)
    },
  })
  const slot = (x: number): Gap => ({
    x,
    y: 1.6,
    w: 0.34,
    h: 1.35,
    deep: 0.12,
    sill: 'stone:#8d8272',
    fit: panes({ bars: [0.36, 0.7], frame: white }),
  })
  const gaps: Gap[] = [
    broad(1.3, 1.75),
    slot(3.12),
    {
      x: mid,
      y: rise,
      w: 1.34,
      h: 2.75 - rise,
      rise: 0.34,
      deep: 0.18,
      head: bright,
      high: 0.23,
      fit: (kit, o) => {
        doors({ paint: '#4470b0', leaves: 2, high: 2.12, frame: white, light: 'glass:#a89f7c' })(kit, o)
        for (let i = 1; i < 6; i++)
          kit.box(o.x + (i / 6 - 0.5) * o.w, o.y + 2.45, -0.13, 0.03, 0.62, 0.04, white)
      },
    },
    slot(5.98),
    broad(7.68, 1.42),
    {
      x: mid,
      y: 4.12,
      w: 1.16,
      h: 1.3,
      rise: 0.24,
      deep: 0.12,
      head: bright,
      high: 0.22,
      sill: 'stone:#8d8272',
      fit: panes({ cols: -3, rails: [0.56], bars: [0.8], frame: white }),
    },
  ]
  wall(
    k,
    [l, 0],
    [l + w, 0],
    {
      foot,
      top: (n) => [
        [n, 4.3],
        [n / 2, top],
        [0, 4.3],
      ],
      coat: brick,
      gaps,
    },
    (n) => {
      for (const [y, out] of [
        [3.92, 0.1],
        [3.8, 0.06],
      ])
        block(k, [0, n], [y, y + 0.1], [0, out], moulded)
      block(k, [0, mid - 0.72], [foot, 1.05], [0, 0.04], brick)
      block(k, [mid + 0.72, n], [foot, 1.05], [0, 0.04], brick)
      strip(
        k,
        [
          [n + 0.02, 4.28],
          [mid, top + 0.06],
          [-0.02, 4.28],
        ],
        0.075,
        -0.3,
        0.42,
        dark
      )
      const vent: Gap = { x: mid, y: 6.2, w: 0.6, h: 0.05, rise: 0.28 }
      cut(k, [[mid - 0.3, 6.2], [mid + 0.3, 6.2], ...headLine(vent)], [], coat('slate:#4c5158'), 0.012)
      arch(k, vent, 0, 0.14, bright, 0.014)
      for (const x of [mid - 1.06, mid + 1.06]) k.box(x, 3.42, 0.1, 0.13, 0.1, 0.2, '#2b2b2c', 0.4)
      k.box(mid + 2.38, 2.1, 0.01, 0.24, 0.32, 0.02, '#e6e6e3')
      k.box(7.6, 1.0, 0.05, 0.46, 0.28, 0.03, '#b0a07c')
      k.box(mid, rise - 0.052, 0.1, 1.6, 0.12, 0.34, 'stone:#8e8678')
    }
  )
}

/** Red bay with a small shop window under a white blind box. */
function shopBay(k: Kit, rise: number) {
  const l = 18.66,
    w = 22.54 - l,
    high = 5.75
  const gaps: Gap[] = [
    {
      x: w / 2 + 0.1,
      y: 3.5,
      w: 1.5,
      h: 1.32,
      deep: 0.12,
      sill: 'stone:#c5bca8',
      head: rubbed,
      fit: panes({ cols: -3, rails: [0.66], bars: [0.33], frame: white }),
    },
  ]
  wall(k, [l, 0], [l + w, 0], { foot: 2.9, top: high, coat: bright, gaps }, (n) => {
    block(k, [-0.05, n + 0.05], [high - 0.18, high + 0.02], [0, 0.12], moulded)
    block(k, [-0.02, n + 0.02], [high - 0.3, high - 0.2], [0, 0.06], moulded)
    k.box(n / 2, high + 0.05, -0.08, n + 0.12, 0.07, 0.42, 'stone:#77706a')
  })
  wall(k, [l, 0], [l + w, 0], { foot, top: 2.9, coat: bright }, (n) => {
    k.box(n / 2, 2.62, 0.16, n - 0.1, 0.34, 0.34, white)
    k.box(n / 2, 2.4, 0.36, n - 0.1, 0.05, 0.3, white, 0.35)
    k.box(0.12, 1.3, 0.06, 0.22, 2.3, 0.14, white)
    k.box(2.42, 1.3, 0.06, 0.14, 2.3, 0.14, white)
    k.box(1.27, 0.52 + rise / 2, 0.05, 2.12, 0.5, 0.1, 'brick:#8c4a38')
    k.box(1.27, 0.82 + rise / 2, 0.08, 2.2, 0.07, 0.18, white)
    k.box(1.27, 1.62, 0.03, 2.12, 1.52, 0.04, '#e9e7e1')
    k.sign(1.27, 1.7, 0.062, 2.08, 1.36, ' ', '#e9e7e1', '#23252a', 0, { border: false, pixelsPerMetre: 40 })
    for (const [text, y, wide, size] of [
      ['SALISBURY', 2.16, 1.5, 0.26],
      ['CLUB', 1.89, 0.8, 0.24],
      ['HALL FOR HIRE', 1.6, 1.4, 0.16],
      ['NEW MEMBERS WELCOME', 1.3, 1.5, 0.1],
    ] as const)
      k.sign(1.27, y, 0.068, wide, size, text, '#e9e7e1', '#23252a', 0, {
        font: 'Arial,Helvetica,sans-serif',
        weight: 800,
        height: 0.85,
        border: false,
        pixelsPerMetre: 380,
      })
    // Side door beside it.
    k.box(3.1, rise + 1.03, 0.02, 0.96, 2.06, 0.05, white)
    k.box(3.1, rise + 1.0, 0.05, 0.82, 1.96, 0.04, '#486fae')
    for (const [y, high] of [
      [0.52, 0.7],
      [1.42, 0.86],
    ])
      for (const s of [-0.19, 0.19]) {
        k.box(3.1 + s, rise + y, 0.071, 0.27, high, 0.012, '#2b3f66')
        k.box(3.1 + s, rise + y, 0.075, 0.23, high - 0.04, 0.014, '#486fae')
      }
    k.box(2.78, rise + 0.98, 0.09, 0.03, 0.16, 0.05, 'metal:#b8a473')
  })
  wall(k, [l, 6.5], [l, 0], { foot: 3.6, top: high, coat: bright })
  wall(k, [l + w, 0], [l + w - 0.05, 6.5], { foot, top: high, coat: stock })
  wall(k, [l + w - 0.05, 6.5], [l, 6.5], { foot: 2.6, top: high, coat: stock })
  lid(
    k,
    [
      [l, 0],
      [l + w, 0],
      [l + w, 6.5],
      [l, 6.5],
    ],
    high - 0.06,
    felt
  )
}

export function paintSalisbury(k: Kit, site: Feature) {
  inFront(k, club, () => {
    pave(k, [-0.2, 23.5], [0.05, 4.6], 'flags:#b9b2a4')
    const ground = (u: number) => (k.scope === 'building' ? 0 : k.ground(u, 0.4) - foundationLevel(site))
    oldFront(k, ground(4.7) + 0.09)
    newFront(k, ground(14) + 0.07)
    shopBay(k, ground(21) + 0.06)
    // Roofs of both halls, with the lean-to and the flat roof behind them.
    const long = 21.42
    saddle(k, slates, [4.675, 0.12], [4.675, 12.8], {
      half: 4.675,
      eaves: 3.95,
      top: 6.5,
      over: 0.12,
      ends: [0, 0.12],
    })
    saddle(k, slates, [14.05, 0.12], [14.05, long], {
      half: [0, 4.6],
      eaves: 4.1,
      top: 7.38,
      over: 0,
      ends: [0, 0.12],
    })
    saddle(k, slates, [14.05, 0.12], [14.05, long], {
      half: [4.6, 0],
      eaves: 4.1,
      top: 7.38,
      over: 0,
      ends: [0, 0.12],
    })
    slope(
      k,
      slates,
      [22.5, 6.4, 2.84],
      [22.5, long + 0.12, 2.84],
      [18.62, long + 0.12, 4.12],
      [18.62, 6.4, 4.12]
    )
    k.rod(4.675, 6.52, -0.3, 4.675, 6.52, -12.9, 0.08, '#55585d', 6)
    k.rod(14.05, 7.4, -0.3, 14.05, 7.4, -long - 0.1, 0.08, '#55585d', 6)
    // Between the valley and the higher hall.
    wall(k, [9.45, long], [9.45, 0], { foot: 3.6, top: 4.14, coat: stock })
    lid(
      k,
      [
        [9.2, 0.1],
        [9.6, 0.1],
        [9.6, 12.9],
        [9.2, 12.9],
      ],
      4.06,
      '#777b7f'
    )
    // East side to the lane, then round the back.
    const side: Gap[] = [2.6, 5.4, 8.2, 16, 19, 22].map((x) => ({
      x,
      y: 1.5,
      w: 0.9,
      h: 1.3,
      deep: 0.1,
      head: stock,
      sill: 'stone:#a59c8b',
      fit: sashes(2),
    }))
    wall(k, [0.88, 27.9], [0.08, 13], { foot, top: 4.05, coat: stock, gaps: side.slice(0, 3) })
    wall(k, [0.08, 13], [0, 0], { foot, top: 4.02, coat: stock, gaps: side.slice(0, 3) })
    gutter(k, [-0.12, 12.9], [-0.12, 0.3], 3.9)
    wall(k, [9.35, 12.8], [0, 12.8], {
      foot: 3.9,
      top: (n) => [
        [n, 3.95],
        [n / 2, 6.5],
        [0, 3.95],
      ],
      coat: stock,
    })
    wall(k, [8.05, 27.85], [0.88, 27.9], {
      foot,
      top: 4.05,
      coat: stock,
      gaps: [
        {
          x: 3.6,
          y: rear,
          w: 1,
          h: 2.05,
          deep: 0.1,
          fit: doors({ paint: '#45566b', high: 2.03, frame: '#d9d5cb' }),
        },
      ],
    })
    wall(k, [8.26, 23.44], [8.05, 27.85], { foot, top: 4.05, coat: stock })
    wall(k, [9.05, 23.42], [8.26, 23.44], { foot, top: 4.05, coat: stock })
    wall(k, [9.02, long], [9.05, 23.42], { foot, top: 4.05, coat: stock })
    lid(
      k,
      [
        [0.08, 12.8],
        [9.45, 12.8],
        [9.45, long],
        [9.04, 23.42],
        [8.26, 23.44],
        [8.05, 27.85],
        [0.88, 27.9],
      ],
      4,
      felt
    )
    wall(k, [22.36, long], [9.02, long], {
      foot,
      top: (n) => [
        [n, 4.05],
        [n - 0.42, 4.1],
        [n - 5.03, 7.38],
        [n - 9.62, 4.12],
        [0, 2.9],
      ],
      coat: stock,
      gaps: [
        {
          x: 8.3,
          y: 4.9,
          w: 1.1,
          h: 1.1,
          rise: 0.2,
          deep: 0.1,
          head: stock,
          fit: panes({ cols: 3, bars: [0.5], frame: white }),
        },
      ],
    })
    wall(k, [22.5, 6.5], [22.36, long], {
      foot,
      top: 2.92,
      coat: stock,
      gaps: side.slice(0, 3).map((o) => ({ ...o, x: o.x + 2, h: 1 })),
    })
    for (const [u, d, w, h, y] of [
      [9.3, 9.2, 1.3, 1.1, 4.3],
      [3, 17.2, 1.6, 0.9, 4],
    ])
      k.box(u, y + h / 2, -d, w, h, 1.2, '#8b8f91')
    chimney(k, [6.4, 16.4], [3.9, 5.6], [0.55, 0.9], { shaft: stock, pots: 2 })
    // White flagpole on two iron bands.
    const [u, d] = flagpole
    k.cyl(u, 4.35, -d, 0.035, 0.06, 8.7 + 0.5, '#d8d5cd', 10)
    k.ball(u, 9, -d, 0.06, 0.06, 0.06, '#d8d5cd')
    for (const y of [1.9, 3.4]) k.box(u, y, -d - 0.05, 0.18, 0.09, 0.22, '#27406f')
  })
  return true
}
const rear = -0.15

export function paintSalisburyHall(k: Kit) {
  inFront(k, hall, () => {
    const eaves = 5.5,
      top = 7.55
    const row = (n: number, w: number, y: number, h: number): Gap[] =>
      Array.from({ length: n }, (_, i) => ({
        x: (w * (i + 0.5)) / n,
        y,
        w: 0.95,
        h,
        rise: 0.14,
        deep: 0.1,
        head: rubbed,
        high: 0.22,
        sill: 'stone:#a59c8b',
        fit: sashes(2),
      }))
    const face = (a: Vec2, b: Vec2, n: number, high = eaves) => {
      const w = Math.hypot(b[0] - a[0], b[1] - a[1])
      const gaps = n ? [...row(n, w, 1, 1.3), ...row(n, w, 3.6, 1.2)] : []
      wall(k, a, b, { foot, top: high, coat: stock, gaps }, (long) =>
        course(k, [0, long], 3.05, 0.15, rubbed, gaps)
      )
    }
    face([-0.1, 8.81], [0, 0], 2)
    face([0, 0], [2.31, 0], 0)
    face([6.95, -0.1], [13.74, 0], 3)
    face([13.74, 0], [13.51, 9.11], 2)
    face([13.51, 9.11], [-0.1, 8.81], 4)
    const out: Gap[] = [
      {
        x: 2.3,
        y: foot,
        w: 1,
        h: 2.15 - foot,
        deep: 0.14,
        head: rubbed,
        fit: doors({ paint: '#45566b', high: 2.1 - foot, frame: '#d9d5cb' }),
      },
      ...row(1, 4.6, 3.3, 1.1),
    ]
    wall(k, [2.36, -2.28], [6.97, -2.28], {
      foot,
      top: (w) => [
        [w, 4.75],
        [w / 2, 6.55],
        [0, 4.75],
      ],
      coat: stock,
      gaps: out,
    })
    wall(k, [2.33, 0], [2.36, -2.28], { foot, top: 4.75, coat: stock })
    wall(k, [6.97, -2.28], [6.95, 0], { foot, top: 4.75, coat: stock })
    hipped(k, slates, [-0.05, 13.62], [-0.05, 8.95], {
      eaves,
      top,
      hips: [2.7, 2.7],
      over: 0.25,
      tint: '#55585d',
    })
    saddle(k, slates, [4.66, -2.28], [4.66, 2.4], { half: 2.3, eaves: 4.75, top: 6.55, over: 0.2 })
    for (const [a, b] of [
      [
        [13.7, -0.2],
        [7, -0.3],
      ],
      [
        [13.6, 9.15],
        [0, 8.95],
      ],
    ] as [Vec2, Vec2][])
      gutter(k, b, a, 5.4)
  })
  return true
}
