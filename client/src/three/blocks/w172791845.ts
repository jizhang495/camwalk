import type { Vec2 } from '../../geo'
import { coat, flat, panel, roof, slope, stack, type Look } from '../regional/defrevilleParts'
import { face, frontDoor, onEdge, type Pane } from '../regional/gisborneParts'
import { soldiers } from '../regional/modernParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 66 Perne Avenue, on the corner of Gisborne Road. Cream render under a steep hipped
// roof, one panel of red-brown brick round the corner, a tall brick stack in the west
// slope and a flat-roofed addition of two storeys behind.
// 11 October 2025: https://www.geograph.org.uk/photo/8168676 (CC BY-SA 2.0), the west
// side and the window beside the corner on the front.
// Heights of the roof, the addition and the low part behind it are measured in the
// Environment Agency survey of 11 December 2019.
// Estimates: the front east of that window with its door, the east side and the back.
const cream = coat('render:#ddd8b8'),
  brick = coat('brick:#8c6250'),
  white = '#f1f0eb',
  black = '#26282a'
const look: Look = { brick: cream, red: brick, stone: white, frame: white }
const wide = 6.58,
  deep = 7,
  eaves = 5.05,
  /** The addition: width, end and top. */
  add = { u: 4, v: 9.75, top: 5.3 }
/** Height of the brick panel with its course of upright bricks, and its ends on both walls. */
const panelTop = 2.62,
  onWest = 3.75,
  onFront = 0.78

export default {
  id: 'w172791845',
  name: '66 Perne Avenue',
  view: [2178.4, 1466.4, 2193.6, 1459.6, 3.6],
  mass(k, b) {
    onEdge(k, b, 3, () => {
      const upper = (x: number, w: number, posts: number[]): Pane => ({ x, w, low: 3.72, top: 4.92, posts })
      // Brick skin in front of the render, with its two edges.
      const skin = (from: number, to: number, end: 1 | -1) => {
        k.at(0, 0, 0.03, 0, () => {
          panel(k, from, to, -0.16, panelTop - 0.22, 0, brick)
          k.at(0, 0, -0.011, 0, () => soldiers(k, (from + to) / 2, panelTop - 0.22, to - from, brick))
          k.box((from + to) / 2, panelTop + 0.004, -0.014, to - from, 0.012, 0.036, '#7f5747')
        })
        k.box(end > 0 ? to : from, panelTop / 2 - 0.08, 0.014, 0.012, panelTop + 0.16, 0.034, '#7f5747')
      }
      const door = 3.72
      face(
        k,
        [0, 0],
        [wide, 0],
        eaves,
        look,
        [
          upper(1.62, 1.36, [0.5]),
          { x: 1.62, w: 1.36, low: 1.02, top: 2.38, posts: [0.5], transom: 0.68 },
          upper(5.3, 1.56, [0.5]),
          { x: 5.3, w: 1.56, low: 1.02, top: 2.38, posts: [1 / 3, 2 / 3], transom: 0.68 },
          { x: door, w: 0.7, low: 4.05, top: 4.92 },
        ],
        {
          more: (w) => {
            skin(0, onFront, 1)
            frontDoor(k, door, 0.12, '#5d6a62')
            k.box(door, 2.48, 0.32, 1.5, 0.1, 0.66, white)
            k.box(door, 2.54, 0.32, 1.54, 0.03, 0.7, '#6f7274')
            downpipe(k, w - 0.12, eaves - 0.15, 0, black)
          },
        }
      )
      face(k, [wide, 0], [wide, deep], eaves, look, [
        { x: 3.2, w: 0.7, low: 3.95, top: 4.92 },
        { x: 5.6, w: 1.1, low: 1.15, top: 2.3, posts: [0.5] },
      ])
      face(k, [wide, deep], [0, deep], eaves, look, [upper(1.3, 1.5, [0.5])])
      // West side: a wide window under the eaves, a small one below it, then blank render.
      face(
        k,
        [0, deep],
        [0, 0],
        eaves,
        look,
        [
          { x: 1.75, w: 1.86, low: 3.72, top: 4.92, posts: [0.6] },
          { x: 2.62, w: 0.82, low: 1.12, top: 2.36, transom: 0.66 },
        ],
        {
          more: (w) => {
            skin(onWest, w, -1)
            downpipe(k, 0.06, eaves - 0.15, 0, black)
          },
        }
      )

      // The addition behind the west part, with a dark edge over a white board.
      face(k, [0, add.v], [0, deep], add.top, look)
      face(k, [add.u, add.v], [0, add.v], add.top, look, [
        upper(2.1, 1.7, [0.5]),
        { x: 2, w: 2.2, low: 0.1, top: 2.2, posts: [0.5] },
      ])
      face(k, [add.u, deep], [add.u, add.v], add.top, look)
      const [m, n] = [deep - 0.5, add.v]
      slope(
        k,
        [
          [0, add.top + 0.1, -m],
          [add.u, add.top + 0.1, -m],
          [add.u, add.top + 0.1, -n],
          [0, add.top + 0.1, -n],
        ],
        flat('#6d6e6e')
      )
      const rim = (u: number, v: number, w: number, d: number) => {
        k.box(u, add.top, -v, w + 0.05, 0.17, d + 0.05, white)
        k.box(u, add.top + 0.115, -v, w + 0.09, 0.06, d + 0.09, '#3b3a3a')
      }
      rim(0, (deep + n) / 2, 0.06, n - deep)
      rim(add.u, (deep + n) / 2, 0.06, n - deep)
      rim(add.u / 2, n, add.u, 0.06)
      // Low part beside it.
      const low = { u: 6.35, v: 8.5, top: 2.55 }
      face(k, [low.u, deep], [low.u, low.v], low.top, look)
      face(k, [low.u, low.v], [add.u, low.v], low.top, look, [
        { x: 1.1, w: 0.95, low: 0.08, top: 2.12, transom: 0.4 },
      ])
      slope(
        k,
        [
          [add.u, low.top + 0.05, -deep],
          [low.u + 0.1, low.top + 0.05, -deep],
          [low.u + 0.1, low.top + 0.05, -low.v - 0.1],
          [add.u, low.top + 0.05, -low.v - 0.1],
        ],
        flat('#77787a')
      )
      k.box((add.u + low.u) / 2 + 0.05, low.top - 0.03, -low.v - 0.07, low.u - add.u + 0.1, 0.17, 0.07, white)
      k.box(low.u + 0.07, low.top - 0.03, -(deep + low.v) / 2 - 0.05, 0.07, 0.17, low.v - deep + 0.1, white)

      const ridge = 7.2,
        hip = 3.25,
        over = 0.24
      roof(k, {
        u: [0, wide],
        v: [0, deep],
        along: 'v',
        eaves,
        ridge,
        ends: ['hip', 'hip'],
        hip,
        over,
        cover: coat('plain:#5d5046'),
        board: white,
        gutter: black,
      })
      // White boards behind the gutters, and pale clay tiles on the hips.
      const y = eaves - 0.13
      for (const v of [-over + 0.02, deep + over - 0.02])
        k.box(wide / 2, y, -v, wide + 2 * over - 0.04, 0.17, 0.03, white)
      for (const u of [-over + 0.02, wide + over - 0.02])
        k.box(u, y, -deep / 2, 0.03, 0.17, deep + 2 * over - 0.04, white)
      const drop = (over * (ridge - eaves)) / (wide / 2)
      const clay = '#a08a75'
      for (const u of [-over, wide + over])
        for (const [v, t] of [
          [-over, hip],
          [deep + over, deep - hip],
        ]) {
          const [a, c]: [Vec2, Vec2] = [
            [u, v],
            [wide / 2, t],
          ]
          k.rod(a[0], eaves - drop + 0.02, -a[1], c[0], ridge + 0.02, -c[1], 0.075, clay, 6)
        }
      k.rod(wide / 2, ridge + 0.02, -hip, wide / 2, ridge + 0.02, -(deep - hip), 0.085, clay, 6)

      // Stack just behind the west eaves, with lead at its foot and the tall aerial.
      stack(k, {
        u: [0.34, 0.92],
        v: [1.55, 2.42],
        foot: 4.9,
        top: 7.98,
        brick,
        flare: 0.09,
        pots: 2,
        tint: '#96503f',
        high: 0.27,
      })
      k.box(0.3, 5.2, -1.985, 0.05, 0.17, 1, '#aab4ba', 0, 0, -0.5)
      for (const v of [1.52, 2.45]) k.box(0.66, 5.47, -v, 0.72, 0.13, 0.035, '#8d9498', 0, 0, 0.575)
      const mast = '#a3a6a7',
        [mu, mv, mh] = [0.98, 1.62, 9.75]
      k.cyl(mu, (6.6 + mh) / 2, -mv, 0.018, 0.022, mh - 6.6, mast, 6)
      for (let i = 0; i < 8; i++) {
        const [a, c] = [(i * Math.PI) / 4, ((i + 1) * Math.PI) / 4]
        k.rod(
          mu + 0.3 * Math.cos(a),
          mh - 0.75,
          -mv + 0.3 * Math.sin(a),
          mu + 0.3 * Math.cos(c),
          mh - 0.75,
          -mv + 0.3 * Math.sin(c),
          0.01,
          mast,
          4
        )
      }
      k.box(mu, mh - 0.75, -mv, 0.6, 0.012, 0.012, mast)
      k.box(mu + 0.08, mh, -mv, 0.34, 0.015, 0.015, mast)
      k.box(mu + 0.08, mh - 0.16, -mv, 0.26, 0.015, 0.015, mast)
    })
    return true
  },
} satisfies BuildingDetail
