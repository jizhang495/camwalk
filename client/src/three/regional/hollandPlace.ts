import type { Feature, Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import type { Kit } from '../kit'
import { ground, side, type Item } from './catharineParts'
import { onFront, type Site } from './gwydirParts'
import { court, courtFrame, houses } from './hollandPlan'
import { coat, dim, face, sheet, type Point } from './homeFinish'

// 1 to 5 Holland Place, by CDC Studio, built in 2022: five equal court houses of white
// brick with one storey above the ground and one below. The walls, the copings, the
// yellow frames and the roof of stonecrop follow two pictures of the shell taken in
// spring 2022. The black ribbed boards over the glass, the gates, the rails and the
// lower floor come from the architect's drawings, because the pictures are older than
// they are. All on https://cdcstudio.co.uk/projects/dutchs-corner. The floor
// below the ground is not modelled: a dark floor closes the light well.

const white = coat('painted:#ded8ca'),
  gravel = coat('dash:#8f8672'),
  sedum = coat('dash:#5f5c3d'),
  felt = coat('felt:#46484a')
const cap = '#e2ddd0',
  yellow = '#a9882f',
  black = '#222325',
  rib = '#2e2f31',
  paving = 'flags:#b5b0a6',
  glass = 'glass:#5b6f70'
const bands: [number, typeof white][] = [[99, white]]

/** Flat piece of roof between x0 and x1 and between two depths. */
function flatRoof(k: Kit, [x0, x1]: Vec2, [d0, d1]: Vec2, y: number, paint: typeof white) {
  const ring: Point[] = [
    [x0, y, -d0],
    [x1, y, -d0],
    [x1, y, -d1],
    [x0, y, -d1],
  ]
  face(
    k,
    ring,
    paint,
    ring.map(([x, , z]): Vec2 => [x, -z])
  )
}
/** Yellow frame round panes that meet at `splits`. */
function panes(
  k: Kit,
  [x0, x1]: Vec2,
  [y0, y1]: Vec2,
  z: number,
  { splits = [], dark = glass }: { splits?: number[]; dark?: string } = {}
) {
  const f = 0.075,
    h = y1 - y0,
    w = x1 - x0
  sheet(k, x0 + 0.02, x1 - 0.02, y0 + 0.02, y1 - 0.02, z, dark)
  for (const x of [x0 + f / 2, x1 - f / 2]) k.box(x, y0 + h / 2, z + 0.04, f, h, 0.1, yellow)
  for (const y of [y0 + f / 2, y1 - f / 2]) k.box(x0 + w / 2, y, z + 0.04, w - 2 * f, f, 0.1, yellow)
  for (const x of splits) k.box(x, y0 + h / 2, z + 0.034, 0.09, h - 2 * f, 0.085, dim(yellow, 0.92))
}
/** Black boards with uneven upright ribs. */
function boards(k: Kit, [x0, x1]: Vec2, [y0, y1]: Vec2, z = 0) {
  if (x1 - x0 < 0.05) return
  sheet(k, x0, x1, y0, y1, z, black)
  const n = Math.round((x1 - x0) / 0.105)
  for (let i = 0; i < n; i++) {
    const w = [0.035, 0.06, 0.045, 0.07][(i * 7) % 4]
    k.box(
      x0 + ((i + 0.5) * (x1 - x0)) / n,
      (y0 + y1) / 2,
      z + 0.022,
      w,
      y1 - y0,
      0.044,
      i % 3 ? rib : dim(rib, 1.22)
    )
  }
}
/** Pale coping along the top of a wall, over its faces by 3 cm. */
function coping(k: Kit, [x0, x1]: Vec2, [z0, z1]: Vec2, y: number) {
  const [w, d] = [x1 - x0, z1 - z0]
  k.box((x0 + x1) / 2, y + 0.03, (z0 + z1) / 2, w + 0.06, 0.07, d + 0.06, cap)
  // Joints between the lengths.
  const long = Math.max(w, d),
    n = Math.round(long / 1.1)
  for (let i = 1; i < n; i++) {
    const t = i / n - 0.5
    if (w > d) k.box((x0 + x1) / 2 + t * w, y + 0.03, (z0 + z1) / 2, 0.008, 0.073, d + 0.064, '#b5afa2')
    else k.box((x0 + x1) / 2, y + 0.03, (z0 + z1) / 2 + t * d, w + 0.064, 0.073, 0.008, '#b5afa2')
  }
}
/** Free wall between two corners of its plan. */
function freeWall(k: Kit, s: Site, [x0, x1]: Vec2, [z0, z1]: Vec2, top: number) {
  const c: Vec2[] = [
    [x0, z1],
    [x1, z1],
    [x1, z0],
    [x0, z0],
  ]
  c.forEach((p, i) => side(k, s, p, c[(i + 1) % 4], { tops: top, bands }))
  coping(k, [x0, x1], [z0, z1], top)
}

export function courtHouse(k: Kit, b: Feature) {
  const end = b.id === houses[0],
    { party, block, door, glass: back, well, gate, wall } = court,
    deep = courtFrame(b.id)!.deep
  onFront(k, b, court.edge, (s) => {
    const wide = s.width,
      stop = end ? wide - party : wide,
      high = door.top,
      plain = (p: Vec2, q: Vec2, tops: number, base?: number, items: Item[] = []) =>
        side(k, s, p, q, { tops, bands, base, items })
    // Party wall on the left, as tall as the house and right out to the path.
    plain([0, -deep], [0, 0], high)
    plain([0, 0], [party, 0], high)
    plain([party, 0], [party, -block.front], high)
    plain([party, -block.front], [party, -door.front], high, block.top - 0.2)
    coping(k, [0, party], [-deep, 0], high)
    // Low block with its narrow window.
    plain([party, -block.front], [block.to, -block.front], block.top, undefined, [
      {
        from: 0.12,
        to: 0.97,
        low: 0.5,
        top: 2.2,
        deep: 0.12,
        paint: (k, o) => panes(k, [o.x - o.w / 2, o.x + o.w / 2], [o.low, o.top], -o.deep),
      },
    ])
    side(k, s, [block.to, -block.front], [block.to, -door.front], { tops: block.top, bands }, () => {
      // Meter box and lamp beside the door.
      k.box(0.95, 0.92, 0.04, 0.34, 0.5, 0.08, '#e3e3de')
      k.box(0.95, 0.92, 0.082, 0.3, 0.46, 0.006, '#d3d3cd')
      k.box(0.7, 2.05, 0.05, 0.09, 0.2, 0.1, black)
    })
    coping(k, [party, block.to], [-block.front - 0.3, -block.front], block.top)
    coping(k, [block.to - 0.3, block.to], [-door.front, -block.front - 0.33], block.top)
    flatRoof(k, [party, block.to], [block.front, door.front], block.top - 0.1, felt)
    // Wall with the front door, a pane beside the leaf.
    plain([block.to, -door.front], [door.to, -door.front], high, undefined, [
      {
        from: 0.05,
        to: 1.37,
        top: 2.2,
        deep: 0.13,
        paint: (k, o) => {
          const z = -o.deep,
            [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
          panes(k, [l, r], [o.low, o.top], z, { splits: [l + 0.47] })
          // Leaf with one tall light.
          for (const x of [l + 0.57, r - 0.13])
            k.box(x, (o.low + o.top) / 2, z + 0.045, 0.1, o.top - o.low - 0.17, 0.07, dim(yellow, 0.96))
          k.box((l + r) / 2 + 0.22, o.low + 0.2, z + 0.045, 0.6, 0.24, 0.07, dim(yellow, 0.96))
          k.box(r - 0.14, o.low + 1.02, z + 0.1, 0.03, 0.34, 0.04, '#c9cbc9')
          k.box(o.x, o.low - 0.05, 0, o.w, 0.1, 0.3, '#a5a199')
        },
      },
    ])
    plain([party, -door.front], [block.to, -door.front], high, block.top - 0.2)
    coping(k, [party, door.to], [-door.front - 0.3, -door.front], high)
    // Short glazed side of the court: end of the brick wall, a tall pane, black boards.
    side(k, s, [door.to, -door.front], [door.to, -door.front - 0.38], { tops: high, bands })
    k.at(door.to, 0, -door.front - 0.38, Math.PI / 2, () => {
      const w = back - door.front - 0.38,
        floor = 0.04
      sheet(k, 0, w, -0.4, floor, 0, '#3b3c3d')
      panes(k, [0, 0.95], [floor, 2.42], -0.02)
      boards(k, [0.95, w], [floor, 2.42])
      boards(k, [0, w], [2.42, high - 0.04])
      k.box(w / 2, high - 0.01, 0.02, w, 0.05, 0.12, '#33353a')
    })
    // Glass wall across the court.
    k.at(door.to, 0, -back, 0, () => {
      const w = stop - door.to,
        floor = 0.04,
        [l, r] = [0.32, Math.min(w - 0.35, 3.95)]
      sheet(k, 0, w, -0.4, floor, 0, '#3b3c3d')
      boards(k, [0, l], [floor, 2.42])
      panes(k, [l, r], [floor, 2.42], -0.02, { splits: [(l + r) / 2] })
      boards(k, [r, w], [floor, 2.42])
      boards(k, [0, w], [2.42, high - 0.04])
      k.box(w / 2, high - 0.01, 0.02, w, 0.05, 0.12, '#33353a')
      // Curtain at one side of the room.
      sheet(k, l + 0.1, l + 0.55, floor + 0.09, 2.34, -0.012, 'glass:#a9aca3')
    })
    // Back wall to the gardens. Nobody has photographed it, so it stays plain.
    plain([wide, -deep], [0, -deep], high)
    coping(k, [party, wide], [-deep, -deep + 0.3], high)
    if (end) {
      // South wall, lower beside the court.
      const low = 2.95
      plain([wide, 0], [wide, -back], low)
      plain([wide, -back], [wide, -deep], high)
      plain([stop, 0], [wide, 0], low)
      plain([stop, -back], [stop, 0], low)
      plain([stop, -back], [wide, -back], high, low - 0.05)
      coping(k, [stop, wide], [-back + 0.03, 0], low)
      coping(k, [stop, wide], [-deep + 0.3, -back], high)
      // Outlet from the roof.
      k.cyl(wide + 0.05, 1.5, -back - 0.35, 0.04, 0.04, 3, '#e6e6e2', 8)
      k.box(wide + 0.06, 2.95, -back - 0.35, 0.16, 0.2, 0.14, '#e6e6e2')
    }
    // Roof: stonecrop in a margin of gravel behind a black upstand.
    const roof = high - 0.12,
      rear = deep - 0.3
    flatRoof(k, [party, door.to], [door.front + 0.3, rear], roof, gravel)
    flatRoof(k, [door.to, stop], [back, rear], roof, gravel)
    flatRoof(k, [1.75, door.to], [door.front + 0.8, rear - 0.5], roof + 0.02, sedum)
    flatRoof(k, [door.to, stop - 0.5], [back + 0.5, rear - 0.5], roof + 0.02, sedum)
    for (const [x, z, w, d] of [
      [party + 0.03, -(door.front + deep) / 2, 0.05, deep - door.front - 0.6],
      [(party + stop) / 2, -rear + 0.03, stop - party, 0.05],
      [(party + door.to) / 2, -door.front - 0.33, door.to - party, 0.05],
    ])
      k.box(x, high - 0.05, z, w, 0.13, d, '#313336')
    k.box(1.05, roof + 0.1, -5.9, 0.95, 0.24, 2.7, '#3f4347')
    k.box(1.05, roof + 0.23, -5.9, 0.8, 0.03, 2.55, 'glass:#63767d')
    k.cyl(1.05, roof + 0.3, -3.6, 0.05, 0.05, 0.6, black, 8)
    outside(k, s, { stop, well, gate, wall })
  })
}
function outside(
  k: Kit,
  s: Site,
  { stop, well, gate, wall }: Pick<typeof court, 'well' | 'gate' | 'wall'> & { stop: number }
) {
  const { party, block, door, glass: back } = court
  // Slabs between the walls, and grass in the court.
  ground(k, 0.03, paving, [party, 0.02], [stop, 0.02], [stop, -block.front], [party, -block.front])
  ground(
    k,
    0.03,
    paving,
    [block.to, -block.front],
    [door.to + 1.1, -block.front],
    [door.to + 1.1, -door.front],
    [block.to, -door.front]
  )
  ground(
    k,
    0.03,
    paving,
    [door.to, -door.front],
    [door.to + 1.1, -door.front],
    [door.to + 1.1, -back],
    [door.to, -back]
  )
  ground(
    k,
    0.03,
    'grass:#8b9468',
    [door.to + 1.1, -block.front],
    [stop, -block.front],
    [stop, -back],
    [door.to + 1.1, -back]
  )
  // Light well: white parapet to the path, rail towards the gate, dark below.
  const { from, to, front, high } = well,
    foot = s.grade((from + to) / 2, -1.2)
  freeWall(k, s, [from, to], [-front - 0.2, -front], foot + high - 0.05)
  freeWall(k, s, [from, from + 0.2], [-door.front, -front - 0.2], foot + high - 0.05)
  sheetDown(k, [from + 0.2, to], [-door.front, -front - 0.2], foot + 0.06, '#26282a')
  // Head of the window of the lower floor.
  k.box((from + to) / 2 + 0.1, foot + 0.1, -door.front + 0.03, to - from - 0.3, 0.09, 0.06, yellow)
  k.at(to, 0, -front - 0.2, Math.PI / 2, () => {
    const w = door.front - front - 0.2
    for (const y of [high, 0.12]) k.box(w / 2, foot + y, 0, w, 0.045, 0.045, black)
    const n = Math.round(w / 0.11)
    for (let i = 0; i <= n; i++) k.box((i * w) / n, foot + high / 2, 0, 0.014, high, 0.035, black)
  })
  // Black gate to the court, and the wall of the court.
  {
    const [a, b] = gate,
      y = s.grade((a + b) / 2, 0.1)
    for (const x of [a + 0.04, b - 0.04]) k.box(x, y + 0.6, -0.12, 0.07, 1.2, 0.07, black)
    for (let i = 0; i < 9; i++)
      k.box((a + b) / 2, y + 0.13 + i * 0.12, -0.12, b - a - 0.16, 0.105, 0.045, i % 2 ? rib : dim(rib, 0.9))
  }
  const y = s.grade(wall.from + 1.4, 0.2)
  freeWall(k, s, [wall.from, stop], [-wall.thick, 0], y + wall.high - 0.05)
}
/** Level sheet that faces up. */
function sheetDown(k: Kit, [x0, x1]: Vec2, [z0, z1]: Vec2, y: number, tint: string) {
  k.tri([x0, y, z1], [x1, y, z1], [x1, y, z0], tint)
  k.tri([x0, y, z1], [x1, y, z0], [x0, y, z0], tint)
}

/** Model of one house. The first carries the name of the lane, the others belong to it. */
export function courtModel(number: number, view: BuildingDetail['view']): BuildingDetail {
  const id = houses[number - 1]
  return {
    id,
    name: number > 1 ? `${number} Holland Place` : '1 to 5 Holland Place',
    ...(number > 1 ? { partOf: houses[0] } : {}),
    view,
    mass: (k, b) => {
      courtHouse(k, b)
      return true
    },
  }
}
