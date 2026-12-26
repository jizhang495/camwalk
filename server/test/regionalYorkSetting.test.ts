import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import { guest, hedge } from '../../client/src/three/regional/places/plans/abbeyWalk'
import { yard as court } from '../../client/src/three/regional/places/plans/yorkCourt'
import west from '../../client/src/three/regional/streets/w1103282181'
import terrace from '../../client/src/three/regional/streets/w3987067'
import { streetClear } from '../../client/src/three/streetPlan'

const between = ([x, z]: Vec2, [p, q]: Vec2, t: number): Vec2 => [x + (p - x) * t, z + (q - z) * t]

test('Abbey Court, the lane behind York Terrace and Abbey Walk stay open from end to end', () => {
  for (const id of ['w1057604292', 'w1246235171', 'w1246235170', 'w3987068', 'w3987017', 'w1103282182']) {
    const { points } = region.roads.find((way) => way.id === id)!
    points.slice(1).forEach((b, i) => {
      // Cars may stand where the lane leaves York Terrace.
      for (let t = id === 'w3987068' && !i ? 0.25 : 0; t <= 1; t += 0.05) {
        const at = between(points[i], b, t)
        assert.ok(streetClear(...at, 0.33), id + ' is closed at ' + at.map((n) => n.toFixed(1)))
      }
    })
  }
})

test('the hedges, fences and larger shrubs of the place stop a walker', () => {
  for (const [a, b] of [[hedge[0], hedge[1]], ...(court.edges ?? []).map(({ line }) => [line[0], line[1]])])
    for (const t of [0.1, 0.5, 0.9]) assert.ok(!streetClear(...between(a, b, t), 0.33), 'open at ' + a)
  assert.ok(!streetClear(...guest.centre, 0.33))
})

test('the long gardens of York Street and York Terrace end at one line and do not overlap', () => {
  const [a, b]: Vec2[] = [
    [1698.8, 24.1],
    [1641.5, -154.3],
  ]
  const long = Math.hypot(b[0] - a[0], b[1] - a[1])
  /** Metres along York Street and west of it. */
  const local = ([x, z]: Vec2): Vec2 => [
    ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / long,
    ((x - a[0]) * (b[1] - a[1]) - (z - a[1]) * (b[0] - a[0])) / long,
  ]
  const fences = (rows: readonly { homes: readonly (readonly [id: string, ...rest: unknown[]])[] }[]) =>
    rows
      .flatMap(({ homes }) => homes.flatMap(([id]) => homePlans.get(id) ?? []))
      .flatMap((plan) =>
        (plan.garden?.items ?? [])
          .filter(({ kind }) => kind === 'fence')
          .flatMap(({ a, b }) => [a, b].map((p) => local(toWorld(plan.frame, p))))
      )
      .filter(([s]) => s > 50 && s < 108)
  const street = fences(west.homes).map(([, r]) => r),
    row = fences(terrace.homes).map(([, r]) => r)
  assert.ok(street.length > 20 && row.length > 20)
  const [end, start] = [Math.max(...street), Math.min(...row)]
  assert.ok(
    start > end && start - end < 0.7,
    `York Street ends at ${end.toFixed(2)}, York Terrace at ${start.toFixed(2)}`
  )
})
