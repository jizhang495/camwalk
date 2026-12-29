import assert from 'node:assert/strict'
import { test } from 'node:test'
import type * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import { coat, flat } from '../../client/src/three/regional/homeFinish'
import { paintBay, paintPorch, paintWall } from '../../client/src/three/regional/homeFronts'
import { frontBays, planHomes, toLocal, toWorld, type HomePlan } from '../../client/src/three/regional/homePlan'
import { terraceBay } from '../../client/src/three/regional/homeTerrace'
import { outriggerParts } from '../../client/src/three/regional/homeTerracePlan'
import { homeTypes, type HomeChange, type HomeType } from '../../client/src/three/regional/homeTypes'
import { bayHeads, openings, paintHome } from '../../client/src/three/regional/suburbanHome'
import { Faces, inside } from './homeChecks'

// Faults which builders found in the house kit. Each test keeps one of them away.

const road = (id: string) => region.roads.find((r) => r.id === id)!
const terrace = (type: HomeType, change: HomeChange = {}) =>
  planHomes([
    {
      way: road('w775132614'),
      row: { type, edge: 2, depth: 7.5, ...change, homes: [['w134015972', 'RLR']] },
    },
  ])
const single = (type: HomeType, change: HomeChange = {}) =>
  planHomes([
    {
      way: road('w4196885'),
      row: { type, ...change, homes: [['w172788330', 'L', { edge: 3 }]] },
    },
  ])[0]
const front = (plan: HomePlan) => plan.main.edges.find((e) => e.face === 'front')!
/** Points of everything a painter draws in one finish, in the frame it is painted in. */
function points(paint: (k: Kit) => void, tint: (name: string) => boolean = () => true) {
  const list: number[][] = []
  const k = new Faces()
  const tri = k.tri.bind(k)
  k.tri = (a, b, c, name, ...rest) => {
    tri(a, b, c, name, ...rest)
    if (tint(name)) list.push([...k.points.slice(-9)])
  }
  k.solid = (geometry: T.BufferGeometry, m: T.Matrix4) => Faces.prototype.solid.call(k, geometry, m)
  paint(k as unknown as Kit)
  return list.flatMap((t) => [0, 3, 6].map((i) => t.slice(i, i + 3)))
}

test('Sill shadows keep brick courses aligned and leave the opening below clear', () => {
  for (const surface of ['brick', 'gault', 'render']) {
    const k = new Kit()
    const finish = coat(surface)
    const phase = 2.3
    let area = 0,
      shaded = 0
    k.tri = (a, b, c, tint, uv, light) => {
      if (a[2] || b[2] || c[2]) return // Reveals.
      const twice = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
      assert(twice > 0)
      area += twice / 2
      assert.equal(tint, finish.tint)
      if (surface === 'render') return
      for (const [i, [x, y]] of [a, b, c].entries()) {
        assert.deepEqual(uv![i], [x + phase, y])
        if (y === 2.4 && light![i] < finish.gain * 0.9) {
          assert(x > 3.5 && x < 4.5)
          shaded++
        }
      }
    }
    const hole = { kind: 'window' as const, low: 2.4, top: 3.6, w: 1, lights: 2, deep: 0.12 }
    paintWall(k, {
      w: 6,
      base: 0,
      tops: [
        [0, 4],
        [6, 4],
      ],
      paint: () => finish,
      phase,
      sills: 'street',
      holes: [
        { ...hole, x: 4 },
        { ...hole, x: 1.5 },
        { ...hole, x: 1.5, kind: 'door', w: 1.4, low: 0, top: 2.4 },
      ],
    })
    assert(Math.abs(area - (24 - 2 * 1.2 - 1.4 * 2.4)) < 1e-6)
    assert.equal(shaded > 0, surface !== 'render')
  }
})

test('A full-depth sill hides only the reveal under an ordinary raised window', () => {
  for (const sills of ['street', 'plain', undefined] as const) {
    const window = { kind: 'window' as const, low: 1, top: 2, w: 0.8, lights: 1, deep: 0.12 }
    const k = new Kit()
    const bottoms: number[] = []
    k.tri = (a, b, c) => {
      if (a[1] === b[1] && a[1] === c[1] && a[1] < 1) bottoms.push(Math.round((a[0] + b[0] + c[0]) / 3))
    }
    paintWall(k, {
      w: 5,
      base: 0,
      tops: [
        [0, 3],
        [5, 3],
      ],
      paint: () => flat('#aabbcc'),
      sills,
      holes: [
        { ...window, x: 1 },
        { ...window, x: 2, lights: 0 },
        { ...window, x: 3, low: 0.2 },
        { ...window, x: 4, kind: 'door', low: 0 },
      ],
    })
    assert.deepEqual(bottoms, sills ? [2, 2, 3, 3, 4, 4] : [1, 1, 2, 2, 3, 3, 4, 4])
  }
})

test('A wall with several gables is open in the valley between them', () => {
  const tops: Vec2[] = [
    [0, 3],
    [2, 5],
    [4, 3.4],
    [6, 5],
    [8, 3],
  ]
  for (const holes of [
    [],
    [{ kind: 'window' as const, x: 2, w: 0.8, low: 2.8, top: 3.8, deep: 0.1, lights: 1 }],
  ]) {
    const at = points((k) => paintWall(k, { w: 8, base: 0, tops, holes, paint: () => flat('#aabbcc') }))
    let size = 0
    for (let i = 0; i < at.length; i += 3) {
      const [a, b, c] = at.slice(i, i + 3)
      if ([a, b, c].some((p) => Math.abs(p[2]) > 0.001)) continue
      size += Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2
    }
    // 8 x 3 m below the lower eaves and two gables over them.
    assert.ok(Math.abs(size + (holes.length ? 0.8 : 0) - (24 + 2 * (2 + 2.4))) < 0.01, String(size))
  }
})

test('A home keeps its front door under a low lean-to and beside a store', () => {
  const door = (add: HomeChange['add']) => {
    const plan = single('councilPlain', { porch: 'none', doorStyle: 'panel', add })
    const at = plan.door
    const hole = openings(plan, plan.main, front(plan)).find((o) => o.kind === 'door')
    return { at, hole }
  }
  const { at, hole } = door([])
  assert.ok(hole)
  const open = { eaves: 2.05, ridge: 2.5, roof: 'shed' as const, open: 2 }
  const below = door([{ at: [at - 1, at + 1, -1.2, 0], wing: open }]).hole
  assert.ok(below && below.top < 2 && below.top - below.low > 1.8, JSON.stringify(below))
  assert.equal(below.w, hole.w)
  const beside = door([{ at: [at + 0.44, at + 2, -1.2, 0], wing: 2.3 }]).hole
  assert.ok(beside && beside.x + beside.w / 2 < at + 0.45 && beside.w > 0.7, JSON.stringify(beside))
})

test('The end chimney stands on the house where that is narrower than its outline', () => {
  for (const [stackIn, main] of [
    [undefined, [1.4, 6]],
    [0.1, [1.4, 6]],
    [undefined, undefined],
  ] as [number | undefined, Vec2 | undefined][]) {
    const plan = planHomes([
      {
        way: road('w4196885'),
        row: {
          type: 'detached',
          homes: [['w172788330', 'R', { edge: 3, main, stackIn, stack: 'far', stackWall: 'brick:#123456' }]],
        },
      },
    ])[0]
    const at = points(
      (k) => k.at(0, foundationLevel(plan.site), 0, 0, () => paintHome(k, plan)),
      (name) => name === coat('brick:#123456').tint
    ).map(([x, , z]) => toLocal(plan.frame, [x, z])[0])
    assert.ok(at.length > 8)
    const [l, r] = [main?.[0] ?? 0, main?.[1] ?? plan.wide]
    // With a short inset it stands half outside the wall, as on an outline without `main`.
    assert.ok(Math.min(...at) > l - 0.2 && Math.max(...at) < r, [l, r, Math.min(...at)].join())
  }
})

test('The roof over the bays and doors of a row runs on over the party walls', () => {
  const plans = terrace('roofedBayRow')
  const ends = plans.map((plan) => {
    const us = points((k) => paintPorch(k, plan, 0.1)).map((p) => p[0])
    return [Math.min(...us), Math.max(...us)]
  })
  for (const [i, plan] of plans.entries()) {
    if (plan.joined[0]) assert.ok(ends[i][0] < 0.01, ends[i].join())
    else assert.ok(ends[i][0] > 0)
    if (plan.joined[1]) assert.ok(ends[i][1] > plan.wide - 0.01, ends[i].join())
  }
  assert.ok(plans.some((p) => p.joined[0] && p.joined[1]))
})

test('A terrace bay has its battlements and roundels', () => {
  const count = (bay: HomeChange['bay']) => {
    const [plan] = terrace('stoneBayRow', { bay })
    const [b] = frontBays(plan)
    const k = new Faces()
    const painted = terraceBay(k as unknown as Kit, plan, b, 0, bayHeads(plan, b))
    if (!painted) paintBay(k as unknown as Kit, plan, b, 0, bayHeads(plan, b))
    return { painted, count: k.count }
  }
  const plain = count({ storeys: 1, top: 'parapet' })
  assert.ok(homeTypes.stoneBayRow.thrift && plain.painted)
  assert.ok(count({ storeys: 1, top: 'battlement' }).count > plain.count + 60)
  assert.ok(count({ storeys: 1, top: 'parapet', roundels: true }).count > plain.count + 60)
})

test('Bay glazing changes only the bottom sash and brick piers leave a gault apron', () => {
  const [net, walls, brick] = ['#c7c5ba', 'gault:#a2946f', 'brick:#84503f'] as const
  for (const kind of ['terrace', 'pier', 'solid']) {
    const [plan] = terrace('stoneBayRow', {
      thrift: kind === 'terrace',
      bay: { storeys: 2, top: 'flat', pier: 0.12, walls: kind === 'solid' ? walls : undefined },
    })
    const [bay] = frontBays(plan)
    const heads = bayHeads(plan, bay)
    const draw = (changed: boolean) => {
      const k = new Kit()
      const glass: { y: number; tint: string }[] = []
      // Sample the foot, lower piers, apron and upper piers across the existing wall faces.
      const levels = [0.25, 1.5, 3, 4.25].map((y) => ({ y, finishes: new Set<string>() }))
      k.tri = (a, b, c, tint) => {
        if (tint.startsWith('glass:')) glass.push({ y: (a[1] + b[1] + c[1]) / 3, tint })
        if (a[2] || b[2] || c[2]) return
        const ys = [a[1], b[1], c[1]]
        for (const { y, finishes } of levels) if (Math.min(...ys) < y && y < Math.max(...ys)) finishes.add(tint)
      }
      const b: typeof bay = changed ? { ...bay, lowerGlass: net, brick: bay.walls ? brick : undefined } : bay
      if (!terraceBay(k, plan, b, 0, heads)) paintBay(k, plan, b, 0, heads)
      return { glass, wall: levels.map(({ finishes }) => [...finishes]) }
    }
    const [before, after] = [draw(false), draw(true)]
    const rail = heads.lower - plan.options.tall![0] / 2
    assert.ok(before.glass.some(({ y }) => y < rail) && before.glass.some(({ y }) => y > heads.lower))
    assert.ok(before.glass.every(({ tint }) => tint !== 'glass:' + net))
    assert.deepEqual(
      after.glass,
      before.glass.map((g) => (g.y < rail ? { ...g, tint: 'glass:' + net } : g))
    )
    if (kind === 'solid') {
      const [buff, red] = [walls, brick].map((finish) => [coat(finish).tint])
      assert.deepEqual(before.wall, [buff, buff, buff, buff])
      assert.deepEqual(after.wall, [buff, red, buff, red])
    }
  }
})

test('Rooms behind a house stand beside party walls which run a few degrees askew', () => {
  const rooms = (lean: number, clear = 0.05) =>
    outriggerParts(
      { options: { outrigger: { two: 3.4, side: 'left' } }, wide: 4.6, side: 1, eaves: 5.2, ridge: 7.4 },
      () => 8,
      [{ a: [0, 7], b: [lean, 13], clear }]
    )
  for (const lean of [0, 0.2, 0.4]) assert.deepEqual(rooms(lean)[0].at.slice(2), [8, 11.4], String(lean))
  assert.equal(rooms(2.5).length, 0)
  // A way behind the house keeps its room.
  assert.equal(rooms(0.2, 1).length, 0)
})

test('Walls and hedges leave the paths of the homes next door open', () => {
  // Three houses round a bend, each a few degrees off the next.
  for (const garden of ['wall', 'hedge'] as const) {
    const plans = planHomes([
      {
        way: road('w3733133'),
        row: {
          type: 'detached',
          garden,
          bins: true,
          homes: [
            ['w172783950', 'R', { edge: [7, 1], depth: 5 }],
            ['w172783963', 'R', { edge: [5, 1], depth: 4.7 }],
            ['w172783948', 'L', { edge: [7, 1], depth: 4.7 }],
          ],
        },
      },
    ])
    let pieces = 0
    for (const p of plans)
      for (const { kind, a, b } of p.garden!.items) {
        pieces++
        for (const next of plans)
          for (let t = 0.02; next !== p && t < 1; t += 0.02) {
            const at: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
            const there = toLocal(next.frame, toWorld(p.frame, at))
            assert.ok(!next.garden!.paving.some((ring) => inside(there, ring)), kind + ' of ' + p.id)
          }
      }
    assert.ok(pieces > 8, String(pieces))
  }
})
