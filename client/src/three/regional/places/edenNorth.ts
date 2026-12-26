import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { nameplate as cast } from '../castleEndGround'
import { column, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { birch, bollards, containers, ground, lamp, nameplate, shelter, sign, yard, yellow, type Container } from './plans/edenNorth'

// Paving and furniture at the ends of Eden Street and its Backway. The sources are in plans/edenNorth.ts.
const brick = 'stock:#b39a72',
  black = 'enamel:#1d1f20',
  steel = 'metal:#b3b8b9'

/** Four-wheeled bin with a flat lid. Local +Z faces the lane. */
function container(k: Kit, { at, yaw, body, lid }: Container) {
  stand(k, at, yaw, () => {
    const [skin, top] = ['matte:' + body, 'matte:' + lid]
    k.box(0, 0.46, 0, 1.16, 0.6, 0.84, skin)
    k.box(0, 0.96, 0.02, 1.24, 0.44, 0.94, skin)
    k.box(0, 1.2, 0.02, 1.32, 0.05, 1.02, skin)
    k.box(0, 1.27, 0, 1.28, 0.1, 0.98, top, 0.05)
    k.rod(-0.6, 1.1, 0.52, 0.6, 1.1, 0.52, 0.018, '#26282a', 6)
    for (const x of [-0.36, 0, 0.36]) k.box(x, 0.55, 0.43, 0.05, 0.5, 0.03, skin)
    for (const x of [-0.46, 0.46]) for (const z of [-0.3, 0.3]) k.cyl(x, 0.1, z, 0.1, 0.1, 0.05, '#17181a', 10, 0, 0, Math.PI / 2)
  })
}

/** Lean-to of old brick: a boarded store, then bays between piers. Local X runs along the front to the south. */
function leanTo(k: Kit) {
  const { from, long, deep, recess, along: u, piers } = shelter,
    [low, high] = [2.45, 3.35]
  stand(k, from, Math.atan2(-u[1], u[0]), () => {
    // Here +Z points out to the lane.
    const store = piers[0],
      top = (d: number) => low + ((high - low) * d) / deep
    k.box(long / 2, (low - 0.1) / 2 + 0.9, -recess - 0.1, long, low + 0.1, 0.2, 'stock:#8f7c5e')
    k.box(long / 2, high / 2 - 0.1, -deep + 0.1, long, high + 0.1, 0.2, brick)
    for (const x of [0.1, long - 0.1]) {
      k.box(x, low / 2 - 0.1, -deep / 2, 0.2, low + 0.1, deep, brick)
      const s = x < 1 ? 0 : long
      k.tri([s, low - 0.05, 0], [s, low - 0.05, -deep], [s, high - 0.05, -deep], brick)
      k.tri([s, low - 0.05, 0], [s, high - 0.05, -deep], [s, low - 0.05, -deep], brick)
    }
    // Store with a dark door in a red frame.
    k.box(store - 0.1, low / 2 - 0.1, -recess / 2, 0.2, low + 0.1, recess, brick)
    k.box(0.62, 1.05, -0.12, 0.92, 2.3, 0.06, 'enamel:#262b29')
    for (const x of [0.17, 1.12]) k.box(x, 1.05, -0.09, 0.09, 2.3, 0.12, 'enamel:#7c2f2a')
    k.box(store / 2, 2.27, -0.09, store, 0.36, 0.14, 'enamel:#7c2f2a')
    for (const x of piers.slice(1)) k.box(x, low / 2 - 0.1, -0.2, 0.36, low + 0.1, 0.36, brick)
    k.box((store + long) / 2, low - 0.08, -0.2, long - store, 0.2, 0.18, '#4d4136')
    // Roof of felt on boards, a little beyond the walls.
    const n = 6
    for (let i = 0; i < n; i++) {
      const [a, b] = [-0.3 + (i * (deep + 0.5)) / n, -0.3 + ((i + 1) * (deep + 0.5)) / n],
        mid = (a + b) / 2
      k.box(long / 2, top(mid) + 0.05, -mid, long + 0.3, 0.09, (b - a) * 1.03, i % 2 ? 'asphalt:#8b8a87' : 'asphalt:#918f8b', Math.atan((high - low) / deep))
    }
  })
}

const post = (k: Kit, at: Vec2, bright: boolean) =>
  stand(k, at, 0, () => {
    const [skin, ring] = bright ? [steel, 'metal:#3c4246'] : [black, '#d9d7ce']
    k.cyl(0, 0.46, 0, bright ? 0.08 : 0.062, bright ? 0.08 : 0.07, 1.04, skin, 12)
    k.cyl(0, 0.99, 0, 0.05, bright ? 0.08 : 0.062, 0.04, skin, 12)
    k.cyl(0, 0.82, 0, bright ? 0.082 : 0.066, bright ? 0.082 : 0.067, 0.05, ring, 12)
  })

export default {
  ribbon() {},
  *paint(k) {
    for (const ring of ground.tarmac) {
      pave(k, ring, -0.012, 'asphalt:#c0bab0')
      yield
    }
    for (const ring of ground.setts) pave(k, ring, -0.004, 'setts:#8f8c87')
    pave(k, ground.row, -0.001, 'setts:#b3ada2')
    along(k, ground.edge, 1.6, (size) => k.box(0, -0.03, 0, size + 0.02, 0.08, 0.13, 'stone:#a9a49a'))
    yield
    for (const ring of ground.blocks) pave(k, ring, -0.02, 'pavers:#b9a392')
    pave(k, ground.yard, -0.02, 'asphalt:#aeaaa3')
    pave(k, ground.square, -0.018, 'herringbone:#f0d3bb')
    yield
    for (const [line, side] of [
      [yellow.east, -1],
      [yellow.west, 1],
    ] as const)
      for (const r of [0, 0.17 * side]) {
        along(k, line, 3, (size) => k.box(0, -0.0205, r, size + 0.01, 0.03, 0.07, 'marking:#cbb057'))
        yield
      }
    leanTo(k)
    yield
    for (const c of containers) container(k, c)
    yield* paintYard(k, yard)
    for (const p of bollards.steel) post(k, p, true)
    for (const p of bollards.black) post(k, p, false)
    column(k, lamp.at, lamp.yaw, 6)
    cast(k, ...nameplate.at, nameplate.yaw, nameplate.text, nameplate.wide)
    stand(k, sign.at, sign.yaw, () => {
      k.cyl(0, 1.45, 0, 0.038, 0.038, 3.1, 'metal:#565b5c', 8)
      k.cyl(0, 2.66, 0.05, 0.3, 0.3, 0.02, 'enamel:#b9262b', 24, Math.PI / 2)
      k.cyl(0, 2.66, 0.058, 0.235, 0.235, 0.02, 'enamel:#eceae4', 24, Math.PI / 2)
      k.box(0, 2.2, 0.05, 0.42, 0.3, 0.015, 'enamel:#eceae4')
      k.box(0, 2.2, 0.06, 0.24, 0.14, 0.01, '#2a2c2d')
      k.box(0, 1.75, -0.05, 0.36, 0.5, 0.015, 'metal:#8b8f90')
    })
    // White bark at the foot of the birch and a square of soil round it.
    stand(k, [birch[0], birch[1]], 0.38, () => k.box(0, -0.04, 0, 1, 0.09, 1, 'soil:#6a5a49'))
  },
} satisfies Place
