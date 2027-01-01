import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from './homeFinish'
import { attic, casement, frame } from './orchardAsterParts'
import { door, dormer, light, pipe, stock } from './orchardFacades'
import { at, bentRoof, mix } from './orchardSweetpeaBends'
import { sheet, walls, type P3 } from './placeParts'

const eaves = 5.713,
  ridge = 9.237
const white = 'enamel:#eae6dc'
const iron = 'metal:#363637'
const slate = 'slate:#777472'
export function hood(k: Kit, x: number, paint: string) {
  door(k, x, paint, 'squares', false)
  k.box(x, 2.343, 0.391, 1.529, 0.125, 0.909, white)
  k.box(x, 2.411, 0.391, 1.637, 0.053, 0.963, white)
  k.box(x, 2.483, 0.379, 1.681, 0.091, 1.023, 'metal:#777477')
  for (const s of [-1, 1]) {
    const a = x + s * 0.611
    k.box(a, 2.119, 0.074, 0.087, 0.427, 0.148, white)
    k.rod(a, 1.968, 0.115, a, 2.294, 0.561, 0.067, white, 4)
  }
}
function rear(k: Kit, hand: number, depth: number) {
  light(k, -1.182 * hand, 1.43, 1.064, 1.062, 1)
  light(k, 1.182 * hand, 1.164, 1.685, 2.151, 2)
  const pitch = Math.atan2(ridge - eaves, depth / 2)
  for (const x of [-1.182, 1.182]) {
    light(k, x, 4.115, 1.079, 1.148, 1)
    const y = eaves + 2.102 * Math.tan(pitch)
    k.box(x, y + 0.044, -2.102, 0.853, 0.085, 1.301, iron, pitch)
    k.box(x, y + 0.091, -2.102, 0.762, 0.072, 1.207, 'metal:#71818e', pitch)
  }
}
type Cottage = {
  ring: Vec2[]
  hand: number
  colour: string
  edge?: 'left' | 'right'
  darkFrames?: boolean
  timber?: string
}
// The houses by the green return at both ends of the three-storey mews.
export function cottage(
  k: Kit,
  site: Feature,
  { ring, hand, colour, edge, darkFrames, timber }: Cottage,
  end = false
) {
  const depth = Math.hypot(ring[0][0] - ring[3][0], ring[0][1] - ring[3][1])
  bentRoof(k, ring, eaves, ridge, stock.tint, slate, end ? 'both' : edge)
  walls(
    k,
    site,
    eaves,
    ({ w }, base, i) => {
      if (!end && ((i === 1 && edge !== 'right') || (i === 3 && edge !== 'left'))) return
      panel(k, -w / 2, w / 2, base, eaves, 0, stock)
      if (i === 1 || i === 3) return
      k.box(0, eaves - 0.105, 0.043, w, 0.202, 0.167, darkFrames ? iron : white)
      k.box(0, eaves + 0.008, 0.158, w, 0.092, 0.146, iron)
      if (i === 2) {
        rear(k, hand, depth)
        pipe(k, -w / 2 + 0.071, eaves)
        return
      }
      if (edge !== 'left' || darkFrames) pipe(k, -w / 2 + (edge ? 0.184 : 0.029), eaves)
      if (edge) {
        const x = (edge === 'left' ? -1 : 1) * (w / 2 - 0.179)
        for (let i = 0; i < 5; i++)
          k.box(x, eaves - 0.443 + i * 0.091, 0.061 + i * 0.019, 0.351, 0.064, 0.14, stock.tint)
      }
      const x = -1.017 * hand
      for (let i = 0; i < 10; i++)
        k.box(x, 2.031 + i * 0.151, 0.068, 1.175, 0.146, 0.126, timber ?? 'matte:#946d4e')
      for (const [u, y] of [
        [x, 1.446],
        [x, 4.081],
        [0.932 * hand, 4.083],
      ]) {
        if (darkFrames) casement(k, u, y, 1.148, 1.103, 1, 'none')
        else light(k, u, y, 1.149, 1.072, 1)
      }
      hood(k, 0.932 * hand, colour)
      k.box(1.784 * hand, 0.887, 0.081, 0.381, 0.473, 0.153, white)
      k.box(1.784 * hand, 0.334, 0.077, 0.059, 0.657, 0.068, white)
      k.box(-hand * (w / 2 - 0.332), 2.361, 0.054, 0.145, 0.159, 0.146, iron)
      k.at(0, 0, -0.377, 0, () => {
        if (darkFrames) attic(k, 0, eaves + 0.284, ridge + 0.284, depth)
        else dormer(k, 0, eaves + 0.284, ridge + 0.284, depth)
      })
    },
    ring
  )
}

export function roller(k: Kit, x: number, brown: boolean) {
  const w = 2.591
  k.box(x, 1.124, 0.031, w + 0.082, 2.319, 0.119, frame)
  k.box(x, 1.126, 0.107, w, 2.261, 0.076, brown ? 'matte:#8f5834' : 'enamel:#eeeadd')
  const n = brown ? 27 : 15
  for (let j = 1; j < n; j++) k.box(x, (j * 2.251) / n, 0.146, w, 0.014, 0.018, brown ? '#663e29' : '#bdbbb3')
}

// These rows step down from their street frontage to lower garden eaves.
export function unevenRoof(
  k: Kit,
  [a, b, c, d]: Vec2[],
  edge: 'left' | 'right' | undefined,
  eaves: number,
  rear: number,
  ridge: number,
  fraction: number
) {
  const slate = 'slate:#5b5d63'
  const u = at(mix(a, d, fraction), ridge),
    v = at(mix(b, c, fraction), ridge)
  const A = at(a, eaves),
    B = at(b, eaves),
    C = at(c, rear),
    D = at(d, rear)
  sheet(k, [A, B, v, u], slate)
  sheet(k, [C, D, u, v], slate)
  if (edge) sheet(k, edge === 'left' ? [D, A, u] : [B, C, v], stock.tint)
  k.rod(...u, ...v, 0.083, slate, 6)
  k.rod(...C, ...D, 0.078, frame, 6)
}

export function grid(k: Kit, x: number, y: number, w: number, pale: boolean, tall: boolean) {
  const n = w < 1 ? 1 : 2,
    h = tall ? 1.723 : 1.107
  if (pale) light(k, x, y, w, h, n)
  else casement(k, x, y, w, h, n, 'none')
  if (tall) k.box(x, y + 0.072, 0.151, w, 0.056, 0.057, pale ? white : frame)
}
export function solar(k: Kit, d: number, ridgeHeight = 8.206, eavesHeight = 5.617) {
  const pitch = Math.atan2(ridgeHeight - eavesHeight, d / 2)
  for (let i = -2; i <= 2; i++)
    for (let j = 0; j < 2; j++) {
      const x = i * 1.157,
        t = 1.177 + j * 1.746
      const z = -t * Math.cos(pitch),
        y = eavesHeight + t * Math.sin(pitch)
      k.box(x, y + 0.052, z, 1.154, 0.065, 1.738, 'metal:#7a7e83', pitch)
      k.box(x, y + 0.099, z, 1.113, 0.036, 1.692, 'metal:#34485e', pitch)
    }
}
export function canopy(k: Kit, x: number, colour: string) {
  door(k, x, colour, 'squares', false)
  k.box(x, 2.344, 0.353, 1.287, 0.108, 0.822, white)
  k.box(x, 2.413, 0.366, 1.426, 0.074, 0.902, white)
  k.box(x, 2.487, 0.376, 1.498, 0.076, 0.978, 'metal:#73747b')
  for (const sign of [-1, 1])
    k.rod(x + sign * 0.57, 2.04, 0.053, x + sign * 0.57, 2.341, 0.612, 0.067, white, 4)
}

export function zincDormer(k: Kit, x: number, wide: boolean, b: number, peak: number, pale = false) {
  const tin = 'metal:#757577'
  const w = wide ? 1.554 : 1.153
  const t = b + 1.196,
    slope = (peak - b) / 3.938,
    deep = 1.196 / slope
  // A shallow crown over the two folded zinc cheeks.
  k.at(x, 0, -0.129, 0, () => {
    k.box(0, b + 0.551, 0, w, 1.343, 0.151, tin)
    for (const s of [-1, 1]) {
      const edge: P3[] = [
        [(s * w) / 2, b, 0],
        [(s * w) / 2, t, -deep],
        [(s * w) / 2, t, 0],
      ]
      sheet(k, s === 1 ? edge : edge.reverse(), tin)
      k.box((s * w) / 4, t + 0.036, -deep / 2, w / 2 + 0.036, 0.144, deep + 0.158, tin, 0, 0, -s * 0.103)
    }
    k.at(0, 0, 0.077, 0, () => {
      const y = b + 0.522
      if (pale) light(k, 0, y, w - 0.213, 0.986, wide ? 2 : 1)
      else {
        casement(k, 0, y, w - 0.213, 0.986, wide ? 2 : 1, 'none')
        k.box(0, y - 0.493, 0.112, w - 0.159, 0.071, 0.202, frame)
      }
    })
  })
}
