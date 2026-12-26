import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, lining, planes, rect, sides } from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { bay, black, doorway, fronts, gaultArch, gutter, sash, trim, type Sash } from '../regional/portugalDoors'
import { axes } from '../regional/quaysidePlan'
import { downpipe, outline, type Hole } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Dove House, on the corner of Portugal Place, Park Street and New Park Street: a small
// Victorian house of brown gault brick with brick dormers, and a former corner shop
// of one storey with a blue-grey window and a red door.
// https://www.geograph.org.uk/photo/6064281 (19 February 2019), every side to the streets
// https://www.geograph.org.uk/photo/6082347 (8 March 2019), the shop from Park Street
// The side to the yard is hidden, so its windows are estimates.
const brick = 'stock:#ddd5c3',
  pale = 'stock:#fff9e6',
  tint = 'slate:#8f959b',
  grey = 'enamel:#6d7887',
  redDoor = 'enamel:#b3202c',
  eaves = 6.3,
  shop = 3.9,
  shopTop = 3.35,
  // Folds of the roof: metres behind the front, then height.
  folds: Vec2[] = [
    [0, eaves],
    [1.25, 8.75],
    [2.9, 9.75],
    [4.6, 8.9],
    [6.69, eaves],
  ]
const roofAt = (d: number) => {
  const i = Math.max(1, folds.findIndex(([q]) => q >= d)),
    [a, b] = [folds[i - 1], folds[i]]
  return a[1] + ((b[1] - a[1]) * (d - a[0])) / (b[0] - a[0])
}

const model: BuildingDetail = {
  id: 'w172410438',
  name: 'Dove House, New Park Street',
  aliases: ['Dove House'],
  view: [143.8, -636.8, 134.8, -642.8, 3.6],
  wall: brick,
  roof: tint,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 9) return false
    const base = k.scope !== 'building' ? -0.7 : -0.12,
      F = axes(p[6], p[7]),
      A = F.map([shop, 0])
    // House front to New Park Street.
    along(k, A, p[7], (w) => {
      const [l, m, r] = [1.35, 4.05, 6.5]
      const white = '#efede6',
        flat = (o: Sash) => {
          // White painted lintel in place of a brick arch.
          sash(k, o, 'paintedStock:#f1efe9')
          k.box(o.x, o.sill + o.h + 0.14, 0.012, o.w + 0.3, 0.28, 0.05, white)
          k.box(o.x, o.sill - 0.06, 0.03, o.w + 0.24, 0.13, 0.2, white)
        }
      const lights: Sash[] = [
        { x: l, sill: 1.5, w: 1.02, h: 1.65, lights: 2 },
        { x: r, sill: 1.5, w: 1.02, h: 1.65, lights: 2 },
        { x: l, sill: 4.15, w: 1.02, h: 1.6, lights: 2 },
        { x: m, sill: 4.15, w: 0.78, h: 1.5, lights: 1 },
      ]
      const door = { x: m, floor: 0.32, spring: 2.62, w: 0.94, paint: redDoor }
      plate(
        k,
        rect(0, base, w, eaves),
        [
          ...lights.map(outline),
          [
            [door.x - 0.47, door.floor],
            [door.x + 0.47, door.floor],
            ...Array.from({ length: 11 }, (_, i): Vec2 => {
              const a = (Math.PI * i) / 10
              return [door.x + 0.47 * Math.cos(a), door.spring + 0.47 * Math.sin(a)]
            }),
          ],
        ],
        brick
      )
      lights.forEach(flat)
      doorway(k, door, 'paintedStock:#f1efe9')
      for (const s of sides) {
        // White surround with blocks at the springing and a keystone.
        k.box(m + s * 0.6, (door.floor + door.spring) / 2, 0.015, 0.2, door.spring - door.floor, 0.05, white)
        k.box(m + s * 0.62, door.spring, 0.03, 0.3, 0.2, 0.08, white)
      }
      k.box(m, door.spring + 0.62, 0.035, 0.2, 0.34, 0.09, white)
      k.box(m, door.floor - 0.1, 0.16, 1.3, 0.2, 0.36, '#cfc9bb')
      // Cellar lights close to the paving.
      for (const x of [l, r]) {
        k.box(x, 0.38, 0.012, 0.78, 0.4, 0.024, 'glass:#39434d')
        for (let i = 0; i < 5; i++) k.box(x + (i - 2) * 0.16, 0.38, 0.03, 0.03, 0.4, 0.02, '#dedbd2')
        k.box(x, 0.68, 0.015, 1.05, 0.24, 0.05, white)
        k.box(x, 0.15, 0.03, 0.95, 0.09, 0.1, white)
      }
      bay(
        k,
        { x: r, half: 1, front: 0.66, out: 0.5 },
        [3.7, eaves + 0.05],
        [{ sill: 4.45, h: 1.5, cheek: 0.34, pane: 1, lights: 2 }],
        { tint: 'paintedStock:#f1efe9', under: white }
      )
      gutter(k, 0, 5.4, eaves + 0.02)
      downpipe(k, 0.14, 0, eaves, black, 0.08)
      k.box(3, 1.28, 0.02, 0.2, 0.28, 0.03, '#d9d6cc')
      for (const x of [l, r - 0.15]) wallDormer(k, x)
      // Roof in front of and behind the ridge, short of the yard at the south end.
      const cut = 5.06,
        turn = 2.05
      for (let i = 1; i < 4; i++) {
        const [a, b] = [folds[i - 1], folds[i]]
        planes(k, [[at(0, a[1], a[0]), at(w, a[1], a[0]), at(w, b[1], b[0]), at(0, b[1], b[0])]], tint)
      }
      const [s, e] = [folds[3], folds[4]]
      planes(
        k,
        [
          [at(0, s[1], s[0]), at(turn, s[1], s[0]), at(turn, roofAt(cut), cut), at(0, roofAt(cut), cut)],
          [at(turn, s[1], s[0]), at(w, s[1], s[0]), at(w, e[1], e[0]), at(turn, e[1], e[0])],
        ],
        tint
      )
      stack(k, 0.3, -3.6, 0.62, 1.7, 7.5, 11.7, 'stock:#d0c7b5', 4)
      stack(k, 4, -3.1, 0.7, 1.5, 9, 11.1, 'stock:#d0c7b5', 4)
      stack(k, w - 0.35, -3.6, 0.62, 1.4, 7.5, 11.2, 'stock:#d0c7b5', 3)
    })
    // South gable above the shop, with a coping along both slopes.
    const back = F.map([shop, 5.06])
    along(k, back, A, (w) => {
      const line: Vec2[] = [[0, roofAt(w)], ...[3, 2, 1, 0].map((i): Vec2 => [w - folds[i][0], folds[i][1]])]
      plate(k, [[0, base], [w, base], ...[...line].reverse().map(([x, y]): Vec2 => [x, y + 0.16])], [], brick)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]]
        k.box(
          (a[0] + b[0]) / 2,
          (a[1] + b[1]) / 2 + 0.17,
          -0.1,
          Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.05,
          0.08,
          0.3,
          'stone:#b9b09c',
          0,
          0,
          Math.atan2(b[1] - a[1], b[0] - a[0])
        )
      }
    })
    // North gable and the sides to the yard.
    along(k, p[7], p[8], (w) => {
      const line = folds.map(([d, h]): Vec2 => [(d * w) / 6.69, h]).reverse()
      plate(k, [[0, base], [w, base], ...line], [], brick)
      for (const sill of [1.5, 4.2]) flushSash(k, w - 2, sill)
    })
    along(k, p[8], p[0], (w) =>
      fronts(k, base, eaves, [{ l: 0, r: w, tint: brick, head: gaultArch }], [1.4, 4.4].flatMap((x) => [1.4, 4.1].map((sill) => ({ x, sill, w: 0.95, h: 1.5, lights: 2 as const }))))
    )
    along(k, p[0], p[1], (w) => plate(k, [[0, base], [w, base], [w, roofAt(5.34)], [0, eaves]], [], brick))
    along(k, p[1], p[2], (w) => plate(k, [[0, base], [w, base], [w, roofAt(5.06)], [0, roofAt(5.2)]], [], brick))

    // Shop on the corner.
    along(k, p[6], A, (w) => {
      const o: Hole = { x: 1.85, sill: 0.95, w: 2.75, h: 1.95 }
      plate(k, rect(0, base, w, shopTop), [outline(o)], pale)
      shopWindow(k, o)
      k.box(2.5, 0.42, 0.012, 0.9, 0.36, 0.024, '#e9e7e0')
      for (let i = 0; i < 4; i++) k.box(2.5, 0.3 + i * 0.08, 0.034, 0.8, 0.045, 0.024, '#d5d2c8', 0.4)
      nameplate(k, 1.2, 3.12)
    })
    along(k, p[5], p[6], (w) => {
      const o: Hole = { x: w / 2, sill: 0.3, w: 0.95, h: 2.45 }
      plate(k, rect(0, base, w, shopTop), [outline(o)], pale)
      lining(k, outline(o), 0, -0.2, '#d9d5c8')
      const z = -0.19,
        h = 2.02
      k.box(o.x, o.sill + h / 2, z, o.w, h, 0.05, redDoor)
      k.box(o.x, o.sill + 1.36, z + 0.03, 0.62, 1.05, 0.02, '#e7e2dc')
      k.box(o.x, o.sill + 0.42, z + 0.03, 0.62, 0.5, 0.02, 'enamel:#a11c27')
      k.box(o.x, o.sill + 0.76, z + 0.045, 0.26, 0.05, 0.02, 'metal:#b3935a')
      k.box(o.x, o.sill + h + 0.03, z + 0.03, o.w, 0.08, 0.08, redDoor)
      k.box(o.x, o.sill + h + 0.24, z + 0.02, o.w - 0.1, 0.34, 0.03, 'glass:#4b5359')
      k.box(o.x, o.sill + o.h + 0.13, 0.015, 1.3, 0.26, 0.05, '#efede6')
      k.box(o.x, o.sill - 0.09, 0.12, 1.15, 0.18, 0.42, '#b9b1a0')
      k.box(o.x + 0.02, 3.2, 0.02, 0.42, 0.12, 0.03, '#dcd9cf')
    })
    along(k, p[4], p[5], (w) => {
      const o: Hole = { x: 2.9, sill: 0.95, w: 2.75, h: 1.95 }
      plate(k, rect(0, base, w, shopTop), [outline(o)], pale)
      shopWindow(k, o)
    })
    for (const [a, b] of [
      [p[2], p[3]],
      [p[3], p[4]],
    ])
      along(k, a, b, (w) => plate(k, rect(0, base, w, shopTop), [], pale))
    planes(k, [[p[6], A, p[2], p[3], p[4], p[5]].map(([x, z]) => [x, shopTop - 0.1, z])], 'felt:#7f8283')
    for (const [a, b] of [
      [p[3], p[4]],
      [p[4], p[5]],
      [p[5], p[6]],
      [p[6], A],
    ])
      along(k, a, b, (w) => k.box(w / 2, shopTop + 0.02, -0.08, w + 0.04, 0.07, 0.24, '#a9a08e'))
    return true
  },
}
export default model

/** Blind sash on the surface of a wall that nobody can come close to. */
function flushSash(k: Kit, x: number, sill: number) {
  k.box(x, sill + 0.75, 0.01, 1.05, 1.55, 0.05, trim)
  k.box(x, sill + 0.75, 0.034, 0.86, 1.36, 0.016, 'glass:#39434d')
  k.box(x, sill + 0.75, 0.045, 0.9, 0.05, 0.016, trim)
  k.box(x, sill + 0.75, 0.044, 0.03, 1.36, 0.014, trim)
}

/** Brick front that runs up through the eaves to a small gable, with a sash in it. */
function wallDormer(k: Kit, x: number) {
  const w = 1.4,
    [low, high, top] = [eaves - 0.02, 8.25, 9.05],
    o: Sash = { x, sill: 6.72, w: 0.9, h: 1.3, lights: 2 },
    deep = 1.8
  plate(
    k,
    [
      [x - w / 2, low],
      [x + w / 2, low],
      [x + w / 2, high],
      [x + 0.22, top],
      [x - 0.22, top],
      [x - w / 2, high],
    ],
    [outline(o)],
    brick,
    0.02
  )
  sash(k, o, gaultArch)
  for (const s of sides) {
    const e = x + (s * w) / 2
    planes(k, [[at(e, low, -0.02), at(e, low, 1.2), at(e, high, 1.2), at(e, high, -0.02)]], 'slate:#7f858c')
    planes(
      k,
      [
        [at(e + s * 0.1, high - 0.08, -0.08), at(e + s * 0.1, high - 0.08, 1.2), at(x + s * 0.2, top, deep), at(x + s * 0.2, top, -0.08)],
      ],
      tint
    )
    // Coping on the slope of the gable.
    const [a, b]: Vec2[] = [
      [e + s * 0.06, high - 0.06],
      [x + s * 0.2, top + 0.03],
    ]
    k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), 0.08, 0.2, 'stone:#a9a08e', 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0]))
  }
  k.box(x, top + 0.02, -deep / 2 + 0.08, 0.5, 0.08, deep, 'metal:#7f878d')
}

/** Fixed window in a deep moulded frame under a cornice, with a pale blind behind the glass. */
function shopWindow(k: Kit, { x, sill, w, h }: Hole) {
  lining(k, outline({ x, sill, w, h }), 0, -0.16, grey)
  k.box(x, sill + h / 2, -0.15, w, h, 0.02, 'glass:#6d757c')
  // The blind was down in both photographs.
  k.box(x, sill + h / 2 + 0.06, -0.135, w - 0.3, h - 0.3, 0.008, 'matte:#c9cbca')
  for (const s of sides) {
    k.box(x + s * (w / 2 + 0.04), sill + h / 2, 0.02, 0.24, h + 0.3, 0.1, grey)
    k.box(x + s * (w / 2 - 0.1), sill + h / 2, -0.09, 0.09, h, 0.08, grey)
  }
  k.box(x, sill + h - 0.05, -0.09, w, 0.1, 0.08, grey)
  k.box(x, sill + 0.05, -0.09, w, 0.1, 0.08, grey)
  k.box(x, sill - 0.1, 0.05, w + 0.36, 0.14, 0.2, grey)
  k.box(x, sill + h + 0.12, 0.05, w + 0.34, 0.2, 0.14, grey)
  k.box(x, sill + h + 0.25, 0.1, w + 0.5, 0.09, 0.26, grey)
  k.box(x, sill + h + 0.31, 0.12, w + 0.58, 0.04, 0.32, 'metal:#7f878d')
}

function nameplate(k: Kit, x: number, y: number) {
  k.box(x, y, 0.02, 1.5, 0.19, 0.03, '#2a2b2c')
  k.sign(x, y, 0.037, 1.46, 0.15, 'NEW PARK STREET', '#eeeee9', '#1f2123', 0, {
    border: false,
    height: 0.78,
    font: 'Georgia, serif',
    pixelsPerMetre: 500,
  })
}
