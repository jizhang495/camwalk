import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { absolute, later, rigid, type Kit } from '../kit'
import { homePlans, toWorld } from './homePlan'
import { kerbPosts, type KerbPost } from './vergePlan'

// Telegraph poles and street lamps, drawn after those of Langham Road in
// https://www.geograph.org.uk/photo/4759073 (7 December 2015) and
// https://www.geograph.org.uk/photo/6741957 (30 January 2021).
const steel = '#98a1a4',
  iron = '#33363a',
  timber = ['#6b5744', '#5f4e3e', '#75604b'],
  wire = '#34373a'
const reach = 23
/** Ring which carries the wires, measured down from the top of each pole. */
const ringHeight = (height: number) => height - 0.38

/** Everything on posts beside one mapped segment. */
export function paintPosts(k: Kit, id: string, index: number) {
  kerbPosts.forEach((post, i) => {
    if (post.way !== id || post.segment !== index) return
    const [x, z] = post.at
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, post.yaw, () => (post.kind === 'pole' ? timberPole(k, i, post.height) : lamp(k, post)))
    )
    if (post.kind === 'pole') absolute(k, () => later(k, () => wires(k, post)))
  })
}

export function timberPole(k: Kit, i: number, tall: number) {
  const ring = ringHeight(tall)
  k.cyl(0, tall / 2 - 0.1, 0, 0.098, 0.14, tall + 0.2, timber[i % timber.length], 10)
  k.cyl(0, tall + 0.02, 0, 0.1, 0.105, 0.05, iron, 10)
  // Steps for the engineer, out of reach from the ground.
  for (let j = 0; 3.1 + j * 0.42 < ring - 0.9; j++)
    k.rod(0, 3.1 + j * 0.42, 0, j % 2 ? 0.27 : -0.27, 3.1 + j * 0.42, 0, 0.011, iron, 5)
  k.box(0.02, 1.7, -0.13, 0.12, 0.09, 0.02, '#d9d7cf')
  // Steel sleeve over the cable where it goes underground.
  k.rod(0, 0, 0.145, 0, 2.6, 0.125, 0.022, '#6f7678', 6)
  k.cyl(0, ring, 0, 0.17, 0.17, 0.035, iron, 10)
  for (const [u, v] of [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ]) {
    k.rod(u * 0.1, ring, v * 0.1, u * 0.27, ring + 0.02, v * 0.27, 0.014, iron, 5)
    k.cyl(u * 0.27, ring + 0.06, v * 0.27, 0.036, 0.045, 0.12, iron, 7)
  }
  k.box(-0.13, ring - 0.36, 0, 0.09, 0.34, 0.13, iron)
}

export function lamp(k: Kit, { side, kind, height: top }: Pick<KerbPost, 'side' | 'kind' | 'height'>) {
  k.cyl(0, 0.6, 0, 0.066, 0.07, 1.24, steel, 10)
  k.cyl(0, (top + 1.2) / 2, 0, 0.036, 0.046, top - 1.2, steel, 10)
  // The head reaches over the road.
  const over = (v: number) => -side * v
  k.box(0, top + 0.02, over(0.3), 0.17, 0.075, 0.74, '#a9b1b2')
  k.box(0, top - 0.025, over(0.38), 0.12, 0.02, 0.46, '#e8e6da')
  k.cyl(0, top + 0.09, over(0.12), 0.03, 0.03, 0.07, iron, 7)
  if (kind !== 'limit') return
  const print = { border: false, height: 1.05, weight: 700, font: 'Arial, sans-serif', pixelsPerMetre: 720 }
  for (const turn of [-1, 1])
    k.at(turn * 0.052, 2.55, 0, (turn * Math.PI) / 2, () => {
      k.cyl(0, 0, 0.006, 0.155, 0.155, 0.012, '#b3231f', 20, Math.PI / 2)
      k.cyl(0, 0, 0.0095, 0.117, 0.117, 0.012, '#eceae2', 20, Math.PI / 2)
      k.sign(0, 0, 0.018, 0.2, 0.11, '20', 'transparent', '#1f2022', 0, print)
    })
}

type V = [number, number, number]
/** Slack wire in straight pieces. */
function hung(k: Kit, a: V, b: V, thick: number) {
  const long = Math.hypot(b[0] - a[0], b[2] - a[2]),
    pieces = Math.max(2, Math.round(long / 9)),
    sag = long * 0.016
  const at = (i: number): V => {
    const t = i / pieces
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t - 4 * t * (1 - t) * sag,
      a[2] + (b[2] - a[2]) * t,
    ]
  }
  for (let i = 0; i < pieces; i++) k.rod(...at(i), ...at(i + 1), thick, wire, 3)
}

type WireSupport = Pick<KerbPost, 'at' | 'height'>
const head = ({ at: [x, z], height }: WireSupport, [u, v]: Vec2): V => {
  const d = Math.hypot(u - x, v - z)
  return [x + ((u - x) / d) * 0.24, terrainHeight(x, z) + ringHeight(height) + 0.05, z + ((v - z) / d) * 0.24]
}
/** A telephone drop from a pole to the nearest eaves. Both heights are absolute. */
export function serviceWire(k: Kit, post: WireSupport, home: Vec2, height: number) {
  hung(k, head(post, home), [home[0], height, home[1]], 0.006)
}
function* wires(k: Kit, post: KerbPost) {
  // One to the eaves of each home on the street within reach, at its open corner.
  const { way, at } = post
  const [x, z] = at
  const place = { west: x - reach, east: x + reach, north: z - reach, south: z + reach }
  yield* homePlans.prepare(place)
  for (const p of homePlans.near(place)) {
    if (p.way.id !== way) continue
    const home = toWorld(p.frame, [p.side > 0 ? p.wide - 0.3 : 0.3, -0.04])
    if (Math.hypot(home[0] - x, home[1] - z) > reach) continue
    serviceWire(k, post, home, p.datum + p.eaves - 0.16)
  }
  // And one on to the next pole.
  const row = kerbPosts.filter((p) => p.way === way && p.kind === 'pole'),
    next = row[row.findIndex((p) => p.at === at) + 1]
  if (next) hung(k, head(post, next.at), head(next, at), 0.008)
}
