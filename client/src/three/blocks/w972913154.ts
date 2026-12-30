import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pipe, plot, side } from '../regional/fitzroyParts'
import { bank, bankCorner } from '../regional/fitzroySouthPlan'
import { apron, deck, floor, level, light, outside, pier, wall, type Hole } from '../regional/fitzroySouthParts'
import { coat } from '../regional/homeFinish'
import { pitch, type Point } from '../regional/magdaleneRiver'
import { starbucks } from './fitzSouthDining'
import { pane, returns } from './fitzSouthRooms'
import { displayCase } from './shopDisplays'
import type { BuildingDetail } from './types'

// 75 Burleigh Street, built for the Co-operative Bank: brown brick that turns
// the corner in a curve, over a door in a flat splay, below a leaning lead roof
// with rooflights.
// https://www.geograph.org.uk/photo/921355 (14 August 2008, whole corner)
// https://www.geograph.org.uk/photo/6883299 (29 June 2021, Burleigh Street side)
// The windows are placed from the view of 2008. Heights follow the 2019 survey.
// The tenant has changed since, so there is no lettering. The yard and the walls
// round it are estimates.
const brick = 'gault:#a88560',
  frame = 'enamel:#74402f',
  leadTint = 'metal:#7c858d',
  seam = 'metal:#666f77',
  coping = 'matte:#8a5747',
  black = 'metal:#24272a',
  aqua = 'glass:#6f9aa6',
  upper = 'glass:#9db4c0'
const parapet = 7.5,
  crown = 9.85,
  ceiling = 3.2,
  yard = 4.2

/** A curved wall or slope between two lines of the plan. Courses and seams run on round the bend. */
function sweep(k: Kit, low: Vec2[], high: Vec2[], y0: number, y1: number, tint: string) {
  const long = Math.hypot(y1 - y0, low[0][0] - high[0][0], low[0][1] - high[0][1])
  let run = 0
  const { tint: paint, gain } = tint.startsWith('gault:') ? coat(tint) : { tint, gain: 1 },
    shade: Point = [gain, gain, gain]
  for (let i = 1; i < low.length; i++) {
    const q: Point[] = [
        [low[i - 1][0], y0, -low[i - 1][1]],
        [low[i][0], y0, -low[i][1]],
        [high[i][0], y1, -high[i][1]],
        [high[i - 1][0], y1, -high[i - 1][1]],
      ],
      next = run + Math.hypot(low[i][0] - low[i - 1][0], low[i][1] - low[i - 1][1])
    const uv: Vec2[] = [
      [run, y0],
      [next, y0],
      [next, y0 + long],
      [run, y0 + long],
    ]
    k.tri(q[0], q[1], q[2], paint, [uv[0], uv[1], uv[2]], shade)
    k.tri(q[0], q[2], q[3], paint, [uv[0], uv[2], uv[3]], shade)
    run = next
  }
}

const model: BuildingDetail = {
  id: bank,
  name: '75 Burleigh Street',
  view: [954.5, -305.5, 963.7, -292.4, 5],
  wall: brick,
  roof: leadTint,
  eaves: parapet,
  roofRise: crown - parapet,
  mass(k, site) {
    if (site.points.length !== 7) return false
    const bend = bankCorner(site.points)
    apron(k, 'flags:#d0cbc0', [bend.from, bend.tip, bend.to])
    plot(k, site, 5, (p) => {
      const { ring: r, base, grade, local } = p,
        [from, to, tip] = [bend.from, bend.to, bend.tip].map(local)
      // The curve touches both fronts where the splay below starts.
      const m: Vec2 = [(from[0] + to[0]) / 2 - tip[0], (from[1] + to[1]) / 2 - tip[1]],
        f = bend.run ** 2 / (m[0] ** 2 + m[1] ** 2),
        c: Vec2 = [tip[0] + m[0] * f, tip[1] + m[1] * f],
        radius = Math.hypot(from[0] - c[0], from[1] - c[1])
      const [t0, t1] = [from, to].map((q) => Math.atan2(q[1] - c[1], q[0] - c[0])),
        turn = ((t1 - t0 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI
      const bow = Array.from({ length: 13 }, (_, i): Vec2 => {
        const t = t0 + (turn * i) / 12
        return [c[0] + radius * Math.cos(t), c[1] + radius * Math.sin(t)]
      })
      const end: Vec2 = [15.7, 0],
        left = r[5]
      const line = [left, ...bow, end],
        side1 = Math.hypot(from[0] - left[0], from[1] - left[1]),
        side0 = Math.hypot(end[0] - to[0], end[1] - to[1])

      const tall = light({ paint: frame, deep: 0.09, jamb: brick, glass: upper, stile: 0.09 })
      const window = (x: number, w = 0.76): Hole => ({
        l: x - w / 2,
        r: x + w / 2,
        b: 4.62,
        t: 6.25,
        paint: tall,
      })
      const show = (l: number, r: number, i: number): Hole => ({
        l,
        r,
        b: grade(3) + 0.3,
        t: 3,
        paint: (q, h) =>
          q.at((h.l + h.r) / 2, h.b, -0.36, 0, () => {
            displayCase(q, h.r - h.l, h.t - h.b, frame, 'clear', i)
            q.box(0, h.t - h.b - 0.28, 0.33, h.r - h.l, 0.56, 0.06, aqua)
          }),
      })
      const door = (l: number, r: number): Hole => ({
        l,
        r,
        b: grade(3) + 0.02,
        t: 2.35,
        paint: light({ paint: frame, deep: 0.14, glass: 'enamel:#6b3324', jamb: brick }),
      })
      const slot = (x: number, w = 0.5, b = 1): Hole => ({
        l: x - w / 2,
        r: x + w / 2,
        b,
        t: 2.75,
        paint: light({ paint: frame, deep: 0.09, jamb: brick, glass: pane, stile: 0.09 }),
      })

      // Burleigh Street, the splay and the curve over it, then City Road.
      const burleigh = [slot(0.85), door(1.75, 2.75), show(3.2, 5.3, 2)]
      const city = [slot(1.1, 0.6, 0.5), show(2.5, 5, 5), show(5.6, 8.1, 8), slot(8.9, 0.6), door(9.6, 10.6)]
      const cafeFloor = grade(3) + 0.107
      side(k, left, from, (w) => returns(k, w, burleigh, cafeFloor, ceiling, '#c5ac8e'))
      side(k, to, end, (w) => returns(k, w, city, cafeFloor, ceiling, '#c5ac8e'))
      starbucks(k, left, from, to, end, r[4], cafeFloor)
      wall(k, left, from, base, parapet, brick, [
        window(1),
        window(2.15),
        window(3.3),
        window(4.75),
        window(side1 - 0.75, 0.7),
        ...burleigh,
      ])
      wall(k, to, end, base, parapet, brick, [
        window(0.75, 0.86),
        ...[2.6, 4.1, 5.35, 6.6, 7.85, 9.1, 10.35].filter((x) => x < side0 - 0.6).map((x) => window(x)),
        ...city,
      ])
      sweep(k, bow, bow, ceiling, parapet, brick)
      side(k, from, to, (w) => {
        const [y, a, b] = [grade(0), w / 2 - 1.05, w / 2 + 1.05]
        for (const [l, q] of [
          [0, a],
          [b, w],
        ])
          pier(k, l, q, base, ceiling, 0, -0.24, brick)
        k.box(w / 2, (2.45 + ceiling) / 2, -0.1, b - a, ceiling - 2.45, 0.06, aqua)
        k.box(w / 2, (base + 2.45) / 2, -0.12, b - a, 2.45 - base, 0.009, pane)
        for (const [l, q] of [
          [0, a],
          [b, w],
        ])
          k.box((l + q) / 2, (ceiling + base) / 2, -0.232, q - l, ceiling - base, 0.035, '#c5ac8e')
        k.box(w / 2, y + 0.03, -0.02, b - a, 0.14, 0.22, 'stone:#aaa396')
        for (const x of [a + 0.05, w / 2, b - 0.05])
          k.box(x, (y + 2.45) / 2, -0.075, 0.1, 2.45 - y, 0.07, frame)
        for (const s of [-1, 1]) {
          // Keep the bank's timber framing, with a solid lower panel
          // and a clear upper light on each closed cafe door.
          const x = w / 2 + s * 0.525
          k.box(x, y + 0.469, -0.095, 0.989, 0.81, 0.055, frame)
          k.box(x, y + 0.459, -0.061, 0.751, 0.573, 0.023, 'enamel:#5b3026')
          k.box(x, y + 0.854, -0.063, 0.973, 0.101, 0.075, frame)
          const pull = w / 2 + s * 0.144
          k.box(pull, y + 1.176, -0.008, 0.036, 0.451, 0.053, 'metal:#c9b27a')
          for (const h of [1.003, 1.349]) k.box(pull, y + h, -0.066, 0.029, 0.034, 0.128, 'metal:#c9b27a')
        }
        k.box(w / 2, 2.45, -0.07, b - a, 0.09, 0.09, frame)
        k.box(b + 0.45, y + 1.5, 0.01, 0.42, 0.5, 0.03, 'metal:#c4c8c8')
      })
      const outer: Vec2[] = bow.slice()
      const mid: Vec2 = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
      for (let i = 1; i < outer.length; i++)
        level(k, [mid, outer[i - 1], outer[i]], ceiling, 'stone:#b9a98d', -1)
      floor(k, [from, ...outer.slice(1, -1).filter((_, i) => i % 3 === 1), to])

      // Coping, then the leaning roof with its seams and rooflights.
      const foot = outside(line, -0.3),
        heads = outside(line, -1.85)
      sweep(k, outside(line, 0.05), outside(line, 0.05), parapet - 0.12, parapet, coping)
      sweep(k, outside(line, 0.05), foot, parapet, parapet + 0.02, coping)
      sweep(k, foot, heads, parapet - 0.02, crown, leadTint)
      const lean = Math.atan2(1.55, crown - parapet),
        rise = Math.hypot(1.55, crown - parapet)
      const seams = (a: Vec2, b: Vec2, c0: Vec2, d: Vec2, n: number) => {
        for (let i = 0; i <= n; i++) {
          const t = i / n,
            [x, z] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
            [u, v] = [c0[0] + (d[0] - c0[0]) * t, c0[1] + (d[1] - c0[1]) * t]
          k.rod(x, parapet, -z, u, crown + 0.01, -v, 0.024, seam, 4)
        }
      }
      const last = line.length - 1
      seams(foot[0], foot[1], heads[0], heads[1], Math.round(side1 / 0.7))
      for (let i = 1; i < last - 1; i += 2) seams(foot[i], foot[i + 1], heads[i], heads[i + 1], 1)
      seams(foot[last - 1], foot[last], heads[last - 1], heads[last], Math.round(side0 / 0.7))
      const lights = (a: Vec2, b: Vec2, n: number) =>
        side(k, a, b, (w) => {
          for (let i = 0; i < n; i++) {
            const x = (w * (i + 0.6)) / (n + 0.1)
            k.at(x, (parapet + crown) / 2, -0.3 - 0.775, 0, () => {
              const [s, t] = [Math.sin(lean), Math.cos(lean)]
              k.box(0, 0.05 * s, 0.05 * t, 0.74, rise * 0.72, 0.12, 'metal:#4c5257', -lean)
              k.box(0, 0.115 * s, 0.115 * t, 0.58, rise * 0.72 - 0.16, 0.03, 'glass:#b9ccd6', -lean)
            })
          }
        })
      lights(left, from, 6)
      lights(to, end, 8)

      // Flat top, closed ends and the taller walls towards the store behind.
      const rear: Vec2[] = [r[4], r[5]]
      const cap: Vec2[] = [...heads, r[4]]
      pitch(
        k,
        cap.map(([s, d]) => [s, crown, -d]),
        deck
      )
      side(k, heads[0], heads[1], (w) => k.box(w / 2, crown + 0.03, 0, w, 0.12, 0.16, seam))
      side(k, heads[last - 1], heads[last], (w) => k.box(w / 2, crown + 0.03, 0, w, 0.12, 0.16, seam))
      const gable = (a: Vec2, b: Vec2, inner: Vec2, from: number) => {
        // Upright cheek between the brick wall, the slope and the flat top.
        const ring: Point[] = [
          [a[0], parapet - 0.02, -a[1]],
          [b[0], parapet - 0.02, -b[1]],
          [b[0], crown, -b[1]],
          [inner[0], crown, -inner[1]],
        ]
        const flat = from > 0 ? ring : ring.slice().reverse()
        for (let i = 2; i < 4; i++) {
          const uv = [flat[0], flat[i - 1], flat[i]].map(
            ([x, y, z]): Vec2 => [Math.hypot(x - a[0], z + a[1]), y]
          )
          k.tri(flat[0], flat[i - 1], flat[i], leadTint, uv)
        }
      }
      gable(foot[last], rear[0], heads[last], 1)
      wall(k, end, r[4], base, parapet, brick, [
        { l: 1.4, r: 2.4, b: 4.75, t: 6.2, paint: tall },
        { l: 3, r: 4, b: 4.75, t: 6.2, paint: tall },
      ])
      wall(k, r[4], left, base, crown, brick)

      // Low yard buildings along City Road and behind.
      wall(
        k,
        end,
        [21.7, 0],
        base,
        3.3,
        brick,
        [
          {
            l: 0.7,
            r: 2.9,
            b: base + 0.3,
            t: 2.7,
            paint: light({ paint: 'grate:#6d7376', deep: 0.12, jamb: brick, glass: 'enamel:#5f6568' }),
          },
          {
            l: 3.9,
            r: 4.9,
            b: base + 0.3,
            t: 2.35,
            paint: light({ paint: frame, deep: 0.12, jamb: brick, glass: 'enamel:#6b3324' }),
          },
        ],
        'stone:#b9ad97'
      )
      pitch(
        k,
        [
          [15.6, 3.25, 0],
          [21.7, 3.25, 0],
          [22.9, 3.25, -1.9],
          [15.6, 3.25, -1.9],
        ],
        deck
      )
      wall(k, [15.7, 1.9], [22.9, 1.9], 3.2, yard, brick)
      wall(k, r[1], r[2], base, (q) => (q[1] < 1.9 ? 3.3 : yard), brick)
      wall(k, r[2], r[3], base, yard, brick)
      wall(k, r[3], r[4], base, yard, brick)
      pitch(
        k,
        (
          [
            [15.6, 1.9],
            [22.9, 1.9],
            [27.3, 8.9],
            [20.4, 11.8],
            [15.7, 4.9],
          ] as Vec2[]
        ).map(([s, d]) => [s, yard - 0.02, -d]),
        deck
      )
      k.box(20, yard + 0.4, -6, 1.8, 0.9, 1.4, 'metal:#a7abab')

      for (const [i, x] of [
        [0, 4.05],
        [1, 3.35],
      ]) {
        const [a, b] = i ? [to, end] : [left, from]
        side(k, a, b, () => {
          pipe(k, x, base, parapet - 0.35, 0.1, black)
          k.box(x, parapet - 0.3, 0.11, 0.26, 0.24, 0.2, black)
        })
      }
    })
    return true
  },
}
export default model
