import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { onFront } from './parkerParts'

// The map has a building here, but the 2022 height survey of the Environment Agency has none. The
// listing of Denmore Lodge cited in denmoreLodge.ts shows an open carport under a thin flat roof
// beside the north end of the house, so that stands on the north half. Its size and posts are estimates.
export function denmoreCarport(k: Kit, site: Feature) {
  onFront(k, site, 3, (_, base, grade) => {
    const [l, r, far] = [0.15, 5.1, -7.6],
      m = (l + r) / 2,
      y = grade(m, 0.4) + 2.35,
      dark = '#3b3d3e'
    k.box(m, y + 0.09, far / 2, r - l + 0.3, 0.2, -far + 0.3, '#55585a')
    k.box(m, y + 0.21, far / 2, r - l + 0.2, 0.04, -far + 0.2, 'matte:#7b7f81')
    for (const x of [l + 0.1, m, r - 0.1]) for (const z of [-0.15, far / 2]) k.box(x, (y + base) / 2, z, 0.12, y - base, 0.12, dark)
    for (const x of [l + 0.06, r - 0.06]) k.box(x, (y + base) / 2, far * 0.72, 0.1, y - base, -far * 0.5, '#6e5b45')
    k.box(m, (y + base) / 2, far + 0.06, r - l, y - base, 0.12, '#6e5b45')
    for (let i = 1; i < 34; i++) k.box(l + (i * (r - l)) / 34, (y + base) / 2, far + 0.125, 0.012, y - base, 0.01, '#4b3f31')
    for (const v of [0.35, 0.7]) k.box(m, y - 0.08, far * v, r - l, 0.12, 0.08, '#6e5b45')
  })
  return true
}
