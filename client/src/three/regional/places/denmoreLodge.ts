import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { gate, hedges, railed, wallHigh, walled } from '../denmoreLodgePlan'
import { along, gardenWall, hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'

// Front garden of Denmore Lodge, after the listing cited in the model: a wall of yellow brick with a
// course on edge, then a low wall with iron railings before a hedge, a boarded gate to the drive, and clipped hedges round the lawn. The
// lines of the walls and the paths are estimates.
const bricks = 'stock:#ebdfb4',
  cope = 'stock:#cdbf93',
  iron = 'enamel:#1d2023'
function pier(k: Kit, [x, z]: Vec2, high: number) {
  along(k, [[x - 0.2, z], [x + 0.2, z]], 1, () => {
    k.box(0, high / 2 - 0.1, 0, 0.42, high + 0.2, 0.42, bricks)
    k.box(0, high + 0.05, 0, 0.5, 0.1, 0.5, cope)
  }) // prettier-ignore
}
const place: Place = {
  *paint(k) {
    gardenWall(k, walled, wallHigh - 0.1, bricks, cope, 0.3)
    gardenWall(k, railed, 0.5, bricks, cope, 0.3)
    along(k, railed, 2, (size) => {
      for (const y of [0.68, 1.38]) k.box(0, y, 0, size, 0.03, 0.04, iron)
      const n = Math.round(size / 0.13)
      for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * size, 1.02, 0, 0.018, 0.95, 0.018, iron)
    })
    for (const p of [walled[0], walled[1], railed[1]]) pier(k, p, wallHigh + 0.12)
    hedge(k, railed.map(([x, z]): Vec2 => [x + 0.62, z]), 1.35, 0.6, '#4f7a35') // prettier-ignore
    yield
    along(k, gate, 6, (size) => {
      for (const s of [-1, 1]) k.box((s * size) / 2, 0.75, 0, 0.14, 1.5, 0.14, '#7a5a36')
      const n = Math.round(size / 0.14)
      for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * size, 0.76, 0, 0.125, 1.3, 0.03, i % 3 ? '#a8763f' : '#9b6b38')
      for (const y of [0.35, 1.2]) k.box(0, y, 0.04, size, 0.1, 0.05, '#8a6237')
      k.box(0, 1.44, 0, size, 0.05, 0.12, '#565b5e')
    })
    for (const line of hedges) hedge(k, line, 1.25, 0.66, '#4a7034')
    yield
    pave(k, [[846.2, -470.4], [846.2, -471.6], [852.2, -472.3], [853, -470.4], [853.6, -468.6], [851, -468.6]], 0.012, 'flags:#b7ad9b') // prettier-ignore
    for (const [x, z, size, tint] of [[852.7, -465.9, 0.7, '#4f7038'], [852.6, -470.9, 0.75, '#6f8a45'], [849.6, -458.6, 1.15, '#53763a'], [850.8, -463.4, 0.8, '#4a7034'], [849.4, -463.2, 0.8, '#4a7034']] as [number, number, number, string][]) shrub(k, x, z, size, tint) // prettier-ignore
    yield
  },
}
export default place
