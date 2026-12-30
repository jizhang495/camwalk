import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { bistro } from './displayJoinery'
import { brassPendant, pubBar } from './stAndrewBar'
import { fronted, lattice, wall } from '../regional/regentShopParts'
import { ash, band, dormer, front, ink, reveal, spread, volume, zinc } from '../regional/regentTerraceParts'
import { opening, panel } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Cambridge Tap, 32 St Andrew's Street: a pub since December 2021 in a former building
// society office. A pale rusticated ground floor, brick above and a grey metal mansard.
// Outline: OpenStreetMap. Heights: Environment Agency 1 m lidar, 11 December 2019.
// Front: Geograph 6768249, 2021. Trading name: brewery page taking
// bookings for November 2026, https://www.mcmullens.co.uk/local-pub/cambridge-tap/
// Whitewashed brick, garlands, framed menus and plant motifs:
// https://commons.wikimedia.org/wiki/File:Cambridge_Tap_-_geograph.org.uk_-_7003596.jpg
// Estimated: the number and size of the windows, both dormers and the side to the north.
const stone = 'portland:#ddd3c0',
  brick = 'paintedStock:#eeeae2',
  pane = '#33373a'
const clear = 'plateGlass:#a1b7be'

// See through the angled entrance to the yellow bar. Continue the floor
// and the ceiling round both arms of the old bank without squaring off
// the chamfer or projecting a slab into the neighbouring shop.
function tapRoom(k: Kit, r: Vec2[], a: Vec2, b: Vec2) {
  const t = (r[1][1] - b[1]) / (r[5][1] - b[1])
  const join: Vec2 = [b[0] + (r[5][0] - b[0]) * t, r[1][1]]
  for (const ring of [
    [r[3], a, b, join, r[1], r[2]],
    [r[1], join, r[5], r[0]],
  ]) {
    sheet(
      k,
      ring.map(([x, z]) => [x, 0, z]),
      '#886553'
    )
    sheet(
      k,
      ring.reverse().map(([x, z]) => [x, 3.32, z]),
      '#dbc7a5'
    )
  }
  k.box(0.213, 1.66, -3.222, 0.088, 3.32, 6.419, '#34514c')
  k.box(5.422, 1.66, -10.087, 0.095, 3.32, 7.28, '#d6ac73')
  k.box(2.872, 1.66, -6.432, 5.281, 3.32, 0.08, '#ddd0af')
  k.box(8.064, 1.66, -13.658, 5.261, 3.32, 0.09, '#39554e')
  k.at(5.029, 0, -4.527, 0.262, () => pubBar(k, 4.421, '#dfa733'))
  for (const [x, z, yaw] of [
    [1.526, -1.435, 0],
    [4.365, -1.467, 0],
    [9.048, -5.929, Math.PI / 2],
    [9.067, -9.054, Math.PI / 2],
    [8.926, -12.151, Math.PI / 2],
  ]) {
    k.at(x, 0, z, yaw, () => {
      bistro(k, '#c4845d', '#338079')
      brassPendant(k, 3.32, '#33716c')
      // Cream and teal tiles set into the tabletops.
      for (const i of [-1, 0, 1])
        k.box(i * 0.125, 0.753, -0.093, 0.112, 0.006, 0.112, i ? '#efe1ba' : '#3e8786')
    })
  }
  // Barrel table by the door and a patterned bench along the return.
  k.at(7.237, 0, -1.416, 0, () => {
    k.cyl(0, 0.498, 0, 0.334, 0.334, 0.996, '#97603b', 12)
    for (const y of [0.121, 0.768]) k.cyl(0, y, 0, 0.341, 0.341, 0.059, ink, 12)
    k.cyl(0, 1.025, 0, 0.438, 0.438, 0.062, '#b4834a', 12)
  })
  k.box(5.815, 0.241, -10.111, 0.653, 0.482, 5.835, '#75402c')
  k.box(5.543, 0.833, -10.111, 0.153, 0.761, 5.83, '#317369')
  for (let i = 0; i < 10; i++)
    k.box(5.631, 0.857, -7.557 - i * 0.56, 0.033, 0.323, 0.323, i % 2 ? '#bf974a' : '#a95a40', 0.785)
}

const block: BuildingDetail = {
  id: 'w191568707',
  name: 'Cambridge Tap',
  view: [416.5, 52.5, 408.5, 60.5, 4.5],
  eaves: 6.9,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 6) return false
    fronted(k, site, 3, (r, foot) => {
      const eaves = 6.8,
        cut = 1.7,
        w = r[4][0],
        [a, b]: Vec2[] = [
          [w - cut, 0],
          [w + 0.01, -cut],
        ]
      tapRoom(k, r, a, b)
      const range = (p: Vec2, q: Vec2, n: number) => {
        const l = Math.hypot(q[0] - p[0], q[1] - p[1])
        const holes = spread(n, 0, l).map((x) => opening(x, l / n - 0.75, 0.75, 2.9, 0.25))
        wall(k, p, q, [foot, 3.7], stone, {
          holes,
          lining: reveal,
          trim: () => {
            for (const o of holes) {
              lattice(k, o, 2, 2, pane, clear)
              k.box(o.x, 0.708, 0.05, o.w + 0.2, 0.1, 0.16, stone)
            }
            for (const y of [0.6, 1.1, 1.6, 2.1, 2.6, 3.1])
              for (let i = 0; i <= n; i++)
                panel(k, Math.min(l - 0.35, Math.max(0.35, (i * l) / n)), y, 0.006, 0.68, 0.035, '#b0a592')
            // Framed menus on the stone between the lights.
            for (let i = 1; i < n; i += 2) {
              const x = (i * l) / n
              k.box(x, 1.728, 0.041, 0.481, 0.722, 0.077, ink)
              k.box(x, 1.728, 0.085, 0.401, 0.627, 0.017, '#34403f')
              for (let j = 0; j < 4; j++)
                k.box(x, 1.927 - j * 0.082, 0.099, 0.295 - j * 0.028, 0.017, 0.017, '#d7be8d')
            }
            if (n === 4) {
              band(k, l, 3.42, 0.298, 0.174, stone)
              for (const o of holes) {
                // Gold plant decals, centred on the two lower panes.
                const gold = '#cea043'
                for (const s of [-1, 1]) {
                  const u = o.x + (s * o.w) / 4
                  panel(k, u, 1.169, -0.235, 0.147, 0.12, gold, 0.719, 1)
                  panel(k, u, 1.394, -0.235, 0.015, 0.365, gold)
                  for (let j = 0; j < 4; j++) {
                    const y = 1.267 + j * 0.073
                    const tip = u + (j % 2 ? 0.095 : -0.095)
                    k.tri(
                      [u, y, -0.234],
                      [Math.max(tip, u), y + 0.112, -0.234],
                      [Math.min(tip, u), y + 0.112, -0.234],
                      gold
                    )
                  }
                }
              }
            } else band(k, l, 3.42, 0.44, 0.06, '#2d3b3a', 0.3)
            // Foliage gathers around the ends adjoining the main door.
            const u = n === 3 ? l - 1.349 : 1.349
            k.box(u, 3.359, 0.16, 2.654, 0.299, 0.248, 'foliage:#355332')
            for (let j = -4; j <= 4; j++) {
              const x = u + j * 0.277
              k.box(
                x,
                3.286 + (j % 2 ? 0.082 : 0),
                0.231,
                0.377,
                0.252,
                0.207,
                j % 2 ? 'foliage:#426537' : 'foliage:#315241',
                0,
                0,
                j % 2 ? 0.282 : -0.376
              )
              if (j % 3 !== 0)
                k.cyl(
                  x + 0.049,
                  3.29 + (j % 2 ? 0.022 : 0.125),
                  0.343,
                  0.067,
                  0.095,
                  0.077,
                  j % 2 ? '#b43724' : '#d9533d',
                  6,
                  Math.PI / 2
                )
            }
          },
        })
        front(k, p, q, [3.7, eaves], brick, {
          floors: [
            {
              at: spread(Math.round(l / 1.6), 0.2, l - 0.2),
              w: 0.75,
              sill: 4.3,
              head: 6.1,
              look: [1, 2],
              frame: pane,
              ledge: stone,
            },
          ],
          trim: () => {
            band(k, l, 3.78, 0.2, 0.16, stone)
            band(k, l, eaves - 0.05, 0.24, 0.24, stone)
          },
        })
      }
      range(r[3], a, 3)
      range(b, r[5], 4)
      // Glazed corner with the main door
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
        mouth = opening(l / 2, 1.7, foot, 3, 0.4)
      wall(k, a, b, [foot, 3.7], stone, {
        holes: [mouth],
        lining: stone,
        trim: () => {
          const x = mouth.x
          panel(k, x, 1.5, -0.4, mouth.w, 3, clear)
          for (const s of [-1, 1]) {
            k.box(x + s * 0.771, 1.5, -0.368, 0.158, 3, 0.076, ink)
            k.box(x + s * 0.694, 1.422, -0.345, 0.039, 1.184, 0.071, ink)
          }
          for (const y of [2.067, 2.184, 2.955]) k.box(x, y, -0.368, 1.434, 0.102, 0.077, ink)
          k.box(x, (0.851 + foot) / 2, -0.368, 1.7, 0.851 - foot, 0.075, ink)
          k.box(x, 0.48, -0.323, 1.36, 0.5, 0.025, ink)
          k.box(x + 0.71, 1.05, -0.268, 0.04, 0.22, 0.087, 'metal:#b9a77d')
        },
      })
      front(k, a, b, [3.7, eaves], brick, {
        floors: [{ at: [l / 2], w: 1.5, sill: 4.2, head: 6.2, look: [2, 2], frame: pane, ledge: stone }],
        trim: () => band(k, l, eaves - 0.05, 0.24, 0.24, stone),
      })
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.PI / 4, () =>
        k.sign(0, 3.42, 0.08, 1.9, 0.34, 'CAMBRIDGE TAP', '#2d3b3a', '#e8dfc8')
      )
      k.box(1.6, 5.1, 0.55, 0.05, 0.9, 0.8, ink)
      wall(k, r[2], r[3], [3, eaves], brick)
      wall(k, r[5], r[0], [foot, eaves], brick)
      wall(k, r[0], r[1], [foot, eaves], brick)
      wall(k, r[1], r[2], [foot, eaves], brick)
      // Mansard over the L of the plan, cut back at the corner
      const metal = 'metal:#6d7377'
      const crown: Vec2[] = [
          [0.6, -1.2],
          [w - 2.1, -1.2],
          [w - 1.2, -2.1],
          [w - 1.2, -13.2],
          [6, -13.2],
          [6, -6],
          [0.6, -6],
        ],
        ring: Vec2[] = [r[3], a, b, r[5], r[0], r[1], r[2]]
      ring.forEach((p, i) => {
        const j = (i + 1) % ring.length
        sheet(
          k,
          [
            [p[0], eaves, p[1]],
            [ring[j][0], eaves, ring[j][1]],
            [crown[j][0], 9.4, crown[j][1]],
            [crown[i][0], 9.4, crown[i][1]],
          ],
          metal
        )
      })
      volume(k, { ring: crown, low: 9.35, top: 9.65, finish: metal, cap: ash })
      for (const x of [2.4, 5.8])
        dormer(k, [x, 7.2, -0.25], [1.4, 1.5, 1.4], { look: [2, 2], cheek: zinc, frame: pane })
      k.at(w, 0, 0, Math.PI / 2, () => {
        for (const x of [4.2, 8, 11.6])
          dormer(k, [x, 7.2, -0.25], [1.4, 1.5, 1.4], { look: [2, 2], cheek: zinc, frame: pane })
      })
    })
    return true
  },
}
export default block
