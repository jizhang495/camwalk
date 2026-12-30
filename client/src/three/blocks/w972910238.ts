import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { backFront, deck, over, panes, pipe, plot, profile, rect, shop, side, sides } from '../regional/fitzroyParts'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { outline, pierced, type Hole } from '../regional/quaysideParts'
import { strip } from '../regional/wallFrame'
import { behindFitzroy, sportsDirect } from './fitzroyNorthShops'
import type { BuildingDetail } from './types'

// 17 Fitzroy Street, the department store of Laurie & McConnal, 1903 by
// R. Frank Atkinson. Grade II, list entry 1392720, listed 21 August 2008.
// https://britishlistedbuildings.co.uk/101392720-laurie-and-mcconnal-store-cambridge
// https://www.geograph.org.uk/photo/7627227 (15 October 2023, whole front)
// https://www.geograph.org.uk/photo/710537 (22 February 2008, windows and dormers)
// https://www.geograph.org.uk/photo/1023469 (27 October 2008, west side)
// https://www.geograph.org.uk/photo/7305679 (7 October 2022, east side)
// Roof levels and the tower at the back follow the 2022 lidar surface, which
// shows the lantern to at least 20.4 m. Its full height comes from the last two
// photographs. The rear windows and the goods in the shop are estimates. The
// board over the door is blank, because its present lettering is not photographed.
const red = 'brick:#e59c74',
  gault = 'stock:#dcd6bd',
  painted = 'paintedStock:#e9e8e1',
  stone = 'portland:#eddcb4',
  granite = 'portland:#cfcbc2',
  slate = 'slate:#a9a7a2',
  lead = 'metal:#9aa3a8',
  white = 'enamel:#eef0ee',
  iron = 'enamel:#24262a',
  grey = 'metal:#7f8a8c'
const shopTop = 5.35,
  head = 13.1,
  cornice = 14.05,
  roof = 15.75,
  // The three middle bays stand a little forward.
  break0 = 5.45,
  break1 = 12.85,
  middle = 9.15,
  out = 0.16

/** Tall window with a white head under its brick arch and a stone drip mould. */
function tall(k: Kit, x: number, w: number, z: number, cols: number) {
  const o = lower(x, w),
    spring = o.sill + o.h - o.arch!
  k.at(0, 0, z - 0.14, 0, () => {
    panes(k, x, (o.sill + spring) / 2, 0, w, spring - o.sill, cols, 8, white, { stile: 0.1, meet: [4] })
    plate(k, outline({ x, sill: spring - 0.02, w, h: o.arch! + 0.02, arch: o.arch }), [], white, 0.05)
  })
  const R = (w * w) / 8 / o.arch! + o.arch! / 2,
    reach = Math.asin(w / 2 / R),
    c = spring + o.arch! - R,
    n = 6
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) / n - 0.5) * 2.24 * reach
    k.box(x + (R + 0.2) * Math.sin(a), c + (R + 0.2) * Math.cos(a), z + 0.07, ((R + 0.2) * 2.3 * reach) / n, 0.1, 0.18, stone, 0, 0, -a)
  }
  for (const s of sides) k.box(x + s * (w / 2 + 0.17), spring + 0.08, z + 0.07, 0.2, 0.1, 0.18, stone)
}
const lower = (x: number, w: number): Hole => ({ x, sill: 5.6, w, h: 4.05, arch: w > 1 ? 0.24 : 0.12 }),
  upper = (x: number, w: number): Hole => ({ x, sill: 10.65, w, h: 1.95 })

function square(k: Kit, x: number, w: number, z: number, cols: number, key: boolean) {
  const o = upper(x, w)
  panes(k, x, o.sill + o.h / 2, z - 0.14, w, o.h, cols, 4, white, { stile: 0.09, meet: [2] })
  k.box(x, o.sill - 0.06, z + 0.06, w + 0.3, 0.13, 0.24, stone)
  if (key) {
    k.box(x, o.sill + o.h + 0.26, z + 0.05, 0.24, 0.5, 0.16, stone)
    k.box(x, o.sill + o.h + 0.44, z + 0.07, 0.34, 0.12, 0.2, stone)
  }
}

/** Rusticated stone blocks up a corner. */
function quoins(k: Kit, l: number, r: number, z: number) {
  const n = 18,
    pitchY = (head - shopTop) / n
  k.box((l + r) / 2, (shopTop + head) / 2, z - 0.12, r - l - 0.04, head - shopTop, 0.26, stone)
  for (let i = 0; i < n; i++)
    k.box((l + r) / 2, shopTop + (i + 0.5) * pitchY, z - 0.06, r - l, pitchY - 0.06, 0.28, stone)
}

/** Courses of a moulding: foot, height and projection. */
function mould(k: Kit, l: number, r: number, z: number, courses: [number, number, number][], tint = stone) {
  for (const [y, h, d] of courses) k.box((l + r) / 2, y + h / 2, z + d / 2 - 0.1, r - l, h, d + 0.2, tint)
}

/** Bellied iron balcony with scrolls. */
function balcony(k: Kit, l: number, r: number, z: number) {
  const n = Math.round((r - l) / 0.15),
    [foot, rail] = [shopTop + 0.06, shopTop + 0.92]
  for (const [y, d] of [
    [foot, 0.3],
    [rail, 0.32],
    [rail - 0.13, 0.32],
  ]) {
    k.box((l + r) / 2, y, z + d, r - l, 0.03, 0.03, iron)
    for (const x of [l, r]) k.box(x, y, z + d / 2, 0.03, 0.03, d, iron)
  }
  const curve: Vec2[] = [
    [0.3, foot],
    [0.47, foot + 0.2],
    [0.42, foot + 0.42],
    [0.32, rail - 0.13],
  ]
  for (let i = 0; i <= n; i++) {
    const x = l + ((r - l) * i) / n
    for (let j = 1; j < curve.length; j++)
      k.rod(x, curve[j - 1][1], z + curve[j - 1][0], x, curve[j][1], z + curve[j][0], 0.011, iron, 4)
    // Scrolls between every third pair of bars.
    if (i % 3 === 1 && i < n) {
      const c = x + (r - l) / n / 2
      for (let j = 0; j < 6; j++) {
        const [a, b] = [j, j + 1].map((q) => (Math.PI * q) / 3)
        k.rod(c + 0.1 * Math.cos(a), foot + 0.33 + 0.12 * Math.sin(a), z + 0.47, c + 0.1 * Math.cos(b), foot + 0.33 + 0.12 * Math.sin(b), z + 0.47, 0.013, iron, 4)
      }
    }
  }
}

/** Wrought bracket that carried a lamp over the pavement. */
function bracket(k: Kit, x: number) {
  const rod = (a: Point, b: Point, r = 0.022) => k.rod(...a, ...b, r, iron, 5)
  rod([x, 6.1, 0.03], [x, 7.9, 0.03], 0.03)
  rod([x, 6.2, 0.05], [x, 6.75, 0.62])
  rod([x, 6.75, 0.62], [x, 7.55, 0.86])
  rod([x, 7.55, 0.86], [x, 7.9, 0.72])
  rod([x, 6.95, 0.05], [x, 6.75, 0.62])
  k.box(x, 7.2, 0.42, 0.03, 0.42, 0.34, iron)
}

function dormer(k: Kit, x: number) {
  const [y, z, w, h, deep] = [14.3, -0.42, 1.42, 1.5, 3.6]
  k.box(x, y + h / 2, z - deep / 2, w, h, deep, lead)
  k.box(x, y + h / 2, z + 0.02, w, h, 0.06, white)
  for (const s of sides) panes(k, x + s * 0.31, y + h / 2 - 0.02, z + 0.05, 0.56, h - 0.24, 2, 3, white, { stile: 0.06 })
  k.box(x, y - 0.02, z + 0.08, w + 0.12, 0.08, 0.2, white)
  k.box(x, y + h + 0.05, z - deep / 2 + 0.13, w + 0.32, 0.12, deep + 0.26, white)
  // Low pediment with a lead top.
  const [e, foot, top, f, b] = [w / 2 + 0.2, y + h + 0.11, y + h + 0.42, z + 0.3, z - deep]
  plateAt(k, x, f - 0.03, [[-e, foot], [e, foot], [0, top]], white)
  for (const s of sides) {
    pitch(k, [[x + s * e, foot, f], [x + s * e, foot, b], [x, top, b], [x, top, f]], lead)
    strip(k, [x + s * e, foot, f - 0.02], [x, top, f - 0.02], 0.09, 0.1, white)
  }
}
const plateAt = (k: Kit, x: number, z: number, ring: Vec2[], tint: string) =>
  k.at(x, 0, z, 0, () => plate(k, ring, [], tint))

/** White timber lantern on a lead drum, over the middle of the front. */
function lantern(k: Kit, x: number, z: number) {
  const eight = Math.PI / 8,
    [foot, floor, spring, top] = [15.3, 18.6, 20.1, 20.75]
  const drum = (r0: number, r1: number, y0: number, y1: number, tint: string) =>
    k.cyl(x, (y0 + y1) / 2, z, r1, r0, y1 - y0, tint, 8, 0, eight)
  drum(1.62, 1.42, foot, floor - 0.1, lead)
  for (let i = 0; i < 8; i++) {
    const a = eight + (i * Math.PI) / 4
    k.rod(x + 1.62 * Math.sin(a), foot, z + 1.62 * Math.cos(a), x + 1.42 * Math.sin(a), floor - 0.1, z + 1.42 * Math.cos(a), 0.035, lead, 5)
  }
  drum(1.58, 1.58, floor - 0.12, floor + 0.04, white)
  const R = 1.3,
    apothem = R * Math.cos(eight),
    half = R * Math.sin(eight)
  for (let i = 0; i < 8; i++) {
    const a = eight + (i * Math.PI) / 4
    k.cyl(x + R * Math.sin(a), (floor + top) / 2, z + R * Math.cos(a), 0.1, 0.11, top - floor, white, 8)
    k.cyl(x + R * Math.sin(a), spring - 0.08, z + R * Math.cos(a), 0.15, 0.13, 0.12, white, 8)
    k.at(x, 0, z, (i * Math.PI) / 4, () =>
      k.at(0, 0, apothem, 0, () => {
        const r = half - 0.12
        const arc = Array.from({ length: 9 }, (_, j): Vec2 => {
          const t = (Math.PI * j) / 8
          return [-r * Math.cos(t), spring + r * Math.sin(t)]
        })
        plate(k, [[-half, spring], ...arc, [half, spring], [half, top], [-half, top]].reverse() as Vec2[], [], white, 0.02)
        for (const y of [floor + 0.12, floor + 0.62]) k.box(0, y, 0, half * 2, 0.07, 0.09, white)
        for (let j = 0; j < 5; j++) k.cyl((j / 4 - 0.5) * (half * 2 - 0.3), floor + 0.37, 0, 0.032, 0.042, 0.45, white, 6)
        for (let j = -1; j < 2; j++) k.box(j * 0.33, top + 0.2, 0.36, 0.12, 0.12, 0.36, white)
      })
    )
  }
  drum(1.42, 1.42, top - 0.02, top + 0.2, white)
  drum(1.78, 1.86, top + 0.26, top + 0.4, white)
  drum(1.86, 1.62, top + 0.4, top + 0.48, lead)
  const dome: Vec2[] = [
    [1.62, top + 0.48],
    [1.5, top + 0.86],
    [1.2, top + 1.2],
    [0.72, top + 1.46],
    [0.2, top + 1.58],
  ]
  for (let i = 1; i < dome.length; i++) drum(dome[i - 1][0], dome[i][0], dome[i - 1][1], dome[i][1], lead)
  k.cyl(x, top + 1.68, z, 0.12, 0.2, 0.24, iron, 8)
  k.ball(x, top + 1.9, z, 0.14, 0.14, 0.14, iron)
  k.rod(x, top + 1.8, z, x, top + 3, z, 0.022, iron, 5)
  k.box(x + 0.05, top + 2.6, z, 0.62, 0.035, 0.03, iron)
  k.box(x - 0.24, top + 2.6, z, 0.14, 0.16, 0.02, iron)
  k.box(x, top + 2.38, z, 0.3, 0.03, 0.03, iron, 0, Math.PI / 4)
}

const model: BuildingDetail = {
  id: 'w972910238',
  name: 'Laurie & McConnal building',
  aliases: ['17 Fitzroy Street', 'Laurie and McConnal'],
  view: [868.2, -297.6, 884.6, -310.9, 9],
  wall: red,
  roof: slate,
  eaves: roof,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 7) return false
    plot(k, site, 3, ({ w, ring, grade, base }) => {
      // Granite shopfront in three parts.
      const piers: Vec2[] = [
        [0, 0.8],
        [5.2, 6],
        [12.3, 13.1],
        [w - 0.8, w],
      ]
      for (const [l, r] of piers) {
        const x = (l + r) / 2
        k.box(x, (base + 4.35) / 2, -0.24, r - l, 4.35 - base, 0.66, granite)
        k.box(x, grade(x) + 0.3, -0.22, r - l + 0.06, 0.6, 0.74, granite)
        k.box(x, 4.02, -0.2, r - l + 0.1, 0.1, 0.76, granite)
        k.box(x, 4.27, -0.18, r - l + 0.16, 0.16, 0.86, granite)
        k.box(x, 4.8, 0.2, (r - l) * 0.62, 0.62, 0.3, granite)
        k.box(x, 4.62, 0.3, (r - l) * 0.44, 0.2, 0.26, granite)
      }
      k.box(w / 2, 4.72, -0.22, w, 0.78, 0.7, granite)
      mould(k, 0, w, 0.1, [[5.02, 0.12, 0.22], [5.14, 0.14, 0.42], [5.28, 0.09, 0.5]], granite)
      shop(k, { l: 0.8, r: 5.2, goods: 'clear', trim: grey }, grade, 3.75, 0)
      shop(k, { l: 13.1, r: w - 0.8, goods: 'clear', trim: grey }, grade, 3.75, 3)
      shop(k, { l: 6, r: 12.3, goods: 'clear', trim: grey, clearDoor: true, door: [middle, 2.7] }, grade, 3.2, 5)
      behindFitzroy(k, 0.8, w - 0.8, grade(middle), 3.75, sportsDirect)
      for (const [l, r] of [[0.8, 5.2], [13.1, w - 0.8]]) k.box((l + r) / 2, 4.05, -0.3, r - l, 0.62, 0.3, 'enamel:#d9dbd8')
      k.box(middle, 3.77, -0.18, 6.3, 1.18, 0.4, 'enamel:#d5d8d6')
      k.box(middle, 3.77, 0.03, 6.1, 0.98, 0.03, 'enamel:#c6cac9')

      // Red brick with the windows cut out, two bays, three and two.
      const wings: [number, number, number[]][] = [
        [0, break0, [2.02, 4.1]],
        [break1, w, [w - 4.1, w - 2.02]],
      ]
      for (const [l, r, at] of wings) {
        pierced(k, rect(l, shopTop - 0.1, r, cornice), at.flatMap((x) => [lower(x, 1.42), upper(x, 1.4)]), red, 0.17)
        for (const x of at) {
          tall(k, x, 1.42, 0, 4)
          square(k, x, 1.4, 0, 4, true)
          balcony(k, x - 0.95, x + 0.95, 0.02)
        }
        bracket(k, (at[0] + at[1]) / 2)
      }
      const bays: [number, number, number][] = [
        [middle - 1.85, 0.84, 2],
        [middle, 1.5, 4],
        [middle + 1.85, 0.84, 2],
      ]
      // The segmental pediment is one piece with the wall below it.
      const [c, rise, spring] = [(break1 - break0) / 2 + 0.28, 2.75, 13.5],
        R = (c * c + rise * rise) / 2 / rise,
        cy = spring + rise - R,
        reach = Math.asin(c / R)
      const arc = (r: number, n: number): Vec2[] => {
        const a = Math.acos((spring - cy) / r)
        return Array.from({ length: n + 1 }, (_, i) => {
          const t = a - (2 * a * i) / n
          return [middle + r * Math.sin(t), cy + r * Math.cos(t)]
        })
      }
      k.at(0, 0, out, 0, () => {
        pierced(
          k,
          [[break0, shopTop - 0.1], [break1, shopTop - 0.1], [break1, spring], ...arc(R - 0.35, 20), [break0, spring]],
          bays.flatMap(([x, b]) => [lower(x, b), upper(x, b)]),
          red,
          0.17
        )
        for (const [x, b, cols] of bays) {
          tall(k, x, b, 0, cols)
          square(k, x, b, 0, cols, b > 1)
        }
        balcony(k, middle - 2.5, middle + 2.5, 0.02)
        // Round window in a carved stone frame, and a lozenge on either side.
        const y = 14.72
        k.cyl(middle, y, 0.05, 0.7, 0.74, 0.16, stone, 24, Math.PI / 2)
        k.cyl(middle, y, 0.1, 0.55, 0.6, 0.14, stone, 24, Math.PI / 2)
        k.cyl(middle, y, 0.14, 0.42, 0.42, 0.09, 'glass:#4a5560', 24, Math.PI / 2)
        for (const t of [-0.14, 0.14]) {
          k.box(middle + t, y, 0.19, 0.026, 0.78, 0.03, white)
          k.box(middle, y + t, 0.19, 0.78, 0.026, 0.03, white)
        }
        k.box(middle, y + 0.76, 0.1, 0.36, 0.3, 0.24, stone)
        k.box(middle, y - 0.76, 0.08, 0.8, 0.2, 0.2, stone)
        for (const s of sides) {
          k.ball(middle + s * 0.56, y + 0.56, 0.1, 0.16, 0.16, 0.12, stone)
          k.ball(middle + s * 0.58, y - 0.55, 0.1, 0.2, 0.17, 0.12, stone)
          k.box(middle + s * 1.72, y - 0.1, 0.04, 0.24, 0.24, 0.09, stone, 0, 0, Math.PI / 4)
          k.box(middle + s * 1.72, y - 0.1, 0.04, 0.09, 0.62, 0.08, stone)
        }
      })
      for (const x of [break0, break1])
        k.box(x, (shopTop + spring) / 2, out / 2 - 0.02, 0.05, spring - shopTop, out + 0.02, red)
      quoins(k, 0, 0.82, 0.03)
      quoins(k, w - 0.82, w, 0.03)
      quoins(k, break0, break0 + 0.72, out + 0.03)
      quoins(k, break1 - 0.72, break1, out + 0.03)

      // Main cornice, carried round the arch in the middle.
      const bed: [number, number, number][] = [
        [head - 0.04, 0.16, 0.12],
        [head + 0.12, 0.2, 0.26],
      ]
      const crown: [number, number, number][] = [
        [head + 0.32, 0.3, 0.56],
        [head + 0.62, 0.2, 0.68],
        [head + 0.82, 0.13, 0.76],
      ]
      mould(k, 0, w, 0, bed)
      mould(k, break0 - 0.02, break1 + 0.02, out, bed)
      mould(k, break0 - 0.2, break1 + 0.2, out, [[head + 0.32, 0.09, 0.3]])
      for (const [l, r] of [[-0.02, break0 + 0.05], [break1 - 0.05, w + 0.02]]) {
        mould(k, l, r, 0, crown)
        k.box((l + r) / 2, cornice - 0.02, 0.3, r - l, 0.04, 0.9, lead)
      }
      const n = 22
      for (let i = 0; i < n; i++) {
        const a = ((i + 0.5) / n - 0.5) * 2 * reach
        for (const [r, t, d] of [
          [R - 0.08, 0.16, 0.78],
          [R - 0.25, 0.22, 0.62],
          [R - 0.44, 0.2, 0.32],
          [R - 0.6, 0.14, 0.16],
        ])
          k.box(middle + r * Math.sin(a), cy + r * Math.cos(a), out + d / 2 - 0.1, (2 * reach * (r + t / 2)) / n + 0.01, t, d + 0.2, stone, 0, 0, -a)
      }
      // Lead barrel behind the pediment, back into the slates.
      const line = arc(R - 0.02, 16)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]]
        k.tri([...a, 0.5], [...a, -4.7], [...b, -4.7], lead)
        k.tri([...a, 0.5], [...b, -4.7], [...b, 0.5], lead)
      }
      for (const x of [2.02, 4.1, w - 4.1, w - 2.02]) dormer(k, x)
      lantern(k, middle, -4.1)
      for (const x of [1.03, w - 1.03]) {
        pipe(k, x, shopTop, 12.1, 0.12, iron)
        k.box(x, 12.35, 0.16, 0.34, 0.5, 0.28, iron)
        k.box(x, 12.64, 0.16, 0.44, 0.1, 0.36, iron)
      }

      // Slates behind the cornice, then the flat roof round the light-well.
      const [near, ridge, far] = [0.1, 4.9, 6.7]
      pitch(k, [[0, cornice, -near], [w, cornice, -near], [w, 16.4, -ridge], [0, 16.4, -ridge]], slate)
      pitch(k, [[w, roof, -far], [0, roof, -far], [0, 16.4, -ridge], [w, 16.4, -ridge]], slate)
      k.box(w / 2, 16.43, -ridge, w, 0.1, 0.26, lead)
      pitch(k, [over([0, far], roof), over([w - 0.3, far], roof), ...ring.slice(2).map((p) => over(p, roof))], deck)
      k.box(7.6, roof + 0.2, -15.2, 5.2, 0.4, 10, 'stone:#a7a296')
      k.box(7.6, roof + 0.41, -15.2, 4.7, 0.05, 9.5, 'glass:#4c5960')
      for (const [x, d] of [[13.2, 14], [3, 24], [14, 23]]) k.box(x, roof + 0.45, -d, 2.2, 0.9, 1.6, 'metal:#a3a7a7')

      // Side walls rise to a point behind the front roof.
      const flank = (l: number, flip: boolean): Vec2[] => {
        const top: Vec2[] = [
          [0, cornice + 0.1],
          [2.2, cornice + 0.1],
          [6.2, 17.5],
          [7.6, 16.5],
          [l, 16.3],
        ]
        return flip ? top.map(([x, y]): Vec2 => [l - x, y]).reverse() : top
      }
      const length = ([a, b]: Vec2, [c, d]: Vec2) => Math.hypot(c - a, d - b)
      profile(k, ring[1], ring[2], base, flank(length(ring[1], ring[2]), false), painted, stone)
      profile(k, ring[6], ring[0], base, flank(length(ring[6], ring[0]), true), gault, stone)
      profile(k, ring[2], ring[3], base, [[0, 16.2], [length(ring[2], ring[3]), 16.2]], gault, stone)
      profile(k, ring[3], ring[4], base, [[0, 16.6], [length(ring[3], ring[4]), 16.6]], gault, stone)
      side(k, ring[2], ring[3], (l) => backFront(k, l, base + 0.2, 15.8, { storey: 3.9, paint: 'enamel:#d8d6cd', every: 3.6 }))
      // Late twentieth-century tower in the angle at the back.
      const [p, q] = [ring[5], ring[6]],
        high = 19.9,
        x = (p[0] + q[0]) / 2,
        tw = q[0] - p[0]
      k.box(x, (base + high) / 2, -(p[1] + q[1]) / 2 - 1.9, tw, high - base, 3.7, 'stock:#dcb685')
      k.box(x, high + 0.05, -(p[1] + q[1]) / 2 - 1.9, tw + 0.1, 0.12, 3.8, lead)
    })
    return true
  },
}
export default model
