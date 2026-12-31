import { panel, sheet, stroke, type Point } from '../blocks/botolphMasonry'
import { clearPane } from '../blocks/norfolkJoinery'
import { frame } from '../blocks/orchardHotels'
import type { Kit } from '../kit'
import { boards, buff, casement, entrance, face, iron } from './chieftainJoinery'
import { westYaw } from './places/plans/chieftainCorners'

// The two archive views see into the same recess from different angles.
// At 125 the diagonal soffit leads back to the ridge of each hipped wing.
// https://www.rightmove.co.uk/house-prices/details/7c4f5902-a19c-47a5-92fc-fbdc804d6fc1
// https://www.rightmove.co.uk/house-prices/details/61f6369b-cd35-4ba8-a5f6-cf731c101fb4
const apricot = 'render:#f1b792'
const coral = 'render:#cd785f'
const soffit = '#efe7d8'
const cover = 'slate:#6e6d68'
const eaves = 8.57

function roof(k: Kit) {
  // EA TL4060 puts the two ridges together at about 11.6 m.
  // Clip each outer slope to the roof of the projecting stair.
  const a: Point = [-0.46, eaves, 0.49]
  const b: Point = [17.65, eaves, 0.49]
  const c: Point = [20.84, eaves, -2.32]
  const d: Point = [20.84, eaves, -20.51]
  const e: Point = [12.5, eaves, -20.51]
  const f: Point = [12.5, eaves, -8.63]
  const g: Point = [-0.46, eaves, -8.63]
  const join: Point = [16.4, 11.63, -3.92]
  const south: Point = [4.03, 11.63, -3.92]
  const west: Point = [16.4, 11.63, -16.33]
  const left: Point = [19.53, eaves, 2.37]
  const right: Point = [22.69, eaves, -0.79]
  const apex: Point = [21.11, 11.63, 0.79]
  sheet(k, a, b, join, south, cover)
  sheet(k, c, d, west, join, cover)
  sheet(k, e, f, join, west, cover)
  sheet(k, f, g, south, join, cover)
  k.tri(d, e, west, cover)
  k.tri(g, a, south, cover)
  sheet(k, b, left, apex, join, cover)
  sheet(k, right, c, join, apex, cover)
  const lower = ([x, y, z]: Point): Point => [x, y - 0.139, z]
  for (const [p, q] of [
    [a, b],
    [b, left],
    [left, apex],
    [apex, right],
    [right, c],
    [c, d],
    [d, e],
    [e, f],
    [f, g],
    [g, a],
  ]) {
    sheet(k, lower(p), lower(q), q, p, soffit)
    if (p[1] === eaves && q[1] === eaves) {
      const mid = (u: number) => (p[u] + q[u]) / 2
      k.box(
        mid(0),
        eaves - 0.057,
        mid(2),
        Math.hypot(q[0] - p[0], q[2] - p[2]),
        0.087,
        0.093,
        iron,
        0,
        Math.atan2(p[2] - q[2], q[0] - p[0])
      )
    }
  }
  // The underside of the overhang is visible from both pavements.
  sheet(k, lower(join), lower(apex), lower(left), lower(b), soffit, 0.68, 0.99)
  sheet(k, lower(join), lower(c), lower(right), lower(apex), soffit, 0.68, 0.99)
  // The return soffits are flat. Close the two gaps at the rising gable.
  const base = ([x, , z]: Point): Point => [x, 8.339, z]
  sheet(k, base(b), base(join), lower(join), lower(b), soffit, 0.89, 0.66)
  sheet(k, base(join), base(c), lower(c), lower(join), soffit, 0.89, 0.66)
  k.box(8.62, eaves - 0.187, -4.072, 18.16, 0.096, 9.105, soffit)
  k.box(16.67, eaves - 0.188, -11.416, 8.32, 0.096, 18.158, soffit)
}

function stairWindow(k: Kit, x: number, sill: number, height: number, landing = false) {
  // Only the common stair is visible. Return the floor and the dark
  // rear wall behind the plate glass. Both ground doors stay closed.
  const w = 1.584
  const y = sill + height / 2
  k.box(x, y, -1.16, w + 0.078, height + 0.074, 0.09, '#736c62')
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y, -0.544, 0.068, height + 0.098, 1.19, frame)
    k.box(x, y + (s * height) / 2, -0.544, w + 0.043, 0.057, 1.19, frame)
  }
  if (landing) {
    k.box(x, sill + 0.13, -0.72, w, 0.23, 0.91, '#898581')
    k.box(x, sill + 0.918, -0.618, w, 0.047, 0.051, iron)
    for (let i = 0; i < 7; i++) k.box(x - 0.66 + i * 0.22, sill + 0.556, -0.616, 0.027, 0.752, 0.03, iron)
  } else {
    for (let i = 0; i < 6; i++)
      k.box(x - 0.648 + i * 0.259, sill - 0.072 + i * 0.172, -0.641, 0.267, 0.184, 0.904, '#8f897e')
    stroke(k, x - 0.758, sill + 0.498, x + 0.174, sill + 1.116, -0.205, 0.046, iron)
  }
  panel(k, x, y, 0.014, w, height, clearPane)
  k.box(x - 0.066, y, 0.033, 0.053, height, 0.076, frame)
  k.box(x - 0.417, y + 0.072, 0.033, 0.718, 0.054, 0.076, frame)
}

function tower(k: Kit) {
  const shade: [number, number, number] | undefined = k.scope === 'district' ? [0.7, 0.7, 0.66] : undefined
  face(k, [17.855, 0.115], [20.205, 2.465], (w) => {
    const mid = w / 2
    panel(k, mid, 0.96, 0, w, 2.966, buff)
    for (const side of [-1, 1])
      panel(k, mid + (side * (w + 1.53)) / 4, 5.515, 0, (w - 1.53) / 2, 6.17, apricot, 0.97, 0.8)
    panel(k, mid, 8.9, 0, w, 0.669, apricot, 0.8, 0.7)
    k.tri([0, 9.23, 0], [w, 9.23, 0], [mid, 11.523, 0], apricot, undefined, shade)
    stairWindow(k, mid, 2.457, 1.095)
    boards(k, mid, 1.626, 3.566, 5.231)
    stairWindow(k, mid, 5.234, 1.549, true)
    panel(k, mid, 7.685, 0, 1.539, 1.809, apricot, 0.95, 0.8)
    // Project the white bargeboards ahead of the gable.
    for (const side of [-1, 1]) stroke(k, mid, 11.59, mid + side * 2.24, 8.49, 2.944, 0.175, soffit)
  })
  k.box(17.822, 1.047, -0.064, 0.074, 3.12, 0.13, buff)
  for (const left of [true, false]) {
    face(k, left ? [17.855, 2.465] : [20.205, 2.465], left ? [17.855, 0.115] : [17.855, 2.465], (w) => {
      panel(k, w / 2, 5.824, 0, w, 6.814, apricot, 0.91, 0.7)
      k.tri([0, 9.23, 0], [w, 9.23, 0], [left ? 0 : w, 11.523, 0], apricot, undefined, shade)
      for (const low of [3.76, 5.96]) casement(k, w / 2, low, 0.53, 0.812, 4)
    })
    face(k, left ? [15.04, 0] : [20.205, 2.465], left ? [17.855, 0] : [20.205, 6.15], (w) => {
      panel(k, w / 2, 1.052, 0, w, 3.06, buff)
      entrance(k, w * 0.488)
      casement(k, left ? 0.376 : w - 0.405, 0.346, 0.474, 1.829, 2)
      k.box(w / 2, 2.545, 0.375, w + 0.23, 0.126, 1.22, soffit)
      k.box(w / 2, 2.674, -0.48, w + 0.22, 0.099, 2.931, cover, -0.092)
      k.box(w / 2, 2.583, 0.984, w + 0.262, 0.063, 0.094, iron)
    })
    face(k, left ? [15.04, 0] : [17.855, 6.15], left ? [15.04, 2.465] : [20.205, 6.15], (w) => {
      panel(k, w / 2, 5.455, 0, w, 6.24, apricot, 0.87, 0.61)
    })
    face(k, left ? [15.04, 2.465] : [17.855, 2.465], left ? [17.855, 2.465] : [17.855, 6.15], (w) => {
      panel(k, w / 2, 5.505, 0, w, 6.172, '#4f473b')
      for (const y of [2.821, 5.677]) {
        casement(k, w / 2, y, w - 0.23, 2.292, 30)
        boards(k, w / 2, w, y + 2.34, y + 2.797)
      }
    })
  }
}

// The Circus Drive face has three groups, starting with the high pair
// of French windows. The shorter Chieftain Way face reverses them.
function wings(k: Kit) {
  for (const drive of [true, false]) {
    face(k, drive ? [0, 0] : [20.205, 6.15], drive ? [15.04, 0] : [20.205, 20.12], (w) => {
      panel(k, w / 2, 4.011, 0, w, 9.09, buff, 0.97, 1)
      const bay = (x: number) => (drive ? x : w - x)
      panel(k, bay(7.82), 5.551, 0.006, 4.986, 5.782, drive ? apricot : coral)
      if (drive) panel(k, 2.796, 5.55, 0.006, 5.035, 5.78, apricot)
      for (let j = 0; j < 3; j++) {
        const low = 0.18 + j * 2.78
        casement(k, bay(2.8), low, 2.648, 2.11, 8 + j, j > 0)
        for (const x of [6.55, 9.21]) {
          if (drive && x === 6.55 && j === 1) casement(k, bay(x), low + 1.118, 1.07, 0.91, 2)
          else casement(k, bay(x), low + 0.71, 1.11, 1.407, 10 + j)
        }
        casement(k, bay(w - 1.582), low + 0.82, 0.869, 1.288, 18 + j)
      }
      for (const x of [0.347, 10.43]) {
        k.cyl(bay(x), 4.1, 0.111, 0.051, 0.051, 8.612, iron, 6)
        for (const y of [0.67, 3.44, 6.26]) k.box(bay(x), y, 0.085, 0.128, 0.054, 0.139, iron)
      }
    })
  }
  face(k, [20.205, 20.12], [12.95, 20.12], (w) => {
    panel(k, w / 2, 4.01, 0, w, 9.088, apricot)
    for (const h of [1.03, 3.84, 6.65]) casement(k, 2.055, h, 1.115, 1.236, 21)
  })
  face(k, [0, 8.397], [0, 0], (w) => {
    panel(k, w / 2, 4.01, 0, w, 9.088, apricot)
    for (const h of [1.03, 3.84, 6.65]) casement(k, w - 2.154, h, 1.115, 1.236, 15)
  })
  for (const front of [true, false]) {
    face(k, front ? [12.95, 20.12] : [12.95, 8.397], front ? [12.95, 8.397] : [0, 8.397], (w) => {
      panel(k, w / 2, 4.01, 0, w, 9.088, buff)
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++)
          casement(k, (w * (i + 0.5)) / 4, 0.936 + 2.781 * j, i === 1 ? 0.805 : 1.488, 1.36, 31 + 3 * i + j)
    })
  }
}

export function chieftainGable(k: Kit) {
  k.at(38.3, 0, -3354, westYaw, () => {
    wings(k)
    tower(k)
    roof(k)
  })
}
