import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { brick, dark, stone } from '../burrellsParts'
import type { Place } from '../placePainters'
import { along, shrub, type P3 } from '../placeParts'
import { bridgeAt, brook, parapets, piers } from './plans/burrellsBrook'

// Bin Brook at Burrell's Field. Pools, gravel riffles and waterside plants in
// Trinity Fellows' Garden, Nature in Cambridgeshire 33 (1991), pp. 16–17.
// https://www.natureincambridgeshire.org.uk/volumes/nature-in-cambs-vol-33-1991.pdf#page=19
// Trinity, 28 October 2024 and 27 January 2026. The woodland walk crosses
// the brook. The September 2025 view shows mature trees and grassy margins.
// https://www.trin.cam.ac.uk/news/celebrating-trinitys-new-orchard/
// https://www.trin.cam.ac.uk/news/its-official-otters-are-at-trinity/
// Bridge from the garden, 28 December 2000 and on the deck, 10 November 2011.
// https://www.cambridge2000.com/cambridge2000/html/0012/PC282995.html
// https://www.geograph.org.uk/photo/3024705
// The plan estimates the reaches beyond the surveyed bends. Plant positions,
// bank relief, pier dimensions and board spacing are estimates too.

type Section = (typeof brook)[number]
const water = -0.025
const ground = (at: Vec2, h: number): P3 => [at[0], h, at[1]]

// The terrain has no cut for the stream. Build up the two banks above
// the water, falling away under the decks and back into the lawn.
function profile({ at, half, rise }: Section) {
  const side = (s: number) => [
    ground(at(s * half * 0.72), water),
    ground(at(s * half), water),
    ground(at(s * (half + 0.14)), rise * 0.25),
    ground(at(s * (half + 0.4)), rise),
    ground(at(s * (half + 0.96)), -0.037),
  ]
  return [...side(-1).reverse(), ...side(1)]
}

const turf = 'grass:#83984f',
  soil = 'aggregate:#806547',
  mud = 'aggregate:#635440',
  shallows = 'water:#3f5541'
const finishes = [turf, soil, mud, shallows, 'water:#3c5b50', shallows, mud, soil, turf]

function reach(k: Kit, a: Section, b: Section) {
  const p = profile(a),
    q = profile(b)
  for (const [i, tint] of finishes.entries()) {
    k.tri(p[i], p[i + 1], q[i + 1], tint)
    k.tri(p[i], q[i + 1], q[i], tint)
  }
}

const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]

// Clumps of sedge in the damp silt. Leave open water at both crossings
// and show a few of the larger stones where the channel narrows.
function margins(k: Kit, a: Section, b: Section, i: number) {
  if (!a.rise || !b.rise) return
  const tints = ['#7f9855', '#a6a35e', '#6f8941', '#adac76']
  for (let j = 0; j < 4; j++) {
    const t = (j + 0.36 + 0.19 * Math.cos(i + j)) / 4
    const s = (i + j) % 3 ? 1 : -1
    const [x, z] = mix(a.at(s * (a.half + 0.14)), b.at(s * (b.half + 0.14)), t)
    const h = 0.25 * (a.rise * (1 - t) + b.rise * t)
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, h - 0.035, z], 0.53 + 0.19 * Math.sin(i + j * 3), 0.61, tints[(i + j) % 4], {
        cards: 8,
        seed: x,
        spikes: j === 2,
      })
    )
  }
  if (b.half > 0.85 || b.half >= a.half || b.half < 0.7) return
  for (let j = 0; j < 6; j++) {
    const r = (j - 2.5) * 0.27
    const [x, z] = mix(a.at(r), b.at(r), 0.81 + 0.085 * Math.sin(2 * j + i))
    const radius = 0.085 + 0.025 * (j % 3)
    k.ball(x, water - 0.015, z, radius, 0.057, radius * 0.83, j % 2 ? 'stone:#82796a' : 'stone:#a6977f')
  }
}

const place: Place = {
  // Use the dark parapets below in place of the generic steel rails.
  ribbon(k, _f, _index, { d }) {
    const deck = (a: number, b: number, h: number, finish: string) =>
      k.convexGround([bridgeAt(a, -1.12), bridgeAt(a, 1.12), bridgeAt(b, 1.12), bridgeAt(b, -1.12)], h, finish)
    deck(0, d, 0.023, 'wood:#534c43')
    const n = Math.round(d / 0.18)
    for (let i = 0; i < n; i++)
      deck((i * d) / n, ((i + 1) * d) / n - 0.009, 0.031, i % 3 ? 'wood:#a39784' : 'wood:#9a8e7c')
  },
  *paint(k) {
    for (let i = 1; i < brook.length; i++) {
      terrain(k, () => {
        reach(k, brook[i - 1], brook[i])
        margins(k, brook[i - 1], brook[i], i)
      })
      if (i % 4 === 0) yield
    }
    yield
    for (const line of parapets)
      along(k, line, 2.5, (w) => {
        k.box(0, 0.01, 0, w, 0.12, 0.14, 'wood:#675d51')
        k.box(0, 0.5, 0, w, 0.86, 0.06, dark)
        k.box(0, 1.1, 0, w + 0.02, 0.12, 0.22, 'wood:#8b8272')
        for (const s of [-1, 0, 1]) k.box((s * w) / 2.4, 0.98, 0, 0.07, 0.16, 0.07, dark)
      })
    for (const line of piers)
      along(k, line, 1, (w) => {
        k.box(0, 0.6, 0, w, 1.4, 0.5, brick)
        k.box(0, 1.34, 0, w + 0.14, 0.12, 0.62, stone)
      })
    yield
    for (const [x, z, size] of [
      [-708.7, -224.8, 1.1],
      [-688.2, -238.1, 1.45],
      [-681.6, -250.5, 1.2],
      [-663.8, -267.1, 1.3],
      [-630.6, -288, 0.9],
      [-625.2, -293.8, 1.2],
      [-632.4, -289.6, 1],
      [-622.6, -296, 1],
      [-645.4, -302.2, 1],
      [-622.4, -308.4, 1.1],
      [-638.8, -284, 0.8],
      [-650.4, -293.2, 1],
      [-605.2, -303.6, 1.4],
      [-598.1, -309.8, 1.2],
      // The downstream bend disappears behind low branches and sedge.
      [-588.4, -319.5, 1.1],
      [-586.5, -324.7, 1.35],
      [-584.1, -322.7, 1.25],
      [-583.2, -325.6, 1.25],
      [-581.6, -325.3, 1.55],
      [-582.3, -326.4, 1.4],
    ]) {
      shrub(k, x, z, size, ['#5d7f45', '#7d7443', '#4f7038'][Math.round(Math.abs(z)) % 3])
      yield
    }
  },
}
export default place
