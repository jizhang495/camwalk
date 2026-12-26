import type { Kit } from '../kit'
import { fill, openWall, plane, quad, type Spot, upright } from '../regional/clareHallParts'
import type { Plan, Wall } from '../regional/surveyFrame'
import { strip } from '../regional/wallFrame'
import { hole, type Hole } from '../regional/wychfieldParts'
import { cream, hallEdge, hallPull, hallSurvey, iron } from './clareHallMain'
import type { BuildingDetail } from './types'

// Prior's 1885 villa. The college's 2022 plans and Historic England 1268365
// distinguish the single-storey reading room and kitchen from the main house.
const brick = 'brick:#deb299',
  tiles = 'plain:#704337',
  hung = 'slate:#ed906a',
  oak = '#392523'
const eaves = 6.36,
  ledge = 3.22

function casements(k: Kit, windows: Hole[], lights = 3) {
  fill(k, windows, { lights, frame: cream, bars: [0.56], sill: '#e4dbcc' })
  for (const { l, r, y, Y } of windows) {
    for (let n = 0; n < lights; n++)
      k.box(l + ((r - l) * (n + 0.5)) / lights, (y + Y) / 2, -0.064, 0.026, Y - y, 0.052, cream)
  }
}

// Paired slender lights beside an arched casement in each section. All the
// arches sit within the same rectangular frame, below its continuous transom.
function venetian(k: Kit, { l, r, y, Y }: Hole, arches: number) {
  quad(k, l, r, y, Y, -0.119, 'glass:#455053')
  const w = (r - l) / arches,
    spring = y + 0.95,
    transom = Y - 0.56
  for (let i = 0; i <= arches; i++) {
    const x = l + i * w
    k.box(x, (y + Y) / 2, -0.059, 0.078, Y - y, 0.13, cream)
    if (i === arches) break
    const mid = x + w / 2,
      rad = w * 0.245
    for (const s of [-1, 1]) {
      k.box(mid + s * rad, (y + spring) / 2, -0.043, 0.08, spring - y, 0.147, cream)
      k.box(mid + s * w * 0.31, (Y + transom) / 2, -0.062, 0.036, Y - transom, 0.086, cream)
      k.box(mid + s * 0.37 * w, spring - 0.13, -0.05, 0.24 * w, 0.056, 0.13, cream)
    }
    const arc = (n: number, extra: number): [number, number, number] => [
      mid + (rad + extra) * Math.cos((n * Math.PI) / 10),
      spring + (0.39 + extra) * Math.sin((n * Math.PI) / 10),
      0.052,
    ]
    for (let n = 0; n < 10; n++) {
      const a = arc(n, -0.038),
        b = arc(n + 1, -0.038),
        c = arc(n + 1, 0.062),
        d = arc(n, 0.062)
      k.tri(a, d, c, cream)
      k.tri(a, c, b, cream)
    }
    k.box(mid, (Y + transom) / 2, -0.06, 0.04, Y - transom, 0.09, cream)
    k.box(mid, spring + 0.43, 0.041, 0.11, 0.18, 0.087, cream)
  }
  for (const h of [y, transom, Y]) k.box((l + r) / 2, h, -0.024, r - l + 0.18, 0.11, 0.18, cream)
  k.box((l + r) / 2, y - 0.094, 0.031, r - l + 0.26, 0.106, 0.28, 'stone:#d0bfa3')
}

function entry(k: Kit, door: Hole, kitchen = false) {
  const { l, r, y, Y } = door,
    x = (l + r) / 2,
    w = r - l
  const timber = kitchen ? cream : '#594033'
  fill(k, [door], { frame: timber, lights: 1, bars: [0.79] })
  const tall = (Y - y) * (kitchen ? 0.47 : 0.79)
  k.box(x, y + tall / 2, -0.051, w - 0.08, tall, 0.042, timber)
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 6, Y - 0.23, -0.036, 0.045, 0.45, 0.067, cream)
    k.box(x + (s * w) / 4, y + tall / 2, -0.021, w * 0.34, tall - 0.28, 0.03, kitchen ? '#d5d0c8' : '#422e25')
    k.box(x + (s * w) / 4, y + tall / 2, 0.001, w * 0.25, tall - 0.4, 0.039, timber)
    k.box(x + s * (w / 2 + 0.21), (Y + y) / 2, 0.136, 0.12, Y - y, 0.131, timber)
    k.box(x + s * (w / 2 + 0.21), Y - 0.08, 0.22, 0.17, 0.21, 0.45, timber)
  }
  hallPull(k, x, y, 0.028, w)
  k.box(x, y - 0.061, 0.05, w + 0.39, 0.122, 0.32, 'stone:#c6b5a4')
  k.box(x, Y + 0.052, 0.43, w + 0.89, 0.15, 1.07, oak)
  k.box(x, Y + 0.154, 0.43, w + 0.96, 0.066, 1.12, 'metal:#585654')
}

function dormer(k: Kit, x: number, w: number, top: number) {
  k.at(x, eaves, -0.29, 0, () => {
    const h = top - eaves
    const opening = hole(0, w * 0.58, 0.21, h * 0.61)
    openWall(k, w, -0.1, h, [opening], hung, [[0, h + 0.47]])
    upright(
      k,
      [
        [-w / 2, 0],
        [w / 2, 0],
        [w / 2, h],
        [0, h + 0.49],
        [-w / 2, h],
      ],
      hung,
      -3.04
    )
    casements(k, [opening], 2)
    for (const s of [-1, 1]) {
      k.box((s * (w - 0.09)) / 2, h / 2, -1.52, 0.098, h, 3.04, hung)
      const edge = s * (w / 2 + 0.12)
      plane(
        k,
        [
          [edge, -0.14, h],
          [edge, 3.08, h],
          [0, 3.08, h + 0.52],
          [0, -0.14, h + 0.52],
        ],
        tiles
      )
      strip(k, [edge, h, 0.16], [0, h + 0.52, 0.16], 0.114, 0.14, oak)
    }
  })
}

function garden(k: Kit, w: number, base: number) {
  const l = -w / 2
  const glass = [
    hole(l + 7.16, 4.79, 1.01, 1.98),
    hole(l + 14.08, 6.51, 0.91, 1.97),
    hole(l + 20.12, 4.97, 1.01, 1.98),
  ]
  const rooms = [
    hole(l + 7.45, 1.83, 4.76, 1.43),
    hole(l + 12.5, 1.87, 4.76, 1.43),
    hole(l + 19.94, 1.84, 4.76, 1.43),
  ]
  const two = hole(l + 16.41, 1.24, 4.76, 1.43)
  const service = hole(l + 2.16, 1.48, 1.01, 1.39)
  openWall(k, w, base, ledge, [service, ...glass], brick)
  casements(k, [service])
  for (const win of glass) venetian(k, win, 3)
  const split = 4.18
  k.at(l + split / 2, 0, 0, 0, () => {
    const upper = hole(2.16 - split / 2, 1.85, 4.66, 1.34)
    openWall(k, split, ledge, eaves, [upper], brick)
    casements(k, [upper])
  })
  k.at(split / 2, 0, 0, 0, () => {
    const move = (a: Hole) => ({ ...a, l: a.l - split / 2, r: a.r - split / 2 })
    openWall(k, w - split, ledge, eaves, [...rooms, two].map(move), hung)
    casements(k, rooms.map(move))
    casements(k, [move(two)], 2)
    k.box(0, ledge + 0.05, 0.096, w - split, 0.26, 0.29, hung, 0.21)
    for (let i = 0; i < 8; i++) {
      const x = (w - split - 0.36) * (i / 7 - 0.5)
      k.box(x, ledge - 0.084, 0.143, 0.101, 0.22, 0.16, oak)
    }
  })
  const peak = 9.84
  k.at(l + 7.71, 0, 0, 0, () => {
    upright(
      k,
      [
        [-3.51, eaves],
        [3.51, eaves],
        [0, peak],
      ],
      '#f4eee4'
    )
    k.box(0, eaves + 0.02, 0.081, 7.04, 0.151, 0.19, oak)
    for (const side of [-1, 1]) {
      strip(k, [side * 3.68, eaves - 0.03, 0.081], [0, peak + 0.13, 0.081], 0.172, 0.212, oak)
      for (const d of [0.76, 2.06]) {
        const h = peak - eaves - d
        k.box(side * d, eaves + h / 2, 0.051, 0.119, h, 0.107, oak)
      }
    }
    k.box(0, 7.66, 0.052, 4.23, 0.114, 0.115, oak)
    k.at(0, 0, 0.134, 0, () => casements(k, [hole(0, 1.12, 7.77, 1.09)], 2))
  })
}

// The old magic room and its high lantern span the entire south cross-wing.
function readingRoom(k: Kit, p: Plan[], wall: Wall) {
  const h = 4.77,
    peak = 6.24
  for (const i of [0, 1, 2]) {
    wall(p[i], p[i + 1], (w, base) => {
      const openings =
        i === 0
          ? [-3.17, -1.26, 1.25].map((x) => hole(x, 1.03, 1.43, 1.27))
          : i === 1
            ? [hole(-3.52, 2.02, 1.43, 1.51)]
            : [hole(0, 2.65, 1.35, 1.59)]
      openWall(k, w, base, h, openings, brick, i === 0 ? [[0, peak]] : [])
      fill(k, openings, { frame: cream, lights: i ? 3 : 2, bars: [0.5], sill: 'stone:#cab99e' })
      if (!i) {
        const disk = (r: number, z: number, color: string) =>
          k.cyl(0, 4.56, z, r, r, 0.064, color, 18, Math.PI / 2)
        disk(1.04, 0.018, 'brick:#bc9381')
        disk(0.72, 0.059, cream)
        disk(0.6, 0.098, 'glass:#576365')
        k.box(0, 4.56, 0.149, 0.073, 1.23, 0.057, cream)
        k.box(0, 4.56, 0.15, 1.23, 0.068, 0.061, cream)
        k.box(3.21, 2.067, 0.023, 1.06, 1.31, 0.095, 'brick:#cbab95')
      }
    })
    if (i !== 0) hallEdge(k, p[i], p[i + 1], h, h, iron)
  }
  const start: Spot = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2, peak],
    end: Spot = [27.35, 10.56, peak]
  plane(k, [[...p[1], h], [...p[2], h], end, start], tiles)
  plane(k, [[...p[2], h], [...p[3], h], end], tiles)
  plane(k, [[...p[3], h], [...p[0], h], start, end], tiles)
  k.box(27.48, 6.04, -6.29, 2.71, 1.01, 5.44, '#dedbd4')
  k.box(27.48, 6.33, -6.29, 2.76, 0.32, 5.47, 'glass:#95a8b0')
  for (const side of [-1, 1]) {
    k.box(27.48 + side * 0.679, 6.907, -6.29, 1.708, 0.083, 5.61, 'glass:#9ca9ad', 0, 0, -side * 0.52)
    for (let j = 0; j < 7; j++)
      k.box(27.48 + side * 0.679, 6.943, -3.52 - j * 0.92, 1.69, 0.07, 0.065, cream, 0, 0, -side * 0.52)
    k.at(27.48, 0, -6.29 + side * 2.76, side === 1 ? 0 : Math.PI, () => {
      upright(
        k,
        [
          [-1.45, 6.45],
          [1.45, 6.45],
          [0, 7.34],
        ],
        'glass:#9ca9ad'
      )
    })
  }
}

function houseRoof(k: Kit, p: Plan[], wall: Wall) {
  // A stepped mansard to the north, the broad hip to the south. Meet the
  // irregular Grange Road bays at the exact eaves of their individual faces.
  const edge = (i: number): Spot => [...p[i], eaves]
  const near = (f: number, y: number): Spot => [p[16][0] * f, p[16][1] * f, y]
  const a: Spot = [4.2, 6.1, 9.35],
    b: Spot = [17.8, 6.1, 9.31],
    c: Spot = [4.2, 0.95, 8.15]
  const d = near(0.125, 8.15),
    e = near(0.33, 9.27),
    f = near(0.91, 9.27),
    g: Spot = [4.2, 2.45, 9.27]
  const left: Spot = [4.2, 0, eaves],
    right: Spot = [11.22, 0, eaves],
    peak: Spot = [7.71, 0, 9.84],
    join: Spot = [7.71, 6.1, 9.35]
  const tile = (...points: Spot[]) => plane(k, points, tiles)
  tile(edge(20), left, c, d)
  tile(d, c, g, e)
  plane(k, [e, g, a, f], 'zinc:#a4a09a')
  tile(peak, left, join)
  tile(left, c, join)
  tile(c, g, join)
  tile(g, a, join)
  tile(peak, right, join)
  tile(right, edge(21), b, join)
  tile(edge(21), edge(0), b)
  tile(edge(0), edge(3), b)
  tile(edge(16), f, edge(15))
  tile(f, a, edge(15))
  for (const i of [12, 13, 14]) tile(edge(i), edge(i + 1), a)
  tile(edge(11), edge(12), a)
  tile(edge(10), edge(11), a, join)
  tile(edge(9), edge(10), join)
  tile(edge(8), edge(9), join, b)
  for (const i of [3, 4, 5, 6, 7]) tile(edge(i), edge(i + 1), b)
  k.rod(join[0], join[2], -join[1], b[0], b[2], -b[1], 0.095, '#784d42', 6)
  wall(
    p[16],
    p[20],
    (w) => {
      const upper = [hole(-0.86, 1.06, 6.86, 1.24), hole(1.12, 1.07, 6.86, 1.24)]
      const middle = hole(1.93, 1.11, 4.59, 1.33)
      openWall(k, w, 3.02, eaves, [middle], brick)
      casements(k, [middle], 2)
      upright(
        k,
        [
          [-w / 2, eaves],
          [w / 2, eaves],
          [0.375 * w, 8.15],
          [0.17 * w, 9.27],
          [-0.41 * w, 9.27],
        ],
        hung
      )
      k.at(0, 0, 0.121, 0, () => casements(k, upper, 2))
    },
    3.02
  )
  // Five tall stacks. Pot count and dimensions are approximations.
  for (const [u, v, y, n] of [
    [1.41, 2.2, 10.7, 3],
    [3.17, 4.12, 10.99, 3],
    [4.35, 7.94, 10.19, 2],
    [11.76, 7.37, 9.64, 2],
    [18.23, 7.35, 10.41, 3],
  ]) {
    k.box(u, (y + 6.63) / 2, -v, 0.84, y - 6.63, 0.66, brick)
    k.box(u, y - 0.11, -v, 0.97, 0.169, 0.78, 'brick:#c29c84')
    k.box(u, y + 0.047, -v, 1.04, 0.12, 0.83, 'stone:#ab876a')
    for (let i = 0; i < n; i++)
      k.cyl(u + 0.257 * (i - (n - 1) / 2), y + 0.572, -v, 0.105, 0.13, 1.04, '#a75a40', 7)
  }
}

export default {
  id: 'w161481373',
  name: 'Elmside',
  partOf: 'r2162985',
  view: [-803.25, -3, -818, -1.3, 3.95],
  wall: brick,
  roof: 'slate:#be7c67',
  eaves,
  roofRise: 3.48,
  mass(k, site) {
    if (site.points.length !== 22) return false
    hallSurvey(k, site, 20, (wall, p) => {
      readingRoom(k, p, wall)
      houseRoof(k, p, wall)
      for (let i = 3; i < 22; i++) {
        const a = p[i],
          b = p[(i + 1) % 22]
        const kitchen = i >= 16 && i < 20
        const h = kitchen ? 3.05 : eaves
        hallEdge(k, a, b, h, h, iron, 0.147)
        wall(a, b, (w, base, grade) => {
          if (i === 20) return garden(k, w, base)
          const casement: Hole[] = []
          const upper: Hole[] = []
          let portal: Hole | undefined
          if (i === 4) {
            casement.push(hole(-1.54, 1.98, 1.17, 1.41))
            upper.push(hole(-0.85, 2.08, 4.49, 1.49))
          }
          if (i === 8) {
            const bay = hole(0, 2.59, 0.96, 2.09)
            openWall(k, w, base, ledge, [bay], brick)
            venetian(k, bay, 1)
            const upper = hole(0, 1.74, 4.48, 1.45)
            openWall(k, w, ledge, h, [upper], brick)
            casements(k, [upper])
            for (const side of [-1, 1])
              strip(k, [side * 1.53, 3.19, 0.123], [0, 3.69, 0.123], 0.17, 0.23, 'stone:#cbbda8')
            dormer(k, 0, 2.26, 8.05)
            return
          }
          if (i === 10) {
            const x = 0.31
            portal = hole(x, 1.26, grade(x) + 0.055, 2.58)
            casement.push(hole(-1.62, 2.1, 1.37, 1.48))
            upper.push(hole(x, 1.93, 4.36, 1.58))
            dormer(k, x, 2.42, 8.26)
          }
          if (i === 12) {
            casement.push(hole(-0.23, 1.74, 1.11, 1.52))
            upper.push(hole(0.49, 1.69, 4.53, 1.39))
          }
          if (i === 16) casement.push(hole(-0.37, 1.21, 1.21, 1.17))
          if (i === 17) casement.push(hole(1.06, 1.32, 1.36, 1.08))
          if (i === 18) {
            portal = hole(-1.67, 1, grade(-1.67) + 0.04, 2.39)
            casement.push(hole(0.23, 0.68, 1.29, 1.12), hole(1.81, 1.18, 1.29, 1.12))
          }
          const ground = portal ? [portal, ...casement] : casement
          if (upper.length) {
            openWall(k, w, base, ledge, ground, brick)
            openWall(k, w, ledge, h, upper, i === 10 ? hung : brick)
            casements(k, upper)
          } else openWall(k, w, base, h, ground, brick)
          if (portal) entry(k, portal, kitchen)
          casements(k, casement, i === 10 ? 5 : kitchen ? 2 : 3)
          if (i === 4 || i === 10 || i === 12 || i === 17)
            k.box(w / 2 - 0.14, (base + h) / 2, 0.065, 0.091, h - base, 0.104, iron)
        })
      }
      // Hip over the kitchen, including its short return beside the north wall.
      for (const [i, j] of [
        [16, 17],
        [17, 18],
        [18, 19],
        [19, 20],
        [20, 16],
      ])
        plane(
          k,
          [
            [...p[i], 3.05],
            [...p[j], 3.05],
            [-2.47, 3.33, 4.54],
          ],
          tiles
        )
      wall(
        p[0],
        p[3],
        (w) => {
          const rooms = [
            hole(-3.66, 1.45, 4.87, 1.27),
            hole(-1.35, 1.07, 4.9, 1.23),
            hole(3.2, 1.42, 4.86, 1.36),
          ]
          openWall(k, w, 4.64, eaves, rooms, brick)
          casements(k, rooms, 2)
        },
        4.64
      )
    })
    return true
  },
} satisfies BuildingDetail
