import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { pitched } from './placeParts'
import { band, face, fronted, wall } from './trumpingtonRowParts'
import { even, light, like } from './unionRoadParts'

// Three detached open-air classrooms and the classroom attached to the
// former rest shed share the same south front. Historic England 1265262
// and 1331961, with the 2021 register elevations in the heritage statement.
export const stock = like('brick:#99553b:#b8927b:0.32')
export const china = 'enamel:#e7e8dd'
const dark = 'enamel:#34312c'
const dash = 'render:#dcd5c4'

function schoolDoor(k: Kit, h: Opening, paired: boolean) {
  const { x, w, sill, head, depth } = h
  light(k, h, {
    across: paired ? 4 : 1,
    bars: paired ? [0.31, 0.55, 0.82] : [0.48],
    frame: china,
    glass: 'glass:#394448',
  })
  const toe = paired ? 0.53 : 0.97
  panel(k, x, sill + toe / 2, 0.04 - depth, w, toe, china)
  if (paired) {
    panel(k, x, (sill + head) / 2, 0.043 - depth, 0.018, head - sill, '#686357')
    for (const u of [-0.5, 0.5]) {
      panel(k, x + u * w * 0.25, 1.76, 0.043 - depth, 0.31, 0.21, 'enamel:#d5d6cb')
      panel(k, x + u * w * 0.25, 1.76, 0.048 - depth, 0.19, 0.09, '#71736a')
    }
  }
  k.box(x + (paired ? 0.13 : w / 2 - 0.11), 1.08, 0.078 - depth, 0.039, 0.26, 0.058, dark)
  k.box(x, sill - 0.06, 0, w + 0.08, 0.12, 0.42, 'stone:#a59b8b')
}

// Alternating stiles and slender glazing bars on folding wooden leaves.
function folding(k: Kit, h: Opening, n: number, paint: string) {
  light(k, h, { across: n, bars: [0.23, 0.46, 0.71], frame: china, glass: paint, sill: 'stone:#cbbfa9' })
  for (const x of even(h.x - h.w / 2, h.x + h.w / 2, n))
    panel(k, x, (h.sill + h.head) / 2, 0.032 - h.depth, 0.023, h.head - h.sill, china)
  panel(k, h.x, h.sill + (h.head - h.sill) * 0.71, 0.043 - h.depth, h.w, 0.086, china)
}

function south(k: Kit, w: number) {
  const bay = (w - 1.04) / 3
  const left = opening(0.52 + bay / 2, bay - 0.13, 0.65, 2.75)
  const door = opening(w / 2, bay - 0.12, 0.12, 2.75)
  const right = { ...left, x: w - left.x }
  wall(k, [0, w], [-0.49, 3.524], stock, [left, door, right], '#d5ccb2')
  folding(k, left, 4, 'glass:#65787e')
  folding(k, right, 4, 'glass:#556a6b')
  schoolDoor(k, door, true)
  for (const x of [w / 2 - bay / 2, w / 2 + bay / 2]) k.box(x, 1.59, 0.035, 0.11, 3.21, 0.111, dark)
  panel(k, w / 2, 2.917, 0.013, w - 1.04, 0.286, dash)
  panel(k, w / 2, 2.906, 0.035, 1.31, 0.196, 'enamel:#40393c')
  for (const x of [0.18, w - 0.18]) k.cyl(x, 1.48, 0.077, 0.043, 0.045, 3.29, dark, 7)
}

function rear(k: Kit, w: number) {
  const vents = [
    opening(w * 0.21, 1.46, 1.51, 2.2),
    opening(w * 0.44, 0.65, 1.51, 2.2),
    opening(w * 0.56, 0.65, 1.51, 2.2),
    opening(w * 0.76, 1.16, 1.51, 2.2),
    opening(w * 0.92, 0.59, 1.51, 2.2),
  ]
  wall(k, [0, w], [-0.48, 2.68], stock, vents)
  for (const h of vents) light(k, h, { across: h.w > 0.9 ? 2 : 1, glass: 'glass:#798588', frame: '#d4cec1' })
}

function pavilion(k: Kit, site: Feature) {
  fronted(k, site, 3, ([a, b, c, d]) => {
    const width = a[0],
      depth = 6.37
    const left: Vec2 = [0, -depth],
      right: Vec2 = [width, -depth]
    south(k, width)
    for (const [p, q] of [
      [a, right],
      [left, d],
    ])
      face(k, p, q, (w) => {
        const h = opening(w / 2, w - 1.36, 0.69, 2.79)
        wall(k, [0, w], [-0.56, 3.564], stock, [h])
        folding(k, h, 6, 'glass:#5f7374')
        k.cyl(0.22, 1.42, 0.078, 0.038, 0.04, 3.29, dark, 7)
      })
    // The later flat extensions occupy the back of each mapped square.
    for (const [p, q] of [
      [right, b],
      [c, left],
    ])
      face(k, p, q, (w) => {
        const east = p === right
        const h = opening(east ? 0.87 : w - 0.87, 1.01, 0.1, 2.27)
        // Only the third west return has uninterrupted brickwork.
        const hasDoor = east || site.id !== 'w166075635'
        wall(k, [0, w], [-0.55, 2.68], stock, hasDoor ? [h] : [])
        if (hasDoor) schoolDoor(k, h, false)
        if (east) k.cyl(w - 0.12, 1.19, 0.07, 0.04, 0.045, 2.938, dark, 7)
      })
    face(k, b, c, (w) => rear(k, w))
    const rearDepth = -(b[1] + c[1]) / 2 - depth
    k.box(width / 2, 2.685, -depth - rearDepth / 2, width + 0.28, 0.146, rearDepth + 0.24, 'metal:#807f75')
    k.box(width / 2, 3.093, -depth, width, 0.846, 0.12, stock)
    k.at(width / 2, 0, -depth / 2, 0, () =>
      pitched(k, {
        w: width / 2,
        d: depth / 2,
        eaves: 3.59,
        ridge: 5.18,
        wall: stock,
        finish: like('agedClay:#604633'),
        hips: [3.25, 3.25],
        over: 1,
        trim: china,
      })
    )
    for (const x of [-0.49, width + 0.49]) k.box(x, 3.03, -depth / 2, 1.04, 0.092, depth + 1.82, dark)
  })
}

function gymnasium(k: Kit, site: Feature) {
  fronted(k, site, 3, ([a, b, c, d]) => {
    const width = a[0],
      classroom = 9.87
    south(k, classroom)
    // The six formerly open bays are now enclosed with glazing
    // behind their original upright supports.
    const span = (width - classroom) / 6
    const bays = even(classroom, width, 6).map((x) => opening(x, span - 0.165, 0.21, 2.87, 0.28))
    wall(k, [classroom, width], [-0.54, 3.55], dark, bays)
    for (const h of bays)
      light(k, h, { across: 3, bars: [0.33, 0.74], glass: 'glass:#3c4a48', frame: '#726b55' })
    for (let i = 0; i <= 6; i++)
      k.box(classroom + i * span, 1.48, 0.03, 0.149, 3.35, 0.175, 'weatheredOak:#514029')
    face(k, c, d, (w) => {
      const h = opening(w - 2.57, 3.81, 0.65, 2.73)
      const doors = [opening(0.84, 1.12, 0.14, 2.29), opening(2.55, 0.89, 0.14, 2.29)]
      wall(k, [0, 3.58], [-0.54, 3.55], dash, doors)
      wall(k, [3.58, w], [-0.54, 3.55], stock, [h])
      for (const door of doors) schoolDoor(k, door, false)
      folding(k, h, 4, 'glass:#64635f')
      band(k, [0, 3.68], [2.77, 2.89], 0.37, 'metal:#433f3c')
      k.cyl(w - 0.33, 1.41, 0.059, 0.05, 0.059, 3.42, dark, 7)
    })
    face(k, a, b, (w) => wall(k, [0, w], [-0.46, 3.55], stock))
    face(k, b, c, (w) => wall(k, [0, w], [-0.46, 3.55], stock))
    k.at(width / 2, 0, -4.19, 0, () =>
      pitched(k, {
        w: width / 2,
        d: 4.19,
        eaves: 3.55,
        ridge: 5.22,
        wall: stock,
        hips: [4.23, 4.23],
        over: 0.78,
        trim: dark,
        finish: like('slate:#59595f'),
      })
    )
  })
}

export const classrooms = {
  w166075632: pavilion,
  w166075626: pavilion,
  w166075635: pavilion,
  w166075663: gymnasium,
}
