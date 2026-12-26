import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { over, panes, pipe, plot, profile, rect, side, sides } from '../regional/fitzroyParts'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Eden Baptist Church, opened in December 1982 in place of the chapel of 1874.
// https://eden-cambridge.org/about-us/a-history-of-eden
// https://www.geograph.org.uk/photo/8438685 (19 October 2026, the corner from the south-west)
// https://www.geograph.org.uk/photo/3820996 (26 October 2013, the same with Fair Street)
// The slate cone, the hall roof behind it and the flat part along Fair Court
// follow the 2022 lidar surface. The architect is unknown to us. The side
// towards Fair Court and the door in it are estimates.
const brick = 'stock:#ebe2cf',
  slate = 'slate:#92969c',
  zinc = 'metal:#9fa8ae',
  pale = 'metal:#c3cacd',
  band = 'plaster:#dcc9b2',
  timber = 'enamel:#2f2925',
  oak = 'matte:#8a6a4c',
  dark = 'glass:#2f393f'
const centre: Vec2 = [822.75, -312.75],
  tip = 13.5,
  eaves = 7.35,
  flat = 6.2,
  hall = 9.45,
  // Curved fascia: radius, foot and top.
  fascia = { r: 7, low: 3.35, high: 5.15 }

/** Narrow window turned towards the corner behind a brick fin. The fin is on the side of DIR. */
function slit(k: Kit, x: number, dir: 1 | -1, top: number) {
  const low = 2.5,
    y = (low + top) / 2,
    h = top - low
  const near: Vec2 = [x - dir * 0.46, 0.03],
    far: Vec2 = [x + dir * 0.3, 0.52]
  k.box(x + dir * 0.43, y + 0.06, 0.22, 0.26, h + 0.12, 0.72, brick)
  along(k, ...((dir > 0 ? [near, far] : [far, near]) as [Vec2, Vec2]), (w) => {
    k.box(w / 2, y, -0.03, w, h, 0.05, dark)
    for (const t of [0.03, w * 0.5, w - 0.03]) k.box(t, y, 0.01, 0.055, h, 0.06, timber)
    for (const t of [0.01, 0.3, 0.62, 0.99]) k.box(w / 2, low + h * t, 0.012, w, 0.06, 0.06, timber)
  })
  // Lead cap and the dark tray at the foot.
  const cap: Point[] = [
    [x - dir * 0.52, top + 0.03, -0.05],
    [x - dir * 0.52, top + 0.03, 0.08],
    [x + dir * 0.6, top + 0.2, 0.64],
    [x + dir * 0.6, top + 0.2, -0.05],
  ]
  pitch(k, cap, pale)
  k.box(x + dir * 0.43, top + 0.13, 0.27, 0.36, 0.1, 0.78, pale)
  k.box(x + dir * 0.08, low - 0.05, 0.3, 1.08, 0.09, 0.66, timber)
  k.box(x + dir * 0.08, low - 0.18, 0.14, 0.9, 0.18, 0.3, timber)
}

const model: BuildingDetail = {
  id: 'w93900094',
  name: 'Eden Chapel',
  aliases: ['Eden Baptist Church'],
  view: [806.2, -297.6, 819.4, -307.4, 5],
  wall: brick,
  roof: slate,
  eaves,
  mass(k, site) {
    if (site.points.length !== 8) return false
    plot(k, site, 7, ({ ring, base, grade, local }) => {
      const [cx, cd] = local(centre),
        cz = -cd
      // Angles run from west, square to Fair Street, towards the south.
      const on = (r: number, t: number, y: number): Point => [cx + r * Math.sin(t), y, cz + r * Math.cos(t)]
      /** Part of a cone or drum between two rings, its courses level. */
      const turn = (
        [r0, y0]: Vec2,
        [r1, y1]: Vec2,
        tint: string,
        n = 48,
        from = -Math.PI,
        to = Math.PI,
        [v0, v1]: Vec2 = [0, Math.hypot(r1 - r0, y1 - y0)]
      ) => {
        for (let i = 0; i < n; i++) {
          const [a, b] = [i, i + 1].map((j) => from + ((to - from) * j) / n)
          const q = [on(r0, a, y0), on(r0, b, y0), on(r1, b, y1), on(r1, a, y1)],
            r = Math.max(r0, r1)
          k.tri(q[0], q[1], q[2], tint, [[a * r, v0], [b * r, v0], [b * r, v1]])
          if (r1 > 0.02) k.tri(q[0], q[2], q[3], tint, [[a * r, v0], [b * r, v1], [a * r, v1]])
        }
      }
      const plan = (x: number, z: number, y: number) => over(local([x, z]), y)

      // Brick walls. The entrance corner is lower, under the curved fascia.
      const [w, south] = [ring[1][0], Math.hypot(ring[6][0] - ring[5][0], ring[6][1] - ring[5][1])]
      const cheekW = 23,
        cheekS = 3.6,
        back = 10.3
      profile(k, ring[0], ring[1], base, [[0, flat + 0.3], [back, flat + 0.3], [back, eaves + 0.1], [cheekW, eaves + 0.1], [cheekW, 5.3], [w, 5.3]], brick)
      side(k, ring[0], ring[1], () => {
        k.box(back / 2, flat + 0.33, -0.12, back, 0.09, 0.34, pale)
        k.box((back + cheekW) / 2, eaves + 0.13, -0.12, cheekW - back, 0.09, 0.34, pale)
        k.box(cheekW - 0.2, eaves + 0.2, -0.15, 0.5, 0.7, 0.5, brick)
        for (const x of [16.9, 20.9]) slit(k, x, -1, eaves + 0.35)
        pipe(k, back + 0.4, grade(back) + 0.05, eaves, 0.09)
        // Two small lights and a boarded door towards the lane.
        for (const x of [3.2, 6.6]) panes(k, x, 3.1, 0.02, 0.9, 1.5, 1, 1, timber)
      })
      for (const [i, j] of [[1, 2], [2, 3]]) profile(k, ring[i], ring[j], base, [[0, 5.3], [Math.hypot(ring[j][0] - ring[i][0], ring[j][1] - ring[i][1]), 5.3]], brick)
      side(k, ring[1], ring[2], (l) =>
        k.sign(l * 0.52, grade(w) + 2.72, 0.02, 2.4, 0.33, 'EDEN CHAPEL', 'transparent', '#1f1d1b', 0, {
          font: 'Arial,Helvetica,sans-serif',
          weight: 700,
          height: 0.82,
          border: false,
          tracking: 0.06,
          pixelsPerMetre: 260,
        })
      )
      // Dark timber screen with the double door, set back across two faces.
      const step = grade(w + 4.5)
      const deep = 0.62
      for (const [i, j] of [[3, 4], [4, 5]])
        side(k, ring[i], ring[j], (l) => {
          plate(k, rect(0, 3.3, l, 5.3), [], brick)
          k.box(l / 2, 1.6 + step / 2, -deep - 0.05, l + 0.4, 3.6 - step, 0.1, timber)
          k.box(l / 2, step - 0.1, -deep / 2, l + 0.2, 0.2, deep + 0.1, 'stone:#a39c8f')
          k.box(l / 2, 3.32, -deep / 2, l + 0.3, 0.06, deep + 0.1, timber)
          const first = i === 3
          // Outer jamb of the recess.
          if (first) k.box(-0.02, 1.6, -deep / 2, 0.08, 3.4, deep, brick)
          else k.box(l + 0.02, 1.6, -deep / 2, 0.08, 3.4, deep, brick)
          const x = first ? l - 0.62 : 0.62
          k.at(x, step, -deep, 0, () => {
            k.box(0, 1.1, 0.03, 1.16, 2.2, 0.06, dark)
            for (const s of sides) k.box(s * 0.54, 1.1, 0.06, 0.09, 2.2, 0.09, timber)
            for (let t = -2; t < 3; t++) k.box(t * 0.19, 1.1, 0.07, 0.07, 2.1, 0.05, oak)
            k.box((first ? 1 : -1) * 0.42, 1.15, 0.13, 0.05, 0.7, 0.05, 'metal:#a9adab')
            k.box(0, 2.26, 0.07, 1.2, 0.14, 0.1, timber)
            k.box(0, 2.78, 0.05, 1.1, 0.72, 0.05, first ? 'enamel:#dfe3e6' : 'enamel:#e7eaea')
          })
          k.box(first ? 0.5 : l - 0.5, step + 1.45, -deep + 0.03, 0.72, 2.5, 0.05, dark)
        })
      profile(k, ring[5], ring[6], base, [[0, 5.3], [cheekS, 5.3], [cheekS, eaves + 0.1], [south, eaves + 0.1]], brick)
      side(k, ring[5], ring[6], (l) => {
        k.box((cheekS + l) / 2, eaves + 0.13, -0.12, l - cheekS, 0.09, 0.34, pale)
        k.box(cheekS + 0.2, eaves + 0.2, -0.15, 0.5, 0.7, 0.5, brick)
        for (const x of [4.75, 8]) slit(k, x, 1, eaves + 0.35)
      })
      const north = Math.hypot(ring[0][0] - ring[7][0], ring[0][1] - ring[7][1])
      profile(k, ring[7], ring[0], base, [[0, flat + 0.3], [north, flat + 0.3]], brick, pale)
      side(k, ring[7], ring[0], (l) => {
        for (const x of [2.4, 5.4, 11.6, 14.6]) panes(k, x, 4.3, 0.02, 1.2, 1.1, 2, 1, timber)
        k.box(8.4, base + 1.35, 0.03, 1.1, 2.2, 0.08, timber)
        k.box(8.4, base + 2.6, 0.32, 1.7, 0.1, 0.7, zinc)
        pipe(k, l - 0.5, base + 0.1, flat, 0.09)
      })
      profile(k, ring[6], ring[7], 5.5, [[0, eaves], [20, eaves], [20, flat + 0.3], [32, flat + 0.3]], brick)
      // The last piece runs on past the shops next door, down to Fitzroy Lane.
      const [q6, q7] = [ring[6], ring[7]],
        free = 3.6,
        t7 = 1 - free / Math.hypot(q7[0] - q6[0], q7[1] - q6[1])
      profile(k, [q6[0] + (q7[0] - q6[0]) * t7, q6[1] + (q7[1] - q6[1]) * t7], q7, base, [[0, 5.5], [free, 5.5]], brick)

      // Ribbed lead fascia round the corner, its soffit and the band above.
      const [from, to] = [-0.4, 2.09],
        { r, low, high } = fascia
      turn([r, low], [r, high], zinc, 44, from, to)
      turn([r - 1, low + 0.02], [r, low + 0.02], timber, 22, from, to)
      turn([r + 0.03, high - 0.02], [r - 0.42, high + 0.26], pale, 44, from, to)
      for (let i = 0; i <= 66; i++) {
        const t = from + ((to - from) * i) / 66
        k.rod(...on(r + 0.015, t, low - 0.02), ...on(r + 0.015, t, high), 0.022, i % 7 === 3 ? pale : zinc, 4)
      }
      turn([r + 0.03, low - 0.05], [r + 0.03, low + 0.06], pale, 44, from, to)
      turn([6.52, high], [6.52, 6.1], band, 48, from - 0.15, to + 0.15)

      // The cone. Its last metre is glass between steel bars.
      const [foot, glass]: Vec2[] = [
        [6.72, 6.02],
        [0.92, 12.25],
      ]
      turn(foot, [3.6, 9.22], slate, 60, -Math.PI, Math.PI, [0, 4.47])
      turn([3.6, 9.22], glass, slate, 40, -Math.PI, Math.PI, [4.47, 8.6])
      turn([foot[0], foot[1] - 0.1], foot, 'metal:#54585c', 60)
      turn([glass[0] + 0.06, glass[1] - 0.06], [glass[0] + 0.02, glass[1] + 0.1], pale, 16)
      turn([glass[0] - 0.02, glass[1] + 0.05], [0, tip], 'glass:#8fb0b0', 12)
      for (let i = 0; i < 12; i++) k.rod(...on(glass[0], (i * Math.PI) / 6, glass[1] + 0.05), ...on(0.02, (i * Math.PI) / 6, tip), 0.022, pale, 4)
      k.ball(cx, tip, cz, 0.05, 0.09, 0.05, pale)

      // Upright louvred box to the right of the entrance.
      k.at(cx, 0, cz, 0.96, () => {
        const [y0, y1, z] = [6.12, 8.55, 6.35],
          deep = 2.6
        k.box(0, (y0 + y1) / 2, z - deep / 2, 1.22, y1 - y0, deep, zinc)
        k.box(0, y0 + 0.5, z + 0.01, 1.06, 0.9, 0.05, 'glass:#73858c')
        k.box(0, y0 + 1.68, z + 0.01, 1.06, 1.3, 0.05, 'matte:#6e6259')
        for (let i = 0; i < 12; i++) k.box(0, y0 + 1.1 + i * 0.105, z + 0.045, 1.04, 0.07, 0.03, 'matte:#93857a', 0.5)
        for (const s of sides) k.box(s * 0.58, (y0 + y1) / 2, z + 0.03, 0.1, y1 - y0, 0.1, pale)
        k.box(0, y0 + 1, z + 0.05, 1.12, 0.08, 0.08, pale)
        k.box(0, y1 + 0.03, z - deep / 2 + 0.06, 1.36, 0.09, deep + 0.2, pale)
      })

      // Hipped slates over the hall, a flat part to the north and a gutter to the east.
      const [nw, ws, q1, q2]: Vec2[] = [
        [815.05, -328],
        [815.95, -315.1],
        [826.25, -307.35],
        [830.6, -307.95],
      ]
      const [iw, is, j1, j2, ie]: Vec2[] = [
        [817.9, -324.7],
        [818.75, -315.1],
        [826.65, -309.8],
        [828.1, -310.1],
        [827.4, -324.7],
      ]
      const ne: Vec2 = [829.95, -328],
        at = ([x, z]: Vec2, y: number) => plan(x, z, y)
      pitch(k, [at(nw, eaves), at(ws, eaves), at(is, hall), at(iw, hall)], slate)
      pitch(k, [at(q1, eaves), at(q2, eaves), at(j2, hall), at(j1, hall)], slate)
      pitch(k, [at(q2, 7), at(ne, 7), at(ie, hall), at(j2, hall)], slate)
      pitch(k, [at(q2, 7), at(q2, eaves), at(j2, hall)], slate)
      pitch(k, [at(ne, 7), at(nw, eaves), at(iw, hall), at(ie, hall)], slate)
      pitch(k, [at(iw, hall), at(is, hall), at([820.2, -315.1], hall), at(centre, hall), at([826.2, -311.4], hall), at(j1, hall), at(j2, hall), at(ie, hall)], slate)
      // Cheeks where the slopes stop at the cone.
      for (const [a, b, c] of [[ws, is, [820.4, -315.1]], [q1, j1, [826.75, -312]]] as Vec2[][]) {
        k.tri(at(a, 5.2), at(a, eaves), at(b, hall), slate)
        k.tri(at(a, 5.2), at(b, hall), at(b, 5.2), slate)
        k.tri(at(b, 5.2), at(b, hall), at(c, hall), slate)
        k.tri(at(b, 5.2), at(c, hall), at(c, 5.2), slate)
      }
      pitch(k, [at([830.55, -308], 7), at([832.7, -308.3], 7), at([832, -328], 7), at(ne, 7)], 'asphalt:#a9adae')
      pitch(k, [at([814.3, -338], flat), at([831.4, -340], flat), at([831.9, -328], flat), at(nw, flat)], 'asphalt:#b1b5b4')
      // North wall of the hall above the flat roof.
      k.tri(at(ne, flat), at(nw, flat), at(nw, eaves), brick)
      k.tri(at(ne, flat), at(nw, eaves), at(ne, 7), brick)
      k.tri(at([831.9, -328], flat), at(ne, flat), at(ne, 7), brick)
      k.tri(at([831.9, -328], flat), at(ne, 7), at([831.9, -328], 7), brick)
      // Solar panels on the south slope, photographed in 2026.
      const [a, b, c, d] = [at([827, -307.9], eaves + 0.42), at([830.1, -308.35], eaves + 0.42), at([828.1, -309.9], hall - 0.1), at([826.9, -309.6], hall - 0.1)]
      const lift = ([x, y, z]: Point): Point => [x, y + 0.12, z + 0.02]
      pitch(k, [a, b, c, d].map(lift), 'glass:#1d242c')
    })
    return true
  },
}
export default model
