import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { flat, slope, wall, type Look } from '../regional/defrevilleParts'
import { sheet } from '../regional/homeFinish'
import { gault, iron, pipe, white } from '../regional/mertonParts'
import type { BuildingDetail } from './types'

// Flat-roofed garage or store north of Merton House. A view over the garden wall of
// 2026 shows its lawn side behind the birches: pale brick, a white door with level
// ribs near the south corner and tarmac in front. The camera was fitted to the windows
// and stacks of the house, which puts the door on this wall and not on the coach
// house. The survey of 2022 gives a flat top 2.6 m above the ground. The width of
// the door, the edge of the roof and the three other sides are estimates.
// https://capturingcambridge.org/newnham/queens-road/merton-house/
const look: Look = { brick: gault, red: gault, stone: white }
const top = 2.62

function paint(k: Kit, w: number, d: number) {
  const base = -0.4
  // The yard wall meets this side close to the door.
  const door = { x: w - 2.35, w: 2.2, low: -0.12, high: 2.1 }
  wall(k, [0, 0], [w, 0], top, look, {
    base,
    lights: [{ x: door.x, w: door.w, low: door.low, top: door.high, panes: 'open', deep: 0.14 }],
    more: () => {
      const [l, r] = [door.x - door.w / 2, door.x + door.w / 2]
      sheet(k, l, r, door.low, door.high, -0.13, '#e3e6ea')
      for (let y = 0.03; y < door.high - 0.05; y += 0.15)
        k.box(door.x, y, -0.126, door.w, 0.014, 0.012, '#b4b9bf')
      for (const x of [l + 0.03, r - 0.03])
        k.box(x, (door.low + door.high) / 2, -0.09, 0.06, door.high - door.low, 0.08, white)
      k.box(door.x, door.high - 0.03, -0.09, door.w, 0.06, 0.08, white)
      k.box(door.x, 0.95, -0.105, 0.14, 0.035, 0.03, '#6c7074')
    },
  })
  const ring: Vec2[] = [
    [w, 0],
    [w, d],
    [0, d],
    [0, 0],
  ]
  for (let i = 1; i < ring.length; i++) wall(k, ring[i - 1], ring[i], top, look, { base })
  const o = 0.09
  slope(
    k,
    [
      [-o, top + 0.13, o],
      [w + o, top + 0.13, o],
      [w + o, top + 0.08, -d - o],
      [-o, top + 0.08, -d - o],
    ],
    flat('matte:#4d4d4b')
  )
  for (const z of [o, -d - o])
    k.box(w / 2, top + 0.04, z - Math.sign(z) * 0.03, w + 2 * o, 0.17, 0.06, '#403f3d')
  for (const x of [-o, w + o])
    k.box(x - Math.sign(x) * 0.03, top + 0.04, -d / 2, 0.06, 0.17, d + 2 * o, '#403f3d')
  k.at(w, 0, -d, Math.PI, () => pipe(k, 0.3, top - 0.05, 0, 0.07, 0.04))
  k.box(w / 2, top - 0.02, -d - 0.05, w, 0.09, 0.09, iron)
}

const model: BuildingDetail = {
  id: 'w158932431',
  name: 'Merton House, garage',
  partOf: 'w158932436',
  view: [-388, -641, -374.2, -644, 1.4],
  wall: gault.tint,
  roof: 'matte:#4d4d4b',
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    const [a, b, c] = [site.points[3], site.points[0], site.points[1]]
    k.at(a[0], 0, a[1], yawOf(a, b), () => paint(k, length(a, b), length(b, c)))
    return true
  },
}
export default model
