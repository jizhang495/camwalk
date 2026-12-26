import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import { homePlans, lengthOf, roofHeight, type Edge } from '../../client/src/three/regional/homePlan'
import { eavesLine, overhangs } from '../../client/src/three/regional/homeRoof'
import { paintHome } from '../../client/src/three/regional/suburbanHome'
import { nearest } from '../../client/src/three/streetPlan'

// Read the downpipes from the painter in house coordinates, with V into the house.
function pipes(id: string, index = 0) {
  const plan = homePlans.get(id)![index]
  const k = new Kit('building')
  const pipe = '#123abc'
  const runs: Vec2[] = []
  const necks: { from: Vec2; to: Vec2; top: number }[] = []
  k.cyl = (x, _y, z, _a, _b, _h, tint) => {
    if (tint === pipe) runs.push([x, -z])
  }
  k.rod = (x, _y, z, u, top, w, _r, tint) => {
    if (tint === pipe) necks.push({ from: [x, -z], to: [u, -w], top })
  }
  paintHome(k, { ...plan, options: { ...plan.options, pipe } })
  return { plan, runs, necks }
}

const close = (got: number, want: number) => assert.ok(Math.abs(got - want) < 1e-6, got + ' vs ' + want)

// Distance along and out from a finite wall or roof edge.
function station({ p, q }: Pick<Edge, 'p' | 'q'>, [x, v]: Vec2) {
  const w = lengthOf({ p, q })
  const dx = (q[0] - p[0]) / w
  const dv = (q[1] - p[1]) / w
  const along = (x - p[0]) * dx + (v - p[1]) * dv
  const out = (x - p[0]) * dv - (v - p[1]) * dx
  assert.ok(along >= -1e-6 && along <= w + 1e-6, along + ' outside ' + w)
  return { along, out }
}

test('Downpipes follow skew, shortened and stepped rear walls up to their own eaves', () => {
  for (const [id, index] of [
    ['w166364348', 0], // George Street, a sloping rear wall and a shared pipe
    ['w853003479', 0], // Church Street, the wall extends past the party line
    ['w131306511', 0], // Chesterton Road, narrower at the back than the front
    ['w176477928', 1], // The short return by Albert Street is forward of the long rear wall
    ['w173049693', 2], // Davy Road, a notch only 7 cm wide by the party line
  ] as const) {
    const { plan, runs, necks } = pipes(id, index)
    assert.equal(runs.length, 2, id)
    const back = runs[1]
    const neck = necks.find((n) => n.from[1] > 0)!
    assert.deepEqual(neck.from, back)
    const { main } = plan
    const eaves = eavesLine(main, overhangs(plan, main)).find((e) => e.edge.face === 'rear')!
    const wall = station(eaves.edge, back)
    close(wall.out, 0.055)
    for (const { p, q } of main.edges) assert.ok(nearest(...back, p, q) >= 0.055 ** 2 - 1e-6, id)
    close(station(eaves.edge, neck.to).along, wall.along)
    close(station(eaves, neck.to).out, 0.02)
    const [u, v] = neck.to
    const { p, q } = eaves.edge
    const w = lengthOf(eaves.edge)
    const lip: Vec2 = [u - (0.02 * (q[1] - p[1])) / w, v + (0.02 * (q[0] - p[0])) / w]
    close(neck.top, roofHeight(main.planes, lip) - 0.09)
  }
})

test('A square back retains the corner pipe and a tall rear wing still takes its place', () => {
  const { plan, runs } = pipes('w135695842')
  assert.deepEqual(runs[0], [0.1, -0.055])
  close(runs[1][0], 0.1)
  close(runs[1][1], plan.depth + 0.055)
  const terrace = pipes('w134824039', 1)
  assert.ok(terrace.plan.wings.some((w) => w.place === 'rear' && w.wing!.eaves > terrace.plan.eaves - 1))
  assert.deepEqual(terrace.runs, [[terrace.plan.wide, -0.055]])
  assert.equal(pipes('w134824039', 0).runs.length, 0)
  const short = pipes('w129695137')
  assert.equal(short.runs.length, 1)
  assert.ok(short.runs[0][1] < 0)
})
