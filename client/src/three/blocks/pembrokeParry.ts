import type { Kit } from '../kit'
import { panel } from './pembrokeCourts'

export const parryStone = 'portland:#e5d7bc'
export const sand = 'portland:#d5c5ad'
export const cap = 'metal:#717a78'
export const metal = 'metal:#666860'
export const reveal = '#595246'

// A bronze-grey frame with a dark upper reveal, slender vertical bar
// and rain sill. The narrow punched windows on the Lodge omit the bar.
export function casement(k: Kit, x: number, y: number, w: number, h: number, double = false) {
  k.box(x, y, 0.029, w + 0.147, h + 0.148, 0.081, reveal)
  panel(k, x, y - 0.03, 0.081, w, h - 0.043, y < 3 ? 'glass:#414c48' : 'glass:#64747b')
  if (double) k.box(x, y, 0.099, 0.089, h, 0.071, metal)
  k.box(x, y - h / 2 - 0.046, 0.111, w + 0.171, 0.077, 0.179, cap)
}

// Pale lower panel under each tall light. The pair sits between two
// blind Portland stone panels in the court-facing frame.
export function courtHalf(k: Kit, x: number, s: number, h: number) {
  const storey = h / 3
  for (let i = 0; i < 3; i++) {
    const y = (i + 0.5) * storey
    const a = x + s * 0.828
    panel(k, a + s * 0.698, y, 0.028, 2.87, storey - 0.32, reveal)
    panel(k, a + s * 1.428, y - 0.004, 0.046, 1.379, storey - 0.458, sand)
    panel(k, a, y + 0.326, 0.071, 1.328, storey - 1.104, i === 0 ? 'glass:#3d504d' : 'glass:#63757e')
    panel(k, a, y - storey / 2 + 0.497, 0.077, 1.328, 0.486, 'glass:#9caeaa')
    k.box(a, y - storey / 2 + 0.809, 0.097, 1.441, 0.123, 0.103, parryStone)
  }
  k.box(x + s * 2.863, h * 0.5, 0.041, 0.271, h - 0.219, 0.311, parryStone)
}

export function stair(k: Kit, x: number, w: number, h: number, entry = false) {
  k.box(x, h * 0.5, 0.046, w, h - 0.211, 0.103, metal)
  for (let j = 0; j < 3; j++) {
    const y = ((j + 0.5) * h) / 3
    panel(k, x, y, 0.109, w - 0.118, h / 3 - 0.276, j === 0 ? 'glass:#283336' : 'glass:#526167')
    for (const s of [-1, 1]) panel(k, x + s * w * 0.34, y, 0.118, 0.071, h / 3 - 0.267, metal)
    if (j > 0) k.box(x, (j * h) / 3, 0.116, w, 0.239, 0.162, sand)
  }
  if (entry) {
    panel(k, x, 1.352, 0.124, 0.084, 2.599, metal)
    k.box(x, 2.702, 0.137, w, 0.079, 0.141, metal)
    for (const s of [-1, 1]) k.box(x + s * 0.152, 1.071, 0.163, 0.031, 0.543, 0.081, 'metal:#a9aba5')
  }
}

export function ledges(k: Kit, w: number, h: number) {
  for (const y of [0.17, h / 3, (2 * h) / 3, h - 0.191]) {
    k.box(0, y, 0.065, w, 0.267, 0.219, parryStone)
    k.box(0, y - 0.145, 0.111, w, 0.03, 0.064, '#948367')
  }
  k.box(0, h - 0.043, 0.046, w + 0.024, 0.091, 0.245, cap)
}
