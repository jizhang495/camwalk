import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { origin, turn } from '../regional/places/plans/richardson'
import { panel } from '../wallPanel'
import { parapet, south, west } from './richardsonWing'
import { charcoal, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// D09 B005. Use the outer and inner outlines together. The eastern side
// steps down twice, to the glazed link and a low two-storey return.
// Rounded roof heights from Environment Agency TL4560 1 m, 2022.
const roof = '#878c8c',
  wall = 'metal:#747b81'
const low = 9.1,
  back = 11.43,
  annex = 9.35,
  link = 5.94,
  bridge = 3.18
const c = Math.cos(turn),
  s = Math.sin(turn)
function local([x, z]: Vec2): Vec2 {
  return [(x - origin[0]) * c - (z - origin[1]) * s, (x - origin[0]) * s + (z - origin[1]) * c]
}

// Simpler bands on the earlier buildings and the court. The short links
// avoid putting a second wall across a change of level.
function range(k: Kit, line: Vec2[], height: number, floors: number, finish = wall) {
  for (let i = 1; i < line.length; i++)
    along(k, line[i - 1], line[i], (w) => {
      panel(k, w / 2, (height - 1) / 2, 0, w, height + 1, finish)
      k.box(w / 2, height - 0.024, 0.042, w, 0.092, 0.132, charcoal)
      if (w < 4.7 || !floors) return
      const d = (height - 0.45) / floors,
        n = Math.max(2, Math.round(w / 1.93))
      for (let j = 0; j < floors; j++) {
        const y = 1.05 + d * j,
          h = Math.min(2.21, d - 1.27)
        panel(k, w / 2, y + h / 2, 0.035, w - 0.95, h, 'glass:#4a626e')
        panel(k, w / 2, y, 0.047, w - 0.82, 0.111, charcoal)
        for (let i = 0; i <= n; i++) panel(k, 0.475 + ((w - 0.95) * i) / n, y + h / 2, 0.048, 0.07, h, charcoal)
      }
    })
}

function step(k: Kit, a: Vec2, b: Vec2, base: number, top: number) {
  along(k, a, b, (w) => panel(k, w / 2, (base + top) / 2, 0, w, top - base, wall))
}

function east(k: Kit, p: Vec2[]) {
  range(k, [p[18], p[19]], 18.22, 0)
  along(k, p[19], p[20], (w) => {
    panel(k, w / 2, -0.43, 0, w, 1.14, charcoal)
    k.at(0, 0.134, 0, 0, () => glazing(k, w, link - 0.134, 4, 'glass:#3b515c', charcoal))
    k.box(w / 2, 3.26, 0.056, w, 0.27, 0.113, charcoal)
  })
  range(k, [p[29], p[30]], link, 0)
  range(k, p.slice(20, 22), annex, 0)
  along(k, p[21], p[22], (w) => {
    panel(k, w / 2, (annex - 1) / 2, 0, w, annex + 1, wall)
    for (let i = 0; i < 7; i++) {
      const x = ((i + 0.5) * w) / 7
      panel(k, x, 4.36, 0.01, 0.027, 8.72, charcoal)
      for (const y of [1, 4.53])
        k.at(x - 0.61, y, 0.039, 0, () => glazing(k, 1.22, 1.38, 1, 'glass:#47616a', silver))
    }
    for (const y of [3.64, 7.64, annex - 0.12]) k.box(w / 2, y, 0.031, w, 0.093, 0.117, charcoal)
  })
  range(k, p.slice(22, 30), annex, 2)
  step(k, p[29], p[20], link, annex)
  step(k, p[19], p[30], link, parapet)
}

const model: BuildingDetail = {
  id: 'r19624845',
  name: 'Cambridge Consultants',
  aliases: ['Richardson Building'],
  view: [1860.44, -3109, 1858.61, -3125.78, 6.95],
  wall,
  roof,
  eaves: parapet,
  roofRise: 0,
  mass(k, site) {
    const p = site.points.map(local),
      h = site.holes![0].map(local)
    const t: Vec2 = [p[30][0] + ((p[31][0] - p[30][0]) * (h[1][1] - p[30][1])) / (p[31][1] - p[30][1]), h[1][1]]
    k.at(origin[0], 0, origin[1], turn, () => {
      // Six roof plates meet at the inside corners. The entire mapped
      // courtyard remains open, including its narrow north finger.
      deck(k, [...p.slice(14, 20), p[30], t, h[1], h[2]], parapet, roof)
      deck(k, [p[19], p[20], p[29], p[30]], link, roof)
      deck(k, p.slice(20, 30), annex, roof)
      deck(k, [...p.slice(30, 44), h[0], h[1], t], back, roof)
      deck(k, [...p.slice(43), ...p.slice(0, 14), ...h.slice(3), h[0]], low, roof)
      deck(k, [p[13], p[14], h[2], h[3]], bridge, roof)
      south(k)
      along(k, p[15], p[16], (w) => west(k, w))
      east(k, p)
      range(k, [p[30], t], parapet, 0)
      range(k, [p[14], p[15]], parapet, 4)
      range(k, [h[1], h[2]], parapet, 4)
      range(k, [t, ...p.slice(31, 44)], back, 3)
      range(k, [h[0], h[1]], back, 3)
      range(k, [...p.slice(43), ...p.slice(0, 14)], low, 2, 'metal:#979997')
      range(k, [...h.slice(3), h[0]], low, 2)
      range(k, [p[13], p[14]], bridge, 1)
      range(k, [h[2], h[3]], bridge, 1)
      step(k, t, h[1], back, parapet)
      step(k, p[43], h[0], low, back)
      step(k, p[13], h[3], bridge, low)
      step(k, h[2], p[14], bridge, parapet)
      // The rooftop plant is set back from the parapet in both views.
      for (const [x, z, w, d, height] of [
        [6.22, -11.89, 6.36, 9.81, 3.14],
        [15.11, -16.7, 9.49, 2.39, 3.76],
        [39.64, -10.6, 10.32, 10.93, 2.58],
      ]) {
        k.box(x, parapet + height / 2, z, w, height, d, 'ribbedMetal:#9ea6a9')
        k.box(x, parapet + height, z, w + 0.19, 0.101, d + 0.19, charcoal)
      }
    })
    return true
  },
}
export default model
