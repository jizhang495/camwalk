import { rng } from '../../art/pixel'
import { rigid, type Kit } from '../kit'
import { willow, yew, yewBed } from './lutyensPlan'

// The weeping willow at the river corner of the Lutyens Building and the
// clipped yew by its first staircase.
// https://commons.wikimedia.org/wiki/File:1125505_II_MAGDALENE_COLLEGE,_BENSON_COURT_MAIN_BLOCK_Cambridge_20260523_0002.jpg (23 May 2026)
// https://gedmartin.net/martinalia-mainmenu-3/341-magdalene-cambridge-lutyens-building (November 2019)
type V = [number, number, number]

/** A cut-out card of leaves, w wide and h tall, facing the given way. */
function card(
  k: Kit,
  p: V,
  yaw: number,
  tilt: number,
  spin: number,
  w: number,
  h: number,
  tint: string,
  light: number
) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw),
    lean = Math.sin(tilt),
    up = Math.cos(tilt)
  const at = (u: number, v: number): V => {
    const e = u * Math.cos(spin) * w - v * Math.sin(spin) * h,
      f = u * Math.sin(spin) * w + v * Math.cos(spin) * h
    return [p[0] + e * c - f * lean * s, p[1] + f * up, p[2] - e * s - f * lean * c]
  }
  const q = [at(-0.5, -0.5), at(0.5, -0.5), at(0.5, 0.5), at(-0.5, 0.5)],
    shade: V = [light, light, light]
  const uv: [number, number][] = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ]
  for (const [i, j, m] of [
    [0, 1, 2],
    [0, 2, 3],
  ])
    k.tri(q[i], q[j], q[m], 'xuLeaves:' + tint, [uv[i], uv[j], uv[m]], shade)
}

/** Boughs arch out of a short trunk and hang in curtains almost to the ground. */
export function weepingWillow(k: Kit, tree = willow, clearance?: (x: number, z: number) => number) {
  const [x, z] = tree.at,
    r = rng(1931),
    { h, r: reach } = tree
  const tints = ['#dfe48e', '#cdd57e', '#edf0a2', '#b4c06c', '#d8de86'],
    bark = '#6d604e'
  // The crown is a flat dome with an uneven edge.
  const edge = (a: number) => reach * (1 + 0.1 * Math.sin(3 * a + 1) + 0.07 * Math.sin(5 * a)),
    dome = (f: number, a: number) =>
      h * (0.52 + 0.48 * Math.sqrt(Math.max(0, 1 - (0.96 * f) ** 2))) +
      (0.25 + 0.5 * f) * Math.sin(4 * a + 6 * f)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 1.5, 0, tree.girth * 0.8, tree.girth * 1.25, 3.3, bark, 10)
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2 + r(0.4),
          f = i % 3 ? 0.62 : 0.3,
          d = f * edge(a),
          y = dome(f, a) - 0.5
        const mid: V = [d * 0.35 * Math.cos(a), 2.6 + (y - 2.6) * 0.68, d * 0.35 * Math.sin(a)]
        k.rod(0, 2.6, 0, ...mid, 0.17, bark, 6)
        k.rod(...mid, d * Math.cos(a), y, d * Math.sin(a), 0.1, bark, 6)
      }
      // A dark heart hides the sky and the wall behind the curtains. People walk under it.
      const [low, high] = [2.1, h * 0.96]
      k.ball(0, (low + high) / 2, 0, reach * 0.74, (high - low) / 2, reach * 0.74, '#6f7f3d')
      const strands = 400
      for (let i = 0; i < strands; i++) {
        const f = Math.sqrt((i + 0.5) / strands),
          a = i * 2.39996 + r(0.3),
          d = f * edge(a),
          top = dome(f, a),
          // Curtains round the outside reach the grass. Those above lie on them.
          tip = f > 0.7 ? 0.35 + r(1.1) : top - 2.1 - r(1.2),
          end = Math.max(tip, clearance?.(x + d * Math.cos(a), z + d * Math.sin(a)) ?? 0),
          n = Math.max(2, Math.round((top - end) / 0.95)),
          wide = (0.62 + r(0.3)) * (reach / willow.r)
        for (let j = 0; j < n; j++) {
          const v = (j + 0.5) / n,
            out = d + 0.22 * Math.sin(Math.PI * Math.min(1, v * 1.4)) + r(0.12),
            turn = a + (r(0.24) - 0.12) / Math.max(0.6, d)
          card(
            k,
            [out * Math.cos(turn), top + (end - top) * v, out * Math.sin(turn)],
            Math.PI / 2 - a + r(1.2) - 0.6,
            j ? 0.06 : 0.75 * (1 - f) + 0.2,
            r(0.4) - 0.2 + (r() < 0.5 ? Math.PI : 0),
            wide * (1 - 0.25 * v),
            1.45,
            tints[Math.floor(r(tints.length))],
            0.74 + 0.26 * (1 - v) * (0.7 + 0.3 * f)
          )
        }
      }
    })
  )
}

/** A dense clipped cone on a low stone edge. */
export function clippedYew(k: Kit) {
  const [x, z] = yew.at,
    r = rng(2019),
    { h } = yew,
    tints = ['#4a5f3c', '#3d5133', '#566c44', '#41573a']
  const { w, d: deep, h: edge, yaw } = yewBed,
    stone = 'portland:#cdc8ba'
  rigid(k, k.ground(x, z), () => {
    k.at(x, 0, z, yaw, () => {
      k.box(0, edge / 2 - 0.12, 0, w - 0.3, edge + 0.12, deep - 0.3, '#54483a')
      for (const s of [-1, 1]) {
        k.box(0, edge / 2 - 0.15, s * (deep / 2 - 0.13), w, edge + 0.3, 0.26, stone)
        k.box(s * (w / 2 - 0.13), edge / 2 - 0.15, 0, 0.26, edge + 0.3, deep - 0.5, stone)
        k.box(0, edge + 0.03, s * (deep / 2 - 0.13), w + 0.06, 0.07, 0.34, stone)
        k.box(s * (w / 2 - 0.13), edge + 0.03, 0, 0.34, 0.07, deep - 0.6, stone)
      }
    })
    k.at(x, edge - 0.06, z, 0, () => {
      const at = (y: number) => yew.r * Math.min(1, 0.62 + y * 0.9) * (1 - y / h) ** 0.82 + 0.03
      for (let i = 0; i < 8; i++) {
        const y0 = 0.06 + ((h - 0.1) * i) / 8,
          y1 = 0.06 + ((h - 0.1) * (i + 1)) / 8
        k.cyl(0, (y0 + y1) / 2, 0, at(y1) * 0.93, at(y0) * 0.93, y1 - y0, 'foliage:#4d6140', 12)
      }
      for (let i = 0; i < 260; i++) {
        const t = (i + 0.5) / 260,
          y = 0.15 + (h - 0.25) * (1 - Math.sqrt(1 - t)),
          a = i * 2.39996
        const d = at(y) * (0.95 + r(0.1))
        card(
          k,
          [d * Math.cos(a), y, d * Math.sin(a)],
          Math.PI / 2 - a + r(0.9) - 0.45,
          0.35 + r(0.4),
          r(Math.PI * 2),
          0.3,
          0.34,
          tints[Math.floor(r(tints.length))],
          0.7 + 0.3 * (y / h)
        )
      }
    })
  })
}
