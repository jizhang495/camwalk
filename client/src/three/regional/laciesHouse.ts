import { entrance, slope, stack } from '../blocks/grantchesterCottages'
import type { Kit } from '../kit'
import { plate, reveal, type Pt } from './bodleyMasonry'
import { opening, sash } from './gwydirParts'
import { coat, face, panel, type Point } from './homeFinish'

// Lacies Farmhouse, 34 Coton Road. Historic England 1162806 records
// a kitchen wing with a mansard and a half-hipped main range. The
// light gable is visible through the drive in N Chadwick's 2016 view.
// https://www.geograph.org.uk/photo/5019015
export const red = coat('brick:#81422e:#a98169:0.63')
export const clay = coat('agedClay:#633c2e')
const lime = coat('render:#e6dec5')
const joinery = '#ebe5d6'
const lead = 'metal:#363535'
const old = 'stock:#b4a280'
const brown = 'weatheredOak:#602e1f'
const unit = 8.01,
  end = 21.47,
  far = 6.84
const left = unit + 1.235,
  right = end - 1.235
const eave = 5.818,
  high = 9.844

// Segmental brick heads, with a hung sash below the shallow rise.
function front(k: Kit, a: number, b: number, h: number, centres: number[], lower: boolean) {
  const mid = (a + b) / 2
  const holes = centres.flatMap((x) => {
    const low = opening(x, lower ? 1.184 : 1.271, 0.731, lower ? 2.461 : 2.681, 0.128)
    return lower ? [low] : [...(x === mid ? [] : [low]), opening(x, 1.231, 3.702, 5.187, 0.119)]
  })
  const curve = (x: number, w: number, y: number): Pt[] =>
    Array.from({ length: 9 }, (_, i) => {
      const t = 1 - i / 4
      return [x + (w * t) / 2, y + 0.101 * (1 - t * t)]
    })
  const rings = holes.map(({ x, w, low, top }): Pt[] => [
    [x - w / 2, low],
    [x + w / 2, low],
    ...curve(x, w, top),
  ])
  plate(
    k,
    [
      [a, -0.428],
      [b, -0.428],
      [b, h],
      [a, h],
    ],
    rings,
    0,
    red
  )
  panel(k, a, b, -0.429, 0.212, 0.008, coat('brick:#693e2c:#9c7e64:0.58'))
  for (const [i, o] of holes.entries()) {
    const { x, w, low, top, deep } = o
    reveal(k, rings[i], rings[i], 0, deep, '#ba8263')
    plate(k, [...curve(x, w, top), [x, top - 0.044]], [], -deep, coat('board:#cfbd99'))
    sash(k, o, { lights: 3, rows: 2, frame: joinery })
    const lowerEdge = curve(x, w, top),
      upperEdge = curve(x, w + 0.191, top + 0.177)
    for (let j = 0; j < 8; j++)
      plate(
        k,
        [lowerEdge[j], upperEdge[j], upperEdge[j + 1], lowerEdge[j + 1]],
        [],
        0.022,
        coat(j % 3 ? 'brick:#89442e' : 'brick:#783c2c')
      )
    k.box(x, low - 0.041, 0.017, w + 0.15, 0.078, 0.192, 'portland:#c9ad8b')
  }
  k.box(mid, h - 0.134, 0.081, b - a, 0.182, 0.173, joinery)
  k.rod(a, h - 0.041, 0.157, b, h - 0.041, 0.157, 0.072, lead, 8)
  if (lower) return
  entrance(k, mid, 0.137, '#504534')
  k.box(mid, 0.068, 0.173, 1.779, 0.154, 0.407, 'stone:#b69b75')
  for (const s of [-1, 1]) {
    const x = mid + s * 0.709
    k.box(x, 1.364, 0.101, 0.133, 2.558, 0.163, joinery)
    k.box(x, 2.437, 0.267, 0.112, 0.103, 0.541, joinery)
    k.box(x, 2.269, 0.258, 0.097, 0.438, 0.107, joinery, -0.718)
    k.rod(x + s * 5.604, -0.244, 0.103, x + s * 5.604, eave - 0.071, 0.103, 0.047, lead, 7)
  }
  k.box(mid, 2.571, 0.281, 1.859, 0.159, 0.672, joinery)
  k.box(mid, 2.682, 0.297, 1.968, 0.071, 0.742, 'metal:#66605b')
}

function mainRoof(k: Kit) {
  const lip = 0.133,
    trim = 8.442,
    drop = 1.235
  // The cut hoods and the two courses of each half-hip meet on the
  // same pitch. Where a stack breaks the ridge it rises over the end.
  slope(k, left, right, [eave, lip], [high, -far / 2], clay.tint, [
    { x: 10.788, width: 1.383, face: -0.928, head: 7.911 },
    { x: 18.689, width: 1.383, face: -0.928, head: 7.911 },
  ])
  const zAt = (y: number) => lip - ((y - eave) * (far / 2 + lip)) / (high - eave)
  const close = zAt(trim)
  const roofFace = (pts: Point[], hips = false) =>
    face(
      k,
      pts,
      clay,
      pts.map(([x, y, z]): Pt => [hips ? z : x, Math.hypot(z + far / 2, y - high)])
    )
  // Back is plain tiled apart from the matching short hips.
  roofFace([
    [right, eave, -far - lip],
    [left, eave, -far - lip],
    [left, high, -far / 2],
    [right, high, -far / 2],
  ])
  for (const s of [-1, 1]) {
    const u = s === 1 ? end : unit
    const edge = u - s * drop
    const cut = u + s * 0.111
    k.at(u, 0, 0, (s * Math.PI) / 2, () => {
      const rev = (z: number) => -s * z
      plate(
        k,
        [
          [0, -0.239],
          [rev(-far), -0.239],
          [rev(-far), eave],
          [rev(-far - close), trim],
          [rev(close), trim],
          [0, eave],
        ],
        [],
        0,
        lime
      )
    })
    for (const side of [-1, 1]) {
      const z = side > 0 ? lip : -far - lip
      const le = side > 0 ? close : -far - close
      const pts: Point[] = [
        [edge, eave, z],
        [cut, eave, z],
        [cut, trim, le],
        [edge, high, -far / 2],
      ]
      roofFace(s === side ? pts : pts.reverse())
      k.rod(cut, trim, le, edge, high, -far / 2, 0.073, brown, 7)
      k.rod(cut, eave, z, cut, trim, le, 0.071, brown, 7)
    }
    const cap: Point[] = [
      [cut, trim, close],
      [cut, trim, -far - close],
      [edge, high, -far / 2],
    ]
    roofFace(s === 1 ? cap : cap.reverse(), true)
    const x = u - s * 0.237,
      z = -far / 2 - 0.091
    k.box(x, 8.371, z, 0.866, 3.826, 0.732, old)
    stack(k, x, z, 10.632, 2, old)
  }
  k.rod(left, high, -far / 2, right, high, -far / 2, 0.098, brown, 7)
}

function wingRoof(k: Kit) {
  const foot = 3.123,
    breakAt = 5.895,
    top = 7.456,
    depth = 8.432
  const over = 0.112
  slope(k, -0.121, unit, [foot, over], [breakAt, -1.486], clay.tint, [
    { x: 5.242, width: 1.488, face: -0.558, head: 5.184 },
  ])
  const profile: Pt[] = [
    [-1.486, breakAt],
    [-4.212, top],
    [-6.947, breakAt],
    [-depth - over, foot],
  ]
  for (let i = 1; i < profile.length; i++) {
    const [z, y] = profile[i - 1],
      [v, h] = profile[i]
    face(
      k,
      [
        [-0.121, y, z],
        [unit, y, z],
        [unit, h, v],
        [-0.121, h, v],
      ],
      clay,
      [
        [0, 0],
        [unit, 0],
        [unit, 3.029],
        [0, 3.029],
      ]
    )
  }
  k.at(0, 0, 0, -Math.PI / 2, () => {
    const ring: Pt[] = [[-depth, -0.371], [0, -0.371], [0, foot], ...profile]
    const light = opening(-4.513, 0.764, 3.928, 5.132, 0.128)
    const hole: Pt[] = [
      [-4.895, 3.928],
      [-4.131, 3.928],
      [-4.131, 5.132],
      [-4.895, 5.132],
    ]
    plate(k, ring, [hole], 0, lime)
    reveal(k, hole, hole, 0, 0.128, '#c7b89e')
    sash(k, light, { rows: 2, lights: 2 })
    k.box(-4.51, 3.889, 0.027, 0.886, 0.068, 0.185, joinery)
  })
  k.box(unit / 2, 1.325, -depth, unit, 3.726, 0.152, old)
  k.rod(-0.094, top, -4.212, unit, top, -4.212, 0.081, brown, 7)
}

export function house(k: Kit) {
  front(k, 0, unit, 3.163, [2.383], true)
  front(k, unit, end, eave, [10.788, (unit + end) / 2, 18.689], false)
  mainRoof(k)
  wingRoof(k)
}
