import type { Kit } from '../kit'
import { coat, face, flat, panel } from './homeFinish'
import { quad } from './wychfieldParts'

// White concrete frames with brick panels, by Lyster and Grillet, 1967 to 1968, for the courts
// and the groundsman's house of Trinity College at the Old Field.
//   Seen over the field, 6 September 2000:
//   https://www.cambridge2000.com/cambridge2000/html/0009/P9062439.html
//   Stephen Craven from Grange Road, 25 August 2025:
//   https://www.geograph.org.uk/photo/8138657
export const frame = 'castConcrete:#f2f1eb'
const stock = coat('gault:#a19078:#8e826d:0.34')
const pale = coat('gault:#c9b797:#b6a78e:0.31')
const zinc = { ...flat('ribbedMetal:#727872'), scale: 0.45 }
const dark = 'enamel:#333534'
const white = 'enamel:#f0eee6'

type Opening = [centre: number, width: number, kind?: 'slot' | 'blind' | 'awning' | 'door' | 'shutter' | 'pair']
type Side = {
  posts?: number[]
  glass?: Opening[]
  rows?: Opening[][]
  canopy?: number
  plaque?: number
  paleStock?: boolean
}

// Recess the glazing between solid jambs. Both court lights have a
// top-hung opening pane, with a dark gap beneath its projecting rail.
function opening(k: Kit, [x, w, kind]: Opening, sill: number, head: number) {
  const h = head - sill
  const l = x - w / 2,
    r = x + w / 2
  const trim = kind === 'slot' || kind === 'door' || kind === 'shutter' ? dark : white
  for (const side of [-1, 1])
    k.box(x + side * (w / 2 - 0.026), (sill + head) / 2, -0.034, 0.052, h, 0.124, trim)
  for (const y of [sill, head]) k.box(x, y, -0.034, w, 0.051, 0.124, trim)

  if (kind === 'shutter') {
    // Turn the roof folds across the door and halve their pitch for the roller slats.
    panel(k, l, r, sill, head, -0.078, { ...flat('ribbedMetal:#fff9e6', 1.25), turn: Math.PI / 2, scale: 2 })
    k.box(x, head - 0.11, -0.018, w, 0.18, 0.098, '#c6bcac')
    k.box(x, sill + 0.85, -0.02, 0.24, 0.044, 0.13, dark)
  } else if (kind === 'door') {
    const top = sill + 2.12
    quad(k, l, r, top, head, -0.082, 'glass:#242a2d')
    k.box(x, (top + sill) / 2, -0.052, w - 0.09, top - sill, 0.072, white)
    k.box(x, top, -0.031, w, 0.058, 0.126, dark)
    k.box(r - 0.14, sill + 1, 0.006, 0.03, 0.27, 0.068, dark)
  } else if (kind === 'pair') {
    // The pale double leaves below the high court are solid to the lintel.
    k.box(x, (head + sill) / 2, -0.083, 0.04, h, 0.024, dark)
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 4 - 0.016), (head + sill) / 2, -0.048, w / 2 - 0.055, h - 0.05, 0.066, white)
      k.box(x + s * 0.084, sill + 1.16, -0.005, 0.031, 0.36, 0.057, dark)
    }
    k.box(x, head - 0.072, 0.016, w, 0.06, 0.07, '#d1d1c5')
  } else if (kind === 'awning') {
    const drop = h * 0.59,
      out = 0.215
    const pivot = head - drop / 2
    const angle = -Math.atan2(out, drop),
      length = Math.hypot(drop, out)
    quad(k, l, r, sill, head - drop, -0.08, 'glass:#4e605e')
    quad(k, l, r, head - drop, head, -0.085, '#171b1d')
    k.box(x, pivot, -0.053 + out / 2, w - 0.096, length, 0.024, 'glass:#3d5964', angle)
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 - 0.066), pivot, -0.053 + out / 2, 0.05, length, 0.058, white, angle)
    k.box(x, head - drop, out - 0.053, w - 0.064, 0.075, 0.068, white, angle)
    k.box(x, head - drop, -0.027, w, 0.061, 0.127, white)
  } else {
    quad(k, l, r, sill, head, -0.078, kind === 'slot' ? 'glass:#4a5857' : 'glass:#4a5a66')
    if (kind === 'blind') {
      const count = Math.round((w - 0.1) / 0.092)
      const pitch = (w - 0.1) / count
      for (let i = 0; i < count; i++)
        k.box(
          l + 0.05 + (i + 0.5) * pitch,
          (sill + head) / 2,
          -0.048,
          pitch * 0.88,
          h - 0.06,
          0.009,
          '#bec1b6',
          0,
          -0.52
        )
    } else k.box(x, sill + h * (kind === 'slot' ? 0.51 : 0.62), -0.033, w, 0.064, 0.103, trim)
  }
}

// Openings run from the sill to the concrete beam. Set them out left
// to right, keeping one continuous brick bond across the intervening piers.
function framed(k: Kit, w: number, low: number, floors: number[], side: Side = {}) {
  const { glass = [], posts = [], rows, canopy, plaque } = side
  const brick = side.paleStock ? pale : stock
  panel(k, 0, w, low, 0.1, 0, brick)
  floors.forEach((high, i) => {
    const from = i ? floors[i - 1] : 0.1
    const hood = i === 0 && canopy
    const head = high - (hood ? 0.46 : 0.54)
    const lights = rows?.[i] ?? glass
    let start = 0
    for (const light of lights) {
      const [x, span] = light
      if (x - span / 2 > start) panel(k, start, x - span / 2, from, head, 0, brick)
      opening(k, light, from, head)
      start = x + span / 2
    }
    if (start < w) panel(k, start, w, from, head, 0, brick)
    const out = hood || 0.135
    k.box(w / 2, (head + high) / 2, (out - 0.09) / 2, w + 0.2, high - head, out + 0.09, frame)
    if (hood) k.box(w / 2, high + 0.012, out, w + 0.22, 0.054, 0.09, '#989c98')
    for (const x of [0.1, ...posts, w - 0.1]) {
      if (lights.some(([centre, width]) => Math.abs(x - centre) < width / 2)) continue
      const y = i ? from : low
      k.box(x, (y + head) / 2, 0.026, 0.204, head - y, 0.186, frame)
    }
  })
  if (plaque !== undefined) k.box(plaque, 2.34, 0.032, 0.38, 0.254, 0.055, '#717071')
}

// Shallow folded metal roofs. The edge meets the white beam directly.
// Use the shared filtered folds at around 440 mm pitch. Only the caps
// of the hips and the short ridge need separate geometry.
function hipped(k: Kit, half: number, deep: number, eaves: number, ridge: number) {
  const w = half + 0.1,
    d = deep + 0.1
  const r = half - deep + 0.1
  const along = Math.hypot(d, ridge - eaves)
  const up = Math.hypot(w - r, ridge - eaves)
  const cap = 'enamel:#a8aaa3'
  for (const turn of [0, Math.PI])
    k.at(0, 0, 0, turn, () => {
      face(
        k,
        [
          [-w, eaves, d],
          [w, eaves, d],
          [r, ridge, 0],
          [-r, ridge, 0],
        ],
        zinc,
        [
          [-w, 0],
          [w, 0],
          [r, along],
          [-r, along],
        ]
      )
      face(
        k,
        [
          [w, eaves, d],
          [w, eaves, -d],
          [r, ridge, 0],
        ],
        zinc,
        [
          [-d, 0],
          [d, 0],
          [0, up],
        ]
      )
      for (const s of [-1, 1]) k.rod(w, eaves + 0.014, s * d, r, ridge + 0.014, 0, 0.034, cap, 5)
    })
  k.rod(-r, ridge + 0.02, 0, r, ridge + 0.02, 0, 0.057, cap, 6)
}

/** Framed walls round a rectangle about the origin, below a pyramid or a hipped metal roof. */
export function framedBlock(
  k: Kit,
  w: number,
  d: number,
  low: number,
  floors: number[],
  ridge: number,
  side: (i: number, w: number) => Side | undefined
) {
  for (let i = 0; i < 4; i++) {
    const [across, deep] = i % 2 ? [d, w] : [w, d]
    k.at(0, 0, 0, (i * Math.PI) / 2, () =>
      k.at(-across / 2, 0, deep / 2, 0, () => framed(k, across, low, floors, side(i, across)))
    )
  }
  const eaves = floors[floors.length - 1]
  const turn = d > w
  const [half, deep] = turn ? [d / 2, w / 2] : [w / 2, d / 2]
  k.at(0, 0, 0, turn ? Math.PI / 2 : 0, () => hipped(k, half, deep, eaves, ridge))
}
