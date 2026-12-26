import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { elevation, opening, panel, sheet } from '../blocks/botolphMasonry'
import { archRing, guard, outline, pitch, roundHead } from './jesusLaneHouses'
import { houseFront, rear } from './victoriaPlan'
import { footing } from './victoriaRow'
import {
  architrave,
  both,
  doorCase,
  downpipe,
  flank,
  flowers,
  front,
  leaf,
  pane,
  rearWall,
  saddle,
  stack,
  white,
  type Light,
  type Section,
} from './victoriaParts'

// Victoria House, No 1, and the gabled No 1A beside it.
// Kite Conservation Area Appraisal, page 69 (2014).
// https://democracy.cambridge.gov.uk/documents/s22224/Kite%20Appendix%202_CAA.pdf
// https://www.geograph.org.uk/photo/856799 (23 June 2008), https://www.geograph.org.uk/photo/1131378
// (23 December 2008) and https://www.geograph.org.uk/photo/7818047 (July 2023)
// The paint, the plank door and the rear follow an estate agent's views of 2025. In
// 2008 the house was dark blue. The range behind it is not on the map: its plan and
// heights come from those views and the 2022 height survey.
const mauve = 'paintedStock:#a19b9a',
  gault = 'stock:#d0cabb',
  cream = 'paintedStock:#ebe5d6',
  slateBlue = '#343b46'

export function victoriaHouse(k: Kit, site: Feature) {
  const p = site.points
  elevation(k, site, p[3], p[0], (W, base, grade) => {
    if (k.scope === 'district') footing(k, W)
    // A narrow yard passage stands on the left of the front.
    const { passage: left, door: middle, tubs } = houseFront,
      w = W - left,
      eaves = 9.5
    const roof: Section = [
      [0, eaves],
      [3.1, 11.25],
      [6.1, 9.4],
    ]
    k.at(-W / 2 + left / 2, 0, 0, 0, () => {
      const high = 2.85
      front(k, left, base, high, gault, [], [opening(0.06, 0.9, base, 2.15, 0.12)])
      k.box(0.06, 1.1, -0.1, 0.9, 2.1, 0.06, '#5b3524')
      for (const u of [-0.2, 0.32]) k.box(u, 1.1, -0.06, 0.02, 2.05, 0.02, '#3c2217')
      k.box(0.06, 2.2, -0.02, 1.1, 0.12, 0.12, 'stone:#a59c8b')
      // Glazed lean-to over the passage, falling towards No 1A.
      for (const [u, h] of [
        [-0.32, 0.36],
        [0.3, 0.62],
      ])
        panel(k, u, high + h / 2, -0.04, 0.5, h, 'glass:#59626a')
      sheet(
        k,
        [-left / 2, high + 0.3, 0.05],
        [left / 2, high + 0.95, 0.05],
        [left / 2, high + 0.95, -4],
        [-left / 2, high + 0.3, -4],
        'metal:#6d7276'
      )
      k.box(0, high + 0.63, 0.03, 1.42, 0.09, 0.09, 'metal:#5b6064', 0, 0, 0.47)
      k.box(0, high + 0.02, 0, left, 0.07, 0.12, white)
      rearWall(k, -left / 2, left / 2, 6.1, 6.1, base, high, gault)
      // Its side wall behind the end of No 1A.
      flank(
        k,
        'l',
        -left / 2,
        base,
        [
          [4.7, high],
          [6.1, high],
        ],
        gault
      )
    })
    k.at(left / 2, 0, 0, 0, () => {
      const l = -w / 2,
        r = w / 2
      const at = (u: number) => l + (u / 7.1) * w
      const upper: Light[] = [1.74, 5.16].flatMap((u, i) => [
        {
          x: at(u),
          w: 0.98,
          sill: 3.75,
          head: 5.42,
          dress: 'none' as const,
          glass: i ? 'glass:#6c7376' : 'glass:#8d9291',
        },
        { x: at(u), w: 0.98, sill: 7.42, head: 9.02, dress: 'none' as const },
      ])
      const low: Light = { x: at(4.88), w: 1.14, sill: 0.86, head: 2.76, dress: 'none', glass: 'glass:#454c52' }
      front(k, w, base, eaves, mauve, [...upper, low])
      for (const { x, w: wide, sill, head } of upper) {
        const o = opening(x, wide, sill, head)
        // Plain painted bands frame each window and drop below its sill.
        for (const s of both)
          k.box(
            x + s * (wide / 2 + 0.13),
            (sill + head) / 2 - 0.06,
            0.03,
            0.26,
            head - sill + 0.36,
            0.06,
            white
          )
        k.box(x, head + 0.15, 0.03, wide + 0.52, 0.32, 0.06, white)
        guard(k, { ...o, head: head - 0.1 })
      }
      for (const y of [3.52, 7.2]) k.box(0, y, 0.03, w + 0.02, 0.13, 0.08, white)
      // The cornice over the first floor ends above the right-hand window.
      const end = at(6.05)
      k.box((l + end) / 2, 5.86, 0.05, end - l, 0.2, 0.12, white)
      k.box((l + end) / 2, 6.0, 0.13, end - l + 0.06, 0.09, 0.3, white)
      k.box((l + end) / 2, 6.09, 0.1, end - l + 0.12, 0.07, 0.36, 'metal:#5d6469', 0.3)
      // Oval name plate between the windows. Its lettering could not be read.
      k.ball(at(3.47), 4.85, 0.01, 0.29, 0.19, 0.04, '#23211f')
      k.ball(at(3.47), 4.85, 0.02, 0.24, 0.145, 0.045, '#4b4743')
      // Door in a boarded screen between two slit lights, all in a painted case.
      const x = l + middle * w,
        foot = grade(x) + 0.1
      const o = opening(x, 2.2, foot, 2.92, 0.1)
      k.box(x, (foot + 2.92) / 2, 0.03, 2.2, 2.92 - foot, 0.06, slateBlue)
      for (let i = 0; i < 9; i++) k.box(x + (i - 4) * 0.25, 2.75, 0.065, 0.02, 0.32, 0.02, '#262b33')
      doorCase(k, o, grade(x) + 0.02, 0.36, 0.12)
      leaf(k, x, foot + 0.02, 0.9, 2.36 - foot, 0.09, 'enamel:#a51f33', 'plank')
      for (const s of both) {
        k.box(x + s * 0.51, (foot + 2.42) / 2, 0.08, 0.08, 2.42 - foot, 0.08, slateBlue)
        k.box(x + s * 0.78, 1.56, 0.07, 0.3, 1.66, 0.04, '#20252d')
        panel(k, x + s * 0.78, 1.56, 0.095, 0.2, 1.54, 'glass:#b9bdb8')
        // Clipped trees in tubs either side of the door.
        const u = x + s * tubs.apart,
          z = tubs.out
        k.box(u, grade(u) + 0.2, z, 0.32, 0.4, 0.32, '#4a4d50')
        k.rod(u, 0.35, z, u, 0.8, z, 0.03, '#5c4634', 5)
        k.ball(u, 1.02, z, tubs.wide / 2, 0.34, tubs.wide / 2, '#56703a')
      }
      k.box(x, foot + 1.02, 0.13, 0.24, 0.05, 0.03, 'metal:#cbab66')
      k.box(x, grade(x) + 0.02, 0.16, 2.3, 0.14, 0.3, 'stone:#a59c8b')
      k.box(x, 2.62, 0.2, 0.17, 0.3, 0.17, 'glass:#c5c0ae')
      k.box(x, 2.8, 0.16, 0.2, 0.05, 0.26, 'metal:#33383a')
      // Case, brackets and pediment round the street window.
      const g = opening(low.x, low.w, low.sill, low.head)
      architrave(k, g, 0.2)
      for (const s of both) k.box(g.x + s * 0.66, 2.98, 0.12, 0.18, 0.32, 0.22, white)
      k.box(g.x, 3.17, 0.15, 1.78, 0.09, 0.32, white)
      for (const s of both) k.box(g.x + s * 0.4, 3.3, 0.1, 0.84, 0.07, 0.22, white, 0, 0, -s * 0.12)
      k.box(g.x, 3.35, 0.12, 0.3, 0.16, 0.2, white)
      flowers(k, g.x, low.sill + 0.02, 1.0, 1)
      guard(k, { ...g, w: 1.1 })
      downpipe(k, r - 0.05, 0, grade(r), eaves - 0.05)

      flank(k, 'l', l, base, roof, 'plaster:#8b8883')
      flank(k, 'r', r, base, roof, mauve)
      // Two small lights in the rendered west flank.
      k.at(l, 0, -3.1, -Math.PI / 2, () => {
        for (const [u, y] of [
          [-0.9, 8.2],
          [1.1, 5.4],
        ]) {
          k.box(u, y, 0.02, 0.6, 0.8, 0.06, white)
          panel(k, u, y, 0.055, 0.46, 0.66, 'glass:#39434b')
        }
      })
      rearWall(k, l, r, 6.1, 6.1, base, 9.4, cream, [
        { x: 1.9, w: 1.1, sill: 7, head: 8.7, glaze: 'plain' },
        { x: 0.4, w: 0.8, sill: 7.1, head: 8.6, glaze: 'plain' },
        { x: 1.5, w: 1.7, sill: 3.3, head: 5.6, glaze: 'two' },
      ])
      saddle(k, l, r, roof)
      // Stacks in and behind the east party wall.
      stack(k, r - 0.38, -3.3, 0.72, 1.9, 9.2, 12.9, gault, 'bb', 0.5)
      behind(k, -left - w / 2, base)
    })
  })
  return true
}

/** Three-storey wing, low link and gabled studio in a line behind No 1. */
function behind(k: Kit, shift: number, base: number) {
  // Stations of the plan count from the left end of the mapped front.
  const u = (s: number) => s + shift
  const { tall, low, studio } = rear
  const box = (
    { from, to, front: d, back }: (typeof rear)['tall'],
    sides: [string, string],
    left: number,
    right: number,
    ridge?: number
  ) => {
    const l = u(from),
      r = u(to),
      m = (l + r) / 2
    flank(
      k,
      'l',
      l,
      base,
      [
        [d, left],
        [back, left],
      ],
      sides[0]
    )
    flank(
      k,
      'r',
      r,
      base,
      [
        [d, right],
        [back, right],
      ],
      sides[1]
    )
    const top: [number, number][] =
      ridge === undefined
        ? [
            [0, right],
            [r - l, left],
          ]
        : [
            [0, right],
            [(r - l) / 2, ridge],
            [r - l, left],
          ]
    return { l, r, m, top }
  }
  // The tall wing keeps one slope, up to a wall of flues on the garden side.
  const a = box(tall, [cream, gault], 8.1, 9.75)
  k.at(a.m, 0, -tall.back, Math.PI, () => outline(k, a.r - a.l, base, a.top, gault))
  k.at(0, 0, 0, 0, () => roofAcross(k, a.l, a.r, tall.front - 0.1, tall.back + 0.08, 8.1, 9.75))
  stack(k, a.r - 0.45, -tall.back + 0.5, 0.95, 0.85, 7, 12, gault, 'r', 0.5)
  k.at(a.l, 0, -(tall.front + tall.back) / 2, -Math.PI / 2, () => {
    for (const [x, sill, head] of [
      [0.8, 6.3, 7.7],
      [0.8, 3.6, 5],
      [-1.3, 3.5, 4.6],
    ]) {
      const o = opening(x, 0.85, sill, head, 0.02)
      k.box(x, (sill + head) / 2, 0.02, 0.95, head - sill + 0.1, 0.05, '#a9b7ae')
      k.at(0, 0, 0.07, 0, () => pane(k, o, 'plain'))
    }
  })
  const b = box(low, [cream, gault], 4.7, 4.9, 5.7)
  for (const s of both) {
    const e = s < 0 ? b.l : b.r
    ridgeSlope(k, e, b.m, low.front, low.back, s < 0 ? 4.7 : 4.9, 5.7)
  }
  k.at(b.r, 0, -(low.front + low.back) / 2, Math.PI / 2, () => {
    for (const [x, w, sill, head] of [
      [-1.2, 1, 3.1, 4.2],
      [0.7, 1.1, 3.1, 4.2],
      [1.9, 0.5, 2.9, 4.3],
      [-0.4, 1.1, 0.9, 2.2],
    ]) {
      k.box(x, (sill + head) / 2, 0.02, w + 0.1, head - sill + 0.1, 0.05, '#3a4644')
      panel(k, x, (sill + head) / 2, 0.05, w - 0.06, head - sill - 0.06, 'glass:#4d5a63')
    }
  })
  // The studio ends in a brick gable with one great round-headed window.
  const c = box(studio, ['paintedStock:#efede6', gault], 4.6, 4.6, 6.5)
  const wide = c.r - c.l
  for (const s of both) ridgeSlope(k, s < 0 ? c.l : c.r, c.m, studio.front, studio.back, 4.6, 6.5)
  k.at(c.m, 0, -studio.front, 0, () => outline(k, wide, base, c.top, gault))
  k.at(c.m, 0, -studio.back, Math.PI, () => {
    const spring = 3.7,
      half = 1.2
    front(k, wide, base, 4.6, gault, [], [opening(0, 2 * half, base, 4.6, 0.14)])
    outline(
      k,
      wide,
      4.6,
      [
        [0, 4.6],
        [wide / 2, 6.5],
        [wide, 4.6],
      ],
      gault
    )
    // Brick fills the corners beside the arch below the gable.
    roundHead(k, 0, spring, half, 0.9, 0.14, gault, gault)
    archRing(k, 0, spring, half, 0.9, 0.24, 0.008, 'stock:#e4dcc6')
    panel(k, 0, (2.2 + spring) / 2, -0.13, 2 * half, spring - 2.2, 'glass:#5b6973')
    const n = 12
    for (let i = 0; i < n; i++) {
      const q = (j: number): [number, number, number] => [
        half * Math.cos((j * Math.PI) / n),
        spring + 0.9 * Math.sin((j * Math.PI) / n),
        -0.13,
      ]
      k.tri([0, spring, -0.13], q(i), q(i + 1), 'glass:#5b6973')
      const [x, y] = q(i)
      if (i % 3 === 0 && i) k.rod(0, spring, -0.11, x, y, -0.11, 0.022, '#22282d', 4)
    }
    for (const x of [-0.6, 0, 0.6]) k.box(x, (2.2 + spring) / 2, -0.11, 0.045, spring - 2.2, 0.04, '#22282d')
    for (const y of [2.2, 2.95, spring]) k.box(0, y, -0.11, 2 * half, 0.05, 0.04, '#22282d')
    // Glazed doors between two side lights below it.
    k.box(0, 1.05, -0.12, 2 * half, 2.3, 0.06, '#c8d4ca')
    for (const [x, w, low2, high2] of [
      [-0.3, 0.38, 0.35, 1.95],
      [0.3, 0.38, 0.35, 1.95],
      [-0.88, 0.42, 1.0, 1.95],
      [0.88, 0.42, 1.0, 1.95],
    ])
      panel(k, x, (low2 + high2) / 2, -0.085, w, high2 - low2, 'glass:#6d7a80')
    for (const s of both) k.ball(s * 1.45, 2.35, 0.16, 0.12, 0.12, 0.12, '#efece2')
  })
  stack(k, c.r - 0.4, -studio.front - 0.45, 0.6, 0.7, 4, 7.1, gault, 'r', 0.35)
}
/** A single slope from a low left side to a high right side. */
function roofAcross(k: Kit, l: number, r: number, near: number, far: number, low: number, high: number) {
  k.at(0, 0, 0, 0, () => {
    const fall = (high - low) / (r - l)
    turned(k, l - 0.14, low - 0.14 * fall + 0.05, r + 0.05, high + 0.05, near, far)
    k.box(l - 0.16, low - 0.03, -(near + far) / 2, 0.12, 0.1, far - near, 'metal:#2c2b29')
  })
}
function ridgeSlope(k: Kit, eave: number, ridge: number, near: number, far: number, low: number, high: number) {
  const s = Math.sign(ridge - eave),
    fall = (high - low) / Math.abs(ridge - eave)
  turned(k, eave - s * 0.14, low - 0.14 * fall + 0.05, ridge, high + 0.05, near - 0.05, far + 0.08)
  k.box(eave - s * 0.16, low - 0.03, -(near + far) / 2, 0.12, 0.1, far - near, 'metal:#2c2b29')
}
// A roof pitched across the house instead of along it. Rows of slates run level.
function turned(k: Kit, x: number, y: number, u: number, v: number, near: number, far: number) {
  const mid = (near + far) / 2,
    half = (far - near) / 2,
    s = Math.sign(u - x)
  k.at(x, 0, -mid, s > 0 ? -Math.PI / 2 : Math.PI / 2, () =>
    pitch(k, -half, half, [0, y], [-Math.abs(u - x), v])
  )
}

/** Robert Peel House, a former outbuilding with its gable to the street. */
export function robertPeelHouse(k: Kit, site: Feature) {
  const p = site.points
  const lime = 'paintedStock:#efeee9',
    eaves = 4.4,
    ridge = 5.45
  elevation(k, site, p[3], p[0], (w, base, grade) => {
    if (k.scope === 'district') footing(k, w)
    const deep = 4.9,
      open = 4.4
    const bottom = grade(0) + 0.04
    front(
      k,
      w,
      base,
      eaves,
      lime,
      [{ x: 0.05, w: 1.05, sill: 2.92, head: 4.3, dress: 'none', glass: 'glass:#39434b' }],
      [opening(0, open, base, 2.4, 0.1)]
    )
    outline(
      k,
      w,
      eaves,
      [
        [0, eaves],
        [w / 2, ridge],
        [w, eaves],
      ],
      lime,
      'metal:#33383a'
    )
    // Fascia, then five folding leaves with a door on the right.
    k.box(0, 2.24, -0.02, open, 0.3, 0.14, '#ece9e1')
    k.box(0, 2.42, 0.02, open + 0.16, 0.07, 0.16, '#ece9e1')
    k.sign(-0.1, 2.24, 0.054, 2.1, 0.24, 'Robert Peel House', 'transparent', '#7d8ea6', 0, {
      font: 'Georgia, serif',
      height: 0.72,
      border: false,
      pixelsPerMetre: 420,
    })
    for (const s of both)
      k.sign(s * 1.95, 2.24, 0.054, 0.24, 0.2, '1a', 'transparent', '#7d8ea6', 0, {
        font: 'Georgia, serif',
        height: 0.7,
        border: false,
        pixelsPerMetre: 420,
      })
    const n = 6
    for (let i = 0; i < n; i++) {
      const wide = open / n,
        x = (i + 0.5) * wide - open / 2,
        door = i === n - 1
      const sill = door ? 1.05 : 0.95
      k.box(x, (bottom + 2.1) / 2, -0.08, wide - 0.02, 2.1 - bottom, 0.05, '#eeece5')
      panel(k, x, (sill + 2) / 2, -0.05, wide - 0.2, 2 - sill, i % 2 ? 'glass:#c3c5bd' : 'glass:#b3b8b4')
      k.box(x, (bottom + sill) / 2, -0.05, wide - 0.2, sill - bottom - 0.22, 0.02, '#dedcd4')
      k.box(x - wide / 2, (bottom + 2.1) / 2, -0.045, 0.025, 2.1 - bottom, 0.03, '#c9c7bf')
      if (door) k.box(x, 0.86, -0.03, 0.24, 0.05, 0.03, 'metal:#b7b2a4')
    }
    k.box(0, bottom - 0.02, 0.02, open + 0.1, 0.12, 0.26, 'stone:#a59c8b')
    downpipe(k, w / 2 - 0.05, 0, grade(w / 2), eaves)
    const l = -w / 2,
      r = w / 2
    for (const s of both) {
      flank(
        k,
        s < 0 ? 'l' : 'r',
        s < 0 ? l : r,
        base,
        [
          [0, eaves],
          [deep, eaves],
        ],
        s < 0 ? lime : gault
      )
      ridgeSlope(k, s < 0 ? l : r, 0, -0.02, deep, eaves, ridge)
    }
    k.box(0, ridge + 0.08, -deep / 2, 0.2, 0.08, deep + 0.1, 'slate:#6d6e72')
    k.at(0, 0, -deep, Math.PI, () => {
      front(k, w, base, eaves, lime, [
        { x: -1, w: 0.9, sill: 2.7, head: 3.9, glaze: 'two', dress: 'none' },
        { x: 1.1, w: 1.1, sill: 1, head: 2.2, glaze: 'two', dress: 'none' },
      ])
      outline(
        k,
        w,
        eaves,
        [
          [0, eaves],
          [w / 2, ridge],
          [w, eaves],
        ],
        lime
      )
    })
  })
  return true
}
