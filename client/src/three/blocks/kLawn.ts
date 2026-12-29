import type { Kit } from '../kit'
import { arc, strip } from '../regional/trumpingtonRowParts'
import { masonry, opening, panel, sheet, stroke, trim, type Opening } from './botolphMasonry'
import { collegeGlazing } from './collegeGlazing'
import { fan } from './westRoadVillas'

// K Lawn, 19 March 2022. The gable windows read pale against the dark
// garden sashes. Keep the curtain treatment in the glass at the reveal.
export const kStock = 'stock:#ddceb0:#b5a78e:0.85'
const stone = 'honedStone:#c2a06d'

export function gardenLight(k: Kit, o: Opening, seed: number, across = 3, down = 4, drawn = false) {
  const { x, sill, head, depth, w } = o
  const y = (sill + head) / 2,
    z = -depth,
    h = head - sill
  const rail = Math.ceil(down / 2)
  collegeGlazing(k, x, y, z, w - 0.098, h - 0.102, {
    style: 'sash',
    seed,
    rail: rail / down,
    curtain: drawn ? 'drawn' : 'none',
    curtainTint: 'glass:#c2c1b6',
  })
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.032), y, z + 0.026, 0.064, h, 0.079, trim)
    k.box(x, y + s * (h / 2 - 0.031), z + 0.027, w - 0.119, 0.062, 0.076, trim)
  }
  for (let i = 1; i < across; i++) {
    const dx = (w - 0.12) * (i / across - 0.5)
    if (across === 6 && i === 3) k.box(x, y, z + 0.041, 0.076, h - 0.103, 0.077, trim)
    else {
      // The darker putty at the edge of a glazing bar is conspicuous
      // against the drawn curtains of the two tall French windows.
      if (drawn) panel(k, x + dx, y, z + 0.009, 0.059, h - 0.109, '#797668')
      panel(k, x + dx, y, z + 0.018, across === 2 ? 0.041 : drawn ? 0.036 : 0.027, h - 0.109, trim)
    }
  }
  for (let i = 1; i < down; i++) {
    const v = sill + 0.061 + ((h - 0.122) * i) / down
    if (i === rail) k.box(x, v, z + 0.032, w - 0.11, 0.061, 0.071, trim)
    else {
      if (drawn) panel(k, x, v, z + 0.014, w - 0.112, 0.057, '#797668')
      panel(k, x, v, z + 0.024, w - 0.112, drawn ? 0.034 : 0.025, trim)
    }
  }
  k.box(x, sill - 0.043, (0.102 - depth) / 2, w + 0.151, 0.086, depth + 0.102, 'honedStone:#d1c4a6')
}

// Continue the straight jambs around a semicircular head. The rectangle
// cut from the wall extends to the crown, so close both corners in brick.
function roundHead(k: Kit, o: Opening, lining: string) {
  const { x, w, head, depth } = o
  const r = w / 2,
    spring = head - r
  const curve = arc(x, spring, r, r, 0, 12)
  strip(
    k,
    curve,
    curve.map(([u]) => [u, head]),
    0,
    kStock
  )
  for (let i = 1; i < curve.length; i++) {
    const a = curve[i - 1],
      b = curve[i]
    sheet(k, [...a, 0], [...a, -depth], [...b, -depth], [...b, 0], lining, 0.7, 0.86)
  }
  return { curve, spring, r }
}

export function gableLights(k: Kit) {
  const fans = [
    opening(-1.053, 1.765, 0.161, 3.239),
    opening(1.053, 1.765, 0.161, 3.239),
    opening(0, 1.214, 4.426, 6.619),
  ]
  const side = [-1.49, 1.49].map((x) => opening(x, 0.7, 4.426, 5.908))
  masonry(k, 4.58, -0.76, 6.92, kStock, [...fans, ...side], kStock)
  for (const [i, o] of side.entries()) gardenLight(k, o, i + 1, 2)
  for (const [i, o] of fans.entries()) {
    const { curve, spring, r } = roundHead(k, o, kStock)
    const { x, depth } = o
    const pale = i < 2
    gardenLight(k, { ...o, head: spring }, i + 1, pale ? 6 : 4, pale ? 6 : 4, pale)
    // The fanlights above the curtains still reflect the garden. The
    // spokes divide the arch into six lights of slightly differing tones.
    const panes = ['#adae9f', '#aaa99c', '#878b81', '#7b827f', '#666f72', '#8e8f84']
    for (let j = 0; j < 12; j++)
      k.tri(
        [x, spring, -depth],
        [...curve[j + 1], -depth],
        [...curve[j], -depth],
        pale ? 'glass:' + panes[Math.floor(j / 2)] : 'glass:#364149'
      )
    const inner = (radius: number) => arc(x, spring, radius, radius, 0, 12)
    strip(k, inner(r - 0.073), curve, -depth + 0.058, trim)
    strip(k, inner(r * 0.51), inner(r * 0.58), -depth + 0.035, trim)
    k.box(x, spring - 0.003, -depth + 0.056, o.w, 0.077, 0.075, trim)
    for (const j of [2, 4, 6, 8, 10]) {
      const [u, v] = curve[j]
      stroke(k, x, spring, u, v, -depth + 0.038, pale ? 0.045 : 0.033, trim)
    }
    k.box(x, o.head + 0.085, 0.039, 0.156, 0.242, 0.109, stone)
  }
}

// The shadowed green door sits at the back of the newer arch. Keep the
// original threshold centre, with the stone tread ending at the garden line.
export function entrance(k: Kit) {
  const cut = opening(0, 1.912, 0.116, 3.261, 0.884)
  const lights = [-1.662, 0, 1.662].map((x) => opening(x, x ? 0.74 : 1.143, 4.379, 5.863))
  masonry(k, 5.12, -0.76, 6.85, kStock, [...lights, { ...cut, sill: -0.092 }], 'honedStone:#b4986d')
  for (const [i, o] of lights.entries()) gardenLight(k, o, i, o.x ? 2 : 3, 4, i === 1)
  const { curve, spring, r } = roundHead(k, cut, stone)
  const z = -cut.depth
  strip(k, curve, arc(0, spring, r, r, 0.244, 12), 0.042, stone)
  strip(
    k,
    curve.map(([u]) => [u, spring]),
    curve,
    z,
    '#433724'
  )
  panel(k, 0, (cut.sill + spring) / 2, z, cut.w, spring - cut.sill, '#53432c', 0.86, 0.62)
  for (const side of [-1, 1]) {
    const x = side * (r + 0.122)
    k.box(x, (spring + cut.sill) / 2, 0.031, 0.244, spring - cut.sill, 0.109, stone)
    k.box(x, spring, 0.082, 0.396, 0.141, 0.195, stone)
  }
  k.box(0, cut.head + 0.125, 0.084, 0.192, 0.338, 0.141, stone)
  k.box(0, cut.sill - 0.117, z / 2, cut.w, 0.234, cut.depth, 'honedStone:#c5b99d')
  k.at(0, 0, z + 0.014, 0, () => {
    const paint = 'enamel:#214e42'
    const frame = '#81745c'
    fan(k, 0, 2.232, 0.548, '#514b39')
    k.box(0, 1.174, 0.053, 1.092, 2.116, 0.097, paint)
    panel(k, 0, 1.699, 0.112, 0.931, 0.911, 'glass:#232b2b', 0.68, 0.41)
    for (const s of [-1, 1]) {
      k.box(s * 0.157, 1.699, 0.13, 0.041, 0.911, 0.042, paint)
      k.box(0, 1.699 + s * 0.153, 0.129, 0.948, 0.045, 0.046, paint)
      panel(k, s * 0.234, 0.695, 0.111, 0.367, 0.809, '#16392e')
      k.box(s * 0.234, 0.696, 0.123, 0.312, 0.748, 0.034, paint)
      k.box(s * 0.574, 1.174, 0.053, 0.056, 2.116, 0.124, frame)
    }
    k.box(0, 2.231, 0.082, 1.203, 0.066, 0.089, frame)
    k.box(0.398, 1.156, 0.159, 0.119, 0.043, 0.09, 'metal:#c2a874')
  })
}
