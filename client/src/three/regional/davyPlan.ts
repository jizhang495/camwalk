import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameAt, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Ground plan of the flats on Davy Road and of the service road in front of
// them. Walkers and routes need the walls, rails, bins and stems before the
// district is drawn, so keep drawing code out of here.
//
// Seven outlines make up three long blocks. All of them follow one design: a
// stair in the middle of each outline and the same flat mirrored on both sides.
// The Environment Agency survey flown on 11 December 2019 gives each block 8 m
// of depth, 1.8 m less than its outline, and the west block 1.8 m less length.
// The rear stores stand free behind the block, at the end of a covered link.
// A plan runs along the front: U to the right as seen from the green, and V
// into the building.
export type Side = 'west' | 'north' | 'east'
type Block = {
  /** Ends of the mapped front, from left to right as seen from the green. */
  a: Vec2
  b: Vec2
  from: number
  to: number
  /** One floor for the whole block, in metres above the Cam, so that eaves and sills run through. */
  level: number
  units: string[]
}
export const blocks: Record<Side, Block> = {
  west: {
    a: [1798.4, 1173.5],
    b: [1827.2, 1137],
    from: 1.8,
    to: 46.5,
    level: 11.22,
    units: ['w173049688', 'w173049699'],
  },
  north: {
    a: [1834.2, 1139],
    b: [1898.5, 1152.9],
    from: 0,
    to: 65.8,
    level: 11.1,
    units: ['w173049683', 'w173049690', 'w173049702'],
  },
  east: {
    a: [1906.7, 1153.8],
    b: [1918.9, 1196.5],
    from: 0,
    to: 44.4,
    level: 10.88,
    units: ['w173049697', 'w173049698'],
  },
}
export const deep = 8
/** Half the width of the recess over the door, and how far the open porch below it runs in. */
export const recess = 0.95
export const porch = 1.75

const direction = ({ a, b }: Pick<Block, 'a' | 'b'>): Vec2 => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
}
export const toMap = (side: Side, u: number, v: number): Vec2 => {
  const { a } = blocks[side],
    [dx, dz] = direction(blocks[side])
  return [a[0] + u * dx + v * dz, a[1] + u * dz - v * dx]
}
const toPlan = (side: Side, [x, z]: Vec2): Vec2 => {
  const { a } = blocks[side],
    [dx, dz] = direction(blocks[side])
  return [(x - a[0]) * dx + (z - a[1]) * dz, (x - a[0]) * dz - (z - a[1]) * dx]
}

export type Unit = {
  id: string
  side: Side
  from: number
  to: number
  stair: number
  /** Whether the block ends here on the left and on the right. */
  ends: [boolean, boolean]
  /** Brick stores behind, and where the covered link meets them. */
  stores: { from: number; to: number; near: number; far: number }
}
export const link = 1
export const units: Unit[] = (Object.keys(blocks) as Side[]).flatMap((side) => {
  const { from, to, units: ids } = blocks[side]
  const each = (to - from) / ids.length
  return ids.map((id, i) => {
    const outline = region.buildings.find((b) => b.id === id)?.points ?? []
    // Only the stores reach this far behind the front.
    const back = outline.map((p) => toPlan(side, p)).filter(([, v]) => v > 12)
    const start = from + i * each,
      stair = start + each / 2
    const us = back.length ? back.map(([u]) => u) : [stair - 3, stair + 4]
    return {
      id,
      side,
      from: start,
      to: start + each,
      stair,
      ends: [i === 0, i === ids.length - 1],
      stores: {
        from: Math.min(stair - link, ...us),
        to: Math.max(stair + link, ...us),
        near: 9.7,
        far: back.length ? Math.max(...back.map(([, v]) => v)) : 15.9,
      },
    }
  })
})
export const unitOf = (id: string) => units.find((u) => u.id === id)!

/** What stands on the ground, in place of the deeper map outline. */
export const davyRings = new Map<string, Vec2[]>(
  units.map(({ id, side, from, to, stair, stores }) => [
    id,
    (
      [
        [from, 0],
        [stair - recess, 0],
        [stair - recess, porch],
        [stair + recess, porch],
        [stair + recess, 0],
        [to, 0],
        [to, deep],
        [stair + link, deep],
        [stair + link, stores.near],
        [stores.to, stores.near],
        [stores.to, stores.far],
        [stores.from, stores.far],
        [stores.from, stores.near],
        [stair - link, stores.near],
        [stair - link, deep],
        [from, deep],
      ] as Vec2[]
    ).map(([u, v]) => toMap(side, u, v)),
  ])
)

// The service road runs round the green from Davy Road and back. The flats lie
// on its left. The map gives it 3.6 m. The photographs show cars standing along
// the green, which adds a strip of tarmac on that side.
export const loop: Vec2[] = region.roads.find((f) => f.id === 'w3987154')?.points ?? []
const road: Vec2[] = region.roads.find((f) => f.id === 'w3709354')?.points ?? []
export const lane = 1.8,
  bay = 1.75

const toLine = ([x, z]: Vec2, line: Vec2[]) => {
  let best = Infinity
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    const [u, v] = [b[0] - a[0], b[1] - a[1]]
    const t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v)))
    best = Math.min(best, Math.hypot(x - a[0] - t * u, z - a[1] - t * v))
  }
  return best
}
/** The line moved to its left by d metres, with mitred corners. */
export function besideLine(line: Vec2[], d: number): Vec2[] {
  const normals = line.slice(1).map((b, i): Vec2 => {
    const a = line[i],
      l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]
  })
  return line.map((p, i) => {
    const m = normals[Math.max(0, i - 1)],
      n = normals[Math.min(normals.length - 1, i)]
    const s = d / Math.max(0.4, 1 + m[0] * n[0] + m[1] * n[1])
    return [p[0] + (m[0] + n[0]) * s, p[1] + (m[1] + n[1]) * s]
  })
}
/** Points along a line about `step` apart, for each stretch where `keep` holds. */
export function stretches(line: Vec2[], step: number, keep: (p: Vec2) => boolean): Vec2[][] {
  const fine = 0.2,
    runs: Vec2[][] = [[]]
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / fine)
    for (let j = i > 1 ? 1 : 0; j <= n; j++) {
      const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
      if (keep(p)) runs[runs.length - 1].push(p)
      else if (runs[runs.length - 1].length) runs.push([])
    }
  }
  return runs
    .filter((run) => run.length > 4)
    .map((run) => {
      const n = Math.max(1, Math.round((run.length * fine) / step))
      return Array.from({ length: n + 1 }, (_, i) => run[Math.round((i * (run.length - 1)) / n)])
    })
}

/** Straight concrete path from each stair to the service road. */
export const paths = units.map(({ id, side, stair }) => {
  let reach = 1
  while (reach < 30 && toLine(toMap(side, stair, -reach), loop) > lane + 0.1) reach += 0.05
  return { id, side, stair, reach, half: 0.75 }
})
/** Distance from the middle of the nearest path. */
export const toPath = (p: Vec2) =>
  Math.min(...paths.map((w) => Math.abs(toPlan(w.side, p)[0] - w.stair) + onward(w, p)))
/** Zero beside the path, more beyond either end of it. */
function onward({ side, reach }: { side: Side; reach: number }, p: Vec2) {
  const v = -toPlan(side, p)[1]
  return Math.max(0, -v, v - reach)
}

// Grey tube on short posts between the bulbs and the lawn, open at every path.
// https://www.geograph.org.uk/photo/6437540 (9 April 2020)
export const rail = { high: 0.44, behind: lane + 0.95 }
export const rails = stretches(
  besideLine(loop, rail.behind),
  2.5,
  (p) => toPath(p) > 1.25 && toLine(p, road) > 10.5
)
// Squared timber on stout posts beside the pavement of Davy Road, west and east
// of the two ends of the service road.
// https://www.geograph.org.uk/photo/6448334 (20 April 2020, west)
// https://www.geograph.org.uk/photo/8087346 (2 July 2025, east)
export const timber = { high: 0.52 }
export const timbers = stretches(besideLine(road, 7.3), 2.2, (p) => {
  const far = toLine(p, loop)
  return far > 3.4 && ((p[0] > 1795 && p[0] < 1810) || (p[0] > 1903 && p[0] < 1914.5))
})

// Brick walls close both gaps between the blocks. The one in the east is seen
// from the green, with two staggered rows of holes below its top. The council's
// aerial shows the other.
export const screenWall = { high: 1.85, thick: 0.23 }
export const screenWalls: [Vec2, Vec2][] = [
  [toMap('west', 46.5, 0.12), toMap('north', 0, 0.12)],
  [toMap('north', 65.8, 0.12), toMap('east', 0, 0.12)],
]
// South of the east block: a low wall, a boarded fence and an ivy hedge.
// https://www.geograph.org.uk/photo/7084449 (31 January 2022). The street is
// drawn narrower than it is, so the line keeps its distance to the houses.
const south = (u: number) => toMap('east', 49.3, u)
export const lowWall: [Vec2, Vec2] = [south(-1.2), south(3.3)]
export const boards: [Vec2, Vec2] = [south(3.3), south(7.6)]
export const ivy: [Vec2, Vec2] = [south(7.9), south(17.5)]

// Wheeled bins stand in a row on each side of a path, near the road.
export type Bin = { at: Vec2; yaw: number; kind: 'blue' | 'green' | 'black' }
export const bin = { wide: 0.58, long: 0.72, high: 1.07 }
export const bins: Bin[] = paths.flatMap(({ side, stair, reach }, n) => {
  const [dx, dz] = direction(blocks[side])
  const left: Bin['kind'][] = ['blue', 'blue', 'green', 'blue', 'blue'],
    right: Bin['kind'][] = ['black', 'green', 'black', 'black']
  return [left, right].flatMap((row, s) =>
    row.slice(0, row.length - ((n + s) % 3 === 2 ? 1 : 0)).map((kind, i): Bin => {
      const turn = s ? 1 : -1
      return {
        at: toMap(side, stair + turn * 1.3, -(reach - 1.75 - i * 0.7)),
        // The lids open towards the path.
        yaw: Math.atan2(-dz, dx) + (turn * -Math.PI) / 2,
        kind,
      }
    })
  )
})

// Bicycles stand against the north end of the east block on 9 April 2020.
export const bicycles = [
  [0.95, -0.42, 0],
  [1.35, -0.86, Math.PI],
  [-1.1, -0.42, 0.06],
].map(([u, v, turn]) => {
  const [dx, dz] = direction(blocks.east)
  return { at: toMap('east', u, v), yaw: Math.atan2(-dz, dx) + turn }
})

// Trees on the green and beside it. Crowns come from the council's aerial, set
// on the ground with the corners of the three blocks. Heights of the tall ones
// are from the 2019 survey. It was flown in winter, so the small ones are read
// from photographs. Stems keep clear of the drawn pavements.
export type TreeKind = 'beech' | 'copper' | 'chestnut' | 'lime' | 'small'
export const trees: { at: Vec2; h: number; r: number; kind: TreeKind }[] = [
  { at: [1896.5, 1197.5], h: 15.5, r: 5.6, kind: 'beech' },
  { at: [1872.2, 1192.5], h: 15.2, r: 5.8, kind: 'chestnut' },
  { at: [1882.6, 1185.6], h: 11.6, r: 4.9, kind: 'copper' },
  { at: [1873.6, 1171.6], h: 9.5, r: 3.6, kind: 'lime' },
  { at: [1850.7, 1165.2], h: 10, r: 3.7, kind: 'lime' },
  { at: [1862.6, 1178.4], h: 7.2, r: 3.1, kind: 'copper' },
  { at: [1852.2, 1176.4], h: 5.6, r: 2.4, kind: 'small' },
  { at: [1847, 1187.2], h: 9.6, r: 3.9, kind: 'chestnut' },
  { at: [1824.8, 1181.2], h: 6.4, r: 2.6, kind: 'small' },
  { at: [1804.3, 1178.3], h: 8.6, r: 3.5, kind: 'lime' },
  { at: [1920.4, 1205.3], h: 15.5, r: 5.2, kind: 'beech' },
]
// The great bed of daffodils on the green, with its middle line and half widths.
// Placed by solving the cameras of two photographs, to about 3 m.
// https://www.geograph.org.uk/photo/7129695 (27 March 2022)
// https://www.geograph.org.uk/photo/6085283 (11 March 2019)
export const daffodils: { at: Vec2; half: number }[] = [
  { at: [1884.6, 1182.2], half: 1.7 },
  { at: [1877.4, 1178.4], half: 1.75 },
  { at: [1867.4, 1174.7], half: 1.6 },
  { at: [1857.6, 1172.2], half: 0.9 },
]
/** Lamp columns behind the kerb, from the photographs. */
export const lamps = [14.6, 59.4].map((u) => {
  let v = 1
  while (v < 30 && toLine(toMap('north', u, -v), loop) > lane + 0.42) v += 0.05
  return { at: toMap('north', u, -v), yaw: Math.atan2(-direction(blocks.north)[1], direction(blocks.north)[0]) }
})

// Cars along the green. Positions and colours are illustrative.
const inner = besideLine(loop, -(lane + 0.88))
export const cars = [
  { segment: 3, along: 5.5, paint: 0 },
  { segment: 3, along: 11.4, paint: 3 },
  { segment: 6, along: 5.2, paint: 1 },
  { segment: 6, along: 19.6, paint: 4 },
  { segment: 6, along: 33.5, paint: 2 },
  { segment: 6, along: 39.4, paint: 5 },
].flatMap(({ segment, along, paint }) => {
  const [a, b] = [inner[segment - 1], inner[segment]]
  if (!a || !b) return []
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  const at = (s: number): Vec2 => [a[0] + ((b[0] - a[0]) * s) / d, a[1] + ((b[1] - a[1]) * s) / d]
  return [
    {
      centre: at(along),
      span: [at(along - 2.1), at(along + 2.1)] as [Vec2, Vec2],
      yaw: Math.atan2(a[1] - b[1], b[0] - a[0]) + Math.PI / 2,
      paint,
      scale: 1 - (paint % 3) * 0.058,
      height: paint % 2 ? 1.05 : 0.982,
    },
  ]
})

// The new house behind 30 Davy Road has a store for bins and bicycles.
export const cycleStore = { from: [1779.4, 1145.9] as Vec2, to: [1783.9, 1147] as Vec2, deep: 3.2, high: 2.35 }
const store = (() => {
  const { from: a, to: b, deep: d } = cycleStore
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n: Vec2 = [((a[1] - b[1]) / l) * d, ((b[0] - a[0]) / l) * d]
  return [a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]] as [Vec2, Vec2, Vec2, Vec2]
})()

const row = (items: Vec2[], id: string, depth: number, height: number) => solidLine(id, items, depth, height)
/** Everything a walker has to go round, outside the outlines above. */
export const davySolids: Solid[] = [
  ...rails.flatMap((line, i) => row(line, 'davy-rail-' + i, 0.12, rail.high)),
  ...timbers.flatMap((line, i) => row(line, 'davy-timber-' + i, 0.16, timber.high)),
  ...screenWalls.flatMap((line, i) => row(line, 'davy-screen-' + i, screenWall.thick, screenWall.high)),
  ...row(lowWall, 'davy-low-wall', 0.23, 0.6),
  ...row(boards, 'davy-boards', 0.12, 1.8),
  ...row(ivy, 'davy-ivy', 1.3, 2.2),
  ...bins.map(({ at, yaw }, i) => solidPost('davy-bin-' + i, at, bin.long, bin.high, yaw)),
  ...bicycles.map(({ at, yaw }, i) => solidBox('davy-bicycle-' + i, frameAt(at, yaw), 0, 0, 1.7, 0.4, 0.95)),
  ...trees.map(({ at, h }, i) => solidPost('davy-tree-' + i, at, h / 26, 3)),
  ...lamps.map(({ at }, i) => solidPost('davy-lamp-' + i, at, 0.18, 6)),
  ...cars.flatMap(({ span }, i) => row(span, 'davy-car-' + i, 1.8, 1.45)),
  solidQuad('davy-cycle-store', store, cycleStore.high),
]
