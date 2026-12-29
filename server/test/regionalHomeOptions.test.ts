import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { foundationLevel } from '../../client/src/three/foundations'
import type { Kit } from '../../client/src/three/kit'
import { coat } from '../../client/src/three/regional/homeFinish'
import { paintGarden, paintItem } from '../../client/src/three/regional/homeGarden'
import {
  Homes,
  bayRing,
  endBays,
  homePlans,
  homeSolids,
  planHomes,
  porchFeet,
  roofHeight,
  smallPorch,
  stackAt,
  stackEnds,
  toLocal,
  toWorld,
  type HomePlan,
} from '../../client/src/three/regional/homePlan'
import type { HomeChange, HomeRow, HomeType } from '../../client/src/three/regional/homeTypes'
import { yardItems } from '../../client/src/three/regional/homeTerracePlan'
import { homeGables } from '../../client/src/three/regional/homeVillaPlan'
import { studies } from '../../client/src/three/regional/streetStudies'
import { bayHeads, paintHome, threshold } from '../../client/src/three/regional/suburbanHome'
import { Faces, bare, look, paint } from './homeChecks'

test('home finishes allow separate brick pointing only with a valid body, mortar and variation', () => {
  const faces = new Faces()
  faces.tint('#8a7755')
  faces.tint('stock:#f4feff')
  faces.tint('brick:#c78873:#cfbfaa')
  faces.tint('stock:#f4feff:#8c8172:0.77')
  for (const bad of [
    'render:#f4feff:#8c8172',
    'stock:#f4f:#8c8172',
    'stock:#f4feff:#8c8',
    'stock:#f4feff:#8c8172:1.3',
    'stock:#f4feff:#8c8172:0.77:extra',
  ])
    assert.throws(() => faces.tint(bad))
})

// Options which several streets asked for. A pair has its two homes side by side: `doors` names their doors.

const road = (id: string) => region.roads.find((r) => r.id === id)!
const pair = (doors: 'LR' | 'RL', type: HomeType, change: HomeChange, second: HomeChange = {}) =>
  planHomes([
    {
      way: road('w4196885'),
      row: {
        type,
        ...change,
        homes: [
          ['w172788330', doors[0], { edge: 3 }],
          ['w172927395', doors[1], { edge: 3, ...second }],
        ],
      },
    },
  ])
type Face = { tint: string; at: [u: number, y: number, out: number][] }
/** Everything a home draws in the finishes asked for, in its own frame. */
function drawn(plan: HomePlan, wanted: string): Face[] {
  const list: Face[] = []
  const { frame, datum } = plan
  class Seen extends Faces {
    note(from: number, tint: string) {
      for (let i = from; i < this.points.length; i += 9)
        list.push({
          tint,
          at: [0, 3, 6].map((j) => {
            const [x, y, z] = this.points.slice(i + j, i + j + 3)
            const [a, b] = [x - frame.x, z - frame.z]
            return [a * frame.dx + b * frame.dz, y - datum, -(a * frame.dz - b * frame.dx)]
          }),
        })
    }
    tri(a: number[], b: number[], c: number[], tint: string, uv?: number[][], shade?: number[]) {
      const from = this.points.length
      super.tri(a, b, c, tint, uv, shade)
      if (tint === wanted) this.note(from, tint)
    }
    private tone = ''
    box(...o: Parameters<Faces['box']>) {
      this.tone = o[6] as string
      super.box(...o)
      this.tone = ''
    }
    solid(geometry: T.BufferGeometry, m: T.Matrix4) {
      const from = this.points.length
      super.solid(geometry, m)
      if (this.tone === wanted) this.note(from, wanted)
    }
  }
  const k = new Seen()
  k.at(0, foundationLevel(plan.site), 0, 0, () => paintHome(k as unknown as Kit, bare(plan)))
  return list
}
const span = (faces: Face[], axis: 0 | 1 | 2) => {
  const all = faces.flatMap((f) => f.at.map((p) => p[axis]))
  assert.ok(all.length, 'nothing is drawn')
  return [Math.min(...all), Math.max(...all)]
}
const near = (a: number, b: number, by = 0.03) => assert.ok(Math.abs(a - b) < by, a + ' for ' + b)

test('A ground-floor casement tint stays on its own bay at both viewing distances', () => {
  const tint = 'glass:#435467'
  const [home, neighbour] = pair(
    'LR',
    'paleSemi',
    {
      glazing: 'top',
      bay: { storeys: 2, top: 'flat', shape: 'square' },
    },
    { bay: { lowerGlass: '#435467' } }
  )
  for (const far of [false, true]) {
    const faces = drawn({ ...neighbour, far }, tint)
    const [bottom, top] = span(faces, 1)
    assert.ok(bottom > 0 && top <= bayHeads(neighbour, neighbour.bay!).lower)
    assert.deepEqual(drawn({ ...home, far }, tint), [])
  }
})

test('A flared head is wider at its top, and a scalloped one hangs over the frame', () => {
  const heads = (arch: 'flared' | 'scalloped') => {
    const [plan] = pair('LR', 'flatFront', {
      arch,
      lintel: 'render:#123456',
      upperLintel: 'render:#654321',
      lower: [[0.6, 1.2, 1]],
      upperWindows: [[0.6, 1, 1]],
      porch: 'none',
      doorLintel: false,
    })
    // The back windows have plain heads.
    return ['#123456', '#654321'].map((colour) =>
      drawn(plan, coat('render:' + colour).tint).filter((f) => f.at.every((p) => p[2] > 0))
    )
  }
  const [low, high] = heads('flared')
  for (const [faces, w] of [
    [low, 1.2],
    [high, 1],
  ] as const) {
    const [from, to] = span(faces, 1)
    const wide = (y: number) => {
      const us = faces.flatMap((f) => f.at.filter((p) => Math.abs(p[1] - y) < 0.005).map((p) => p[0]))
      return Math.max(...us) - Math.min(...us)
    }
    near(wide(from), w + 0.1)
    assert.ok(wide(to) > w + 0.2, String(wide(to)))
  }
  const [y0] = span(low, 1),
    [y1] = span(heads('scalloped')[0], 1)
  near(y0 - y1, 0.075)
})

test('White reveals stand beside every front window and door and nowhere else', () => {
  const [plan] = pair('LR', 'flatFront', { reveals: '#fedcba', porch: 'none' })
  const flat = drawn(plan, '#fedcba').filter((f) => f.at.every((p) => Math.abs(p[2] - 0.007) < 0.001))
  const holes = 1 + plan.options.lower!.length + plan.options.upperWindows!.length
  assert.equal(flat.length, holes * 4)
})

test('A chimney stands at the end which is named, and its pots take their colour', () => {
  for (const [stack, end] of [
    ['left', 0],
    ['right', 1],
  ] as const) {
    const [plan] = pair('LR', 'flatFront', { stack, stackWall: 'brick:#123456' })
    assert.deepEqual(stackEnds(plan), [end])
    const [l, r] = span(drawn(plan, coat('brick:#123456').tint), 0)
    near((l + r) / 2, stackAt(plan, end), 0.05)
  }
})

test('Courses have a height each', () => {
  const [plan] = pair('LR', 'flatFront', {
    band: 'brick:#123456',
    bandAt: [2.8, 3.4],
    bandHigh: [0.3, 0.1],
    bandOn: 'front',
  })
  const faces = drawn(plan, coat('brick:#123456').tint)
  for (const [y, high] of [
    [2.8, 0.3],
    [3.4, 0.1],
  ]) {
    const [from, to] = span(
      faces.filter((f) => f.at.every((p) => p[1] > y - 0.01 && p[1] < y + 0.35)),
      1
    )
    near(from, y)
    near(to, y + high)
  }
})

test('Two homes share a hood, a bay front and a gable over their party wall', () => {
  const [a, b] = pair('RL', 'councilPlain', { porch: 'lean', porchShared: true, porchSize: [2.8, 0.7] })
  const [left, right] = [smallPorch(a), smallPorch(b)]
  assert.deepEqual([left.r, right.l, left.shared, right.shared], [a.wide, 0, 1, 0])
  near(left.r - left.l, 1.4)
  near(right.r - right.l, 1.4)
  // At the end of a row a home has its own half, and no less than one door needs.
  const alone = (wide: number) => {
    const [{ l, r, shared }] = [
      smallPorch(pair('LR', 'councilPlain', { porch: 'lean', porchShared: true, porchSize: [wide, 0.7] })[0]),
    ]
    assert.equal(shared, undefined)
    return r - l
  }
  near(alone(2.8), 1.4)
  near(alone(1.3), 1.3)

  const bay = { shape: 'canted', storeys: 2, wide: 2.8, out: 0.6, top: 'flat', splay: 'door' } as const
  const gables = [{ shared: true, wide: 5, out: 0.6 }]
  const [c, d] = pair('LR', 'baySemi', { bay, gables })
  assert.ok(c.bay!.flush && d.bay!.flush)
  near(bayRing(c.bay!, c.bay!.centre)[2][0], c.wide, 0.001)
  near(bayRing(d.bay!, d.bay!.centre)[1][0], 0, 0.001)
  assert.ok(bayRing(c.bay!, c.bay!.centre)[1][0] > c.bay!.centre - 1.4 + 0.3)
  const [g, h] = [c, d].map((p) => homeGables(p)[0].about)
  assert.deepEqual([g.cut, h.cut], [1, 0])
  near((g.u0 + g.u1) / 2, c.wide)
  near((h.u0 + h.u1) / 2, 0)
  near(g.apex, h.apex)
  // Without a second half each home keeps a whole gable and a whole bay of its own.
  const [e] = pair('LR', 'baySemi', { bay, gables }, { gables: [], bay: { splay: 'both' } })
  assert.ok(homeGables(e)[0].about.cut === undefined && homeGables(e)[0].about.u1 <= e.wide)
  assert.ok(!e.bay!.flush && e.bay!.square === 1)
})

test('A tall bay keeps its side over a low one at the same party wall', () => {
  const bay = { shape: 'canted', storeys: 2, wide: 2.8, out: 0.6, top: 'flat', splay: 'door' } as const
  const [tall, low] = pair('LR', 'baySemi', { bay }, { bay: { ...bay, storeys: 1 } })
  assert.deepEqual([low.bay!.storeys, tall.bay!.storeys], [1, 2])
  assert.ok(!low.bay!.flush && !tall.bay!.flush)
  // From above the low bay the outside of the tall one shows.
  const k = paint([low, tall].map(bare))
  const [from, to] = [0.8, -0.8].map((u) => {
    const [x, z] = toWorld(low.frame, [u, -0.3])
    return new T.Vector3(x, low.datum + 4.2, z)
  })
  const { distance, front } = look(k, from, to.sub(from).normalize())
  assert.ok(front && Math.abs(distance - 0.8) < 0.1, `${distance}`)
  // So does one whose home has higher eaves.
  const [c, d] = pair('LR', 'baySemi', { bay }, { eaves: 6.1, ridge: 8.9 })
  assert.ok(!c.bay!.flush && !d.bay!.flush)
})

test('A porch over two doors stands on a post or a wall between them', () => {
  for (const [porchFoot, count] of [
    ['posts', [2, 1]],
    ['near', [1, 0]],
    ['far', [1, 1]],
    ['both', [2, 1]],
  ] as const) {
    const plans = pair('RL', 'councilPlain', {
      porch: 'lean',
      porchShared: true,
      porchFoot,
      porchSize: [3.8, 0.9],
    })
    const feet = plans.map(porchFeet)
    assert.deepEqual(
      feet.map((f) => f.length),
      count,
      porchFoot
    )
    for (const [i, plan] of plans.entries())
      for (const [l, r] of feet[i]) assert.ok(r < plan.door - 0.48 || l > plan.door + 0.48, porchFoot)
    // The middle one belongs to the left home and ends at the party wall.
    if (porchFoot !== 'far') near(Math.max(...feet[0].map((f) => f[1])), plans[0].wide, 0.06)
  }
})

test('A flared or scalloped head is drawn over the front door as well', () => {
  for (const arch of ['flat', 'flared', 'scalloped'] as const) {
    const over = (doorLintel: boolean) => {
      const lintel = 'render:#123456'
      const [plan] = pair('LR', 'councilPlain', { arch, lintel, doorLintel, porch: 'none' })
      const beside = (u: number) => Math.abs(u - plan.door) < 0.8
      return drawn(plan, coat(lintel).tint).filter((f) =>
        f.at.every((p) => p[2] > 0 && p[1] < 3 && beside(p[0]))
      )
    }
    assert.equal(over(false).length, 0, arch)
    assert.ok(over(true).length, arch)
  }
})

test('Options which cannot work stop with the ID of the home', () => {
  // The outline of w172294645 has a long wing behind the house.
  const winged = (change: HomeChange) =>
    planHomes([{ way: road('w4196885'), row: { type: 'councilPlain', homes: [['w172294645', 'L', change]] } }])
  assert.throws(() => winged({ stretch: [0, 0, 2] }), /w172294645: name `depth`/)
  const [plain, moved] = [{}, { stretch: [0, 0, 2] as [number, number, number] }].map(
    (c) => winged({ ...c, depth: 8 })[0]
  )
  near(moved.depth, plain.depth)
  assert.ok(winged({ stretch: [0.5, 0] }).length)
  // A splay needs a free corner where its end is named.
  const middle = new Homes([
    {
      way: road('w23794291'),
      row: {
        type: 'lintelRow',
        homes: [['w133636159', 'RLRLRLRLRLRLRLR', { each: { 3: { splay: { end: 'right', door: true } } } }]],
      },
    },
  ])
  assert.throws(() => middle.get('w133636159'), /no open corner at the right/)
})

test('What carries a porch is drawn where a walker meets it', () => {
  for (const [porchFoot, count] of [
    ['posts', 2],
    ['near', 1],
    ['both', 2],
  ] as const) {
    const [plan] = pair('LR', 'councilPlain', {
      porch: 'gable',
      porchFoot,
      porchSize: [2.2, 1],
      porchBase: 'brick:#123456',
      porchPaint: '#123456',
      porchFace: 'plank',
    })
    const feet = porchFeet(plan)
    assert.equal(feet.length, count)
    assert.equal(homeSolids(plan).filter((s) => s.id.includes('-foot-')).length, count)
    const faces = drawn(plan, porchFoot === 'posts' ? '#123456' : coat('brick:#123456').tint).filter((f) =>
      f.at.some((p) => p[1] < 1)
    )
    for (const [l, r, , to] of feet) {
      const own = faces.filter((f) => f.at.every((p) => p[0] > l - 0.01 && p[0] < r + 0.01))
      near(span(own, 0)[0], l)
      near(span(own, 0)[1], r)
      near(span(own, 2)[1], to)
      // The door stays free.
      assert.ok(r < plan.door - 0.48 || l > plan.door + 0.48)
    }
  }
  // Under a raised door they stand on the ground, not on the level of the door.
  const foot = (raise: number) =>
    span(
      drawn(
        pair('LR', 'councilPlain', { porch: 'gable', porchFoot: 'both', porchBase: 'brick:#123456', raise })[0],
        coat('brick:#123456').tint
      ),
      1
    )[0]
  near(foot(0.6), foot(0))
  // Fretwork takes their place under a lean-to.
  const [fret] = pair('LR', 'councilPlain', { porch: 'lean', porchFoot: 'both', fret: '#e9e8e1' })
  assert.ok(!homeSolids(fret).some((s) => s.id.includes('-foot-')))
})

test('A house can stand forward of its outline and run on behind it', () => {
  const [plain] = pair('LR', 'councilPlain', {}),
    [long] = pair('LR', 'councilPlain', { stretch: [0, 0, 1.9, 1.5] })
  const [u, v] = toLocal(plain.frame, [long.frame.x, long.frame.z])
  near(u, 0)
  near(v, -1.9)
  near(long.wide, plain.wide)
  near(long.depth, plain.depth + 3.4)
  // Its front is solid beyond the outline.
  assert.ok(
    homeSolids(long).some((s) => s.points.some((p) => Math.abs(toLocal(plain.frame, p)[1] + 1.9) < 0.05))
  )
})

test('A canopy with a size of its own runs past a free corner and not over the next home', () => {
  const [plan] = pair('LR', 'councilPlain', { porch: 'canopy', porchSize: [3.4, 0.8], porchAt: 0.05 })
  const { l, r } = smallPorch(plan)
  assert.ok(l < -0.9 && l >= -1.2, String(l))
  assert.ok(r > plan.door + 0.5)
  const [over] = pair('RL', 'councilPlain', { porch: 'canopy', porchSize: [3.4, 0.8], porchAt: 0.05 })
  assert.ok(smallPorch(over).r < over.wide)
})

test('Garden boundaries honour the specified heights and colours', () => {
  const houses = (change: HomeChange) =>
    planHomes([
      {
        way: road('w3733133'),
        row: {
          type: 'detached',
          garden: 'hedge',
          divider: 'fence',
          ...change,
          homes: [
            ['w172783950', 'R', { edge: [7, 1], depth: 5 }],
            ['w172783963', 'R', { edge: [5, 1], depth: 4.7 }],
          ],
        },
      },
    ])
  const items = (change: HomeChange, wanted: string) =>
    houses(change).flatMap((plan) =>
      plan.garden!.items.filter((i) => i.kind === wanted).map((item) => ({ plan, item }))
    )
  const usual = items({}, 'fence').map((i) => i.item.height)
  assert.ok(usual.length)
  const high = items({ dividerHigh: 1.5 }, 'fence').map((i) => i.item.height)
  assert.deepEqual(
    high,
    usual.map(() => 1.5)
  )
  const seen: string[] = []
  const k = {
    at: (...o: unknown[]) => (o[4] as () => void)(),
    box: (...o: unknown[]) => seen.push(o[6] as string),
    tri: (...o: unknown[]) => seen.push(o[3] as string),
  } as unknown as Kit
  for (const { plan, item } of items({ leaves: '#123456' }, 'hedge')) paintItem(k, plan, item, plan.seed)
  assert.ok(seen.length)
  assert.deepEqual([...new Set(seen)], ['foliage:#123456'])
  seen.length = 0
  const pickets = items({ fences: [['picket', [0, -1], [2, -1], 0.9, '#75675b']] }, 'picket')
  for (const { plan, item } of pickets) paintItem(k, plan, item, plan.seed)
  assert.deepEqual([...new Set(seen)], ['#75675b'])
})

test('A paved forecourt is laid like the footway of its street', () => {
  const row = { type: 'detached', garden: 'hedge', homes: [['w172783950', 'R', { edge: [7, 1], depth: 5 }]] }
  const [plan] = planHomes([{ way: road('w3733133'), row: row as HomeRow }])
  assert.ok(plan.garden!.paving.length)
  const laid = (id: string) => {
    const seen = new Set<string>()
    const k = {
      at: () => {},
      convexGround: (...o: unknown[]) => seen.add((o[2] as string).split(':')[0]),
    } as unknown as Kit
    const garden = { ...plan.garden!, items: [] }
    paintGarden(k, { ...plan, way: road(id), options: { ...plan.options, garden: 'paved' }, garden })
    return [...seen]
  }
  assert.deepEqual(laid('w3994635'), ['asphalt'])
  assert.deepEqual(laid('w4196814'), ['pavement'])
})

// A row of fifteen homes on one outline, of which the last one stands at a street corner.
const corner = (change: HomeChange) =>
  new Homes([
    {
      way: road('w23794291'),
      row: { type: 'lintelRow', homes: [['w133636159', 'RLRLRLRLRLRLRLR', { each: { 14: change } }]] },
    },
  ])
const holds = (rings: Vec2[][], [x, z]: Vec2) =>
  rings.some((ring) => {
    let within = false
    for (const [i, [a, b]] of ring.entries()) {
      const [c, d] = ring[(i + 1) % ring.length]
      if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) within = !within
    }
    return within
  })

test('The last home of an outline with several homes can have a splayed corner, and walkers pass it', () => {
  const homes = corner({ doorStyle: 'none', splay: { size: 0.95, window: true, ground: true, parapet: 0.8 } })
  const plans = homes.get('w133636159')!,
    last = plans.at(-1)!
  const cut = last.main.edges.find((e) => e.splay)!
  assert.ok(cut)
  assert.ok(plans.slice(0, -1).every((p) => p.main.edges.every((e) => !e.splay)))
  const { solid } = homes.open(last.site)!
  const own = homeSolids(last).map((f) => f.points)
  const place = (p: HomePlan, u: number, v: number) => holds([...solid, ...own], toWorld(p.frame, [u, v]))
  assert.ok(!place(last, last.wide - 0.2, 0.2), 'the corner is open')
  assert.ok(
    place(last, last.wide - 1.2, 0.3) && place(last, last.wide - 0.2, 1.4),
    'the walls beside it are solid'
  )
  for (const p of plans.slice(0, -1)) assert.ok(place(p, p.wide / 2, 0.3), p.id + ' keeps its walls')
  // Glass on both floors, a wall over the eaves, and tiles which run on to the gable.
  const front = drawn(last, coat(last.options.wall!).tint)
  assert.ok(span(front, 1)[1] >= last.eaves + 0.8)
  near(roofHeight(last.main.planes, [last.wide, last.depth / 2]), last.ridge, 0.1)
  const flat = corner({ splay: { size: 0.95 } })
    .get('w133636159')!
    .at(-1)!
  assert.ok(roofHeight(flat.main.planes, [flat.wide, flat.depth / 2]) < flat.ridge - 0.3)
})

test('A front of one of several homes which stands back leaves the ground before it open', () => {
  const homes = corner({ setBack: 0.4 })
  const plans = homes.get('w133636159')!
  const { solid } = homes.open(plans[0].site)!
  const at = (p: HomePlan, v: number) =>
    holds([...solid, ...homeSolids(p).map((f) => f.points)], toWorld(p.frame, [p.wide / 2, v]))
  const last = plans.at(-1)!
  assert.ok(!at(last, -0.2))
  assert.ok(at(last, 0.2))
  for (const p of plans.slice(0, -1)) assert.ok(at(p, 0.2), p.id)
  assert.equal(corner({}).open(last.site), undefined)
  // A passage through it still has its ceiling and its line for the route planner.
  const through = corner({ setBack: 0.4, passage: [0.8, 0.9] }).open(last.site)!
  assert.deepEqual([through.ceilings.length, through.walks.length], [1, 1])
})

const garden = { shape: 'canted', storeys: 1, wide: 2.5, out: 0.65, top: 'hip', lights: 2, at: 0.3 } as const
test('A bay on the rear wall is drawn and solid, and boxes stand in the rear slope', () => {
  const [plan] = pair('LR', 'mansardRow', {
    thrift: true,
    dormers: [],
    dormerWall: 'board:#123456',
    rearDormers: [
      [0.2, 0.6],
      [0.7, 0.6],
    ],
    walls: { rear: { bay: { ...garden, brick: 'gault:#654321', fascia: '#fedcba' }, lower: [[0.8, 0.8, 1]] } },
    arch: 'segment',
    lintel: 'brick:#456123',
    allHeads: true,
  })
  const [{ edge }] = endBays(plan)
  assert.equal(edge.face, 'rear')
  assert.ok(homeSolids(plan).some((s) => s.id === plan.id + '-bay-rear'))
  // OUT counts towards the street, so the garden side is negative.
  const deep = Math.max(edge.p[1], edge.q[1])
  near(span(drawn(plan, coat('gault:#654321').tint), 2)[0], -deep - garden.out, 0.06)
  assert.ok(span(drawn(plan, '#fedcba'), 2)[0] < -deep - garden.out, 'the board under its roof')
  assert.ok(span(drawn(plan, coat('brick:#456123').tint), 2)[0] < -deep + 0.05, 'heads on the rear wall')
  const boxes = drawn(plan, coat('board:#123456').tint)
  assert.ok(span(boxes, 2)[1] < -plan.depth / 2, 'they stand behind the ridge')
  const [l, r] = span(boxes, 0)
  // From the left as seen from the garden.
  near(r, plan.wide * 0.8 + 0.39, 0.02)
  near(l, plan.wide * 0.3 - 0.39, 0.02)
})

test('Heads differ by floor, and a recess takes its size and the colour of its step', () => {
  const change: HomeChange = {
    thrift: true,
    porch: 'recess',
    porchSize: [0.9, 0.5],
    stepColour: '#123456',
    arch: 'segment',
    lintel: 'brick:#654321',
    upperArch: 'flat',
    upperLintel: 'render:#abcdef',
  }
  const [plan] = pair('LR', 'lintelRow', change)
  const [l, r] = span(drawn(plan, '#123456'), 0)
  assert.ok(r - l > 0.85 && r - l < 1.05, String(r - l))
  near(span(drawn(plan, '#123456'), 2)[0], -0.5, 0.1)
  // A curved brick head has many corners, a beam four.
  const levels = (tint: string) =>
    new Set(drawn(plan, tint).flatMap((f) => f.at.map((p) => p[1].toFixed(3)))).size
  assert.ok(levels(coat('brick:#654321').tint) > 4)
  assert.equal(levels(coat('render:#abcdef').tint), 2)
})

test('Railings stand on a kerb as low as you name it', () => {
  const [plan] = pair('LR', 'councilPlain', {})
  const foot = (change: HomeChange) => {
    const tops: number[] = [],
      brick = coat('gault:#43464a').tint
    const k = {
      at: (...o: unknown[]) => (o[4] as () => void)(),
      tri: () => {},
      box: (...o: number[]) => String(o[6]) === brick && tops.push(o[1] + o[4] / 2),
    } as unknown as Kit
    const item = { kind: 'rail', a: [0, -1], b: [2, -1], thick: 0.2, height: 0.95 } as const
    const options = { ...plan.options, gardenWall: 'gault:#43464a', ...change } as HomePlan['options']
    paintItem(k, { ...plan, options }, { ...item, a: [0, -1], b: [2, -1] }, 1)
    return Math.max(...tops)
  }
  near(foot({}), 0.41, 0.001)
  near(foot({ railFoot: 0.12 }), 0.12, 0.001)
})

test('The walls of a yard begin at the rear wall where the house is narrower than its plot', () => {
  const [plan] = pair('LR', 'lintelRow', { yard: { deep: 4 } })
  const { wide, depth } = plan
  // Nothing of the house stands within 0.9 m of the right side.
  const ring: Vec2[] = [
    [0, depth],
    [0, 0],
    [wide - 1.5, 0],
    [wide - 1.5, depth],
  ]
  const items = yardItems({ ...plan, main: { ...plan.main, ring }, wings: [] }, depth + 4, true)
  assert.ok(items.length > 3)
  for (const { a, b } of items) {
    assert.ok([...a, ...b].every(Number.isFinite), 'every end is a number')
    assert.ok(Math.min(a[1], b[1]) > depth - 0.01)
  }
})

test('Sashes of a stone bay can have curved heads, in a low bay and a tall one', () => {
  const stone = '#123456'
  for (const change of [
    { bay: { lights: 1, pier: 0.26, paint: stone } },
    { bay: { lights: 1, pier: 0.26, paint: stone, storeys: 2, top: 'turret' } },
  ] satisfies HomeChange[]) {
    const count = (camber: boolean) =>
      drawn(pair('LR', 'battlementVilla', { ...change, bay: { ...change.bay, camber } })[0], stone).length
    const storeys = 'storeys' in change.bay ? 2 : 1
    // Four pieces of stone and their undersides at each of the three sashes of a floor, and a strip of
    // stone in place of the frame over each side.
    assert.equal(count(true) - count(false), storeys * 3 * (4 + 8 + 2))
  }
})

test('A lean-to over a bay clears its windows where the door steps go down', () => {
  const row = homePlans.get('w162295178')!
  const lowest = row.reduce((a, b) => (threshold(b) < threshold(a) ? b : a))
  assert.ok(threshold(lowest) < -0.4, 'the ground still falls along this row')
  const roof = drawn(lowest, coat(lowest.options.cover!).tint).filter((f) =>
    f.at.some((p) => p[2] > 0.3 && p[1] < 3.6)
  )
  const { lower } = bayHeads(lowest, lowest.bay!)
  // The stone over the windows is 8 cm high and the tiles are 24 cm further out.
  assert.ok(span(roof, 1)[0] > lower - 0.1, span(roof, 1)[0] + ' over ' + lower)
})

test('The walls of a side wing do not disappear where the survey is a few centimetres out', () => {
  // A strip of 5 cm at the left is left out, and the wing at the right is kept.
  const places = (id: string) => homePlans.get(id)![0].wings.map((w) => w.place)
  assert.deepEqual(places('w161867964'), ['right'])
  // The side wing starts 8 cm outside the main wall, so that part of its own wall shows.
  const [plan] = homePlans.get('w165739833')!
  const wing = plan.wings.find((w) => w.place === 'right')!
  const outer = wing.edges.find((e) => e.face === 'right' && e.p[1] < 0.1)!
  assert.ok(outer.p[0] < plan.main.edges.reduce((u, e) => Math.max(u, e.p[0]), 0) + 0.01)
  assert.deepEqual(
    outer.covers.map((c) => c.behind),
    [true]
  )
})

test('No brick lies in the plane of a sill or a door step', () => {
  const [brick, stone] = ['brick:#123456', '#654321'] as const
  for (const type of ['lintelRow', 'councilPlain'] as const) {
    const [plan] = pair('LR', type, { wall: brick, sides: brick, sill: stone, stepColour: stone })
    /** Heights of the level faces which are seen from above. */
    const levels = (tint: string) =>
      drawn(plan, tint).flatMap(({ at: [a, b, c] }) => {
        const up = (b[0] - a[0]) * (c[2] - a[2]) - (c[0] - a[0]) * (b[2] - a[2]) < 0
        return up && Math.abs(a[1] - b[1]) + Math.abs(a[1] - c[1]) < 1e-4 ? [a[1]] : []
      })
    const [beds, tops] = [levels(coat(brick).tint), levels(stone)]
    // Each house has one door. The council house also has a low garden
    // window. The full-depth sills cover all the other horizontal beds.
    assert.equal(beds.length, type === 'lintelRow' ? 2 : 4, type)
    assert.ok(tops.length > 4, type)
    for (const bed of beds)
      assert.ok(
        tops.some((y) => Math.abs(y - bed - 0.01) < 0.001),
        `${type} uncovered bed at ${bed}`
      )
    for (const y of tops) assert.ok(!beds.some((bed) => Math.abs(bed - y) < 0.004), `${type} ${y}`)
  }
})
