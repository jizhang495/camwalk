import { later, type Kit } from '../kit'
import { limestone } from '../limestone'
import {
  archLine,
  archRing,
  decorated,
  foil,
  light,
  plate,
  pointedWindow,
  reveal,
  ribbon,
  windowHole,
  type Arch,
  type Pt,
} from './bodleyMasonry'
import { coat } from './homeFinish'

// Bath stone outside, warmer limestone on the inner splays. Fine joints
// follow the first two stages of the tower in the parish photographs.
export const ashlar = { ...coat('portland:#d3c4a7'), scale: 1.54 }
export const face = limestone('#cebc9d', 0.23)
export const edge = limestone('#b9ad98', 0.36)
export const honey = { ...coat('portland:#e1d4bb'), scale: 1.48 }
export const floor = -0.61
export const oak = 'weatheredOak:#694734'
export const iron = 'metal:#594f44'
export const lead = 'metal:#868488'
export const eastward = Math.PI / 2
export const northward = Math.PI
const glazing = { stone: face, glass: 'leaded:#51504c', mould: edge }

export const rect = (l: number, r: number, low: number, top: number): Pt[] => [
  [l, low],
  [r, low],
  [r, top],
  [l, top],
]
export const circle = (x: number, y: number, r: number): Pt[] =>
  Array.from({ length: 20 }, (_, i) => [
    x + r * Math.cos((i * Math.PI) / 10),
    y + r * Math.sin((i * Math.PI) / 10),
  ])
export const lancet = (x: number, w: number, sill: number, spring: number, apex: number): Arch => ({
  x,
  w,
  sill,
  spring,
  apex,
})

export function ringLight(k: Kit, x: number, y: number, r: number) {
  const outside = circle(x, y, r)
  const inside = circle(x, y, r - 0.108)
  const cross = foil(x, y, r - 0.17, 4, Math.PI / 4)
  plate(k, circle(x, y, r + 0.069), [outside], 0.056, edge)
  reveal(k, circle(x, y, r + 0.069), circle(x, y, r + 0.069), 0.056, 0.063, face)
  reveal(k, outside, inside, 0.056, 0.217, face)
  plate(k, inside, [cross], -0.161, face)
  reveal(k, cross, cross, -0.161, 0.117, face)
  plate(k, inside, [], -0.279, glazing.glass)
  plate(k, inside, [cross], -0.299, face)
  plate(k, inside, [], -0.291, 'light:#ffefc9')
  reveal(k, outside, inside, -0.531, -0.232, face)
}

// The east window is five clear lights under the C14 intersecting head.
// Three rows of diminishing cusped openings leave the glass visible
// right into the crown. Keep the centre lines from the March 2026 view.
function eastLights(a: Arch): Pt[][] {
  const p = a.w / 5,
    holes: Pt[][] = []
  for (let i = -2; i <= 2; i++) holes.push(light(i * p, p - 0.092, a.sill, a.spring - 0.29, a.spring + 0.381))
  for (const s of [-1, 1]) {
    holes.push(foil(s * p * 1.5, a.spring + 0.473, 0.303, 3, Math.PI / 2, 7))
    holes.push(foil(s * p * 0.5, a.spring + 0.552, 0.359, 3, Math.PI / 2, 7))
    holes.push(foil(s * p, a.spring + 1.043, 0.269, 3, Math.PI / 2, 7))
    holes.push(foil(s * p * 0.5, a.spring + 1.381, 0.259, 3, Math.PI / 2, 7))
  }
  holes.push(foil(0, a.spring + 1.863, 0.341, 5, Math.PI / 2))
  return holes
}

export type Window = [arch: Arch, lights: number, coloured?: boolean]

// The inside presents the same cutouts with an illuminated glass face.
// A few of the chancel lights have surviving Victorian coloured glass.
function windowBay(k: Kit, a: Arch, n: number, colour = false, depth = 0.53) {
  const holes =
    n === 1
      ? [light(a.x, a.w - 0.127, a.sill + 0.024, a.spring - 0.06, a.apex - 0.106)]
      : n === 5
        ? eastLights(a)
        : decorated(a, n)
  pointedWindow(k, a, holes, glazing, { depth: 0.198, thick: 0.107, hood: n > 1, drop: 0.24 })
  later(k, () => {
    const revealDepth = 0.391
    reveal(k, windowHole(a, 0.24), archRing(a), -depth, revealDepth - depth, face)
    plate(k, archRing(a, 0.012, 0.012), holes, -revealDepth, face)
    plate(k, archRing(a), [], -0.32, colour ? 'light:#ffc778' : 'light:#ffefcf')
    const p = a.w / n
    for (let i = 0; i < n; i++) {
      const x = a.x + p * (i + 0.5 - n / 2)
      if (colour) {
        const h = (a.spring - a.sill - 0.37) / 5
        const colours = ['#ad543f', '#49616a', '#ce9041', '#416477', '#935141']
        for (let j = 0; j < 5; j++) {
          const y = a.sill + 0.034 + h * j
          plate(k, rect(x - p * 0.393, x + p * 0.393, y, y + h - 0.038), [], -0.336, colours[(i + j) % 5])
          plate(k, foil(x, y + h * 0.5, Math.min(0.164, h * 0.435)), [], -0.352, 'light:#ffd890')
        }
      }
      if (n > 1)
        for (let y = a.sill + 0.486; y < a.spring - 0.24; y += 0.612)
          plate(k, rect(x - p * 0.43, x + p * 0.43, y, y + 0.026), [], -0.372, '#847666')
    }
  })
}

export function wall(k: Kit, outline: Pt[], lights: Window[], depth = 0.53, other: Pt[][] = []) {
  const holes = [...lights.map(([a]) => windowHole(a, 0.24)), ...other]
  plate(k, outline, holes, 0, ashlar)
  plate(k, outline, holes, -depth, honey)
  for (const [a, n, colour] of lights) windowBay(k, a, n, colour, depth)
}

// A clear arch in the centre of a wall. The inner order runs the full
// thickness to meet the rear moulding. Used at both ends of the nave.
export function opening(k: Kit, a: Arch, halfWidth: number, h: number, d: number) {
  const contour: Pt[] = [
    [-halfWidth, a.spring],
    [-halfWidth, h],
    [halfWidth, h],
    [halfWidth, a.spring],
    ...archLine(a),
  ]
  for (const z of [0, -d]) {
    plate(k, contour, [], z, honey)
    ribbon(k, archLine(a, 0.14), 0.172, z - 0.067, z + 0.067, edge)
    ribbon(k, archLine(a, 0.269), 0.084, z - 0.029, z + 0.029, face)
  }
  ribbon(k, archLine(a, 0.035), 0.099, -d - 0.077, 0.077, face)
  for (const s of [-1, 1]) {
    k.box(
      (s * (halfWidth + a.w / 2)) / 2,
      (a.spring + floor) / 2,
      -d / 2,
      halfWidth - a.w / 2,
      a.spring - floor,
      d,
      face
    )
    for (const z of [0, -d])
      for (const r of [0.073, 0.183, 0.292])
        k.cyl(s * (a.w / 2 + r), a.spring / 2 - 0.24, z, 0.057, 0.064, a.spring + 0.49, face, 7)
  }
}
