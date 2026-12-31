import type { Vec2 } from '../../geo'
import {
  bar as aleBar,
  breweryMirror,
  cornerRoom,
  hearth,
  pendant,
  roundTable,
  settle,
} from '../blocks/petersfieldBars'
import type { Kit } from '../kit'
import { strip } from './barnabasChurch'
import { coat } from './homeFinish'
import {
  block,
  chimney,
  doors,
  hipped,
  inFront,
  pave,
  quad,
  ridge,
  saddle,
  sashes,
  slope,
  wall,
  type Gap,
} from './romseyLandmarkParts'
import type { P3 } from './placeParts'
import { bar, pub, pubHouse } from './romseyLandmarksPlan'
import { gutter, letters, lid, pipe, plate, run, shopfront } from './romseyShopParts'

// The Royal Standard at 292 Mill Road: white house of two storeys and an attic with a steep gable
// on curved braces, and a bar with dark timber and glazed bricks before it.
// Sources are in blocks/w134111534.ts.
const stucco = coat('render:#e4e1d9'),
  slates = coat('slate:#626466'),
  old = coat('brick:#a07a55'),
  red = coat('brick:#9a4f38'),
  glazed = coat('brick:#50242a'),
  timber = '#24241f',
  maroon = '#4c2629',
  frame = '#6a7272',
  gutters = '#26282a',
  lead = 'metal:#4a4c4e'
const foot = -0.3,
  [left, right] = pubHouse.u,
  [near, far] = pubHouse.d,
  eaves = 6.9,
  top = 10.7,
  mid = 2.31

const sash = (x: number, w = 1, y = 4.2, h = 1.72): Gap => ({
  x,
  y,
  w,
  h,
  deep: 0.13,
  sill: frame,
  lining: stucco,
  fit: sashes(2, frame),
})

function front(k: Kit) {
  const at = (u: number) => u - left
  wall(
    k,
    [left, near],
    [right, near],
    {
      foot: 3.4,
      top: eaves,
      coat: stucco,
      gaps: [sash(at(-3.02), 1.06), sash(at(-1.02), 1), sash(at(5.6), 0.95), sash(at(7.35), 0.95)],
    },
    (w) => {
      pipe(k, 0.12, 3.7, eaves - 0.2, gutters)
      pipe(k, w - 0.12, 3.7, eaves - 0.2, gutters)
    }
  )
  // Canted bay under the gable.
  const bay: Vec2[] = [
    [mid - 1.85, near],
    [mid - 0.92, near - 0.95],
    [mid + 0.92, near - 0.95],
    [mid + 1.85, near],
  ]
  for (let i = 0; i < 3; i++)
    wall(k, bay[i], bay[i + 1], {
      foot: 3.5,
      top: 6.05,
      coat: stucco,
      gaps: [{ ...sash(i === 1 ? 0.92 : 0.665, i === 1 ? 1 : 0.86), h: 1.62 }],
    })
  // Gable, which stands out over the bay.
  const half = 2.3,
    low = 6
  run(k, [mid - half, 0.3], [mid + half, 0.3], (w) => {
    const window: Gap = { ...sash(w / 2, 0.98, 7.05, 1.62), sill: maroon }
    wall(k, [0, 0], [w, 0], {
      foot: low,
      top: (n) => [
        [n, low + 0.2],
        [n / 2, top],
        [0, low + 0.2],
      ],
      coat: stucco,
      gaps: [window],
    })
  })
  const down = (x: number) => top - ((top - low - 0.2) / half) * Math.abs(x)
  // Soffit and the sides of the gable.
  k.box(mid, low - 0.02, -(0.3 + near) / 2, 2 * half, 0.06, near - 0.3, '#d8d5cc')
  for (const s of [-1, 1]) {
    const u = mid + s * half
    quad(k, [u, low, -near], [u, low, -0.3], [u, low + 0.22, -0.3], [u, low + 0.22, -near], stucco)
    quad(k, [u, low, -0.3], [u, low, -near], [u, low + 0.22, -near], [u, low + 0.22, -0.3], stucco)
  }
  k.at(mid, 0, -0.3, 0, () => {
    for (const s of [-1, 1]) {
      const at = (x: number, y: number): Vec2 => [s * x, y]
      const line = (points: Vec2[]) => (s < 0 ? points : [...points].reverse())
      // Slate edge, bargeboard and the carved boards inside it.
      strip(k, line([at(2.72, down(2.72)), at(0, top + 0.02)]), 0.05, 0.02, 0.4, gutters)
      strip(k, line([at(2.6, down(2.6) - 0.24), at(0, top - 0.26)]), 0.12, 0.2, 0.07, maroon)
      strip(
        k,
        line([at(0.12, 9.75), at(0.42, 9.45), at(0.72, 8.7), at(0.98, 8.35), at(1.18, 7.75), at(1.3, 7.5)]),
        0.07,
        0.16,
        0.07,
        maroon
      )
      strip(
        k,
        line([at(1.24, 8.1), at(1.12, 7.3), at(1.42, 6.75), at(1.86, 6.32), at(2.1, 5.95)]),
        0.075,
        0.16,
        0.08,
        maroon
      )
      strip(k, line([at(1.44, 7.62), at(1.3, 7.2), at(1.12, 7.3)]), 0.05, 0.17, 0.06, maroon)
      k.box(s * 2.12, 5.96, 0.14, 0.24, 0.26, 0.3, maroon)
      // Braces from the corner of the gable to the wall and to the bay.
      const brace = (from: P3, to: P3, sag: number) => {
        const n = 6
        let last = from
        for (let i = 1; i <= n; i++) {
          const t = i / n,
            bend = Math.sin((t * Math.PI) / 2)
          const p: P3 = [
            from[0] + (to[0] - from[0]) * bend,
            from[1] + (to[1] - from[1]) * (1 - Math.cos((t * Math.PI) / 2)) + sag * Math.sin(t * Math.PI),
            from[2] + (to[2] - from[2]) * bend,
          ]
          k.rod(...last, ...p, 0.065, maroon, 6)
          last = p
        }
      }
      brace([s * 2.12, 5.86, 0.12], [s * 2.2, 4.55, -1.66], -0.05)
      brace([s * 2.05, 5.86, 0.12], [s * 1.18, 4.75, -0.98], -0.05)
    }
  })
}

function roofs(k: Kit) {
  const over = 0.3,
    drop = eaves - ((top - eaves) / ((far - near) / 2)) * over
  hipped(k, slates, [left, right], [near, far], { eaves, top, hips: [0, 3.7], over, tint: '#54595f' })
  // Slopes of the gable run back into the main roof.
  const fall = (top - 6.2) / 2.3,
    back = (near + far) / 2
  for (const s of [-1, 1]) {
    const meet = (top - drop) / fall
    slope(
      k,
      slates,
      [mid + s * 2.72, 0.02, top - 2.72 * fall],
      [mid + s * 2.72, near - 0.02, top - 2.72 * fall],
      [mid + s * meet, near - over, drop],
      [mid, back, top],
      [mid, 0.02, top]
    )
  }
  ridge(k, [mid, 0.02, top], [mid, back, top], '#54595f', 0.08)
  gutter(k, [left - 0.05, near - over - 0.04], [mid - 2, near - over - 0.04], drop + 0.02, gutters)
  gutter(k, [mid + 2, near - over - 0.04], [right + 0.3, near - over - 0.04], drop + 0.02, gutters)
  gutter(k, [right + 0.3, near - 0.3], [right + 0.3, far + 0.3], drop + 0.02, gutters)
  // White stacks with corbelled heads of old brick.
  for (const [u, d, pots, thin] of [
    [left + 0.36, 3.55, 2, 0.62],
    [left + 0.36, 8.3, 2, 0.62],
    [right - 0.42, 3.75, 4, 0.66],
    [right - 0.42, 8.3, 3, 0.66],
  ])
    chimney(k, [u, d], [6.8, 11.9], [thin, 1.2], {
      shaft: stucco,
      cap: d < 5 ? old : red,
      head: 1.05,
      pots,
      pot: '#4b4642',
    })
}

/** Bar with its two splays. The door stands between the two windows of the front. */
function barFront(k: Kit) {
  const head = 2.92,
    high = 3.56
  const common = {
    floor: 0.02,
    foot,
    head,
    top: high,
    frame: timber,
    fascia: timber,
    sill: 0.98,
    riser: glazed.tint,
    transom: 2.28,
    // The canted windows share the same room as the centre pair.
    room: () => {},
  }
  // The curtains follow the angled frames, with upholstered window
  // seats behind them. Bar position and the hearth are estimates.
  k.at(0, common.floor, 0, 0, () => {
    const ceiling = head - common.floor
    cornerRoom(
      k,
      [
        [-3.38, -0.77],
        [-1.94, 1.02],
        [6.34, 1.02],
        [7.68, -0.77],
        [7.68, -5.75],
        [-3.38, -5.75],
      ],
      3,
      ceiling,
      '#b69270',
      '#785239'
    )
    k.at(2.94, 0, -5.68, 0, () => aleBar(k, 4.66, '#50332b', 6, 'BELGIAN BEER'))
    k.at(-1.45, 0, -5.67, 0, () => hearth(k, ceiling, '#8d5141'))
    k.at(6.38, 1.61, -5.68, 0, () => breweryMirror(k, 1.97, 'CRAFT ALE'))
    for (const x of [-0.08, 4.99]) {
      k.at(x, 0, 0.78, Math.PI, () => settle(k, 1.84, '#813a40'))
      k.at(x, 0, -0.38, 0, () => roundTable(k, '#653435'))
      pendant(k, x, -0.38, ceiling, 'metal:#b18041')
    }
    for (const x of [-2.22, 6.55]) {
      k.at(x, 0, -2.32, Math.PI / 2, () => roundTable(k, '#59705a'))
      pendant(k, x, -2.32, ceiling, '#74452d')
    }
  })
  const curtain = (list: number[]) => {
    for (const x of list) {
      k.box(x, 2.0, -0.12, 0.3, 1.8, 0.04, '#cfc7af')
      for (const s of [-0.09, 0.02, 0.11]) k.box(x + s, 2.0, -0.095, 0.035, 1.8, 0.02, '#ded7c2')
    }
  }
  // Battered base of the glazed bricks.
  const base = (l: number, r: number) => block(k, [l, r], [foot, 0.34], [0.03, 0.12], glazed)
  const face = (a: Vec2, b: Vec2, paint: (w: number) => void) => run(k, a, b, paint)
  face(bar[1], bar[2], (w) => {
    shopfront(k, {
      ...common,
      span: [0, w],
      units: [
        { w: 0.2, kind: 'solid' },
        { w: w - 0.42, kind: 'glass', lights: 2 },
        { w: 0.22, kind: 'solid' },
      ],
    })
    base(0, w)
    curtain([0.5, w - 0.5])
  })
  face(bar[2], bar[3], (w) => {
    // Keep the narrower panelled pair and its transom between the two
    // shopfronts. Carry the fascia across the opening above the light.
    for (const [a, b, left, right] of [
      [0, 3.895, 0.24, 0.355],
      [5.095, w, 0.355, 0.24],
    ])
      shopfront(k, {
        ...common,
        span: [a, b],
        units: [
          { w: left, kind: 'solid' },
          { w: b - a - left - right, kind: 'glass', lights: 3 },
          { w: right, kind: 'solid' },
        ],
      })
    const door: Gap = { x: 4.495, y: 0.02, w: 1.2, h: head - 0.1, deep: -0.02 }
    k.box(door.x, (high + head - 0.08) / 2, -0.05, door.w, high - head + 0.08, 0.38, timber)
    k.box(door.x, high + 0.03, -0.03, door.w, 0.07, 0.5, 'metal:#4b4a48')
    k.box(door.x, foot / 2, 0.04, door.w, 0.04 - foot, 0.206, timber)
    k.at(0, 0, 0.1, 0, () =>
      doors({
        paint: '#33302f',
        frame: timber,
        leaves: 2,
        high: 2.12,
        light: plate,
        glazed: plate,
      })(k, door)
    )
    base(0, 3.82)
    base(5.17, w)
    curtain([0.5, 3.25, 5.75, w - 0.5])
    letters(
      k,
      'THE ROYAL STANDARD',
      [4.55, (head + high) / 2 + 0.03, 0.145],
      [3.7, 0.42],
      [timber, '#c79a3e'],
      {
        weight: 400,
        font: 'Georgia,Times New Roman,serif',
        height: 0.74,
        tracking: 0.03,
      }
    )
    for (const x of [1.9, 7.6]) {
      k.rod(x, high - 0.02, 0.14, x, high + 0.02, 0.42, 0.012, gutters, 5)
      k.box(x, high - 0.02, 0.44, 0.5, 0.06, 0.09, gutters)
    }
  })
  face(bar[3], bar[4], (w) => {
    shopfront(k, {
      ...common,
      span: [0, w],
      units: [
        { w: 0.22, kind: 'solid' },
        { w: w - 0.42, kind: 'glass', lights: 2 },
        { w: 0.2, kind: 'solid' },
      ],
    })
    base(0, w)
    curtain([0.5, w - 0.5])
    ;['CRAFT ALE', '&', 'BELGIAN BEER'].forEach((text, i) =>
      letters(k, text, [w / 2, high - 0.13 - i * 0.18, 0.145], [1.5, 0.17], [timber, '#c79a3e'], {
        weight: 500,
        height: 0.8,
      })
    )
  })
  // White returns to the house.
  for (const [a, b] of [
    [bar[0], bar[1]],
    [bar[4], bar[5]],
  ])
    wall(k, a, b, { foot, top: high + 0.02, coat: stucco }, (w) =>
      k.box(w / 2, high + 0.03, -0.08, w, 0.07, 0.4, lead)
    )
  lid(k, bar, high + 0.055, lead)
}

export function paintRoyalStandard(k: Kit) {
  inFront(k, pub, () => {
    pave(k, [-4.1, 9.6], [-2, 5], 'flags:#b9b2a4')
    front(k)
    roofs(k)
    barFront(k)
    const gableTop = (w: number): Vec2[] => [
      [w, eaves],
      [w / 2, top],
      [0, eaves],
    ]
    // Shoulders beside the bar, then the ends and the yard side.
    wall(k, [left, near], [bar[0][0], near], { foot, top: 3.6, coat: stucco })
    wall(k, [bar[5][0], near], [right, near], { foot, top: 3.6, coat: stucco })
    wall(k, [left, far], [left, near], { foot, top: gableTop, coat: stucco })
    wall(
      k,
      [right, near],
      [right, far],
      { foot, top: eaves, coat: stucco, gaps: [sash(4.3, 0.9), sash(6.6, 0.9)] },
      (w) => {
        pipe(k, 0.15, foot, eaves - 0.2, gutters)
        pipe(k, w - 0.15, foot, eaves - 0.2, gutters)
      }
    )
    const [, r, end] = pubHouse.wing,
      split = -1.2
    wall(k, [right, far], [r, far], {
      foot,
      top: eaves,
      coat: stucco,
      gaps: [
        sash(1.4, 0.9),
        sash(3.8, 0.9),
        sash(3.8, 1.1, 1.0, 1.3),
        { x: 1.4, y: 0.02, w: 0.95, h: 2.08, deep: 0.1, fit: doors({ paint: '#3a3f42', high: 2.05, frame }) },
      ],
    })
    wall(k, [r, far], [left, far], { foot: 5.4, top: eaves, coat: stucco })
    // Wing to the yard.
    wall(k, [r, far], [r, end], {
      foot,
      top: 6.35,
      coat: stucco,
      gaps: [sash(1.7, 0.9, 3.7, 1.4), sash(4, 0.9, 3.7, 1.4), sash(2.8, 1.1, 1, 1.2)],
    })
    wall(k, [r, end], [split, end], {
      foot,
      top: (w) => [
        [w, 6.35],
        [w / 2, 8.45],
        [0, 6.35],
      ],
      coat: stucco,
      gaps: [sash(2.05, 0.95, 3.6, 1.4)],
    })
    wall(k, [split, end], [left, end], { foot, top: 5.7, coat: stucco, gaps: [sash(1.4, 0.8, 3.5, 1.2)] })
    wall(k, [split, end], [split, far], { foot: 5.6, top: 6.35, coat: stucco })
    wall(k, [left, end], [left, far], { foot, top: 5.7, coat: stucco })
    lid(
      k,
      [
        [left, far],
        [split, far],
        [split, end],
        [left, end],
      ],
      5.68,
      lead
    )
    saddle(k, slates, [(split + r) / 2, far - 1.4], [(split + r) / 2, end], {
      half: (r - split) / 2,
      eaves: 6.35,
      top: 8.45,
      over: 0.2,
      ends: [0, 0.12],
    })
  })
  return true
}
