import type { Kit } from '../kit'

const metal = 'metal:#a6a4a0'
const ink = '#262636'
const paper = '#fff9ed'

// Tethered devices, tilted back on security cradles.
export function handsetBench(k: Kit, trim: string, tablets = false) {
  k.box(0, 0.417, 0, 1.38, 0.834, 0.522, '#e5dfd6')
  k.box(0, 0.862, 0, 1.53, 0.062, 0.649, trim)
  k.box(0, 0.902, 0, 1.498, 0.02, 0.612, paper)
  const count = tablets ? 3 : 5
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) / count - 0.5) * 1.4
    const w = tablets ? 0.207 : 0.102
    const h = tablets ? 0.266 : 0.178
    const tint = ['#77a8b9', '#97485a', '#51568a', '#7f9579', '#eb985f'][i]
    k.box(x, 0.958, 0, 0.064, 0.092, 0.117, metal)
    k.box(x, 0.944 + h / 2, 0.053, w, h, 0.025, ink, -0.33)
    k.box(x, 0.953 + h / 2, 0.067, w - 0.015, h - 0.024, 0.009, tint, -0.33)
    k.box(x, 0.923, 0.218, 0.158, 0.023, 0.097, '#bec6cb')
    k.box(x, 0.937, 0.209, 0.12, 0.007, 0.071, paper)
  }
}

// Low upholstered seating against a side wall.
export function bench(k: Kit, tint: string) {
  k.box(0, 0.184, 0, 1.89, 0.368, 0.615, '#52505a')
  for (const i of [-1, 0, 1]) {
    k.box(i * 0.636, 0.428, 0.057, 0.623, 0.121, 0.611, tint)
    k.box(i * 0.636, 0.695, -0.266, 0.623, 0.613, 0.128, tint, -0.126)
  }
}
