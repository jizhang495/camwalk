import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { bushes, parapet, porch, rooms, terrace } from '../regional/economicsPlan'
import {
  aluminium,
  beam,
  black,
  blind,
  brick,
  concrete,
  coping,
  dim,
  doors,
  glass,
  glazing,
  ledge,
  level,
  light,
  oriel,
  seam,
  shade,
  slab,
  slot,
  steel,
  topStorey,
  wall,
  windows,
  zinc,
  type Windows,
} from '../regional/economicsFronts'
import { along } from '../regional/sidgwickFronts'
import { shrub } from '../regional/sidgwickPlanting'
import { settingGround } from '../regional/sidgwickSettingGround'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// South part of the Austin Robinson Building, up to the covered space. The south
// end and the side towards the car park and the terrace follow the photographs
// listed in regional/economicsFronts.ts. No view of the west side south of the
// covered space was found. Its windows repeat the pattern of the east side, and its
// oriel stands where the 2022 surface shows one.

// Windows of the two upper floors of the court side, measured from the south end.
const third: Windows = [
  [4.06, 'wide+slim'],
  [7.38, 'wide'],
  [9.7, 'slim+wide'],
  [13.05, 'slim'],
  [14.6, 'slim+wide'],
  [17.98, 'slim'],
  [19.5, 'slim+slim'],
  [22.15, 'wide'],
  [24.6, 'slim+wide'],
  [28, 'slim'],
  [36.9, 'slim+wide'],
  [40.3, 'wide'],
]
const second: Windows = [
  [4.8, 'slim+wide'],
  [8.93, 'wide+slim'],
  [12.32, 'slim'],
  [13.88, 'wide+slim'],
  [17.3, 'slim'],
  [18.88, 'wide+slim'],
  [22.35, 'slim'],
  [23.92, 'wide+slim'],
  [27.5, 'wide'],
  [36.6, 'wide+slim'],
  [39.9, 'slim'],
  [41.4, 'slim'],
]
const tower = { from: 30.4, to: 35.3, out: 1.28 }
/** Corner of black steel beside the last window of the end wall, on each upper floor. */
const corners: [number, number][] = [
  [-2.8, -1.2],
  [-5.5, -3.95],
  [-8.3, -6.5],
]

function eastSide(k: Kit, w: number, foot: number, door: number) {
  slab(k, 0, level.soffit, 0, w, -level.soffit, 0.2, brick)
  slab(k, 0, foot, 0, w, level.soffit - foot, 0.2, brick)
  coping(k, w)
  windows(k, third, level.third)
  windows(k, second, level.second, 1)
  oriel(k, 3.57, 2.15, level.oriel, 1, { lights: 1, rail: true })
  light(k, 7.5, level.tall, 1.48)
  oriel(k, 10.75, 15.3, level.oriel, 3, { rail: true })
  light(k, 28.05, level.tall, 1.4, 1)
  windows(
    k,
    [
      [37.3, 'slim+wide'],
      [40.3, 'wide'],
    ],
    level.first
  )

  // The beam is deeper here than round the rest of the building. Long low
  // windows are cut into its lower edge.
  const low = -10.9,
    sill = -10.86,
    top = -10.25
  beam(k, -0.035, w + 0.035, top, level.band)
  const strips: [number, number][] = [
    [0.57, 5.2],
    [5.8, 8.85],
    [12.75, 21.35],
    [25.2, 29.9],
  ]
  // North of the tower it ends level with the heads of the windows.
  let x = -0.035
  for (const [l, r] of [...strips, [36.2, 36.2]]) {
    beam(k, x, l - x, low, top)
    x = r
  }
  for (const [l, r] of strips) {
    slab(k, l, sill, 0.012, r - l, top - sill, 0.05, dim)
    slab(k, l, sill - 0.05, 0.05, r - l, 0.05, 0.09, black)
    slab(k, l, top - 0.05, 0.03, r - l, 0.05, 0.06, black)
    const n = Math.round((r - l) / 1.6)
    for (let i = 0; i <= n; i++)
      k.box(l + ((r - l) * i) / n, (sill + top) / 2, 0.02, 0.06, top - sill, 0.05, black)
  }
  // Slots between the brick piers below the long strip.
  for (const u of [15.05, 16.75, 18.45, 20.15]) {
    slab(k, u - 0.07, foot, 0.012, 0.14, sill - foot, 0.04, black)
    slab(k, u - 0.14, sill, 0.045, 0.28, top - sill, 0.06, concrete)
  }
  // Double steel door of the store, with a red bar across it in June 2000.
  slab(k, 9.57, foot, 0.02, 2.35, -11.3 - foot, 0.05, black)
  slab(k, 9.5, -11.34, 0.07, 2.49, 0.34, 0.1, black)
  slab(k, 9.72, door + 0.04, 0.05, 1.02, -11.5 - door, 0.04, 'metal:#33383b')
  slab(k, 10.77, door + 0.04, 0.05, 1.02, -11.5 - door, 0.04, 'metal:#33383b')
  k.box(10.75, door + 0.95, 0.075, 1.5, 0.09, 0.05, 'enamel:#b5402f')

  // Stair tower with a glazed slot in its south flank. It stands forward of the
  // wall from the first floor up. Its lower end was hidden by a tree.
  const { from, to, out } = tower
  // The concrete round its foot also forms the underside, so the brick ends just above that.
  const underneath = level.soffit + 0.02
  k.box((from + to) / 2, underneath / 2, out / 2 - 0.05, to - from, -underneath, out + 0.1, brick)
  slab(k, from - 0.02, -0.03, out + 0.03, to - from + 0.04, 0.07, out + 0.6, black)
  slab(k, from - 0.035, level.soffit, out + 0.035, to - from + 0.07, level.band - level.soffit, out, concrete)
  slab(k, from + 0.3, foot, 0.012, to - from - 0.6, level.soffit - foot, 0.05, shade)
  slab(k, from + 0.6, -12.7, 0.05, 1.7, 1.9, 0.06, black)
  for (let i = 0; i < 9; i++) slab(k, from + 0.65, -12.62 + i * 0.2, 0.08, 1.6, 0.05, 0.05, 'metal:#3c4246')
  k.at(from, 0, 0, -Math.PI / 2, () => slot(k, 0, 0, 0.92, -9.85, -0.6))
}

function southEnd(k: Kit, w: number, foot: number) {
  slab(k, 0, foot, 0, w, -foot, 0.2, brick)
  coping(k, w)
  // One pair of wide lights on each floor, tallest on the first.
  for (const [low, high] of [level.third, level.second, [-9.15, -6.7]]) {
    light(k, 3.32, [low, high], 1.42, 1)
    light(k, 4.96, [low, high], 1.42)
    slab(k, 4.74, low - 0.03, 0.03, 0.22, high - low + 0.03, 0.06, black)
  }
  for (const [low, high] of corners) {
    light(k, 0.42, [low, high], 0.64)
    light(k, w - 1.02, [low, high], 0.64, 2)
    slab(k, w - 0.38, low, 0.045, 0.425, high - low, 0.42, steel)
    slab(k, w - 0.38, high - 0.16, 0.055, 0.435, 0.16, 0.43, black)
    slab(k, w - 0.38, low - 0.045, 0.06, 0.44, 0.045, 0.44, black)
    slab(k, -0.045, low, 0.045, 0.465, high - low, 0.42, steel)
    slab(k, -0.055, high - 0.16, 0.055, 0.475, 0.16, 0.43, black)
  }
  beam(k, -0.035, w + 0.07, -10.9, -10.2)
  beam(k, w - 0.62, 0.655, -10.2, level.band)
  beam(k, -0.035, 0.62, -10.2, level.band)
  for (const [x, wide] of [
    [0.25, 1.05],
    [3.15, 1.75],
    [7.35, 1.15],
  ]) {
    slab(k, x, -12.65, 0.02, wide, 0.62, 0.05, dim)
    glazing(k, x, -12.65, 0.04, wide, 0.62, wide > 1.5 ? [wide / 2] : [], [], { tint: black, pane: dim })
  }
  // Balcony of the top floor on two brackets.
  const l = 2.75,
    r = 6.75,
    out = 1.05
  slab(k, l, -0.52, out, r - l, 0.1, out, shade)
  slab(k, l, -0.42, out + 0.02, r - l, 0.36, 0.06, steel)
  for (const x of [l, r - 0.06]) slab(k, x, -0.42, out, 0.06, 0.36, out, steel)
  for (const x of [l + 0.5, r - 0.6]) k.rod(x, -1.3, 0.02, x, -0.5, out * 0.75, 0.03, black, 6)
  const top = 0.72
  for (let i = 0; i <= 30; i++)
    slab(k, l + ((r - l) * i) / 30 - 0.01, -0.1, out - 0.02, 0.02, top + 0.1, 0.02, black)
  for (const x of [l + 0.01, r - 0.03])
    for (let i = 1; i < 7; i++) slab(k, x, -0.1, (out * i) / 7, 0.02, top + 0.1, 0.02, black)
  slab(k, l, top, out, r - l, 0.045, 0.05, black)
  for (const x of [l, r - 0.05]) slab(k, x, top, out, 0.05, 0.045, out, black)
  // Bracket lamp and its cable at the corner.
  k.rod(w - 0.7, -10.05, 0.05, w - 0.7, -13, 0.05, 0.022, 'metal:#5a5f61', 6)
  k.rod(w - 0.7, -10.05, 0.05, w - 0.95, -9.95, 0.3, 0.022, 'metal:#5a5f61', 6)
}

function westSide(k: Kit, w: number, foot: number) {
  slab(k, 0, foot, 0, w, -foot, 0.2, brick)
  coping(k, w)
  const upper: Windows = [
    [0.9, 'wide'],
    [3.3, 'slim+wide'],
    [6.7, 'slim'],
    [8.3, 'wide+slim'],
    [11.7, 'wide'],
    [14.1, 'slim+slim'],
    [16.7, 'slim+wide'],
    [20.1, 'slim'],
    [21.7, 'wide+slim'],
    [25.1, 'wide'],
    [27.5, 'slim+wide'],
    [30.9, 'slim'],
    [32.5, 'wide+slim'],
    [36, 'wide'],
  ]
  windows(k, upper, level.third, 2)
  windows(
    k,
    upper.map(([x, kind]) => [x + 0.75, kind]),
    level.second
  )
  windows(
    k,
    [
      [0.9, 'wide'],
      [3.3, 'slim+wide'],
      [6.9, 'wide'],
      [20.6, 'wide'],
      [23.2, 'slim+wide'],
      [26.8, 'wide'],
      [29.3, 'slim+wide'],
      [32.9, 'wide'],
      [35.4, 'wide+slim'],
    ],
    level.first,
    1
  )
  oriel(k, 10.4, 8.1, level.oriel, 2)
  for (const [low, high] of corners) {
    slab(k, w - 0.33, low, 0.045, 0.375, high - low, 0.36, steel)
    slab(k, w - 0.33, low - 0.045, 0.06, 0.38, 0.045, 0.38, black)
  }
  beam(k, -0.035, w + 0.07, -10.9, level.band)
  for (const [l, r] of [
    [1.2, 6.4],
    [9.4, 19.4],
    [21, 31],
    [32.6, 40.6],
  ]) {
    slab(k, l, -10.86, 0.045, r - l, 0.6, 0.05, dim)
    slab(k, l, -10.92, 0.08, r - l, 0.06, 0.1, black)
    const n = Math.round((r - l) / 1.7)
    for (let i = 0; i <= n; i++) k.box(l + ((r - l) * i) / n, -10.56, 0.055, 0.06, 0.6, 0.05, black)
  }
  // Door at the short flight that the map shows here.
  slab(k, 7.05, foot, 0.03, 1.2, -11.4 - foot, 0.06, black)
}

/** Brick rooms and the recessed main door on the south side of the covered space. */
function entrance(k: Kit, w: number, foot: number, step: number) {
  const top = step + rooms.high,
    out = rooms.out,
    [l, r] = rooms.door
  // Up to the ceiling of the covered space, which lies over its beams.
  slab(k, 0, foot, 0.005, w, level.soffit + 0.7 - foot, 0.2, shade)
  // Dark glazing over the rooms leaves the board above the doors in view.
  for (const [x, end, low] of [
    [0.1, l, top],
    [l, r, step + 2.92],
    [r, w - 0.1, top],
  ])
    slab(k, x, low, out - 0.45, end - x, level.soffit - low, 0.05, dim)
  for (const [x, end] of [
    [0, l],
    [r, 9.7],
  ]) {
    k.box((x + end) / 2, (foot + top) / 2, out / 2, end - x, top - foot, out, brick)
    slab(k, x - 0.02, top, out + 0.02, end - x + 0.04, 0.07, out, shade)
  }
  // The passage to the doors has a concrete ceiling.
  slab(k, l - 0.05, step + 2.82, out, r - l + 0.1, 0.1, out, concrete)
  // A pale hall with a timber floor shows through the glass.
  slab(k, l + 0.1, step + 0.62, 0.05, r - l - 0.2, 1.45, 0.02, 'enamel:#cfcabb')
  slab(k, l + 0.1, step, 0.05, r - l - 0.2, 0.62, 0.02, 'enamel:#b0966c')
  slab(k, l + 0.5, step + 0.2, 0.052, r - l - 1, 0.3, 0.012, 'enamel:#5d625f')
  doors(k, l + 0.1, step, 0.12, r - l - 0.2, 2.06, 2)
  slab(k, l + 0.02, step + 2.12, 0.14, r - l - 0.04, 0.42, 0.06, glass)
  slab(k, l, step + 2.52, 0.2, r - l, 0.3, 0.06, black)
  k.sign((l + r) / 2, step + 2.67, 0.215, r - l - 0.1, 0.24, 'ECONOMICS', '#17181a', '#eceae2', 0, {
    font: 'Georgia, serif',
    weight: 400,
    tracking: 0.05,
    pixelsPerMetre: 400,
  })
  slab(k, l + 0.6, step + 2.77, 0.85, 0.5, 0.05, 0.12, '!#fbfaf2')
  // Slot window, two notice cases, the name plate and a round lamp.
  slab(k, 0.95, step + 0.35, out + 0.012, 0.42, 2.2, 0.05, black)
  slab(k, 1, step + 0.75, out + 0.022, 0.32, 1.1, 0.03, dim)
  for (const x of [1.9, 4.15]) {
    slab(k, x, step + 0.95, out + 0.09, 0.86, 1.25, 0.09, aluminium)
    slab(k, x + 0.05, step + 1, out + 0.096, 0.76, 1.15, 0.01, 'enamel:#eceeec')
    slab(k, x + 0.12, step + 1.55, out + 0.1, 0.62, 0.22, 0.01, 'enamel:#c4583a')
    slab(k, x + 0.12, step + 1.83, out + 0.1, 0.62, 0.22, 0.01, 'enamel:#3f6f78')
    for (const u of [0, 1, 2]) slab(k, x + 0.12 + u * 0.22, step + 1.15, out + 0.1, 0.18, 0.28, 0.01, blind)
  }
  slab(k, 7.2, step + 1.44, out + 0.015, 0.84, 0.36, 0.03, '#232527')
  for (const [i, text] of ['AUSTIN ROBINSON', 'BUILDING'].entries())
    k.sign(7.62, step + 1.7 - i * 0.15, out + 0.018, i ? 0.42 : 0.76, 0.12, text, '#232527', '#e9e6dc', 0, {
      font: 'Georgia, serif',
      weight: 400,
      pixelsPerMetre: 500,
    })
  k.cyl(8.6, step + 1.95, out + 0.04, 0.11, 0.11, 0.08, '!#ffe2a0', 14, Math.PI / 2)
}

/** The glazed porch of the café, black with white frames. */
function cafe(k: Kit, foot: number, step: number) {
  const { from, to, out, high } = porch,
    w = to - from,
    top = step + high
  slab(k, from, foot, out, w, step + 0.1 - foot, out, black)
  slab(k, from - 0.03, top - 0.36, out + 0.03, w + 0.06, 0.4, out + 0.03, black)
  for (const x of [from, to - 0.1]) slab(k, x, step, out, 0.1, high - 0.3, 0.1, black)
  k.box((from + to) / 2, step + high / 2, 0.06, w - 0.1, high - 0.4, 0.1, 'matte:#1f2325')
  const h = high - 0.52
  for (const x of [from + 0.14, to - 0.74])
    glazing(k, x, step + 0.12, out + 0.02, 0.6, h, [], [], { bar: 0.09, pane: 'plateGlass:#b9c7c6' })
  doors(k, from + 0.86, step + 0.02, out - 0.02, w - 1.72, 2, 2)
  for (const s of [0, 1])
    k.at(s ? to : from, 0, s ? out : 0, s ? Math.PI / 2 : -Math.PI / 2, () =>
      glazing(k, 0.08, step + 0.12, 0.02, out - 0.2, h, [], [], { bar: 0.09, pane: 'plateGlass:#b9c7c6' })
    )
  k.sign((from + to) / 2, top - 0.17, out + 0.045, 1.15, 0.2, 'BUTTERY', '#1f2224', '#e9ebe6', 0, {
    font: 'Georgia, serif',
    weight: 700,
    tracking: 0.06,
  })
}

/** Metal clad tank room on the ridge. */
function lantern(k: Kit, site: Feature, s: Vec2, n: Vec2, inward: Vec2) {
  const lift = parapet - foundationLevel(site)
  k.at(s[0] + inward[0] * 2.1, lift, s[1] + inward[1] * 2.1, yawOf(s, n), () => {
    const [l, w, d, high] = [17.4, 3.3, 5.9, 3.9]
    k.box(l + w / 2, high / 2 + 0.6, -d / 2, w, high - 1.2, d, zinc)
    // Low double pitch with its gables to the court and to the garden.
    const y = high,
      m = l + w / 2,
      e = 0.12
    k.tri([l - e, y, e], [m, y + 0.4, e], [m, y + 0.4, -d - e], zinc)
    k.tri([l - e, y, e], [m, y + 0.4, -d - e], [l - e, y, -d - e], zinc)
    k.tri([m, y + 0.4, e], [l + w + e, y, e], [l + w + e, y, -d - e], zinc)
    k.tri([m, y + 0.4, e], [l + w + e, y, -d - e], [m, y + 0.4, -d - e], zinc)
    k.tri([l - e, y, e], [l + w + e, y, e], [m, y + 0.4, e], zinc)
    k.tri([l + w + e, y, -d - e], [l - e, y, -d - e], [m, y + 0.4, -d - e], zinc)
    slab(k, l - e, y - 0.12, e, w + 2 * e, 0.12, d + 2 * e, seam)
    for (let i = 0; i <= 6; i++)
      for (const z of [0.02, -d + 0.01]) slab(k, l + (w * i) / 6 - 0.015, 1.6, z, 0.03, high - 1.7, 0.03, seam)
    for (let i = 0; i <= 10; i++)
      for (const x of [l - 0.02, l + w - 0.01])
        slab(k, x, 1.6, -(d * i) / 10 + 0.015, 0.03, high - 1.7, 0.03, seam)
  })
}

const detail: BuildingDetail = {
  id: 'w132558143',
  name: 'Austin Robinson Building',
  aliases: ['Faculty of Economics', 'Marshall Library of Economics', 'The Buttery, Sidgwick Site'],
  view: [-598, 385, -607.5, 362, 7],
  mass(k, site) {
    const [sw, se, ne, nw] = site.points
    // Doors stand on the paving in front of them.
    const step = (p: Vec2) => (k.scope === 'building' ? foundationLevel(site) : walkHeight(...p)) - parapet
    wall(k, site, sw, se, (w, foot) => southEnd(k, w, foot))
    wall(k, site, se, ne, (w, foot) => {
      eastSide(k, w, foot, step(terrace(10.7, 0.4)))
      cafe(k, foot, step(terrace((porch.from + porch.to) / 2, porch.out + 0.3)))
    })
    wall(k, site, nw, sw, (w, foot) => westSide(k, w, foot))
    wall(k, site, ne, nw, (w, foot) => entrance(k, w, foot, step(along(ne, nw, 0.61))))
    ledge(k, site, site.points)
    topStorey(k, site, [sw, se], [nw, ne], { south: true })
    const d = Math.hypot(nw[0] - ne[0], nw[1] - ne[1])
    lantern(k, site, se, ne, [(nw[0] - ne[0]) / d, (nw[1] - ne[1]) / d])
    if (k.scope === 'building') return true
    settingGround(k, 'economics')
    // Loose shrubs of different heights, with low ones in front, as in 2000 and 2024.
    for (const [l, r, out, high] of bushes) {
      const n = Math.round((r - l) / 1.3)
      for (let i = 0; i < n; i++) {
        const u = l + ((i + 0.5) * (r - l)) / n,
          h = high * [1.12, 0.84, 1.2, 0.7, 0.98][i % 5]
        shrub(k, ...terrace(u, out * 0.46), out * 1.22, h, i)
        shrub(k, ...terrace(u + 0.55, out * 0.78), out * 0.7, h * 0.52, i + 20)
      }
    }
    return true
  },
}
export default detail
