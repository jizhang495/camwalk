import type { Kit } from './kit'
import { clothingRail } from './trinityCases'

const brass = 'metal:#af9065'
const cream = '#f2e4cc'

// Each rail sits on a two-drawer plinth. The deep top board and its
// underside light continue across the whole run of hangers.
export function wardrobe(k: Kit, timber: string, cloth: string[]) {
  k.box(0, 1.252, -0.285, 1.68, 2.504, 0.056, '#c3ae92')
  k.box(0, 0.23, 0, 1.68, 0.46, 0.552, timber)
  for (const s of [-1, 1]) {
    k.box(s * 0.813, 1.244, 0, 0.054, 2.488, 0.612, timber)
    k.box(s * 0.39, 0.251, 0.279, 0.766, 0.353, 0.024, '#a57c55')
    k.box(s * 0.39, 0.305, 0.304, 0.107, 0.016, 0.032, brass)
    clothingRail(k, s * 0.384, 0.024, s > 0 ? cloth.slice(5) : cloth.slice(0, 5))
  }
  for (const y of [0.46, 2.047, 2.489]) {
    k.box(0, y, 0, 1.69, 0.041, 0.62, timber)
    if (y > 1) k.box(0, y - 0.026, 0.211, 1.53, 0.013, 0.037, '!#ffdda7')
  }
  for (const i of [-1, 0, 1]) {
    const x = i * 0.512
    const leather = cloth[4 + i * 4]
    k.box(x, 2.17, 0, 0.319, 0.204, 0.156, leather)
    for (const s of [-1, 1]) k.rod(x + s * 0.085, 2.263, 0, x, 2.379, 0, 0.012, leather, 5)
    k.box(x, 2.191, 0.084, 0.037, 0.028, 0.018, brass)
  }
}

// A low double-sided table. Break up the silhouette with staggered piles
// and a narrow brass ticket stand, leaving a view over it to the rails.
export function knitTable(k: Kit, timber: string, cloth: string[]) {
  for (const s of [-1, 1]) {
    k.box(s * 0.704, 0.403, 0, 0.094, 0.806, 0.696, timber)
    k.box(0, 0.734, s * 0.337, 1.44, 0.135, 0.036, timber)
  }
  k.box(0, 0.841, 0, 1.781, 0.074, 0.874, timber)
  for (let i = 0; i < 6; i++) {
    const x = ((i % 3) - 1) * 0.5
    for (let j = 0; j < 2 + ((i * 5) % 3); j++) {
      k.box(
        x + (j % 2) * 0.024,
        0.911 + j * 0.066,
        i < 3 ? 0.192 : -0.192,
        0.428,
        0.066,
        0.333,
        cloth[i + Math.floor(j / 2)],
        0,
        0.036 * (j - (i % 3))
      )
    }
  }
  k.box(0.773, 1.053, 0.224, 0.014, 0.35, 0.014, brass)
  k.box(0.773, 1.217, 0.239, 0.153, 0.105, 0.017, cream)
  for (const y of [1.204, 1.23]) k.box(0.773, y, 0.249, 0.085, 0.009, 0.008, '#735746')
}
