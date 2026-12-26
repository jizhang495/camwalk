import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { plate, type Point } from '../regional/magdaleneRiver'
import { rect } from '../regional/mitreParts'
import { ink } from '../regional/portugalRow'
import { axes } from '../regional/quaysidePlan'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// North side of Blackmoor Head Yard: a walled yard behind the pubs, then low
// garages with black shutters, whose flat roof is a terrace with iron rails.
// https://www.geograph.org.uk/photo/8005709 (28 March 2025)
// https://www.geograph.org.uk/photo/6224564 (30 July 2019)
// The 2022 lidar surface gives 3.3 m for the garages and open ground in the
// western half. The wall between the two and the rear walls are estimates.
const buff = 'stock:#d3cab3',
  painted = 'paintedStock:#b9b4a7',
  black = 'enamel:#232627',
  top = 3.3,
  low = 2.35

const model: BuildingDetail = {
  id: 'w1019985998',
  name: 'Blackmoor Head Yard Garages',
  view: [64.2, -552.6, 68.5, -559.8, 2.4],
  wall: buff,
  roof: 'matte:#7d8083',
  eaves: top,
  mass(k, site) {
    const p = site.points
    if (p.length !== 7) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.5 : -0.12,
      level = foundationLevel(site)
    const F = axes(p[1], p[2])
    const cut: Vec2 = F.map([0, 0]),
      back: Vec2 = [p[4][0] - 0.02, p[4][1]]
    // Garages from the bend of the front to the office at 5–7 Portugal Place.
    along(k, p[1], p[2], (w) => {
      const g = inStreet ? walkHeight(...F.map([w / 2, -0.4])) - level : 0
      const [l, r] = [0.55, w - 0.45],
        mid = (l + r) / 2
      plate(k, rect(0, base, w, top), [rect(l, g, r, g + 2.35)], buff)
      for (const [a, b] of [
        [l, mid - 0.14],
        [mid + 0.14, r],
      ]) {
        k.box((a + b) / 2, g + 1.17, -0.12, b - a, 2.35, 0.05, black)
        const n = Math.round((b - a) / 0.42)
        for (let i = 1; i < n; i++) k.box(a + ((b - a) * i) / n, g + 1.17, -0.09, 0.02, 2.3, 0.012, '#121415')
        k.box((a + b) / 2, g + 1.05, -0.07, 0.3, 0.05, 0.05, 'metal:#8d9292')
      }
      k.box(mid, g + 1.17, -0.06, 0.28, 2.36, 0.16, buff)
      k.box(w / 2, g + 2.52, 0.05, w - 0.5, 0.34, 0.16, black)
      k.box(w / 2, top + 0.03, -0.05, w + 0.02, 0.1, 0.4, '#4c4f50')
      k.ball(1.2, g + 2.95, 0.1, 0.14, 0.14, 0.1, '#e6e4da')
      // Rails of the terrace.
      for (const y of [top + 0.55, top + 1.05]) k.box(w / 2, y, -0.12, w, 0.035, 0.035, ink)
      const n = Math.round(w / 0.16)
      for (let i = 0; i <= n; i++)
        k.box((w * i) / n, top + 0.55, -0.12, i % 8 ? 0.016 : 0.04, 1.05, i % 8 ? 0.016 : 0.04, ink)
    })
    along(k, p[2], p[3], (v) => plate(k, rect(0, base, v, top), [], buff))
    along(k, p[3], p[4], (v) => plate(k, rect(0, base, v, top), [], buff))
    along(k, back, cut, (v) => {
      plate(k, rect(0, base, v, top), [], painted)
      k.box(v / 2, top + 0.03, 0, v, 0.1, 0.26, '#4c4f50')
    })
    const deck = [p[1], p[2], p[3], p[4]].map(([x, z]): Point => [x, top, z])
    k.tri(deck[0], deck[1], deck[2], 'matte:#7d8083')
    k.tri(deck[0], deck[2], deck[3], 'matte:#7d8083')

    // Walled yard towards the pubs, with a boarded door and a lean-to in its corner.
    along(k, p[0], p[1], (w) => {
      const g = inStreet ? walkHeight(...axes(p[0], p[1]).map([w / 2, -0.4])) - level : 0
      const door = rect(w - 2.6, g, w - 1.6, g + 2)
      plate(k, rect(0, base, w, low), [door], painted)
      k.box(w - 2.1, g + 1, -0.1, 1, 2, 0.05, black)
      for (let i = 1; i < 7; i++) k.box(w - 2.6 + i * 0.143, g + 1, -0.07, 0.012, 1.96, 0.008, '#121415')
      k.box(w / 2, low + 0.04, -0.1, w, 0.1, 0.34, 'stone:#a7a093')
    })
    for (const i of [4, 5, 6])
      along(k, p[i], p[(i + 1) % 7], (v) => {
        plate(k, rect(0, base, v, low), [], buff)
        k.box(v / 2, low + 0.04, -0.1, v, 0.1, 0.3, 'stone:#a7a093')
      })
    const floor = [p[0], p[1], p[4], p[5], p[6]].map(([x, z]): Point => [x, 0.06, z])
    for (let i = 2; i < floor.length; i++) k.tri(floor[0], floor[i - 1], floor[i], 'asphalt:#86847d')
    const lean = axes(p[0], p[1])
    k.at(
      ...((lean.map([1.6, 1.9]) as [number, number]).flatMap((v, i) => (i ? [0, v] : [v])) as Point),
      Math.atan2(p[0][1] - p[1][1], p[1][0] - p[0][0]),
      () => {
        k.box(0, 1.25, 0, 2.2, 2.6, 3, painted)
        k.box(0, 2.6, 0, 2.4, 0.1, 3.2, 'matte:#6f7275')
      }
    )
    return true
  },
}
export default model
