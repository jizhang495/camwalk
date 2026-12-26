import type { Vec2 } from '../../geo'
import {
  brown,
  concrete,
  dark,
  door,
  fill,
  front,
  paving,
  rail,
  section,
  shade,
  site,
  tiles,
  timber,
  type Cut,
  type Site,
} from '../regional/graftonParts'
import { flat } from '../regional/homeFinish'
import { along } from '../regional/wallFrame'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Grafton East car park, 876 spaces behind the shopping centre. Its open decks
// face East Road between bands of concrete and hung tiles, held by slanting
// steel posts, and cars climb inside the brick drum on Wellington Street.
// The advertisements for shops which have gone are left out as blank panels.
// The decks towards the Tea House are partly hidden, so their bands are estimates.
// https://www.geograph.org.uk/photo/6003601 (August 2018)
// https://www.geograph.org.uk/photo/8389328 (August 2026)
// https://www.geograph.org.uk/photo/8142791 (July 2025)
// https://www.geograph.org.uk/photo/8142785 (drum, July 2025)
const deckTop = 11.75
const asphalt = flat('#5a5954')
const steel = '#b9bab5'

const tiled = (out: number, y: number, inset: number, top: number): Cut[] => [
  [out, y, flat(timber)],
  [out, y + 0.18, flat('#3b3835')],
  [inset, top, tiles],
]
function east(s: Site, a: Vec2, b: Vec2) {
  const { k } = s
  const g = paving(s, a, b, 16)
  section(
    k,
    [a, b],
    [
      [-2.6, -0.3],
      [-2.6, 3.35, shade],
      [0.1, 3.3, flat('#8c8578')],
      [0.15, 4.35, concrete],
      [-1.4, 4.4, asphalt],
      [-1.4, 5.85, shade],
      [0.25, 5.8, flat('#8c8578')],
      [0.3, 6.75, concrete],
      [-1.4, 6.8, asphalt],
      [-1.4, 8.75, shade],
      ...tiled(1.15, 8.7, 0, 10.1),
      [-1.4, 10.15, asphalt],
      [-1.4, 11.45, shade],
      ...tiled(0.95, 11.35, -0.15, 12.75),
      [-0.45, 12.8, flat('#5d5853')],
      [-0.45, deckTop, concrete],
    ]
  )
  along(k, a, b, (w) => {
    const n = 8
    for (let i = 0; i <= n; i++) {
      const x = Math.min(w - 0.15, Math.max(0.15, (w * i) / n))
      k.box(x, 1.4, -1.2, 0.5, 4, 0.5, '#a89f8c')
      k.rod(x, 3.4, 0.28, x, 8.75, 1.12, 0.07, steel, 6)
      k.rod(x, 8.75, 1.12, x, 11.4, 0.92, 0.055, steel, 6)
      k.box(x, 7.8, -1.2, 0.3, 7.4, 0.3, '#8d8677')
    }
    // Blank boards where shops were advertised, and the rails of the decks.
    for (let i = 0; i < n; i++) {
      const x = (w * (i + 0.5)) / n
      k.box(x, 7.75, 0.86, w / n - 0.22, 1.35, 0.06, i % 2 ? '#2f5a63' : '#35505c', 0.155)
      k.box(x, 5.15, 0.42, w / n - 0.22, 0.85, 0.06, '#4d565a', 0.155)
    }
    for (const y of [4.8, 7.15]) k.box(w / 2, y, 0.1, w, 0.06, 0.06, steel)
    // Yellow beams which mark the headroom at the ways in and out.
    for (const [x, long] of [
      [12, 7],
      [21.5, 8],
    ]) {
      k.box(x, 3.05, 0.22, long, 0.22, 0.16, '#d5a829')
      for (let i = 0; i < 8; i++)
        k.box(x + (i - 3.5) * (long / 8), 2.72, 0.2, long / 16, 0.12, 0.06, i % 2 ? '#a63a32' : '#e8e6df')
    }
    for (const x of [1.2, w - 1.2]) k.box(x, g + 1.4, -0.5, 2.3, 3.4, 1.4, brown.tint)
  })
}
/** Upper decks over the brown ranges, behind slanting steel posts. */
function north(s: Site, a: Vec2, b: Vec2, foot: number) {
  const { k } = s
  section(
    k,
    [a, b],
    [
      [0, foot],
      [0, 8.9, brown],
      [0.7, 8.8, flat('#8c8578')],
      [0.75, 9.7, concrete],
      [-1, 9.75, asphalt],
      [-1, 11.4, shade],
      ...tiled(1.5, 11.25, 0, 12.75),
      [-0.4, 12.8, flat('#5d5853')],
      [-0.4, deckTop, concrete],
    ]
  )
  along(k, a, b, (w) => {
    const n = Math.round(w / 4.2)
    for (let i = 0; i <= n; i++) {
      const x = Math.min(w - 0.1, Math.max(0.1, (w * i) / n))
      k.rod(x, 8.85, 0.72, x, 11.3, 1.44, 0.06, '#4f5558', 6)
      k.box(x, 10.5, -0.8, 0.3, 1.9, 0.3, '#8d8677')
    }
    k.box(w / 2, 10.2, 0.62, w, 0.06, 0.06, '#4f5558')
  })
}
function drum(s: Site, path: Vec2[]) {
  const { k } = s
  const top = 11.6
  for (let i = 0; i < path.length - 1; i++)
    front(s, path[i], path[i + 1], { brick: brown, top }, (w) => {
      const g = paving(s, path[i], path[i + 1], w / 2)
      k.box(w / 2, top - 0.12, 0.02, w + 0.04, 0.1, 0.06, '#8a6a4e')
      k.box(w / 2, top + 0.03, -0.14, w + 0.08, 0.1, 0.42, '#a79a84')
      k.at(0, 0, -0.15, 0, () => rail(k, w, top + 0.05, 0, 1.05, '#c3c8c8', 1.6))
      if (i === path.length - 2) {
        door(k, 9, 1, g, 2.2, '#3f3431')
        k.box(3, 3.6, 0.03, 0.7, 0.22, 0.05, '#e6e6e2')
      }
    })
}

function lamps(k: Kit, places: Vec2[]) {
  for (const [x, z] of places) {
    k.cyl(x, deckTop + 2.6, z, 0.06, 0.09, 5.2, '#a9afb0', 8)
    k.box(x, deckTop + 5.2, z, 1.9, 0.07, 0.07, '#a9afb0')
    for (const e of [-1, 1]) k.box(x + e * 0.95, deckTop + 5.17, z, 0.5, 0.1, 0.24, '#c6cacb')
  }
}

export default {
  id: 'r546315',
  name: 'Grafton East car park',
  aliases: ['Grafton East', 'Grafton Centre car park'],
  view: [1262, -345, 1236.6, -354, 7],
  mass(k, b) {
    const p = b.points,
      well = b.holes?.[0]
    if (p.length !== 18 || !well) return false
    const s = site(k, b)
    east(s, p[5], p[6])
    front(s, p[6], p[7], { brick: brown, top: 12.7, coping: '#a79a84' })
    // The outline has seven sides round the ramp. Draw it as the circle that it is.
    const [cx, cz] = [1218.05, -382.9]
    const angle = ([x, z]: Vec2) => Math.atan2(z - cz, x - cx)
    const from = angle(p[8]),
      to = angle(p[14])
    const sweep = ((from - to) % (2 * Math.PI)) + (from < to ? 2 * Math.PI : 0)
    const n = 18
    const round = Array.from({ length: n - 1 }, (_, i): Vec2 => {
      const t = from - (sweep * (i + 1)) / n
      return [cx + 11.05 * Math.cos(t), cz + 11.05 * Math.sin(t)]
    })
    const ramp = [p[7], p[8], ...round, p[14], p[15]]
    drum(s, ramp)
    north(s, p[15], p[17], 6)
    north(s, p[17], p[0], 9.5)
    for (let i = 0; i < 5; i++)
      front(s, p[i], p[i + 1], { brick: brown, base: 4, top: 12.75, coping: '#a79a84' })
    const edge = [...p.slice(0, 7), ...ramp, p[17]]
    fill(k, edge, deckTop, asphalt, false, [well])
    // The well of the ramp is open to the sky.
    const inside = well.slice().reverse()
    inside.forEach((a, i) => {
      const c = inside[(i + 1) % inside.length]
      const out = (a[0] - cx) * -(c[1] - a[1]) + (a[1] - cz) * (c[0] - a[0])
      const [u, v] = out < 0 ? [a, c] : [c, a]
      front(s, u, v, { brick: concrete, base: 0, top: deckTop + 0.9 })
      front(s, v, u, { brick: concrete, base: deckTop, top: deckTop + 0.9 })
    })
    fill(k, well, 0.3, flat('#55554f'))
    // Bays along both sides of the open deck.
    k.at(1170, deckTop + 0.012, -353.5, 0.064, () => {
      for (const z of [-13.2, -3.4, 5])
        for (let i = 0; i < 24; i++) k.box(-31 + i * 2.5, 0.004, z, 0.1, 0.012, 4.6, '#dcdcd6')
    })
    lamps(k, [
      [1150, -352],
      [1180, -354],
      [1210, -356],
      [1229, -349],
    ])
    k.at(1210, 0, -344.5, 0.064, () => {
      k.box(0, deckTop + 1.4, 0, 6, 2.8, 3, brown.tint)
      k.box(0, deckTop + 2.86, 0, 6.3, 0.12, 3.3, dark)
    })
    return true
  },
} satisfies BuildingDetail
