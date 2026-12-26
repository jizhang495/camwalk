import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import { nearest, roadWidth, yawOf } from '../roadPlan'
import { pave, shrub } from './placeParts'
import { footWidth } from './roadSection'
import { bed, bedAt, board, forecourt, yardWall } from './unitarianPlan'

// Paving between the building line and the mapped footways on the east side of
// Emmanuel Road, the forecourt of the Unitarian Church and the court in front
// of its hall. The flags follow the photographs, the back edges are estimates.
// https://www.geograph.org.uk/photo/711183 (22 February 2008)
// https://www.geograph.org.uk/photo/7646298 (3 March 2023)
const flags = 'pavement:#c9c3b7',
  gravel = 'aggregate:#c2ae8d'
const level = -0.041

type Ray = { x: number; z: number; nx: number; nz: number; d: number; joints: number }

/**
 * Flags from a building line out to the back of the nearest footway, which can touch
 * the wall. The line runs left to right as seen from the street.
 */
function apron(k: Kit, line: Vec2[], ways: string[], farthest = 12) {
  const roads = region.roads.filter((f) => ways.includes(f.id))
  const clear = (x: number, z: number) =>
    Math.min(
      ...roads.flatMap((f) =>
        f.points
          .slice(1)
          .map((q, i) => Math.sqrt(nearest(x, z, f.points[i], q)) - roadWidth(f) / 2 - footWidth(f))
      )
    )
  const ray = (x: number, z: number, turn: number, joints = turn): Ray => {
    const nx = Math.sin(turn),
      nz = Math.cos(turn)
    let d = 0
    while (d < farthest && clear(x + d * nx, z + d * nz) > -0.12) d += 0.06
    return { x, z, nx, nz, d: d < farthest ? d : -1, joints }
  }
  const rays: Ray[] = []
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      turn = yawOf(a, b)
    if (i) {
      // Fan round the corner from the last wall.
      const last = yawOf(line[i - 1], a),
        by = Math.atan2(Math.sin(turn - last), Math.cos(turn - last)),
        n = Math.ceil(Math.abs(by) / 0.06)
      for (let j = 1; j < n; j++) rays.push(ray(a[0], a[1], last + (by * j) / n, last))
    }
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.2))
    for (let j = 0; j <= n; j++)
      rays.push(ray(a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, turn))
  })
  // Joints follow the wall behind them. A corner keeps the lines of its first wall.
  terrain(k, () => {
    rays.slice(1).forEach((q, i) => {
      const p = rays[i]
      if (p.d < 0 || q.d < 0) return
      const c = Math.cos(p.joints),
        s = Math.sin(p.joints)
      const at = ({ x, z, nx, nz }: Ray, d: number): [number, number, number] => [x + d * nx, level, z + d * nz]
      const face = (...f: [number, number, number][]) => {
        const [u, v, w] = f
        // An inner corner folds the fan over paving that is there already.
        if ((v[0] - u[0]) * (w[2] - u[2]) - (v[2] - u[2]) * (w[0] - u[0]) > -0.0005) return
        k.tri(
          u,
          v,
          w,
          flags,
          f.map(([x, , z]) => [x * c - z * s, -(x * s + z * c)])
        )
      }
      face(at(p, 0), at(p, p.d), at(q, q.d))
      face(at(p, 0), at(q, q.d), at(q, 0))
    })
  })
  const last = rays[rays.length - 1]
  return [last.x + last.d * last.nx, last.z + last.d * last.nz] as Vec2
}

function noticeBoard(k: Kit) {
  const [x, z] = forecourt(board.u, board.v),
    [a, b] = [forecourt(0, 0), forecourt(1, 0)]
  const oak = '#7b5434',
    w = board.w,
    mid = (board.low + board.high) / 2,
    h = board.high - board.low
  terrain(k, () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.17), 0.7, -0.03, 0.09, 1.6, 0.09, oak)
      k.box(0, mid, 0, w, h, 0.1, oak)
      k.box(0, mid - 0.05, 0.045, w - 0.13, h - 0.23, 0.03, '#85847c')
      // Posters change every month. Leave them blank.
      for (const [u, wide, tint] of [
        [-0.45, 0.4, '#cfcdc2'],
        [0.02, 0.3, '#c9cbc6'],
        [0.42, 0.36, '#b4bfc2'],
      ] as const)
        k.box(u, mid - 0.08, 0.063, wide, 0.5, 0.008, tint)
      k.box(0, board.high + 0.02, 0.01, w + 0.1, 0.04, 0.2, oak)
    })
  )
}

export function churchGround(k: Kit, site: Feature) {
  const points = (id: string) => region.buildings.find((f) => f.id === id)!.points
  const church = site.points,
    hall = points('w145168160'),
    five = points('w1541040047'),
    four = points('w171463870'),
    three = points('w171463867'),
    corner = points('w171463863'),
    parker = points('w171463858')
  const end = apron(
    k,
    [
      hall[1],
      hall[2],
      church[5],
      church[6],
      church[7],
      four[2],
      four[3],
      three[4],
      three[5],
      corner[9],
      corner[10],
      corner[0],
    ],
    ['w147495433', 'w3986762', 'w3986787', 'w172879649']
  )
  // Gap between the red extension of No. 1 and the end of Parker Street.
  pave(k, [corner[0], end, parker[5], parker[4], parker[3], parker[2], corner[1]], level, flags)
  // Gravel in the passage behind the boarded gate, seen in 2009.
  pave(k, [four[3], four[0], three[3], three[4]], level + 0.004, gravel)
  // Court in front of the hall, open to Victoria Street.
  pave(k, [church[5], church[4], church[3], church[2], hall[3], hall[2]], level, flags)
  // Gravel forecourt, its side passage and the bin yard of No. 4.
  const [back, bend, street] = yardWall
  pave(
    k,
    [church[7], forecourt(-0.1, 0), street, bend, five[0], five[3], five[2], church[0]],
    level + 0.004,
    gravel
  )
  pave(k, [street, four[2], four[1], back, bend], level, 'flags:#a9a397')
  const soil = [
    bedAt(bed.from - 0.2, 0),
    bedAt(bed.from - 0.2, bed.out + 0.1),
    bedAt(bed.to, bed.out),
    bedAt(bed.to, 0),
  ]
  pave(k, soil, level + 0.012, 'aggregate:#6d5a45')
  for (const [u, v, size, tint] of [
    [1.5, 0.75, 1.15, '#4c6a35'],
    [2.55, 0.7, 1.45, '#58733c'],
    [3.7, 0.8, 1.3, '#49652f'],
    [4.9, 0.7, 1, '#66803f'],
    [5.9, 0.75, 1.2, '#4f6d38'],
    [6.7, 0.7, 0.9, '#5d7a42'],
  ] as const) {
    const [x, z] = bedAt(u, v)
    shrub(k, x, z, size, tint)
  }
  noticeBoard(k)
}
