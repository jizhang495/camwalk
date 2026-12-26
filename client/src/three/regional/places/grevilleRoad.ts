import { terrain, type Kit } from '../../kit'
import { paintAvenueTree } from '../avenueTrees'
import { paintGrevilleRoofs } from '../grevilleRoofs'
import type { Place } from '../placePainters'
import { boardFence, lampColumn } from '../placeParts'
import { avenue, fences, heading, kerb, lamps, on, posts, type Spot } from './plans/grevilleRoad'

// Street furniture and markings of Greville Road, after these photographs:
//   https://www.geograph.org.uk/photo/6317059 (8 November 2019), fences at the
//   east end, posts, maples and yellow lines on the north side
//   https://www.geograph.org.uk/photo/6938570 (20 August 2021), yellow lines on
//   the south side and the white line of the parking bay on the north side
//   Mill Road History Society, building report on Greville Road, April 2024,
//   first picture and figures 19 and 27, posts and lamps
// Places and heights of the maples: Environment Agency 1 m height survey of
// 11 December 2019, moved on to the verges and made one metre taller, because
// bare twigs hardly show in it. avenueTrees.ts draws them. The plots are 158 feet deep in the plan of 1935
// (figure 8), and the survey shows hedges and fences there. Estimated: the ends of the verges, the lamps
// and where the lines stop.
const yellow = 'marking:#cbb057',
  white = 'marking:#dedcd2',
  oak = ['#776b59', '#82755f', '#6c6252'],
  red = '#a5352b'

/** Thin line on the road along one segment. */
function line(k: Kit, segment: number, from: number, to: number, r: number, wide: number, finish: string) {
  const n = Math.max(1, Math.ceil((to - from) / 6))
  for (let i = 0; i < n; i++) {
    const at = (j: number, off: number): [number, number, number] => {
      const [x, z] = on([segment, from + ((to - from) * j) / n, r + off])
      return [x, -0.003, z]
    }
    const [a, b, c, d] = [at(i, -wide / 2), at(i, wide / 2), at(i + 1, wide / 2), at(i + 1, -wide / 2)]
    k.tri(a, b, c, finish)
    k.tri(a, c, d, finish)
  }
}
/** Stands upright with X along the road and Z to the right of it. */
function stand(k: Kit, spot: Spot, paint: () => void) {
  const [x, z] = on(spot),
    [dx, dz] = heading(spot[0])
  terrain(k, () => k.at(x, 0, z, Math.atan2(-dz, dx), paint))
}
/** Oak post with a pointed top and two red bands. */
function post(k: Kit, i: number) {
  const tint = oak[(i * 5) % 3]
  k.box(0, 0.38, 0, 0.145, 0.96, 0.145, tint)
  const [h, low, top] = [0.0725, 0.86, 0.95]
  for (const [x, z] of [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ]) {
    const at = (s: number): [number, number, number] => [h * (x - z * s), low, h * (z + x * s)]
    k.tri(at(1), at(-1), [0, top, 0], tint)
  }
  for (const y of [0.735, 0.8]) k.box(0, y, 0, 0.151, 0.022, 0.151, red)
}

const place: Place = {
  *paint(k) {
    // Double yellow lines on the south side, and on the north side near Coleridge Road.
    for (const [segment, side, from, to] of [
      [1, 1, 96, 146.2],
      [2, 1, 0, 151.1],
      [3, 1, 0, 51],
      [3, -1, 4, 51],
    ]) {
      terrain(k, () => {
        for (const inset of [0.12, 0.23]) line(k, segment, from, to, side * (kerb - inset), 0.05, yellow)
      })
      yield
    }
    // White line along the parking bay on the north side.
    for (const [from, to] of [
      [28, 41],
      [55.4, 71],
      [76.4, 93],
      [103, 120],
    ])
      terrain(k, () => {
        for (let s = from; s + 1 <= to; s += 1.5) line(k, 2, s, s + 1, -0.95, 0.09, white)
      })
    yield
    // Dashes along the middle of the east end, November 2019.
    terrain(k, () => {
      for (let s = 1; s + 2 <= 47; s += 5) line(k, 3, s, s + 2, 0, 0.1, white)
      for (let s = 118; s + 2 <= 151; s += 5) line(k, 2, s, s + 2, 0, 0.1, white)
    })
    yield* paintGrevilleRoofs(k)
    for (const tree of avenue) {
      paintAvenueTree(k, tree)
      yield
    }
    for (const [i, p] of posts.entries()) {
      stand(k, p, () => post(k, i))
      if (i % 24 === 23) yield
    }
    for (const p of lamps)
      terrain(k, () => {
        // The arm reaches over the road.
        const [x, z] = on(p),
          [dx, dz] = heading(p[0]),
          side = Math.sign(p[2])
        lampColumn(k, x, z, Math.atan2(dz * side, -dx * side), 6)
      })
    yield
    boardFence(k, fences.north, 1.8, '#5d5145')
    yield
    boardFence(k, fences.south, 1.8, '#6a5a49')
    for (const [line, tint] of [
      [fences.northEnd, '#75634f'],
      [fences.southEnd, '#6c5d4c'],
    ] as const)
      for (const [i, b] of line.slice(1).entries()) {
        yield
        boardFence(k, [line[i], b], 1.7, tint)
      }
  },
}
export default place
