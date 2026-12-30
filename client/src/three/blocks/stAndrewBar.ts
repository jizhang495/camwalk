import type { Kit } from '../kit'
import { counter } from './displayJoinery'

const brass = 'metal:#c39f58'
const walnut = '#4b3024'
const labels = ['#d3ab52', '#ede0bf', '#8e3528', '#f5c273']

// Bar viewed from a table, with the bottle shelves one metre behind the taps.
export function pubBar(k: Kit, width: number, paint: string) {
  counter(k, width, paint, walnut)
  k.box(0, 0.176, 0.412, width - 0.16, 0.038, 0.038, brass)
  for (const s of [-1, 1]) k.box(s * (width / 2 - 0.105), 0.176, 0.36, 0.031, 0.031, 0.102, brass)
  const x = -0.18 * width
  k.box(x, 1.302, 0.092, 1.106, 0.08, 0.091, brass)
  for (const s of [-1, 1]) k.box(x + s * 0.479, 1.108, 0.092, 0.068, 0.338, 0.068, brass)
  for (const [i, colour] of labels.entries()) {
    const u = x + (i - 1.5) * 0.239
    k.cyl(u, 1.356, 0.091, 0.019, 0.019, 0.327, walnut, 6)
    k.cyl(u, 1.438, 0.116, 0.077, 0.077, 0.042, colour, 8, Math.PI / 2)
    k.box(u, 1.234, 0.162, 0.027, 0.128, 0.031, brass, -0.321)
  }

  k.box(0, 1.201, -1.336, width, 2.402, 0.092, walnut)
  for (const y of [1.164, 1.682, 2.2]) {
    k.box(0, y, -1.164, width, 0.055, 0.252, '#906342')
    k.box(0, y - 0.046, -1.068, width - 0.084, 0.027, 0.054, 'light:#ffc57a')
    if (y > 2) continue
    for (let i = 0; i < 12; i++) {
      const x = ((i + 0.5) / 12 - 0.5) * (width - 0.211)
      const h = 0.228 + (i % 3) * 0.03
      const glass = i % 2 ? '#8a4927' : '#315146'
      k.cyl(x, y + 0.028 + h / 2, -1.158, 0.06, 0.068, h, glass, 6)
      k.cyl(x, y + 0.066 + h, -1.158, 0.022, 0.034, 0.083, glass, 6)
      k.box(x, y + 0.141, -1.098, 0.093, 0.088, 0.018, labels[i % 4])
    }
  }
}

export function brassPendant(k: Kit, ceiling: number, shade: string) {
  k.box(0, (ceiling + 2.134) / 2, 0, 0.018, ceiling - 2.134, 0.018, brass)
  k.cyl(0, 2.122, 0, 0.081, 0.214, 0.19, shade, 10)
  k.cyl(0, 2.021, 0, 0.201, 0.194, 0.019, 'light:#ffdc9a', 10)
}
