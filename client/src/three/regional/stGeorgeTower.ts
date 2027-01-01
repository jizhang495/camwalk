import type { Kit } from '../kit'
import { archRing, plate, ribbon, type Arch } from './bodleyMasonry'
import { coat } from './homeFinish'
import { sheet, type P3 } from './placeParts'

// St George, Chesterton. NHLE 1245573 and John Sutton's view along
// Chesterfield Road, 12 May 2016. The small figure is a sketch of the
// carved soldier in the west niche, seen close up in REACH Ely, p.5.
const brick = coat('brick:#75574b:#9c8875:0.58')
const pale = 'portland:#ded1ae'
const lead = 'metal:#47473e'
const moss = 'portland:#997e53'
const old = 'portland:#b58c65'
const black = '#22242a'
const quarter = Math.PI / 2

// The panelled doors of the tower and narthex stay closed outside
// services and organised use.
export function stGeorgeDoor(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.188, 0.024, 1.77, 2.43, 0.104, '#402a21')
    for (const s of [-1, 1]) {
      k.box(s * 0.402, 1.151, 0.086, 0.779, 2.316, 0.067, 'weatheredOak:#893d24')
      for (const y of [0.384, 1.111, 1.839])
        k.box(s * 0.402, y, 0.126, 0.633, 0.573, 0.036, 'weatheredOak:#aa5127')
      k.box(s * 0.059, 1.087, 0.177, 0.021, 0.312, 0.058, 'metal:#c8a677')
      k.box(s * 0.886, 1.198, 0.111, 0.119, 2.51, 0.157, pale)
    }
    k.box(0, 2.501, 0.281, 2.08, 0.129, 0.759, pale)
    k.box(0, 2.576, 0.281, 2.097, 0.037, 0.765, lead)
    k.box(0, 0.04, 0.184, 1.974, 0.122, 0.403, old)
  })
}

function soldier(k: Kit) {
  const a: Arch = { x: 0, w: 1.19, sill: 3.13, spring: 5.038, apex: 5.633 }
  plate(k, archRing(a), [], 0.006, '#474638')
  for (const [depth, grow, tint] of [
    [0.114, 0.074, pale],
    [0.095, 0.218, old],
    [0.056, 0.328, pale],
  ] as const)
    ribbon(k, archRing(a, grow), 0.103, -0.01, depth, tint)
  k.box(0, 3.136, 0.096, 1.178, 0.154, 0.255, pale)
  k.cyl(0, 4.39, 0.152, 0.243, 0.299, 0.775, pale, 8)
  k.cyl(0, 4.977, 0.161, 0.117, 0.159, 0.377, pale, 7)
  k.cyl(0, 5.137, 0.179, 0.107, 0.202, 0.149, old, 8)
  for (const side of [-1, 1]) {
    k.rod(side * 0.119, 4.088, 0.16, side * 0.179, 3.355, 0.182, 0.083, pale, 6)
    k.box(side * 0.179, 3.302, 0.219, 0.174, 0.142, 0.235, pale)
    k.rod(side * 0.173, 4.706, 0.153, side * 0.358, 4.32, 0.18, 0.086, pale, 6)
    k.rod(side * 0.358, 4.32, 0.18, side * 0.061, 4.45, 0.351, 0.076, pale, 6)
  }
  k.rod(0, 4.636, 0.36, 0, 3.38, 0.36, 0.034, old, 5)
  k.box(0, 4.283, 0.36, 0.484, 0.057, 0.038, pale)
}

function belfry(k: Kit) {
  const a: Arch = { x: 0, w: 0.956, sill: 20.58, spring: 24.557, apex: 25.035 }
  for (const s of [-1, 1]) {
    k.box(s * 1.416, 22.71, 0.012, 0.316, 6.97, 0.269, brick.tint)
    k.box(s * 0.856, 22.717, 0.019, 0.103, 6.863, 0.119, old)
  }
  k.box(0, 22.82, 0.011, 1.622, 5.72, 0.044, coat('brick:#71523f:#796757:0.48').tint)
  plate(k, archRing(a), [], 0.045, black)
  ribbon(k, archRing(a, 0.073), 0.117, 0.032, 0.133, pale)
  for (let i = 0; i < 17; i++) k.box(0, 20.625 + 0.24 * i, 0.094, 0.943, 0.049, 0.197, 'metal:#685f53', 0.3)
  k.box(0, 20.421, 0.084, 1.202, 0.079, 0.238, pale)
}

// A square, ogee copper cap. Rounded corners are carried all the way to
// the foot of the short central needle, with seams on the four hips.
function cap(k: Kit) {
  const profile: [number, number][] = [
    [1.864, 26.978],
    [1.774, 27.205],
    [1.751, 27.667],
    [1.562, 28.262],
    [1.168, 28.737],
    [0.369, 29.129],
    [0.199, 29.386],
  ]
  const point = (i: number, [width, y]: [number, number]): P3 => {
    const t = (i * Math.PI) / 12
    const side = (x: number) => width * Math.sign(x) * Math.abs(x) ** 0.514
    return [side(Math.cos(t)), y, side(Math.sin(t))]
  }
  for (let j = 1; j < profile.length; j++) {
    for (let i = 0; i < 24; i++) {
      const a = point(i, profile[j - 1]),
        b = point(i, profile[j])
      sheet(
        k,
        [a, b, point(i + 1, profile[j]), point(i + 1, profile[j - 1])],
        i % 3 ? 'metal:#6eac98' : 'metal:#72b39d'
      )
      if (i % 3 === 0) k.rod(...a, ...b, 0.016, 'metal:#518572', 5)
    }
  }
  k.cyl(0, 29.358, 0, 0.247, 0.262, 0.074, 'metal:#4b7668', 10)
  k.cyl(0, 30.468, 0, 0.041, 0.218, 2.234, lead, 8)
}

export function stGeorgeTower(k: Kit) {
  k.at(-6.794, 0, -2.003, 0, () => {
    k.box(0, 9.111, 0, 4.006, 19.15, 4.006, brick.tint)
    for (const [y, w, h, finish] of [
      [18.68, 4.038, 0.275, moss],
      [19.064, 3.828, 0.568, moss],
      [22.828, 3.381, 7.226, brick.tint],
      [26.064, 3.541, 0.179, pale],
      [26.275, 3.459, 0.208, old],
      [26.513, 3.811, 0.211, moss],
      [26.709, 3.97, 0.191, lead],
      [26.918, 3.804, 0.25, old],
    ] as const)
      k.box(0, y, 0, w, h, w, finish)
    for (let i = 0; i < 4; i++) k.at(0, 0, 0, i * quarter, () => k.at(0, 0, 1.691, 0, () => belfry(k)))
    k.at(0, 0, 2.003, 0, () => {
      stGeorgeDoor(k, 0)
      soldier(k)
    })
    k.at(-2.003, 0, 0, -quarter, () => {
      const a: Arch = { x: 0, w: 0.81, sill: 6.12, spring: 8.823, apex: 9.228 }
      plate(k, archRing(a), [], 0.01, 'glass:#494744')
      ribbon(k, archRing(a, 0.053), 0.102, -0.009, 0.105, pale)
      k.box(0, 7.652, 0.04, 0.037, 3.047, 0.041, lead)
      for (let i = 0; i < 6; i++) k.box(0, 6.31 + 0.471 * i, 0.046, 0.798, 0.028, 0.03, lead)
    })
    cap(k)
  })
}
