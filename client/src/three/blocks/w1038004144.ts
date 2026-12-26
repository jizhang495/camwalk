import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { door, onEdge, onFront, opening, pipe, pitch, ridge, sash, slope, verge, wall, type Bands, type Opening } from '../regional/gwydirParts'
import { coat, sheet, type Point } from '../regional/homeFinish'
import { lid } from '../regional/sixSixParts'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// 168 East Road, flats of the 1980s: three storeys of yellow-brown brick under two hipped dormers,
// a porch behind the pier at the right corner and blank gables, the north-east one under ivy in 2026.
// https://greatercambridgeplanning.org/media/al1b4arq/cd1019a-grafton-centre-redevelopment-daylight-sunlight-report-part-1.pdf (2023, page 35, front)
// https://www.geograph.org.uk/photo/4317928 (2015, from the north-east)
// https://www.geograph.org.uk/photo/7036308 (29 October 2021, rear)
// https://www.geograph.org.uk/photo/8298265 (9 April 2026, ivy on the gable)
// The lower range at the back and the rear windows are estimates.
const bricks = coat('gault:#a07447'),
  dark = coat('gault:#86613a')
const brick: Bands = [[99, bricks]]
const slates = coat('slate:#55575a')
const brown = '#3f2a20'
/** Outline of the ivy on the gable, in metres from its front corner and up. */
const ivy: Vec2[] = [[1.3, 0], [0.9, 3.4], [0.6, 6.6], [1, 8.6], [2.7, 10.1], [4.2, 11.2], [5.5, 10.4], [6.8, 8.9], [7.3, 5.6], [6.6, 2.8], [7, 0]] // prettier-ignore
const eaves = 8.95,
  ridgeAt = 4.2,
  top = 11.8,
  back = 7.88,
  slopeOf = (top - eaves) / ridgeAt,
  rear = top - slopeOf * (back - ridgeAt)

function window(k: Kit, o: Opening) {
  sash(k, o, { frame: brown, lights: 1, glass: 'glass:#4b545c' })
  // Net curtain below the middle rail.
  sheet(k, o.x - o.w / 2 + 0.07, o.x + o.w / 2 - 0.07, o.low + 0.07, (o.low + o.top) / 2 - 0.04, -o.deep + 0.008, '#8f9496')
  k.box(o.x, o.low - 0.04, -0.02, o.w + 0.04, 0.07, 0.17, 'brick:#a37d57')
}

/** Dormer on the wall head with a hipped roof of slate. */
function dormer(k: Kit, x: number, w: number, s: Parameters<typeof slope>[1]) {
  const low = eaves - 0.12,
    high = 10.42,
    face = -0.14,
    deep = (high - eaves) / slopeOf
  k.box(x, low + 0.08, face + 0.03, w, 0.16, 0.06, '#d9d5cb')
  onEdge(k, [x - w / 2, face], [x + w / 2, face], () => {
    const o = opening(w / 2, w, low + 0.16, high, 0)
    sash(k, o, { frame: brown, lights: 1, glass: 'glass:#4b545c' })
  })
  // Cheeks of pale boarding.
  for (const t of [-1, 1]) {
    const X = x + (t * w) / 2
    k.tri([X, low, face], [X, high, face], [X, high, -deep - 0.2], '#cfcabf')
    k.tri([X, low, face], [X, high, -deep - 0.2], [X, low, face - 0.3], '#cfcabf')
  }
  const o = 0.24,
    y = high,
    peak = 11.12
  const a: Point = [x - w / 2 - o, y, face + o],
    b: Point = [x + w / 2 + o, y, face + o],
    r = w / 2 + o,
    tip: Point = [x, peak, face + o - r],
    end: Point = [x, peak, -(peak - eaves) / slopeOf - 0.15],
    c: Point = [x + w / 2 + o, y, -deep - 0.15],
    d: Point = [x - w / 2 - o, y, -deep - 0.15]
  slope(k, s, [a, b, tip], slates, y)
  slope(k, s, [b, c, end, tip], slates, y)
  slope(k, s, [d, a, tip, end], slates, y)
  k.box(x, y - 0.03, (face + o - deep) / 2, w + 2 * o - 0.02, 0.05, deep + o - 0.16, '#c9c4b9')
  k.box(x, y - 0.03, face + o, w + 2 * o, 0.09, 0.04, '#2a2b2d')
  for (const t of [-1, 1]) k.rod(tip[0], tip[1], tip[2], x + t * (w / 2 + o), y + 0.02, face + o, 0.035, '#4e5053', 5)
}

const model: BuildingDetail = {
  id: 'w1038004144',
  name: '168 East Road',
  view: [1150.6, -153.4, 1141, -160.5, 4.6],
  mass(k, site) {
    onFront(k, site, 0, (s) => {
      const w = s.width,
        left = 1.45,
        right = 4.55
      const ops = [
        opening(left, 0.82, 3.35, 4.95, 0.1),
        opening(right, 1.2, 3.35, 4.95, 0.1),
        opening(left, 0.82, 6.2, 7.8, 0.1),
        opening(right, 1.2, 6.2, 7.8, 0.1),
        opening(left, 0.82, 0.75, 2.2, 0.1),
      ]
      const porch = opening(4.95, 1.9, 0.02, 2.5, 1.35)
      wall(k, s, [0, 0], [w, 0], { tops: eaves, bands: brick, ops: [...ops, porch] }, () => {
        for (const o of ops) {
          window(k, o)
          const n = Math.round(o.w / 0.075)
          for (let i = 0; i < n; i++)
            k.box(o.x + ((i + 0.5) / n - 0.5) * o.w, o.top + 0.11, 0.006, o.w / n - 0.012, 0.215, 0.018, i % 2 ? 'brick:#b98c5a' : 'brick:#ab7f4e')
        }
        // Bands of darker brick at the floors.
        for (const y of [2.78, 2.93, 5.62]) k.box(w / 2, y, 0.008, w, 0.07, 0.03, dark.tint)
        for (const [x, y] of [
          [left + 0.75, 2.45],
          [2.4, 5.35],
          [3.4, 5.35],
          [2.4, 8.25],
        ])
          k.box(x, y, 0.07, 0.2, 0.1, 0.14, '#2c2c2d')
        pipe(k, 0.12, 0.1, eaves - 0.1)
      })
      // Back of the porch with the shared door.
      const inner = -1.35
      onEdge(k, [4, inner], [5.9, inner], () => {
        const o = opening(1.05, 0.96, 0.08, 2.16, 0)
        sheet(k, 0, 1.9, 0, 2.5, -0.004, '#6f5536')
        door(k, o, { paint: '#4b3528', frame: brown, kind: 'glazed', step: false })
        k.box(0.3, 1.35, 0.03, 0.26, 0.36, 0.05, 'metal:#a7a9aa')
      })
      const gable: Vec2[] = [
        [0, rear],
        [back - ridgeAt, top],
        [back, eaves],
      ]
      const mirrored = gable.map(([x, y]): Vec2 => [back - x, y]).reverse()
      wall(k, s, [0, -back], [0, 0], { tops: gable, bands: brick }, () => verge(k, gable, 0.035, '#3a3b3d', 0.12, 0.07))
      wall(k, s, [w, 0], [w, -back], { tops: mirrored, bands: brick }, () => {
        verge(k, mirrored, 0.035, '#3a3b3d', 0.12, 0.07)
        // Open brown ivy up to the ridge. The brick shows between the leaves and along both corners.
        wallIvy(k, 168, ivy, '#8a7440', { close: false, size: 0.44, each: 2 })
      })
      const windows = [opening(1.9, 1.05, 3.4, 4.6, 0.1), opening(1.9, 1.05, 6.2, 7.4, 0.1), opening(4.4, 0.6, 6.2, 7.4, 0.1), opening(4.4, 0.6, 3.4, 4.6, 0.1)]
      wall(k, s, [w, -back], [0, -back], { tops: rear, bands: brick, ops: windows }, () => {
        for (const o of windows) window(k, o)
        pipe(k, 3.2, 2.7, rear - 0.1)
      })
      wall(k, s, [5.51, -9.53], [0.06, -9.55], { tops: 2.6, bands: brick, ops: [opening(3.7, 0.95, 0.06, 2.1, 0.1)] }, () =>
        door(k, opening(3.7, 0.95, 0.06, 2.1, 0.1), { paint: brown, frame: brown, kind: 'boards' })
      )
      wall(k, s, [5.51, -back], [5.51, -9.53], { tops: 2.6, bands: brick })
      wall(k, s, [0.06, -9.55], [0.06, -back], { tops: 2.6, bands: brick })
      lid(k, s, [[0, -back], [5.6, -back], [5.6, -9.62], [0, -9.62]], 2.62, coat('felt:#4a4b4d'))
      k.box(2.8, 2.6, -9.6, 5.66, 0.12, 0.08, '#2a2b2d')
      pitch(k, s, [0, 0], [w, 0], { eaves, run: ridgeAt, rise: top - eaves, out: 0.18, ends: [0.06, 0.06], paint: slates, trim: '#2a2b2d' })
      pitch(k, s, [w, -back], [0, -back], { eaves: rear, run: back - ridgeAt, rise: top - rear, out: 0.2, ends: [0.06, 0.06], paint: slates, trim: '#2a2b2d' })
      ridge(k, [-0.06, top, -ridgeAt], [w + 0.06, top, -ridgeAt], '#4f5154')
      dormer(k, left, 0.95, s)
      dormer(k, right, 1.3, s)
      const tilt = Math.atan2(top - rear, back - ridgeAt)
      for (const x of [1.7, 4.5])
        k.at(x, rear + (top - rear) * 0.45, -back + (back - ridgeAt) * 0.45, Math.PI, () => {
          k.box(0, 0.04, 0, 0.8, 0.08, 1, 'metal:#54585c', tilt)
          k.box(0, 0.07, 0.02, 0.66, 0.06, 0.84, 'glass:#a5b3bc', tilt)
        })
    })
    return true
  },
}
export default model
