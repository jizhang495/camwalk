import type { Vec2 } from '../../geo'
import { absolute, type Kit } from '../kit'
import { coat } from './homeFinish'
import { doorWidth, homePlans, toWorld } from './homePlan'
import { threshold } from './suburbanHome'

// Rings over the round front doors of Kimberley Road where they differ from the
// window heads. The house kit gives both one finish.
//
// South of Aylestone Road the doors have red bricks under a thin stone hood with a
// block at each foot. Seen at 70 to 78 and 86 to 90 in agents' pictures without a
// date, online on 25 December 2026: https://www.rightmove.co.uk/properties/171002717,
// .../174155708 and .../88299462. 61 to 69 across the road are built like them.
// 48 has its whole ring in dark blue (.../148171121).
type Ring = {
  bricks?: string
  /** Hood, feet and keystone. The window heads of the house by default. */
  stone?: string
}
const red: Ring = { bricks: 'brick:#a65a40' }
export const rings = new Map<string, Ring>([
  ...[
    // 56 to 90, then 61 to 69.
    'w36292910 w36292911 w36292912 w36292913 w36292914 w36292915 w36292916 w36292917 w36292923',
    'w36292918 w36292924 w36292919 w36292925 w36292920 w36292926 w36292921 w36292922 w36292927',
    'w36292903 w36292904 w36292905 w36292906 w36292907',
  ].flatMap((ids) => ids.split(' ').map((id): [string, Ring] => [id, red])),
  ['w36000120', { stone: '#33487c' }],
])

const steps = 10,
  wide = 0.2
export function paintRings(k: Kit) {
  for (const [id, ring] of rings) {
    const [plan] = homePlans.get(id) ?? []
    if (!plan || plan.options.porch !== 'round' || plan.far) continue
    const { frame, door, datum, options } = plan
    const [x, z] = toWorld(frame, [door, 0])
    const r = doorWidth(plan) / 2,
      // The kit makes these doors 2.54 m high up to the top of the fanlight.
      spring = datum + threshold(plan) + 2.54 - r
    const stone = ring.stone ?? '#' + (options.lintel ?? '#d9c597').split('#')[1]
    absolute(k, () =>
      k.at(x, 0, z, Math.atan2(-frame.dz, frame.dx), () => arch(k, r, spring, stone, ring.bricks))
    )
  }
}
function arch(k: Kit, r: number, spring: number, stone: string, bricks?: string) {
  const at = (radius: number, i: number): Vec2 => {
    const t = Math.PI - (i * Math.PI) / steps
    return [radius * Math.cos(t), spring + radius * Math.sin(t)]
  }
  const finish = bricks ? coat(bricks).tint : stone
  for (let i = 0; i < steps; i++) {
    const [a, b, c, d] = [at(r, i), at(r, i + 1), at(r + wide, i + 1), at(r + wide, i)]
    const [t, u] = [(i * Math.PI * r) / steps, ((i + 1) * Math.PI * r) / steps]
    const front = ([p, q]: Vec2): [number, number, number] => [p, q, 0.027]
    // The joints of the scan point to the middle.
    k.tri(front(a), front(b), front(c), finish, [
      [0, t],
      [0, u],
      [wide, u],
    ])
    k.tri(front(a), front(c), front(d), finish, [
      [0, t],
      [wide, u],
      [wide, t],
    ])
    const [e, f] = [at(r + wide + 0.03, i), at(r + wide + 0.03, i + 1)]
    k.rod(e[0], e[1], 0.03, f[0], f[1], 0.03, 0.042, stone, 6)
  }
  // Moulded blocks at the feet, and the keystone.
  for (const s of [-1, 1]) {
    k.box(s * (r + 0.13), spring - 0.05, 0.045, 0.27, 0.1, 0.1, stone)
    k.box(s * (r + 0.13), spring - 0.12, 0.03, 0.23, 0.05, 0.07, stone)
  }
  k.box(0, spring + r + 0.14, 0.05, 0.16, 0.36, 0.1, stone)
  k.box(0, spring + r + 0.31, 0.055, 0.24, 0.05, 0.13, stone)
}
