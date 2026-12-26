import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { strip } from '../madingleyRoad'
import { shrubBed } from '../matthewsBeds'
import { black, rail } from '../matthewsCornerParts'
import { castBollard, courtLamp, timberBench } from '../matthewsGroundParts'
import type { Place } from '../placePainters'
import { alongParts, gardenWall, hedge, pave } from '../placeParts'
import { bench, bollards, hedges, lamps, plants, ramps, wall, wells } from './plans/matthewsLawn'

// The walks round the lawn of St Matthew's Gardens with their beds, and the ways down
// to the car park. Photographs and survey are listed in the plan.
const slabs = 'flags:#d3c7ae',
  setts = 'herringbone:#e2e8df',
  buff = 'painted:#cfb38c',
  coping = 'stone:#6e7276'

const way = (id: string) => region.roads.find((f) => f.id === id)!.points
const towards = ([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + (u - x) * t, z + (v - z) * t]

/** Buff slabs over the plain strip of each path. The oval walk is two metres wide. */
function walks(k: Kit) {
  terrain(k, () => {
    strip(k, way('w884149322'), -1, 1, -0.012, -0.012, slabs)
    strip(k, way('w884149321'), -0.95, 0.95, -0.0135, -0.0135, slabs)
    // The walks before the houses, out to the railings of the cream blocks.
    strip(k, way('w884149318'), -1.5, 0.95, -0.012, -0.012, slabs)
    strip(k, way('w884149319'), -0.95, 1.5, -0.012, -0.012, slabs)
    for (const id of ['w884149313', 'w884149314', 'w884149312', 'w884149291', 'w884149292'])
      strip(k, way(id), -0.95, 0.95, -0.015, -0.015, slabs)
  })
}

/** A stair to the car park: dark steps between railings, closed by a gate at the top. */
function* stair(k: Kit, [a, b, c, d]: (typeof wells)[number]) {
  const steps = 7
  for (let i = 0; i < steps; i++) {
    const [s, t] = [i * 0.075, i === steps - 1 ? 1 : (i + 1) * 0.075]
    const shade = ['#827c70', '#6a655c', '#534f49', '#3f3c38', '#2d2b29', '#201f1e', '#171717'][i]
    pave(k, [towards(a, b, s), towards(a, b, t), towards(d, c, t), towards(d, c, s)], 0.004, 'matte:' + shade)
  }
  yield* alongParts(k, [a, b, c, d], 1.4, (size, _, last) => rail(k, size, last))
  for (const _ of alongParts(k, [d, a], 2, (size) => {
    for (const y of [0.12, 0.94]) k.box(0, y, 0, size - 0.1, 0.035, 0.035, black)
    const n = Math.round(size / 0.11)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * size, 0.53, 0, 0.015, 0.8, 0.015, black)
    k.box(size / 2 - 0.12, 0.62, 0.03, 0.08, 0.12, 0.05, black)
  }))
    yield
}

/** Brick walls with railings behind them on both sides of a ramp, and its paving. */
function* ramp(k: Kit, [a, b, c, d]: (typeof ramps)[number]) {
  pave(k, [a, b, c, d], -0.002, setts)
  for (const [p, q] of [
    [a, b],
    [d, c],
  ]) {
    gardenWall(k, [p, q], wall.high, buff, coping, wall.deep)
    yield
    // The railings stand on the coping here. In the pictures they rise behind it.
    yield* alongParts(k, [p, q], 1.5, (size, _, last) => {
      const top = 1.32
      for (const y of [wall.high + 0.14, top]) k.box(0, y, 0, size, 0.03, 0.034, black)
      const n = Math.round(size / 0.12)
      for (let i = 0; i < n; i++)
        k.box((i / n - 0.5) * size, (wall.high + top) / 2 + 0.03, 0, 0.016, top - wall.high, 0.016, black)
      if (last) k.box(size / 2, (wall.high + top) / 2, 0, 0.042, top - wall.high + 0.12, 0.042, black)
    })
  }
}

function* paint(k: Kit) {
  walks(k)
  yield
  for (const [name, line, depth, height] of hedges) {
    hedge(k, line, height, depth, name === 'crescent' ? '#6c8f3c' : '#557a35')
    yield
  }
  yield* shrubBed(k, plants)
  for (const well of wells) yield* stair(k, well)
  for (const ring of ramps) yield* ramp(k, ring)
  for (const at of bollards) castBollard(k, at)
  yield
  for (const lamp of lamps) courtLamp(k, ...lamp)
  timberBench(k, ...bench)
}
export default { paint } satisfies Place
