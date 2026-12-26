import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { both, crestOf, mews, range, ridges, roofLevel, roofs, slope, type Hole, type Mews, type P2, type Range, type V3 } from './honeyMews'
import { lights, paintedSash } from './laneStage'
import { pitch, stack } from './magdaleneVillage'
import { plate } from './bodleyMasonry'
import { tiled } from './castleEndMission'

// Nos. 1, 2 and 4 Pound Hill. Each is drawn in the frame of one mapped wall, with heights
// above the sea so that roofs which run on over two houses meet.
// Seen from the street on:
// https://www.geograph.org.uk/photo/4434751 (18 April 2015), Nos. 1, 2 and 4 from the north
// https://www.geograph.org.uk/photo/6308642 (29 October 2019), from the corner of Haymarket Road
// https://capturingcambridge.org/castle/pound-hill/1-pound-hill/ (undated), fronts of Nos. 1 and 2
// https://www.geograph.org.uk/photo/492481 (4 July 2007), No. 4 beside the iron hall
// Roofs follow the Environment Agency 1 m survey. Openings were read to about 0.3 m. Windows
// behind the bushes and the backs of all three houses were not seen.
const white = '#eceae2',
  iron = '#26282b',
  brown = '#3a2c26',
  board = '#2e2623',
  glass = 'glass:#46525a',
  ledge = 'portland:#b0a997'
export const mottled = coat('gault:#927d58').tint,
  buff = coat('gault:#a8946c').tint,
  pale = coat('gault:#b9a988').tint,
  slates = coat('slate:#62666a').tint,
  plain = coat('plain:#66503f').tint,
  redTile = 'pantile:#8f5f4c'
const crest = 'slate:#7a6257'
/** Level of the low roof that Nos. 2 and 4 share, at its eaves. */
const low = { eaves: 11.75, pitch: 0.47 }

const sash = (k: Kit, h: Hole, cols = 2, rows = 2, net = 0) => {
  paintedSash(k, h, white, { cols, rows, net, sill: false })
  k.box(h.x, h.y - 0.04, 0.03, h.w + 0.16, 0.08, 0.22, ledge)
}
/** Flat head of upright bricks. */
const head = (k: Kit, h: Hole, tint: string) => {
  const w = h.w + 0.22,
    y = h.y + h.h,
    c: V3[] = [[h.x - w / 2, y, 0.006], [h.x + w / 2, y, 0.006], [h.x + w / 2, y + 0.23, 0.006], [h.x - w / 2, y + 0.23, 0.006]],
    uv = c.map(([x, v]): P2 => [v, x])
  k.tri(c[0], c[1], c[2], tint, [uv[0], uv[1], uv[2]])
  k.tri(c[0], c[2], c[3], tint, [uv[0], uv[2], uv[3]])
}
/** Garden wall of the house with plain sashes. Not seen, so their places are an estimate. */
const rear = (s: Mews, a: P2, b: P2, top: number, high: number[], low: number[]) => {
  const holes: Hole[] = [...high.map((x) => ({ x, y: 3.25, w: 0.9, h: 1.35 })), ...low.map((x) => ({ x, y: 1, w: 1.05, h: 1.35 }))]
  s.wall({ a, b, top, tint: pale, holes }, () => holes.forEach((h) => sash(s.k, h, 2, 2)))
}
const pipe = (k: Kit, x: number, top: number, foot: number) => {
  k.rod(x, top, 0.09, x, foot, 0.09, 0.045, iron, 7)
  k.box(x, top - 0.3, 0.05, 0.13, 0.06, 0.09, iron)
}
/** Walls between corners of the plan, each as high as the roof over it. */
const crown = (all: Range[], a: P2, b: P2, fallback: number) => crestOf(all, a, b, fallback)

export function numberOne(k: Kit, site: Feature) {
  mews(k, site, 2, 8.5, (s) => {
    const p = site.points.map(s.local),
      { foot } = s,
      eaves = 5.95,
      left = -1.68
    const walls: P2[] = [[left, 0], p[3], p[4], p[5]]
    const main = range(walls, [[eaves, 0.86], 'open', [5.55, 0.74], 'gable'], 0.22, 0.12)
    const all = [main]
    const high: Hole[] = [{ x: 2.05, y: 3.72, w: 0.98, h: 1.62 }, { x: 4.45, y: 3.72, w: 1.0, h: 1.62 }],
      small: Hole = { x: 3.3, y: 1.0, w: 0.85, h: 1.05 },
      gate = { x: 5.9, w: 0.92 }
    s.wall({ a: [left, 0], b: p[3], top: eaves, tint: buff, holes: [...high, small] }, (w, grade) => {
      for (const h of high) {
        sash(k, h, 1, 2, 0.6)
        head(k, h, buff)
      }
      sash(k, small, 3, 4)
      head(k, small, buff)
      // Iron guard below the second window, and the waste pipe beside it
      k.box(4.45, 3.5, 0.18, 1.2, 0.03, 0.03, iron)
      for (let i = 0; i < 9; i++) k.box(3.9 + i * 0.137, 3.6, 0.18, 0.012, 0.2, 0.012, iron)
      k.rod(5.35, 5.2, 0.07, 5.35, 3.05, 0.07, 0.045, iron, 6)
      k.rod(5.35, 5.2, 0.07, 6.1, 5.2, 0.07, 0.045, iron, 6)
      // Boarded gate of the passage at the party wall
      const g = grade(gate.x)
      k.box(gate.x, g + 1.02, 0.02, gate.w, 2.04, 0.05, '#1f2022')
      for (let i = 1; i < 7; i++) k.box(gate.x - gate.w / 2 + (i * gate.w) / 7, g + 1.02, 0.048, 0.012, 2, 0.008, '#101112')
      k.box(5.75, 2.72, 0.02, 0.34, 0.3, 0.04, '#6b6257')
      pipe(k, w - 0.1, eaves - 0.12, foot)
    })
    // Small casements in the gable, a white window below
    const pair: Hole[] = [{ x: 2.65, y: 3.75, w: 0.46, h: 0.86 }, { x: 3.4, y: 3.75, w: 0.46, h: 0.86 }],
      under: Hole = { x: 1.35, y: 0.95, w: 0.95, h: 1.3 }
    s.wall({ a: p[5], b: [left, 0], top: crown(all, p[5], [left, 0], eaves), tint: pale, holes: [...pair, under] }, () => {
      for (const h of [...pair, under]) {
        lights(k, h, h === under ? 2 : 1, white, { rows: 2 })
        k.box(h.x, h.y - 0.03, 0.02, h.w + 0.1, 0.06, 0.18, ledge)
      }
    })
    rear(s, p[4], p[5], 5.55, [1.5, 4.6], [1.5])
    s.wall({ a: p[3], b: p[4], from: 2, top: crown(all, p[3], p[4], eaves), tint: buff })
    // Lean-to with a slate roof before the corner
    const top = 3.15,
      edge = 2.72,
      out = p[0][1],
      right = 0.05
    const box: Hole = { x: 0.85, y: 1.1, w: 0.95, h: 1.15 }
    s.wall({ a: [p[0][0], out], b: [right, out], top: edge, tint: pale, holes: [box] }, () => {
      lights(k, box, 2, white, { rows: 2 })
      k.box(box.x, box.y - 0.03, 0.02, box.w + 0.1, 0.06, 0.18, ledge)
    })
    s.wall({ a: [p[0][0], 0], b: [p[0][0], out], top: [[0, top], [out, edge]], tint: pale })
    s.wall({ a: [right, out], b: [right, 0], top: [[0, edge], [out, top]], tint: pale })
    const fall = (top - edge) / out,
      [l, r, z] = [p[0][0] - 0.12, right + 0.12, out + 0.16]
    slope(k, [[l, edge - 0.16 * fall + 0.03, z], [r, edge - 0.16 * fall + 0.03, z], [r, top + 0.03, 0], [l, top + 0.03, 0]], slates)
    k.rod(l, edge - 0.05, z + 0.03, r, edge - 0.05, z + 0.03, 0.05, iron, 6)

    roofs(k, all, slates, iron)
    ridges(k, all, [[[left + 0.05, -3.55], [p[3][0], -3.55]]], crest)
    stack(k, 4.55, -3.5, 0.62, 1.0, 8, 10.05, pale, { pots: 3, pot: '#b4552f' })
    k.rod(5, 10, -3.4, 5, 12, -3.4, 0.015, '#4a4c4e', 5)
  })
}

export function numberTwo(k: Kit, site: Feature) {
  mews(k, site, 0, 8.7, (s) => {
    const p = site.points.map(s.local),
      { foot } = s,
      eaves = 5.8,
      knee: P2 = [-0.98, 7.45],
      apex: P2 = [-2.75, 8.6],
      back: P2 = [-8, 5.2],
      [l, r] = [0, 10.02]
    // Brown tiled mansard: a steep front, then the usual slope, and one long slope behind
    const tileTo = (x0: number, x1: number, a: P2, b: P2) => pitch(k, [[x0, a[1], a[0]], [x1, a[1], a[0]], [x1, b[1], b[0]], [x0, b[1], b[0]]], plain, '#3b332d')
    const lip: P2 = [0.24, 5.62],
      verge = r + 0.1
    tileTo(l, verge, lip, knee)
    tileTo(l, verge, knee, apex)
    tileTo(l, verge, [-8.25, 5.05], apex)
    k.rod(l, knee[1] + 0.01, knee[0], verge, knee[1] + 0.01, knee[0], 0.05, crest, 5)
    k.rod(l, apex[1] + 0.02, apex[0], verge, apex[1] + 0.02, apex[0], 0.09, crest, 6)
    k.rod(l, lip[1] - 0.04, lip[0] + 0.05, verge, lip[1] - 0.04, lip[0] + 0.05, 0.055, iron, 6)

    const high: Hole[] = [2.75, 7.35].map((x) => ({ x, y: 3.45, w: 1.05, h: 1.6 })),
      lower: Hole[] = [2.75, 7.35].map((x) => ({ x, y: 0.95, w: 1.1, h: 1.6 })),
      door: Hole = { x: 0.78, y: s.ground(0.78, 0.2) + 0.12, w: 0.92, h: 2.05 }
    s.wall({ a: [l, 0], b: [r, 0], top: eaves, tint: mottled, holes: [...high, ...lower, door] }, (w) => {
      for (const h of [...high, ...lower]) {
        sash(k, h, 3, 4)
        head(k, h, mottled)
      }
      // White door with six panes
      const { x, y, w: wide, h } = door
      for (const t of both) k.box(x + t * (wide / 2 - 0.04), y + h / 2, -0.04, 0.08, h, 0.12, white)
      k.box(x, y + h - 0.04, -0.04, wide - 0.16, 0.08, 0.12, white)
      k.box(x, y + (h - 0.08) / 2, -0.09, wide - 0.16, h - 0.08, 0.05, white)
      for (const [i, j] of [[-1, 0], [1, 0], [-1, 1], [1, 1], [-1, 2], [1, 2]]) k.box(x + i * 0.16, y + 1.08 + j * 0.29, -0.06, 0.26, 0.24, 0.01, glass)
      k.box(x, y + 0.5, -0.062, 0.6, 0.62, 0.01, '#d9d7ce')
      k.box(x, y - 0.06, 0.12, wide + 0.2, 0.12, 0.36, ledge)
      head(k, door, mottled)
      pipe(k, 0.08, eaves - 0.12, foot)
      // Brackets of the gutter
      for (let i = 0; i < 9; i++) k.box(0.6 + i * 1.12, eaves - 0.24, 0.1, 0.03, 0.14, 0.18, iron)
    })
    // Two box dormers in the steep slope
    for (const x of [2.75, 7.35]) {
      const [y, h, w] = [6.12, 1.02, 1.3],
        front = 0.04
      const at = (v: number) => (v < knee[1] ? lip[0] + ((knee[0] - lip[0]) * (v - lip[1])) / (knee[1] - lip[1]) : knee[0])
      k.at(x, 0, front, 0, () => {
        lights(k, { x: 0, y, w: w - 0.14, h }, 2, white, { z: 0 })
        for (const t of both) k.box(t * (w / 2 - 0.035), y + h / 2, 0.01, 0.07, h + 0.1, 0.12, white)
        k.box(0, y - 0.05, 0.05, w + 0.04, 0.07, 0.2, white)
      })
      for (const t of both) {
        const u = x + (t * w) / 2,
          c: V3[] = [[u, y - 0.06, front], [u, y + h + 0.06, front], [u, y + h + 0.06, at(y + h + 0.06) - 0.12], [u, y - 0.06, at(y - 0.06) - 0.12]]
        const f = t > 0 ? [c[0], c[3], c[2], c[1]] : c
        k.tri(f[0], f[2], f[1], 'plaster:#7f7468')
        k.tri(f[0], f[3], f[2], 'plaster:#7f7468')
        k.tri(f[0], f[1], f[2], 'plaster:#7f7468')
        k.tri(f[0], f[2], f[3], 'plaster:#7f7468')
      }
      k.box(x, y + h + 0.09, (front + knee[0]) / 2 + 0.05, w + 0.14, 0.07, front - knee[0] + 0.22, 'metal:#6d7175')
    }
    // Gambrel gable to the north-east, with an iron tie shaped like an X
    const line: P2[] = [[0, eaves], [0.98, 7.42], [2.75, 8.57], [8, 5.2]]
    s.wall({ a: [r, 0], b: [r, back[0]], top: line, tint: mottled }, () => {
      for (const t of both) k.box(2.78, 7.55, 0.03, 0.05, 0.95, 0.03, iron, 0, 0, t * 0.32)
      const rim = [[-0.24, 5.62], [0.98, 7.45], [2.75, 8.6], [8.25, 5.05]]
      rim.slice(1).forEach(([x, y], i) => k.rod(rim[i][0], rim[i][1] - 0.05, 0.05, x, y - 0.05, 0.05, 0.045, crest, 4))
    })
    s.wall({ a: [l, back[0]], b: [l, 0], from: 2, top: line.map(([u, y]): P2 => [8 - u, y]).reverse(), tint: mottled })
    rear(s, [r, back[0]], [l, back[0]], back[1], [2.2, 5.1, 8], [2.2, 8])
    stack(k, 5.05, apex[0], 0.95, 0.72, 7.9, 9.95, pale, { pots: 4, pot: '#b0502f' })

    // Low part under the red roof of No. 4, with a window and a boxed bay
    const base = low.eaves - 8.7,
      hut = range([[r - 0.05, p[2][1]], p[3], p[4], [r - 0.05, p[5][1] - 0.2]], [[base, low.pitch], 'open', [base, low.pitch], 'open'], 0.3)
    const window: Hole = { x: 0.95, y: 0.95, w: 0.95, h: 1.35 },
      bay = { x: 2.45, w: 1.42 }
    s.wall({ a: [r - 0.05, p[2][1]], b: p[3], top: base, tint: pale, holes: [window] }, (w, grade) => {
      lights(k, window, 2, brown, { glass })
      k.box(window.x, window.y - 0.04, 0.03, window.w + 0.1, 0.08, 0.2, brown)
      k.box(bay.x, 0.62, 0.2, bay.w, 0.9, 0.4, pale)
      k.box(bay.x, 1.1, 0.21, bay.w + 0.06, 0.07, 0.46, '#5b6068')
      k.box(bay.x, 1.75, 0.16, bay.w - 0.06, 1.24, 0.32, brown)
      k.at(bay.x, 0, 0.4, 0, () => lights(k, { x: 0, y: 1.14, w: bay.w, h: 1.3 }, 3, brown, { z: -0.02, glass }))
      k.box(w / 2, base - 0.13, 0.03, w, 0.2, 0.05, brown)
      k.box(w / 2, grade(w / 2) + 0.12, 0.012, w, 0.24, 0.02, '#6d6a68')
    })
    s.wall({ a: p[4], b: p[5], top: crown([hut], p[4], p[5], base), tint: pale })
    roofs(k, [hut], redTile, brown, tiled)
    const mid = (p[2][1] + p[5][1] - 0.2) / 2
    ridges(k, [hut], [[[r, mid], [(p[3][0] + p[4][0]) / 2, (p[3][1] + p[4][1]) / 2]]], 'matte:#7d4f3f')
    // Roof light
    const [x, z] = [11.6, -0.6],
      y = roofLevel([hut], x, z)
    k.box(x, y + 0.05, z, 0.75, 0.08, 0.95, brown, Math.atan(low.pitch))
    k.box(x, y + 0.095, z, 0.6, 0.02, 0.78, 'glass:#6d7d88', Math.atan(low.pitch))
  })
}

export function numberFour(k: Kit, site: Feature) {
  mews(k, site, 7, 9.5, (s) => {
    const p = site.points.map(s.local),
      eaves = 4.85,
      base = low.eaves - 9.5
    // x runs away from the street, so the slopes of the front part fall along x.
    const block = range([[0, 0], [7, 0], [7.1, -6.65], [0, -6.65]], ['gable', [eaves - 0.35, 0.62], 'gable', [eaves, 0.75]], 0.32, 0.1),
      wing = range([[5, 0], p[8], p[9], [5, -4.55]], [[eaves - 0.15, 0.75], 'gable', [eaves - 0.15, 0.75], 'open'], 0.28, 0.1),
      shed = range([[-0.62, -6.6], [7.5, -6.6], p[1], p[2]], ['open', [base, low.pitch], 'gable', [base, low.pitch]], 0.3, 0.05),
      all = [block, wing, shed]

    // Gable towards the iron hall, without openings
    s.wall({ a: [0, 0], b: p[8], top: crown([block, wing], [0, 0], p[8], eaves), tint: pale })
    s.wall({ a: p[8], b: p[9], top: crown([wing], p[8], p[9], eaves), tint: pale, holes: [{ x: 2.5, y: 3.1, w: 1.2, h: 1.1 }] }, () => lights(k, { x: 2.5, y: 3.1, w: 1.2, h: 1.1 }, 2, brown, { glass }))
    s.wall({ a: p[9], b: p[0], top: crown([wing, block], p[9], p[0], eaves), tint: pale, holes: [{ x: 2.6, y: 0.4, w: 2.2, h: 2.05 }] }, () => lights(k, { x: 2.6, y: 0.4, w: 2.2, h: 2.05 }, 3, brown, { glass }))
    s.wall({ a: p[0], b: p[1], top: crown(all, p[0], p[1], base), tint: pale })
    s.wall({ a: p[1], b: p[2], top: crown([shed], p[1], p[2], base), tint: pale })
    // Gable of the front part over the low roof
    s.wall({ a: [7.1, -6.62], b: [0.1, -6.62], from: base, top: crown([block], [7.1, -6.62], [0.1, -6.62], eaves), tint: pale })

    // Back of the front part between the wing and the low roof
    s.wall({ a: [7, -4.4], b: [7.1, -6.64], from: base - 0.4, top: crown([block], [6.98, -4.4], [7.08, -6.6], eaves), tint: pale })

    // Garage
    s.wall({ a: p[2], b: p[3], top: base, tint: pale }, (w, grade) => {
      const [x, wide] = [1.85, 2.5],
        g = grade(x)
      k.box(x, (g + base - 0.1) / 2, 0.02, wide + 0.14, base - 0.1 - g, 0.05, board)
      for (let i = 0; i < 17; i++) k.box(x - wide / 2 + (i + 0.5) * (wide / 17), (g + base - 0.2) / 2, 0.05, wide / 17 - 0.014, base - 0.24 - g, 0.03, '#4a352c')
      k.box(x, g + 0.95, 0.075, 0.12, 0.05, 0.03, '#b9b4a6')
      k.box(w / 2, base - 0.13, 0.03, w, 0.2, 0.06, brown)
      k.box(w / 2 + 1.6, grade(w) + 0.12, 0.012, 1.1, 0.24, 0.02, '#6d6a68')
    })
    s.wall({ a: p[3], b: p[4], top: base + 0.5, tint: pale })
    // Recess with the entrance under a tiled skirt, a window above
    const upper: Hole = { x: 1.75, y: 3.15, w: 1.25, h: 1.3 }
    s.wall({ a: p[4], b: p[5], top: eaves, tint: pale, holes: [upper] }, (w, grade) => {
      lights(k, upper, 2, brown, { glass })
      k.box(upper.x, upper.y - 0.04, 0.03, upper.w + 0.1, 0.08, 0.2, brown)
      const g = grade(1.6)
      k.box(1.5, g + 1.08, 0.02, 1.02, 2.12, 0.06, brown)
      k.box(1.5, g + 1.06, 0.05, 0.86, 2.0, 0.05, '#5b3b2c')
      k.box(1.5, g + 1.6, 0.078, 0.3, 0.55, 0.01, glass)
      k.box(2.5, g + 1.08, 0.02, 0.8, 2.12, 0.05, brown)
      k.box(2.5, g + 1.35, 0.05, 0.64, 1.4, 0.012, glass)
    })
    s.wall({ a: p[5], b: p[6], top: eaves, tint: pale })
    // Boarded oriel over brown doors, and the number on the pier
    s.wall({ a: p[6], b: p[7], top: eaves, tint: pale }, (w, grade) => {
      const x = 1.3,
        g = grade(x)
      k.box(x, 3.72, 0.17, 2.1, 2.1, 0.3, board)
      for (let i = 1; i < 5; i++) k.box(x, 2.68 + i * 0.13, 0.325, 2.06, 0.012, 0.01, '#17110f')
      k.at(x, 0, 0.33, 0, () => lights(k, { x: 0, y: 3.35, w: 1.9, h: 1.2 }, 3, brown, { z: 0.01, glass }))
      k.box(1.05, g + 1.05, 0.03, 1.9, 2.1, 0.05, board)
      for (let i = 0; i < 13; i++) k.box(0.13 + (i + 0.5) * 0.142, g + 1.04, 0.062, 0.128, 2.0, 0.03, '#7a4a30')
      // Brass figure 4
      const [u, v] = [2.52, 1.5]
      k.box(u + 0.05, v + 0.12, 0.02, 0.025, 0.3, 0.02, '#1e1e1e')
      k.box(u, v + 0.07, 0.02, 0.2, 0.025, 0.02, '#1e1e1e')
      k.box(u - 0.03, v + 0.17, 0.02, 0.025, 0.24, 0.02, '#1e1e1e', 0, 0, -0.65)
    })
    // Skirt of tiles between the floors
    const skirt = (a: P2, b: P2, out: number) => {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        tiled(k, [[0, 2.2, out], [d, 2.2, out], [d, 2.65, 0], [0, 2.65, 0]], redTile, brown)
        k.box(d / 2, 2.14, out - 0.03, d, 0.14, 0.05, brown)
        for (const [u, t] of [[0, -1], [d, 1]]) k.at(u, 0, t < 0 ? 0 : out, (t * Math.PI) / 2, () => plate(k, t < 0 ? [[-out, 2.2], [0, 2.2], [0, 2.65]] : [[0, 2.2], [out, 2.2], [out, 2.65]], [], 0, brown))
      })
    }
    skirt(p[4], p[5], 0.95)
    skirt(p[6], p[7], 0.55)

    roofs(k, all, redTile, brown, tiled)
    const top: P2 = [(eaves - 0.35 - eaves + 0.62 * 7) / (0.75 + 0.62), 0]
    ridges(k, all, [[[top[0], 0.08], [top[0], -6.7]], [[top[0] + 0.6, -2.4], [p[8][0] + 0.4, -2.5]], [[3.35, -6.85], [3.35, -11.2]]], 'matte:#7d4f3f')
    // Two roof lights over the garage
    for (const z of [-8.2, -9.9]) {
      const x = 1.6,
        y = roofLevel([shed], x, z),
        turn = Math.atan(low.pitch)
      k.box(x, y + 0.05, z, 0.95, 0.08, 0.75, brown, 0, 0, turn)
      k.box(x, y + 0.095, z, 0.78, 0.02, 0.6, 'glass:#6d7d88', 0, 0, turn)
    }
  })
}
