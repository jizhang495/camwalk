import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { entrance, gutter, pale, red, sashes, slates, stone } from './castleStreetHouses'
import { pairBay } from './castleStreetPlan'
import { course, plane, side, type Item } from './catharineParts'
import { stack, verge, type Site } from './gwydirParts'
import { coat, type Coat, type Point } from './homeFinish'

// A late Victorian pair above the Methodist car park, no. 37 Castle Street and
// its neighbour. Pale gault with red bands, a canted stone bay through two floors
// each, one gable on the left house and a long rear wing under a shared ridge.
// Seen: https://www.geograph.org.uk/photo/7068365 (June 2021) from below,
// https://www.geograph.org.uk/photo/6884111 (30 June 2021) and
// https://www.geograph.org.uk/photo/6341726 (22 May 2013) from above.
// Measured: roofs in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the front door of the right house, which stays out of sight in all
// three, and the windows at the back.
const bayStone = coat('render:#cfc7b4'),
  wallCoat: [number, Coat][] = [[99, coat('gault:#b1a081')]]

/** Canted bay of two floors under a slate hip. */
function bay(k: Kit, s: Site, x: number, y: number) {
  const { w, d, cant } = pairBay,
    top = y + 6.55
  const ring: Vec2[] = [
    [x - w / 2, 0],
    [x - w / 2 + cant, d],
    [x + w / 2 - cant, d],
    [x + w / 2, 0],
  ]
  const light = (n: number, at: number, wide: number): Item[] =>
    [
      [y + 1.05, y + 2.85],
      [y + 4.2, y + 5.95],
    ].map(([low, high]) => sashes(at, n === 1 ? wide : 0.62, low, high, { lights: 1, rows: 1, head: 'none', sill: stone })) // prettier-ignore
  for (let i = 0; i < 3; i++) {
    const [a, b] = [ring[i], ring[i + 1]],
      wide = Math.hypot(b[0] - a[0], b[1] - a[1])
    side(k, s, a, b, { tops: top, bands: [[99, bayStone]], items: light(i, wide / 2, 0.82) }, (n) => {
      for (const [v, h, out] of [
        [y + 0.92, 0.1, 0.1],
        [y + 3.2, 0.16, 0.14],
        [y + 3.98, 0.1, 0.1],
        [y + 6.18, 0.12, 0.1],
        [top - 0.05, 0.16, 0.22],
      ])
        k.box(n / 2, v, out / 2 - 0.02, n + out, h, out, stone)
      k.box(n / 2, y + 3.6, 0.015, n * 0.66, 0.42, 0.03, '#d9d2c1')
      for (const u of [0, n]) k.box(u, (y + top) / 2, 0, 0.1, top - y, 0.1, stone)
    })
  }
  const o = 1.12,
    rim = ring.map(([u, v]): Point => [x + (u - x) * o, top + 0.03, v * o + 0.02]),
    [l, r]: Point[] = [
      [x - 0.45, top + 0.75, 0],
      [x + 0.45, top + 0.75, 0],
    ]
  plane(k, s, slates, top, rim[0], rim[1], l)
  plane(k, s, slates, top, rim[1], rim[2], r, l)
  plane(k, s, slates, top, rim[2], rim[3], r)
}

export function terraceHouse(k: Kit, s: Site, left: boolean) {
  const w = s.width,
    // Both houses take their level at the wall between them.
    y = s.grade(left ? w : 0, 0.6),
    eaves = y + 7,
    ridge = y + 11.2,
    back = -6,
    crown = -4.8,
    low = y + 5.2,
    party = y + 10.9
  // Measured from the party wall, u runs outwards on both houses.
  const at = (u: number) => (left ? w - u : u)
  const door = at(3.75),
    bayAt = at(pairBay.at)
  const front: Item[] = [
    entrance(door, 0.98, y + 2.75, '#2d3a34', { over: 0.56, round: true, ring: stone }),
    sashes(door, 0.85, y + 4.2, y + 5.9, { lights: 1, rows: 1, head: 'painted' }),
  ]
  // The wall behind the bay stays closed and dark brick never shows there.
  side(k, s, [0, 0], [w, 0], { tops: eaves, bands: wallCoat, items: front, rise: 0.18 }, () => {
    for (const v of [y + 3.55, y + 6.2]) course(k, 0, w, v, v + 0.16, red, 0.006)
  })
  bay(k, s, bayAt, y)
  // Long flank with one red band, high at the front and low behind.
  const outer = left ? s.ring[0] : s.ring[3],
    mainEnd: Vec2 = [left ? (outer[0] * back) / outer[1] : w + ((outer[0] - w) * back) / outer[1], back]
  const flank: [Vec2, Vec2] = left ? [mainEnd, [0, 0]] : [[w, 0], mainEnd]
  const rearTop = y + 10.1
  if (left) {
    side(
      k,
      s,
      ...flank,
      {
        tops: [
          [0, rearTop],
          [6 + crown, ridge],
          [6.02, eaves],
        ],
        bands: wallCoat,
      },
      (n) => {
        // prettier-ignore
        course(k, 0, n, y + 4.4, y + 4.62, red, 0.006)
        verge(k, [[n, eaves + 0.08], [6 + crown, ridge + 0.1], [0, rearTop + 0.1]], 0.05, '#8f4a38', 0.24, 0.1) // prettier-ignore
      }
    )
  } else side(k, s, ...flank, { tops: eaves - 0.1, bands: wallCoat })
  // Main roof along the street. The right house ends in a hip.
  const e = eaves - 0.18,
    O = 0.2
  if (left) {
    plane(k, s, slates, e, [-0.08, e, O], [w, e, O], [w, ridge, crown], [-0.08, ridge, crown])
    plane(k, s, slates, rearTop, [w, rearTop, back], [mainEnd[0] - 0.08, rearTop, back], [-0.08, ridge, crown], [w, ridge, crown]) // prettier-ignore
    k.rod(0, ridge + 0.03, crown, w, ridge + 0.03, crown, 0.09, '#7c5a4c', 6)
  } else {
    const tip: Point = [2.35, ridge, crown]
    plane(k, s, slates, e, [0, e, O], [w + 0.2, e, O], tip, [0, ridge, crown])
    plane(k, s, slates, e, [w + 0.2, e, O], [mainEnd[0] + 0.2, e, back - 0.2], tip)
    plane(k, s, slates, e, [mainEnd[0] + 0.2, e, back - 0.2], [0, rearTop, back - 0.2], tip)
    plane(k, s, slates, rearTop, [0, rearTop, back - 0.2], [0, ridge, crown], tip)
    k.rod(0, ridge + 0.03, crown, 2.35, ridge + 0.03, crown, 0.09, '#7c5a4c', 6)
    k.rod(w + 0.2, e + 0.03, O, 2.35, ridge + 0.03, crown, 0.08, '#7c5a4c', 6)
  }
  k.box(w / 2, e - 0.02, O + 0.06, w, 0.1, 0.12, gutter)
  if (left) {
    // Front gable with red bargeboards over an attic sash.
    const [m, half, peak] = [2.05, 2.05, y + 10.45]
    side(
      k,
      s,
      [m - half, 0.02],
      [m + half, 0.02],
      {
        tops: [[0, eaves - 0.1], [half, peak], [2 * half, eaves - 0.1]], // prettier-ignore
        bands: wallCoat,
        base: eaves - 0.1,
        items: [sashes(half, 0.82, y + 7.6, y + 8.95, { lights: 1, rows: 1, head: 'painted' })],
      },
      () => {
        verge(k, [[-0.12, eaves - 0.2], [half, peak + 0.06], [2 * half + 0.12, eaves - 0.2]], 0.09, '#8f4a38', 0.22, 0.12) // prettier-ignore
        course(k, 0.05, 2 * half - 0.05, eaves + 0.02, eaves + 0.18, red, 0.006)
      }
    )
    const into = -((peak - eaves) * (O - crown)) / (ridge - e)
    for (const t of [-1, 1])
      plane(k, s, slates, eaves, [m + t * (half + 0.12), eaves - 0.2, 0.18], [m + t * (half + 0.12), eaves - 0.2, 0], [m, peak + 0.05, into], [m, peak + 0.05, 0.18]) // prettier-ignore
  }
  // Rear wing. Both houses share its ridge, so each has one slope.
  const inner: Vec2 = left ? s.ring[3] : s.ring[0],
    far = left ? outer[1] : -12.9,
    edge = (z: number) => (left ? (outer[0] * z) / outer[1] : w + ((outer[0] - w) * z) / outer[1]),
    mid = (z: number) => (left ? w + ((inner[0] - w) * z) / inner[1] : (inner[0] * z) / inner[1])
  const [A, B]: Vec2[] = [
    [edge(back), back],
    [edge(far), far],
  ]
  const [C, D]: Vec2[] = [
    [mid(back), back],
    [mid(far), far],
  ]
  const windows = [1.6, 4.9].flatMap((x) => [
    sashes(x, 0.85, y + 0.95, y + 2.4, { lights: 1, rows: 1 }),
    sashes(x, 0.8, y + 3.4, y + 4.7, { lights: 1, rows: 1 }),
  ])
  if (left) {
    side(k, s, B, A, { tops: low, bands: wallCoat }, (n) => course(k, 0, n, y + 4.4, y + 4.62, red, 0.006))
    side(k, s, D, B, { tops: [[0, party], [Math.hypot(D[0] - B[0], D[1] - B[1]), low]], bands: wallCoat }) // prettier-ignore
    side(k, s, C, A, { tops: rearTop, bands: wallCoat, base: low - 0.3 })
    // This wing runs on past its neighbour, so the end of the party wall shows.
    side(k, s, [mid(-12.4), -12.4], D, { tops: party, bands: wallCoat })
    plane(k, s, slates, low, [A[0] - 0.2, low - 0.15, back], [B[0] - 0.2, low - 0.15, far - 0.15], [D[0], party, far - 0.15], [C[0], party, crown]) // prettier-ignore
  } else {
    side(k, s, A, B, { tops: low, bands: wallCoat, items: windows })
    // Wall under the back of the hip, over the roof of the wing
    side(k, s, A, C, { tops: [[0, e], [Math.hypot(C[0] - A[0], C[1] - A[1]), rearTop]], bands: wallCoat, base: low - 0.3 }) // prettier-ignore
    side(k, s, B, D, { tops: [[0, low], [Math.hypot(D[0] - B[0], D[1] - B[1]), party]], bands: wallCoat }) // prettier-ignore
    plane(k, s, slates, low, [A[0] + 0.2, low - 0.15, back + 0.6], [B[0] + 0.2, low - 0.15, far - 0.15], [D[0], party, far - 0.15], [C[0], party, crown]) // prettier-ignore
    // Low store at the end of the wing.
    const [p0, , , , , p5, p6] = s.ring,
      h = y + 2.9
    side(k, s, [s.ring[4][0], far], p5, { tops: h, bands: wallCoat })
    side(k, s, p5, p6, { tops: h, bands: wallCoat })
    side(k, s, p6, p0, { tops: h, bands: wallCoat })
    side(k, s, p0, D, { tops: h, bands: wallCoat })
    plane(k, s, slates, h, [p6[0], h, p6[1]], [p0[0], h, p0[1]], [D[0], h + 0.5, D[1]], [s.ring[4][0] + 0.1, h + 0.5, far])
  }
  k.rod(C[0], party + 0.03, crown, D[0], party + 0.03, far, 0.09, '#7c5a4c', 6)
  if (left) {
    stack(k, { x: 1.9, z: -5.4, long: 1.05, low: y + 10, top: y + 13, pots: 3, brick: pale, across: true })
    stack(k, { x: w - 0.35, z: -11.2, long: 1.1, low: y + 10, top: y + 12.6, pots: 4, brick: pale })
  } else k.cyl(w - 0.15, y + 3.4, 0.07, 0.045, 0.045, 6.8, gutter, 7)
}
