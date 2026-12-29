import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { strip } from './madingleyRoad'
import { pave, type P3 } from './placeParts'
import { at, kerbR, yaw } from './places/plans/drummerStation'

// Drummer Street bus station, N Chadwick, 3 October 2020.
// https://www.geograph.org.uk/photo/6922945
// Metres along and across the station. The EA ground falls about 0.6 m
// along the yard. Keep the lip and all paint on that same terrain mesh.
const yard = -0.01
const blocks = 'wornFlags:#b5a799'
const tar = 'asphalt:#a29e96'
const drain = (s: number) => -2.37 + 0.0256 * (s - 14.5)
const first = 14,
  last = 66.42
const channel = (s: number, offset: number): Vec2 => [s, drain(s) + offset]
// Broken edge of the tarmac patch against the last courses of blocks.
// Share one outline so that the irregular cut never sits on top of them.
const repair: Vec2[] = [
  [6.8, -1.44],
  [6.84, -1.25],
  [6.9, -1.23],
  [6.86, -1.13],
  [6.92, -0.99],
  [6.87, -0.72],
  [6.9, -0.63],
  [6.76, -0.04],
  [6.79, 0.35],
  [6.69, 0.51],
  [6.69, 0.77],
  [6.52, 0.83],
  [6.3, 0.97],
  [6.18, 1.37],
  [6.38, 2.54],
  [6.68, 4.35],
  [6.5, kerbR(6.5)],
]

// Keep the original 3.6 m road under the junction with w3986788 and
// w847851244. Rise from beneath the crossing w465404855 to the first
// course of brick, leaving the old North Court paving under the camera.
function entrance(k: Kit) {
  const low = -0.027
  const a: Vec2 = [0.91, -1.68],
    b: Vec2 = [-0.2, 12.02]
  pave(k, [[-5.864, -3.497], a, b, [-1.07, 12.07], [-0.389, 1.76], [-6.827, -0.028]], low, tar)
  const p: P3 = [a[0], low, a[1]],
    q: P3 = [b[0], low, b[1]],
    r: P3 = [0, yard, 12.4],
    t: P3 = [3.2, yard, -1.3]
  k.tri(p, q, r, tar)
  k.tri(p, r, t, tar)
  pave(k, [[t[0], t[2]], [r[0], r[2]], ...repair.slice().reverse()], yard, tar)
}

// The foreground joints, projected onto the ground, repeat at about
// 115 mm across courses running 54° from the station axis. Scale the
// shared worn 600 × 450 mm paving to mimic the small, soft-edged blocks.
// Keep a single laying direction on both sides of the straight drain.
const bond = ([s, r]: Vec2): Vec2 => [3.2 * (0.588 * s + 0.809 * r), 3.9 * (0.588 * r - 0.809 * s)]
function apron(k: Kit) {
  // The far end follows the corner of Christ's Lane w4273290. Estimate
  // the return below the trees, clear of the trunk at (76.3, 8.95).
  const left: Vec2 = [first, -4.4],
    wall: Vec2 = [last, -3.35]
  pave(
    k,
    [
      left,
      [7.55, -4.28],
      ...repair,
      [66.9, kerbR(66.9)],
      [67.15, 11.71],
      [72, 10],
      [72, 6],
      [86.11, 5],
      [86.11, -0.02],
      [67.19, -3.22],
      wall,
      channel(last, 0.5),
      channel(first, 0.5),
    ],
    yard,
    blocks,
    bond
  )
  pave(
    k,
    [left, channel(first, -0.5), channel(last, -0.5), wall, [53.76, -4.7], [30, -4.7], [25.59, -4.45]],
    yard,
    blocks,
    bond
  )
}

// Two paler courses fall 10 mm towards the cast-iron inlets. Cut their
// openings out of the bed. The near grate is visible, the pitch estimated.
function drainage(k: Kit) {
  const bed = yard - 0.01
  const grate = 'grate:#645f53'
  function run(from: number, to: number, l: number, r: number, colour: string) {
    const point = (s: number, v: number): P3 => [
      s,
      Math.abs(v) > 0.16 || s === first || s === last ? yard : bed,
      drain(s) + v,
    ]
    const a = point(from, l),
      b = point(from, r),
      c = point(to, r),
      d = point(to, l)
    const uv = ([s, , z]: P3): Vec2 =>
      colour === grate ? [z - drain(s), s] : [2 * s, (z - drain(s)) * (0.45 / 0.16)]
    k.tri(a, b, c, colour, [uv(a), uv(b), uv(c)])
    k.tri(a, c, d, colour, [uv(a), uv(c), uv(d)])
  }
  const flags = 'flags:#e1ded4',
    centre = 'flags:#cfc9bf'
  run(first, last, -0.5, -0.48, 'flags:#64615a')
  run(first, last, 0.48, 0.5, 'flags:#64615a')
  const start = first + 0.48,
    end = last - 0.48
  for (const [a, b] of [
    [first, start],
    [start, end],
    [end, last],
  ]) {
    run(a, b, -0.48, -0.16, flags)
    run(a, b, 0.16, 0.48, flags)
  }
  run(first, start, -0.16, 0.16, centre)
  let s = start
  for (const inlet of [21.25, 33.45, 45.65, 57.85]) {
    run(s, inlet - 0.28, -0.16, 0.16, centre)
    run(inlet - 0.28, inlet + 0.28, -0.16, 0.16, grate)
    s = inlet + 0.28
  }
  run(s, end, -0.16, 0.16, centre)
  run(end, last, -0.16, 0.16, centre)
}

// The ochre hatch in front of the nearest stand and the separate return
// towards the entrance. Estimate the hidden edge behind the bus. The thin
// continuous line along the raised kerb belongs to the station painter.
function hatching(k: Kit) {
  const paint = 'marking:#bd902f'
  const line = (path: Vec2[], w: number, closed = false) =>
    strip(k, path, -w / 2, w / 2, -0.003, -0.003, paint, closed)
  const outline: Vec2[] = []
  for (const [i, width] of [0, 1.4, 2.53, 2.88, 2.92, 2.8, 2.52, 2.3, 1.88, 0].entries()) {
    const s = 16.9 - 0.62 * i,
      r = 4.58 + 0.86 * i
    const across = (d: number): Vec2 => [s - 0.812 * d, r - 0.585 * d]
    outline.push(across(width))
    if (width) line([across(0.05), across(width - 0.055)], 0.13)
  }
  line(outline, 0.1, true)
  line(
    [
      [9.78, 4.42],
      [8.39, 8.16],
      [8.23, 9.05],
      [8.23, 12.94],
    ],
    0.12
  )
}

export function drummerApron(k: Kit) {
  const [x, z] = at(0, 0)
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      entrance(k)
      apron(k)
      drainage(k)
      hatching(k)
    })
  )
}
