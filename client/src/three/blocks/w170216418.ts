import type { Vec2 } from '../../geo'
import { walkHeight } from '../walkHeight'
import { wallTop } from '../regional/homeRoof'
import { coat, flat, panel, sheet, type Coat } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import type { Plane } from '../regional/homePlan'
import { barge, crest, eaves, roof } from '../regional/perneHouses'
import { facing, frameOn, heightAt, onPlan, piece, wall, type Bed } from '../regional/planBlocks'
import { line as origin, shelter as garage } from '../regional/places/plans/belvoirNorth'
import type { BuildingDetail } from './types'

// 6 Belvoir Road, a low house of black boards between blank gault brick flanks,
// far back between two Victorian neighbours. Two gables face the street, the
// farther one higher and hung with dark tiles. Between the nearer gable and the
// garage a glazed door stands in an orange timber frame which follows the roof.
//
// Seen on https://www.rightmove.co.uk/properties/147046925 (agent's pictures of
// spring 2024, for looking only): the front, the garage and the patio with the
// two walls beside it. The outline is mapped, and all slopes come from the survey
// of the Environment Agency of 11 December 2019. The garage is not on the map.
// Its size is from the same survey. Estimates: the walls to the north and east,
// and the exact widths of the windows.
//
// U runs from the street along the north wall, V to the north.
const brick = coat('gault:#c2a77c'),
  weathered = coat('gault:#a99672'),
  boards = coat('board:#2b2c2f'),
  hung = coat('tile:#4b4d51'),
  tiles = 'concrete:#66615b',
  shadow = '#17181a',
  white = '#efeee9',
  timber = '#a5642f',
  gutter = '#222325',
  ridgeTile = '#55514c',
  trim = '#8a857b'
/** One slope runs the whole length on the north side. Each range has its own height of ridge on it. */
const N: Plane = [0, -0.6, 2.36],
  S: Plane = [0, 0.6, 7.64],
  /** Lower ranges: at the front, and behind along the patio. */
  front: Plane = [0, -0.55, 1.2],
  patio: Plane = [0, 0.6, 5.84]
const [west, house, court, wing, inner, east] = [-2.5, 0, 8.06, 13.61, 17.54, 21]
const [south, mid, back, far, door] = [-7.45, -4.65, -3.82, -7.8, -4.2],
  ridge = -4.4,
  low = -2.9,
  nearRidge = (front[2] - S[2]) / 1.15
/** Roof of the garage, which falls a little to the north. */
const shed: Plane = [0, -0.08, 2.72]

type Light = [x: number, w: number, low: number, top: number, lights: number]
/** Wall with its windows. Boards get the shadow under each lap. */
function side(
  bed: Bed,
  p: Vec2,
  q: Vec2,
  under: Plane[] | number,
  finish: Coat,
  lights: Light[] = [],
  foot?: number
) {
  const { k } = bed
  wall(bed, p, q, {
    brick: finish,
    under,
    foot,
    openings: lights.map(([x, w, low, top]) => ({ x, w, low, top, deep: 0.06 })),
    phase: p[0] * 0.6 + p[1] * 0.4,
    detail: (w) => {
      const tops: Vec2[] =
        typeof under === 'number'
          ? [
              [0, under],
              [w, under],
            ]
          : wallTop(under, { p, q })
      if (finish === boards) laps(bed, tops, lights, foot ?? 0.1)
      for (const [x, wide, y, top, n] of lights) {
        casement(k, x, y, wide, top - y, -0.06, n, 'plain', white, Math.round(x * 3 + p[1]))
        k.box(x, y - 0.05, 0.03, wide + 0.12, 0.1, 0.1, white)
        k.box(x, top + 0.03, 0.02, wide + 0.12, 0.07, 0.06, white)
        for (const s of [-1, 1])
          k.box(x + s * (wide / 2 + 0.03), (y + top) / 2, 0.02, 0.07, top - y, 0.06, white)
      }
    },
  })
}
function laps({ k }: Bed, tops: Vec2[], lights: Light[], foot: number) {
  for (let y = foot + 0.08; ; y += 0.17) {
    // Where the wall is higher than this lap, less the windows.
    const inside: Vec2[] = []
    for (let i = 1; i < tops.length; i++) {
      const [[x0, y0], [x1, y1]] = [tops[i - 1], tops[i]]
      if (Math.max(y0, y1) <= y + 0.02) continue
      const cut = x0 + ((x1 - x0) * (y + 0.02 - y0)) / (y1 - y0 || 1)
      inside.push([y0 < y + 0.02 ? cut : x0, y1 < y + 0.02 ? cut : x1])
    }
    if (!inside.length) return
    let parts: Vec2[] = [[inside[0][0], inside[inside.length - 1][1]]]
    for (const [x, w, low, top] of lights)
      if (y > low - 0.12 && y < top + 0.08)
        parts = parts.flatMap(([a, b]): Vec2[] => [
          [a, Math.min(b, x - w / 2 - 0.06)],
          [Math.max(a, x + w / 2 + 0.06), b],
        ])
    for (const [a, b] of parts) if (b - a > 0.05) sheet(k, a, b, y, y + 0.022, 0.006, shadow)
  }
}
/** Dark tiles hung on the top of a gable, over a drip board. */
function gable({ k }: Bed, w: number, tops: Vec2[], from: number) {
  const [a, b] = [tops[0], tops[tops.length - 1]]
  const corners: Vec2[] = [[0, from], [w, from], ...[...tops].reverse()]
  if (Math.min(a[1], b[1]) < from) return
  piece(k, corners, 0.035, hung)
  k.box(w / 2, from, 0.03, w, 0.05, 0.07, shadow)
}

const block: BuildingDetail = {
  id: 'w170216418',
  name: '6 Belvoir Road',
  view: [1068.7, -994.7, 1081.6, -992.3, 2.1],
  mass(k, b) {
    onPlan(k, b, frameOn(...origin), 2.4, (bed) => {
      const both = [N, S],
        near = [front, S]
      const ground = k.scope === 'building' ? 0 : walkHeight(1081.4, -993.7) - bed.level
      // The front gable, with a brick pier at its south end, and the glazed door beside it.
      side(bed, [west, door], [west, south + 0.5], near, boards, [[1.45, 2.3, 1.12, 2.16, 2]])
      side(bed, [west, south + 0.5], [west, south], near, brick)
      facing(bed, [west + 0.12, low], [west + 0.12, door], (w) => {
        const roofAt = (x: number) => heightAt(front, [0, low - x]) - 0.12
        const step = ground + 0.02
        sheet(k, 0, w, step, 2.12, 0, 'glass:#4b4640')
        piece(
          k,
          [
            [0, 2.12],
            [w, 2.12],
            [w, roofAt(w)],
            [0, roofAt(0)],
          ],
          0,
          flat('glass:#5b5347')
        )
        const post = (x: number, top: number, wide = 0.08) =>
          k.box(x, (step + top) / 2, 0.05, wide, top - step, 0.1, timber)
        post(0.04, roofAt(0.04))
        post(w - 0.04, roofAt(w))
        post(0.96, roofAt(0.96), 0.06)
        for (const x of [0.36, 0.66])
          k.box(x, (2.12 + roofAt(x)) / 2, 0.04, 0.045, roofAt(x) - 2.12, 0.08, timber)
        k.box(w / 2, 2.12, 0.05, w - 0.04, 0.09, 0.11, timber)
        k.box(1.13, 0.75, 0.05, 0.3, 0.07, 0.09, timber)
        // Door with one tall pane in a grey stile.
        for (const x of [0.14, 0.86]) k.box(x, step + 1.02, 0.06, 0.12, 2, 0.06, timber)
        for (const y of [0.16, 1.98]) k.box(0.5, step + y, 0.06, 0.62, 0.16, 0.06, timber)
        sheet(k, 0.22, 0.78, step + 0.26, step + 1.88, 0.05, 'glass:#a7aaa2')
        k.box(0.86, step + 1.02, 0.1, 0.03, 0.16, 0.04, '#c4c4bd')
        k.box(w / 2, step - 0.08, 0.3, w, 0.16, 0.7, '#a89f90')
        // White board on the edge of the roof over the glass.
        k.box(
          w / 2,
          (roofAt(0) + roofAt(w)) / 2 + 0.05,
          0.08,
          Math.hypot(w, roofAt(w) - roofAt(0)),
          0.12,
          0.04,
          '#cfccc3',
          0,
          0,
          Math.atan2(roofAt(w) - roofAt(0), w)
        )
      })
      k.box(west + 0.06, 1.7, -door, 0.14, 3.4, 0.06, shadow)

      // The flanks of brick.
      side(bed, [west, south], [court, south], heightAt(S, [0, south]), brick)
      side(bed, [wing, far], [inner, far], heightAt(S, [0, far]), brick)
      side(bed, [east, 0], [house, 0], N[2], brick, [
        [4.2, 1.1, 1.5, 2.05, 2],
        [12.4, 0.6, 1.5, 2.05, 1],
      ])
      side(bed, [house, low], [west, low], heightAt(front, [0, low]), brick)
      side(bed, [house, 0], [house, low], both, brick)

      // Round the patio: broad white windows over black boards.
      side(bed, [court, south], [court, south + 0.5], [S], brick)
      side(bed, [court, south + 0.5], [court, mid], [S], boards, [[1.25, 1.7, 0.95, 2.05, 2]])
      facing(bed, [court, south + 0.5], [court, mid], (w) =>
        gable(bed, w, wallTop([S], { p: [court, south + 0.5], q: [court, mid] }), 2.5)
      )
      side(bed, [court, mid], [wing, mid], heightAt(patio, [0, mid]), boards, [
        [1.75, 2.5, 0.42, 2.2, 2],
        [4.2, 1.6, 0.42, 2.2, 2],
      ])
      side(bed, [wing, mid], [wing, far], [S], boards)
      side(bed, [inner, far], [inner, back], both, boards, [[1.95, 2.5, 0.75, 2.2, 2]])
      side(bed, [inner, back], [east, back], heightAt(patio, [0, back]), boards, [[1.8, 1.9, 0.12, 2.15, 2]])
      side(bed, [east, back], [east, 0], [N, patio], brick, [[1.9, 1.2, 0.95, 2.05, 2]])

      // Gables over the lower roofs.
      const above = (u: number, p: number, q: number, planes: Plane[], foot: number) =>
        side(bed, [u, p], [u, q], planes, hung, [], foot)
      above(house, low, south, both, 2.7)
      above(court, mid, low, both, 2.95)
      above(wing, low, mid, both, 2.95)
      above(inner, back, low, both, 2.95)

      // Tiles, ridges and edges.
      const lip = 0.12,
        eave = 0.26
      const cover = (u0: number, u1: number, v0: number, v1: number, planes: Plane[]) =>
        roof(
          k,
          planes,
          [
            [u0, v0],
            [u1, v0],
            [u1, v1],
            [u0, v1],
          ],
          tiles,
          2
        )
      const verge = (p: Vec2, q: Vec2, planes: Plane[]) => barge(k, p, q, planes, 0.15, trim)
      cover(west - lip, house, south - eave, low + eave, near)
      cover(house - lip, court + lip, south - eave, eave, both)
      cover(court + lip, wing - lip, mid - eave, eave, [N, patio])
      cover(wing - lip, inner + lip, far - eave, eave, both)
      cover(inner + lip, east + lip, back - eave, eave, [N, patio])
      const top = heightAt(N, [0, ridge])
      const line = (u0: number, u1: number, y: number, v: number) =>
        crest(k, [u0, y, v], [u1, y, v], ridgeTile, 0.09)
      line(west - lip, house, heightAt(front, [0, nearRidge]), nearRidge)
      line(house - lip, court + lip, top, ridge)
      line(court, wing, heightAt(N, [0, low]), low)
      line(wing - lip, inner + lip, top, ridge)
      line(inner, east + lip, heightAt(N, [0, low]), low)
      verge([west - lip, low + eave], [west - lip, south - eave], near)
      verge([house - lip, eave], [house - lip, south - eave], both)
      verge([court + lip, south - eave], [court + lip, low], both)
      verge([wing - lip, low], [wing - lip, far - eave], both)
      verge([inner + lip, far - eave], [inner + lip, low], both)
      verge([east + lip, back - eave], [east + lip, eave], [N, patio])
      const drip = (p: Vec2, q: Vec2, plane: Plane) =>
        eaves(k, p, q, heightAt(plane, p), eave, '#3a3a3b', gutter)
      drip([east + lip, eave], [house - lip, eave], N)
      drip([house, low + eave], [west - lip, low + eave], front)
      drip([west - lip, south - eave], [court + lip, south - eave], S)
      drip([court + lip, mid - eave], [wing - lip, mid - eave], patio)
      drip([wing - lip, far - eave], [inner + lip, far - eave], S)
      drip([inner + lip, back - eave], [east + lip, back - eave], patio)
      for (const [u, v, y] of [
        [court + 0.08, mid - 0.1, 2.75],
        [inner + 0.1, far - 0.1, 2.65],
        [2.6, 0.09, 2.2],
      ])
        k.cyl(u, y / 2, -v, 0.045, 0.045, y, gutter, 8)

      garageAt(bed)
    })
    return true
  },
}

/** Brick to the height of the door, black boards above it, and an up-and-over door in a white frame. */
function garageAt(bed: Bed) {
  const { k } = bed
  const { west, east, south, north } = garage
  const split = 2.02
  const ring: Vec2[] = [
    [west, north],
    [west, south],
    [east, south],
    [east, north],
  ]
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % 4]
    side(bed, p, q, split, weathered)
    side(bed, p, q, [shed], boards, [], split)
  })
  facing(bed, ring[0], ring[1], (w) => {
    const [l, r] = [0.42, w - 0.42]
    k.box((l + r) / 2, 1.02, 0.02, r - l, 2.04, 0.06, white)
    panel(k, l + 0.09, r - 0.09, 0.02, 1.95, 0.055, flat('#1d1e20'))
    for (let y = 0.16; y < 1.9; y += 0.155) k.box((l + r) / 2, y, 0.06, r - l - 0.2, 0.05, 0.02, '#2b2c2f')
    k.box((l + r) / 2, 0.95, 0.08, 0.14, 0.04, 0.03, '#b9bab5')
  })
  roof(
    k,
    [shed],
    [
      [west - 0.1, south - 0.1],
      [east + 0.1, south - 0.1],
      [east + 0.1, north + 0.15],
      [west - 0.1, north + 0.15],
    ],
    'felt:#5a5c4c',
    2
  )
  const [a, b] = [heightAt(shed, [0, south - 0.1]), heightAt(shed, [0, north + 0.15])]
  k.box((west + east) / 2, a - 0.07, -(south - 0.1), east - west + 0.2, 0.13, 0.04, '#c9c6bc')
  k.box((west + east) / 2, b - 0.07, -(north + 0.15), east - west + 0.2, 0.13, 0.04, '#3a3a3b')
  for (const u of [west - 0.1, east + 0.1])
    k.box(u, (a + b) / 2 - 0.07, -(south + north + 0.05) / 2, 0.04, 0.15, north - south + 0.25, '#3a3a3b')
}
export default block
