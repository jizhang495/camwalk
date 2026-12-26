import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, type Item } from './catharineParts'
import { sashes } from './castleStreetHouses'
import { ridged } from './clareCourtParts'
import { door } from './clareDoor'
import { lights, stack, type Bands, type Site } from './gwydirParts'
import { coat, dim, type Point } from './homeFinish'

// Nos. 10, 12 and 14 to 20 Castle Street, east side, and Hillside behind Chesterton Lane.
export const streetRed = coat('brick:#a16b54'),
  greyBuff = coat('gault:#a39880'),
  tenBuff = coat('gault:#b3a688'),
  hillGrey = coat('gault:#98948a'),
  nightSlate = coat('slate:#54565b'),
  paleBand = '#cdc2ab',
  soot = '#2a2b2d'

type Bay = {
  ring: [Vec2, Vec2, Vec2, Vec2]
  floors: [number, number][]
  top: number
  bands: Bands
  stone?: string
}
/** Canted bay with stone bands at every sill and head, a moulded cornice and a small slate roof. */
export function cantedBay(k: Kit, s: Site, { ring, floors, top, bands, stone = paleBand }: Bay) {
  for (let i = 0; i < 3; i++) {
    const [a, b] = [ring[i], ring[i + 1]],
      n = Math.hypot(b[0] - a[0], b[1] - a[1])
    const wide = i === 1 ? Math.min(1.25, n - 0.5) : Math.max(0.42, n - 0.62)
    side(k, s, a, b, {
      tops: top,
      bands,
      items: floors.map(([low, high]) => sashes(n / 2, wide, low, high, { lights: 1, rows: 1, head: 'none' })),
    }, () => {
      for (const [low, high] of floors)
        for (const [v, h] of [[low - 0.1, 0.14], [high + 0.1, 0.2]]) k.box(n / 2, v, 0.02, n + 0.04, h, 0.1, stone) // prettier-ignore
      for (const [v, o] of [[top - 0.24, 0.06], [top - 0.1, 0.12], [top + 0.03, 0.19]]) // prettier-ignore
        k.box(n / 2, v, o / 2, n + 1.1 * o, 0.14, 0.1 + o, v > top ? soot : dim(stone, 0.72))
    }) // prettier-ignore
  }
  const grow = 0.16,
    m = (ring[0][0] + ring[3][0]) / 2
  const low = ring.map(([x, z], i): Point => [x + Math.sign(x - m) * grow, top + 0.1, z + (i % 3 ? grow : 0)])
  const back = ring[0][1]
  const [h0, h1]: Point[] = [ring[1], ring[2]].map(([x]) => [x, top + 0.62, back])
  plane(k, s, nightSlate, top, low[1], low[2], h1, h0)
  plane(k, s, nightSlate, top, low[0], low[1], h0)
  plane(k, s, nightSlate, top, low[2], low[3], h1)
}

/** Nos. 14 to 20, four houses with one bay each. The bays stand in mirrored pairs. */
export function fourHouses(k: Kit, s: Site) {
  const { ring: p, width: w } = s,
    unit = w / 4
  const bays = [0, 4, 8, 12].map((i) => [p[i], p[i + 1], p[i + 2], p[i + 3]] as [Vec2, Vec2, Vec2, Vec2])
  const doors = [4.95, unit * 2 - 4.95, unit * 2 + 4.95, w - 4.95]
  const base = s.grade(w / 2, 1.4) + 0.3,
    eaves = base + 9.35,
    deep = 8.45
  const bands: Bands = [
      [base + 0.1, coat('brick:#8a5746')],
      [99, streetRed],
    ],
    rearBands: Bands = [[99, greyBuff]]
  const front: Item[] = [],
    rear: Item[] = []
  bays.forEach((ring, i) => {
    const y = s.grade((ring[0][0] + ring[3][0]) / 2, 1.4) + 0.3,
      m = (ring[0][0] + ring[3][0]) / 2,
      d = doors[i]
    front.push(
      sashes(m, 1.05, base + 7.0, base + 8.65, { lights: 1, rows: 1, head: 'painted' }),
      sashes(d, 0.95, base + 7.0, base + 8.65, { lights: 1, rows: 1, head: 'painted' }),
      sashes(d, 0.95, base + 3.85, base + 5.6, { lights: 1, rows: 1, head: 'painted' }),
      {
        from: d - 0.52,
        to: d + 0.52,
        low: s.grade(d, 0.4) + 0.16,
        top: y + 2.65,
        deep: 0.3,
        paint: (kit, o) => {
          door(kit, o, { paint: ['#26364a', '#3a2723', '#24382f', '#26364a'][i], over: 0.45 })
          kit.box(o.x, o.top + 0.14, 0.03, 1.5, 0.28, 0.12, paleBand)
          kit.box(o.x, o.top + 0.33, 0.07, 1.62, 0.1, 0.22, paleBand)
          for (const t of [-1, 1])
            kit.box(o.x + t * 0.632, (o.low + o.top) / 2, 0.02, 0.2, o.top - o.low, 0.08, paleBand)
        },
      }
    )
    cantedBay(k, s, { ring, floors: [[y + 0.75, y + 2.6], [base + 3.8, base + 5.55]], top: base + 6.3, bands }) // prettier-ignore
    const c = w - (i + 0.5) * unit
    for (const [low, high] of [[0.95, 2.55], [3.9, 5.5], [7.0, 8.4]]) // prettier-ignore
      for (const t of [-1.45, 1.45]) {
        if (low < 1 && t > 0) continue
        rear.push(sashes(c + t, 1.0, base + low + 0.35, base + high + 0.35, { lights: 2 }))
      }
    rear.push({ from: c + 0.95, to: c + 1.9, top: base + 2.75, deep: 0.12, paint: (kit, o) => door(kit, o, { paint: '#39423f', kind: 'glazed', over: 0.35 }) }) // prettier-ignore
  })
  side(k, s, p[19], p[16], { tops: eaves, bands, items: front }, (n) => {
    for (const v of [6.75, 8.75]) k.box(n / 2, base + v, 0.0, n, 0.16, 0.07, paleBand)
    for (const [v, o] of [[8.98, 0.05], [9.12, 0.11], [9.26, 0.18]]) k.box(n / 2, base + v, o / 2, n, 0.13, o + 0.04, dim(streetRed.tint, 0.85)) // prettier-ignore
  }) // prettier-ignore
  side(k, s, p[17], p[18], { tops: eaves, bands: rearBands, items: rear })
  side(k, s, p[16], p[17], { tops: eaves, bands: rearBands, items: [sashes(4.2, 0.8, base + 4.2, base + 5.6), sashes(4.2, 0.8, base + 7.2, base + 8.5)] }) // prettier-ignore
  side(k, s, p[18], p[19], { tops: eaves, bands: rearBands, items: [sashes(4.2, 0.8, base + 4.2, base + 5.6)] })
  ridged(k, s, { from: 0, to: w, near: 0, far: -deep, at: -4.35, eaves, ridge: base + 12.3, hips: [2.2, 2.2], over: [0.24, 0.24], out: 0.3, paint: nightSlate, trim: '#d9d3c4', gutter: soot, cap: '#4a4b50' }) // prettier-ignore
  stack(k, {
    x: w / 2,
    z: -4.3,
    wide: 1.1,
    long: 2.3,
    low: base + 11.2,
    top: base + 14.0,
    pots: 6,
    brick: streetRed,
  })
  for (const x of [unit, w - unit]) stack(k, { x, z: -4.3, wide: 0.7, long: 1.5, low: base + 11.4, top: base + 13.4, pots: 4, brick: streetRed }) // prettier-ignore
  for (const x of [unit, w - unit]) downpipe(k, x, s.grade(x, 0.2), eaves - 0.2, 0.08, soot, 0.045)
}

/** No. 12. The shop front has no name on it. */
export function numberTwelve(k: Kit, s: Site) {
  const { ring: p } = s,
    y = s.grade(3.9, 0.8) + 0.12,
    bands: Bands = [[99, greyBuff]],
    l = 1.45,
    r = p[0][0],
    back = p[4][1],
    high = y + 5.75
  side(k, s, [l, 0], [r, 0], {
    tops: high,
    bands,
    items: [sashes(1.25, 1.0, y + 3.45, y + 5.0), sashes(3.65, 1.0, y + 3.45, y + 5.0), {
      from: 0.2,
      to: 4.7,
      low: y - 0.02,
      top: y + 2.75,
      deep: 0.14,
      paint: (kit, o) => {
        const tint = '#30424a'
        lights(kit, { ...o, x: o.x - 0.62, w: 3.2, low: o.low + 0.62, top: o.top - 0.42 }, { frame: tint, parts: 3, transom: o.top - 0.95 }) // prettier-ignore
        kit.box(o.x - 0.62, o.low + 0.3, -0.1, 3.2, 0.62, 0.12, tint)
        door(kit, { ...o, x: o.x + 1.62, w: 1.0, top: o.top - 0.42 }, { paint: tint, frame: tint, kind: 'glazed', over: 0.3 }) // prettier-ignore
        kit.box(o.x, o.top - 0.2, -0.03, 4.5, 0.42, 0.2, tint)
        kit.box(o.x, o.top + 0.04, 0.05, 4.7, 0.08, 0.34, dim(tint, 0.8))
        for (const x of [-2.2, 1.06, 2.2]) kit.box(o.x + x, (o.low + o.top) / 2, -0.03, 0.14, o.top - o.low, 0.2, tint)
      },
    }],
  }) // prettier-ignore
  side(k, s, [r, 0], p[1], { tops: high, bands, items: [sashes(3.2, 0.9, y + 3.5, y + 5.0), sashes(9.4, 0.9, y + 3.5, y + 5.0), sashes(9.4, 0.9, y + 1.0, y + 2.5)] }) // prettier-ignore
  side(k, s, [l, back], [l, 0], { tops: high, bands, base: y + 4 })
  // A narrow lower part on the uphill side.
  const lean: Vec2[] = [
    [0, y + 4.35],
    [l, y + 4.95],
  ]
  side(k, s, [0, 0], [l, 0], { tops: lean, bands, items: [{ from: 0.25, to: 1.2, top: y + 2.35, deep: 0.14, paint: (kit, o) => door(kit, o, { paint: '#2c3f36', over: 0.35 }) }] }) // prettier-ignore
  side(k, s, p[4], p[5], { tops: y + 4.35, bands })
  plane(k, s, nightSlate, y + 4.35, [-0.15, y + 4.3, 0.12], [l, y + 4.96, 0.12], [l, y + 4.96, back], [-0.15, y + 4.3, back]) // prettier-ignore
  k.box(-0.18, y + 4.28, back / 2, 0.1, 0.1, -back, soot)
  // The rear half is wider.
  side(k, s, p[1], p[2], { tops: high, bands, items: [sashes(1.9, 1.0, y + 3.5, y + 5.0), sashes(5.2, 1.0, y + 3.5, y + 5.0), sashes(5.2, 1.0, y + 1.0, y + 2.6), { from: 1.4, to: 2.4, top: y + 2.4, deep: 0.12, paint: (kit, o) => door(kit, o, { paint: '#39423f', over: 0.3 }) }] }) // prettier-ignore
  side(k, s, p[2], p[3], { tops: high, bands, items: [sashes(2.9, 0.9, y + 3.5, y + 5.0)] })
  side(k, s, p[3], [l, p[3][1]], { tops: high, bands })
  const roof = { paint: nightSlate, trim: '#d9d3c4', gutter: soot, cap: '#4a4b50', turn: true }
  ridged(k, s, { ...roof, from: back - 1.6, to: 0, near: r - 0.03, far: l, eaves: high, ridge: y + 7.75, hips: [2, 2.4], over: [0, 0.22], out: 0.22 }) // prettier-ignore
  ridged(k, s, { ...roof, from: p[2][1], to: back, near: p[1][0], far: p[2][0], at: 2.7, eaves: high, ridge: y + 7.3, hips: [3.2, 2.2], over: [0.22, 0.12], out: 0.22 }) // prettier-ignore
  stack(k, { x: 3.9, z: back - 0.4, wide: 1.0, long: 0.6, low: y + 7, top: y + 9.1, pots: 2, brick: greyBuff })
}

/** No. 10, Hanover House, with its gable to the street. */
export function numberTen(k: Kit, s: Site) {
  const { ring: p, width: w } = s,
    y = s.grade(w / 2, 0.8) + 0.2,
    eaves = y + 5.7,
    crest = y + 8.6,
    mid = 4.65,
    bands: Bands = [[99, tenBuff]]
  const window = (at: number, low: number, top: number, wide = 1.05) => sashes(at, wide, y + low, y + top)
  side(k, s, p[3], p[0], {
    tops: [[0, eaves], [mid, crest], [w, eaves]],
    bands,
    items: [
      window(1.5, 0.85, 2.6),
      window(7.8, 0.85, 2.6),
      window(3.35, 0.85, 2.6),
      ...[1.5, mid, 7.8].map((x) => window(x, 3.6, 5.15)),
      window(mid, 6.1, 7.3, 0.85),
      { from: 5.2, to: 6.25, top: y + 2.6, deep: 0.2, paint: (kit, o) => door(kit, o, { paint: '#28394c', over: 0.42 }) },
    ],
  }, (n) => {
    k.box(n / 2, y + 3.2, 0.0, n, 0.16, 0.06, paleBand)
    k.box(5.72, y + 2.95, 0.12, 1.5, 0.1, 0.34, paleBand)
  }) // prettier-ignore
  const flank = [2.2, 5.6, 9.0].flatMap((x) => [window(x, 0.95, 2.5, 0.95), window(x, 3.6, 5.05, 0.95)])
  side(k, s, p[0], p[1], { tops: eaves, bands, items: flank })
  side(k, s, p[1], p[2], {
    tops: [[0, eaves], [p[1][0] - mid, crest], [Math.hypot(p[1][0] - p[2][0], p[1][1] - p[2][1]), eaves]],
    bands,
    items: [window(1.9, 3.6, 5.1), window(4.6, 3.6, 5.1), window(7.3, 3.6, 5.1), window(1.9, 0.95, 2.5), window(7.3, 0.95, 2.5), { from: 4.1, to: 5.1, top: y + 2.4, deep: 0.12, paint: (kit, o) => door(kit, o, { paint: '#39423f', kind: 'glazed', over: 0.3 }) }],
  }) // prettier-ignore
  side(k, s, p[2], p[3], {
    tops: eaves,
    bands,
    items: [window(3.4, 3.6, 5.05, 0.95), window(7.6, 3.6, 5.05, 0.95)],
  })
  ridged(k, s, { turn: true, from: p[1][1], to: 0, near: w - 0.18, far: -0.18, at: mid, eaves, ridge: crest, over: [0.12, 0.16], out: 0.26, paint: nightSlate, trim: '#d9d3c4', gutter: soot, cap: '#4a4b50' }) // prettier-ignore
  for (const z of [-1.7, -9.4]) stack(k, { x: mid, z, wide: 1.3, long: 0.62, low: y + 7.8, top: y + 10.0, pots: 2, brick: tenBuff }) // prettier-ignore
}
